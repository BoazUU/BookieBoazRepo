const express = require("express");
const router = express.Router();

const pool = require("../database");


router.get("/", async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM events"
        );

        res.json(result.rows);

    } catch(error) {
        console.error(error);
        res.status(500).json({
            error: "Database error"
        });
    }
});



module.exports = router;