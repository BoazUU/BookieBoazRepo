const express = require("express");
const router = express.Router();
const pool = require("../database");

router.post("/", async (req, res) => {

    const { username } = req.body;

    try {

        // Kijk of speler bestaat
        const result = await pool.query(
            "SELECT * FROM players WHERE name = $1",
            [username]
        );

        if (result.rows.length > 0) {

            // Bestaat al
            res.sendStatus(200);

        } else {

            // Nieuwe speler maken
            const newPlayer = await pool.query(
                `
                INSERT INTO players (name, points)
                VALUES ($1, 1000)
                RETURNING *
                `,
                [username]
            );

            res.sendStatus(200);
        }

    } catch (err) {
        console.error(err);
        res.status(500).json({
            error: "Database fout"
        });
    }

});

module.exports = router;