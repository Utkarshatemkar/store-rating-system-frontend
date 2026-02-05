const express = require("express");
const db = require("./db");
const router = express.Router();

router.get("/stores", (req, res) => {
    db.query(
        `SELECT s.id,s.name,s.address,AVG(r.rating) AS rating
     FROM stores s LEFT JOIN ratings r ON s.id=r.store_id
     GROUP BY s.id`,
        (err, result) => res.json(result)
    );
});

router.post("/rate", (req, res) => {
    const { user_id, store_id, rating } = req.body;

    if (rating < 1 || rating > 5) return res.send("Invalid rating");

    db.query(
        `INSERT INTO ratings(user_id,store_id,rating)
     VALUES(?,?,?)
     ON DUPLICATE KEY UPDATE rating=?`,
        [user_id, store_id, rating, rating],
        () => res.send("Rating submitted")
    );
});

module.exports = router;
