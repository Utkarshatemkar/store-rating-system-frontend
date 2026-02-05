const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "newpassword",
    database: "store_rating_system"
});

db.connect(err => {
    if (err) throw err;
    console.log("Database Connected");
});

module.exports = db;
