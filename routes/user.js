const express = require("express");
const router = express.Router();
const pool = require("../database");


router.get("/", async (req, res) => {
    const username = req.headers.username;

    try {

        // Spelergegevens ophalen
        const playerResult = await pool.query(
            `
            SELECT name, points
            FROM players
            WHERE name = $1
            `,
            [username]
        );

        if (playerResult.rows.length === 0) {
            return res.status(404).json({
                error: "Speler niet gevonden"
            });
        }


        // Bets ophalen
        const betsResult = await pool.query(
            `
            SELECT
            events.name AS event_name,
            options.category AS category,
            options.description AS option_description,
            bets.stake,
            bets.odds,
            options.status AS status,
            bets.stake * bets.odds AS payout

            FROM bets

            JOIN players
            ON bets.player_id = players.id

            JOIN options
            ON bets.option_id = options.id

            JOIN events
            ON options.event_id = events.id

            WHERE players.name = $1

            ORDER BY bets.id, status ASC, events.name ASC
            `,
            [username]
);


        // Alles samen terugsturen
        res.json({
            name: playerResult.rows[0].name,
            points: playerResult.rows[0].points,
            bets: betsResult.rows
        });


    } catch(error) {

        console.error(error);

        res.status(500).json({
            error: "Database fout"
        });

    }

});


module.exports = router;