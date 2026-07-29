const express = require("express");
const router = express.Router();

const pool = require("../database");



router.put("/updateoption/:id", async (req, res) => {

    const { result } = req.body;


    try {


        // Option status aanpassen
        await pool.query(
            `
            UPDATE options
            SET status=$1
            WHERE id=$2
            `,
            [
                result,
                req.params.id
            ]
        );


        // Bets uitbetalen als de optie gewonnen heeft
        await calculateBetsPayout(req.params.id);


        res.json({
            message: "Option verwerkt"
        });


    } catch(error) {


        console.error(error);


        res.status(500).json({
            error: "Database fout"
        });

    }

});




async function calculateBetsPayout(optionId) {


    // Alle bets ophalen die op deze optie zijn geplaatst
    const bets = await pool.query(
        `
        SELECT
            player_id,
            stake,
            odds

        FROM bets

        WHERE option_id=$1
        `,
        [
            optionId
        ]
    );


    // Alleen uitbetalen als optie gewonnen is
    const option = await pool.query(
        `
        SELECT status
        FROM options
        WHERE id=$1
        `,
        [
            optionId
        ]
    );


    if(option.rows[0].status !== "won") {

        return;

    }



    // Elke speler uitbetalen
    for(const bet of bets.rows) {


        const payout =
            bet.stake * bet.odds;



        await pool.query(
            `
            UPDATE players
            SET points = points + $1
            WHERE id=$2
            `,
            [
                payout,
                bet.player_id
            ]
        );


    }


}



module.exports = router;