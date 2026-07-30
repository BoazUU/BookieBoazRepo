const express = require("express");
const router = express.Router();

const pool = require("../database");

// Alle bets ophalen
router.get("/", async (req, res) => {
    try {

        const result = await pool.query(
            `
            SELECT
            bets.id,
            players.name AS player,
            events.name AS event,
            options.description,
            bets.stake,
            bets.odds,
            options.status AS option_status

            FROM bets

            JOIN players
            ON bets.player_id = players.id

            JOIN options
            ON bets.option_id = options.id

            JOIN events
            ON options.event_id = events.id
            `
        );

        res.json(result.rows);

    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: "Database error"
        });
    }
});


/*
// Nieuwe bet plaatsen
router.post("/", async (req, res) => {

    const client = await pool.connect();

    try {

        const username = req.headers.username;

        const {
            option_id,
            stake
        } = req.body;


        await client.query("BEGIN");


        // Speler zoeken via naam
        const playerResult = await client.query(
            `
            SELECT id, points
            FROM players
            WHERE name = $1
            FOR UPDATE
            `,
            [username]
        );


        if(playerResult.rows.length === 0) {

            await client.query("ROLLBACK");

            return res.status(404).json({
                error: "Player not found"
            });
        }


        const player = playerResult.rows[0];


        // Genoeg punten?
        if(stake > player.points) {

            await client.query("ROLLBACK");

            return res.status(400).json({
                error: "Not enough points"
            });
        }


        // Odds ophalen
        const optionResult = await client.query(
            `
            SELECT odds
            FROM options
            WHERE id = $1
            `,
            [option_id]
        );


        if(optionResult.rows.length === 0) {

            await client.query("ROLLBACK");

            return res.status(404).json({
                error: "Option not found"
            });
        }


        const odds = optionResult.rows[0].odds;


        // Bet toevoegen
        const betResult = await client.query(
            `
            INSERT INTO bets
            (
                player_id,
                option_id,
                stake,
                odds
            )
            VALUES
            ($1,$2,$3,$4)
            RETURNING *
            `,
            [
                player.id,
                option_id,
                stake,
                odds
            ]
        );


        // Punten aftrekken
        await client.query(
            `
            UPDATE players
            SET points = points - $1
            WHERE id = $2
            `,
            [
                stake,
                player.id
            ]
        );


        await client.query("COMMIT");


        res.json(betResult.rows[0]);


    } catch(error) {

        await client.query("ROLLBACK");

        console.error(error);

        res.status(500).json({
            error: "Database error"
        });

    } finally {

        client.release();

    }

});
*/

// Nieuwe bet plaatsen met odds-aanpassing
router.post("/", async (req, res) => {

    const client = await pool.connect();

    try {

        const username = req.headers.username;

        const {
            option_id,
            stake
        } = req.body;


        await client.query("BEGIN");


        // Speler zoeken via naam
        const playerResult = await client.query(
            `
            SELECT id, points
            FROM players
            WHERE name = $1
            FOR UPDATE
            `,
            [username]
        );


        if(playerResult.rows.length === 0) {

            await client.query("ROLLBACK");

            return res.status(404).json({
                error: "Player not found"
            });
        }


        const player = playerResult.rows[0];


        if(stake > player.points) {

            await client.query("ROLLBACK");

            return res.status(400).json({
                error: "Not enough points"
            });
        }

        if(stake <= 0) {

            await client.query("ROLLBACK");

            return res.status(400).json({
                error: "Invalid stake"
            });
        }


        // Optie ophalen (incl. event_id + category, nodig om de andere opties te vinden)
        const optionResult = await client.query(
            `
            SELECT id, event_id, category, raw_odds
            FROM options
            WHERE id = $1
            FOR UPDATE
            `,
            [option_id]
        );


        if(optionResult.rows.length === 0) {

            await client.query("ROLLBACK");

            return res.status(404).json({
                error: "Option not found"
            });
        }


        const chosenOption = optionResult.rows[0];
        const odds = Math.round(chosenOption.raw_odds * 100) / 100; // zichtbare odds waartegen deze bet geldt


        // Bet toevoegen
        const betResult = await client.query(
            `
            INSERT INTO bets
            (
                player_id,
                option_id,
                stake,
                odds
            )
            VALUES
            ($1,$2,$3,$4)
            RETURNING *
            `,
            [
                player.id,
                option_id,
                stake,
                odds
            ]
        );


        // Punten aftrekken
        await client.query(
            `
            UPDATE players
            SET points = points - $1
            WHERE id = $2
            `,
            [
                stake,
                player.id
            ]
        );


        // Alle opties binnen HETZELFDE EVENT + HETZELFDE CATEGORY ophalen en locken
        const categoryOptionsResult = await client.query(
            `
            SELECT id, raw_odds
            FROM options
            WHERE event_id = $1 AND category = $2
            FOR UPDATE
            `,
            [chosenOption.event_id, chosenOption.category]
        );

        const categoryOptions = categoryOptionsResult.rows;
        const otherOptions = categoryOptions.filter(o => o.id !== chosenOption.id);

        const MIN_ODDS = 1.00;
        const MAX_ODDS = 1_000_000_000;

        const clampRaw = (val) => Math.max(MIN_ODDS, Math.min(MAX_ODDS, val));
        const displayOdds = (val) => Math.round(val * 100) / 100;

        const DOWN_FACTOR = 0.9;
        const UP_FACTOR = 1.1;
        const STAKE_UNIT = 100;

        const downMultiplier = Math.pow(DOWN_FACTOR, stake / STAKE_UNIT);
        const upMultiplier = Math.pow(UP_FACTOR, stake / STAKE_UNIT);

        // Gekozen optie: raw_odds omlaag
        const newChosenRaw = clampRaw(chosenOption.raw_odds * downMultiplier);

        await client.query(
            `
            UPDATE options
            SET raw_odds = $1, odds = $2
            WHERE id = $3
            `,
            [newChosenRaw, displayOdds(newChosenRaw), chosenOption.id]
        );

        // Random andere optie, BINNEN ZELFDE EVENT + CATEGORY: omhoog
        if(otherOptions.length > 0) {

            const randomOther =
                otherOptions[Math.floor(Math.random() * otherOptions.length)];

            const newOtherRaw = clampRaw(randomOther.raw_odds * upMultiplier);

            await client.query(
                `
                UPDATE options
                SET raw_odds = $1, odds = $2
                WHERE id = $3
                `,
                [newOtherRaw, displayOdds(newOtherRaw), randomOther.id]
            );
            
            console.log(randomOther)
        }


        await client.query("COMMIT");


        res.json(betResult.rows[0]);


    } catch(error) {

        await client.query("ROLLBACK");

        console.error(error);

        res.status(500).json({
            error: "Database error"
        });

    } finally {

        client.release();

    }

});


module.exports = router;

