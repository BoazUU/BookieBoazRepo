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



// Alle onuitgekomen best ophalen
router.get("/open", async (req, res) => {

    try {

        const result = await pool.query(
            `
            SELECT
                options.id,
                options.description,
                options.odds,
                options.status,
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

module.exports = router;