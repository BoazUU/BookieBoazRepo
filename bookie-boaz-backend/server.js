const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./database");


const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.json({
        message: "Bookie Boaz API werkt!"
    });
});


app.get("/api/status", (req, res) => {
    res.json({
        status: "online"
    });
});


const PORT = process.env.PORT || 3000;


app.listen(PORT, () => {
    console.log(`Server draait op poort ${PORT}`);
});