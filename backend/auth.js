const express = require("express");
const db = require("./db");
const bcrypt = require("bcryptjs");
const router = express.Router();

function validatePassword(password) {
    return /[A-Z]/.test(password) && /[^A-Za-z0-9]/.test(password) && password.length >= 8;
}

router.post("/register", (req, res) => {
    const { name, email, address, password } = req.body;

    if (name.length < 20 || name.length > 60) return res.send("Invalid name");
    if (address.length > 400) return res.send("Invalid address");
    if (!validatePassword(password)) return res.send("Weak password");

    const hash = bcrypt.hashSync(password, 10);

    db.query(
        "INSERT INTO users(name,email,address,password,role) VALUES(?,?,?,?,?)",
        [name, email, address, hash, "USER"],
        (err) => {
            if (err) return res.send(err);
            res.send("Registered Successfully");
        }
    );
});

router.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query("SELECT * FROM users WHERE email=?", [email], (err, result) => {
        if (result.length == 0) return res.send("User not found");

        const check = bcrypt.compareSync(password, result[0].password);
        if (!check) return res.send("Wrong password");

        res.json(result[0]);
    });
});

module.exports = router;
