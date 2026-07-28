const express = require("express");
const app = express();

const pool = require("./database");
const playersRoute = require("./routes/players");
const eventsRoute = require("./routes/events");
const optionsRoute = require("./routes/options");
const betsRoute = require("./routes/bets");
const loginRoute = require("./routes/login");
const accountRoute = require("./routes/user");
const adminRoute = require("./routes/adminRoute");

app.use(express.json());


// Frontend
app.use(express.static("public"));

const path = require("path");

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.get("/home", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "home.html"));
});

// API
app.use("/players", playersRoute);
app.use("/events", eventsRoute);
app.use("/options", optionsRoute);
app.use("/bets", betsRoute);
app.use("/api/user/", accountRoute);
app.use("/api/login",  loginRoute);
app.use("/api/admin", adminRoute);

app.listen(3000, () => {
    console.log("Server draait op poort 3000");
});