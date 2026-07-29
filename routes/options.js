const express = require("express");
const router = express.Router();

const pool = require("../database");


// Alle opties ophalen
router.get("/", async (req, res) => {
    try {

        const result = await pool.query(
            `
            SELECT 
                options.id,
                events.name AS event,
                options.description,
                options.odds
            FROM options
            JOIN events
            ON options.event_id = events.id
            `
        );

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Database error"
        });
    }
});


// Alle onuitgekomen options ophalen
router.get("/open", async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT
                options.id,
                options.description,
                options.odds,
                options.status,
                options.category,
                events.name AS event_name

            FROM options

            JOIN events
            ON options.event_id = events.id

            WHERE options.status = 'open'
            `
        );

        res.json(result.rows);

    } catch(error) {

        console.error(error);

        res.status(500).json({
            error:"Database error"
        });

    }

});

// Alle open opties van een event ophalen
router.get("/open/:eventId", async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT
                id,
                description,
                odds,
                category
            FROM options
            WHERE event_id = $1
              AND status = 'open'
            ORDER BY category, id;
            `,
            [req.params.eventId]
        );

        res.json(result.rows);

    } catch (err) {

        console.error(err);
        res.status(500).json({ error: "Database fout" });

    }

});

module.exports = router;

// Alle options van een event (incl. status, voor admin)
router.get("/:eventId", async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT
                id,
                description,
                odds,
                category,
                status
            FROM options
            WHERE event_id = $1
            ORDER BY category, id;
            `,
            [req.params.eventId]
        );

        res.json(result.rows);
        

    } catch (err) {

        console.error(err);
        res.status(500).json({ error: "Database fout" });

    }

});