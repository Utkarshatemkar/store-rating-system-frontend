const express = require("express");
const db = require("./db");
const router = express.Router();

router.get("/stats", (req, res) => {
    db.query(
        `SELECT 
      (SELECT COUNT(*) FROM users) AS users,
      (SELECT COUNT(*) FROM stores) AS stores,
      (SELECT COUNT(*) FROM ratings) AS ratings`,
        (err, result) => {
            res.json(result[0]);
        }
    );
});

router.post("/addStore", (req, res) => {
    const { name, address, owner_id } = req.body;
    db.query("INSERT INTO stores(name,address,owner_id) VALUES(?,?,?)",
        [name, address, owner_id],
        () => res.send("Store added"));
});

router.get("/users", (req, res) => {
    db.query("SELECT id,name,email,address,role FROM users", (err, result) => {
        res.json(result);
    });
});

router.get("/stores", (req, res) => {
    db.query(
        `SELECT s.*,AVG(r.rating) as rating FROM stores s 
     LEFT JOIN ratings r ON s.id=r.store_id GROUP BY s.id`,
        (err, result) => res.json(result)
    );
});

module.exports = router;
