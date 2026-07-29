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


module.exports = router;