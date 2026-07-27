/*
const { Pool } = require("pg");
require("dotenv").config();


const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});


module.exports = pool;
*/

const { Pool } = require("pg");
require("dotenv").config();


const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});


pool.query("SELECT NOW()")
.then(result => {
    console.log("Database verbonden:");
    console.log(result.rows[0]);
})
.catch(error => {
    console.error("Database fout:");
    console.error(error);
});


module.exports = pool;