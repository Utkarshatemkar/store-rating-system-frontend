const express = require("express");
const db = require("./db");
const router = express.Router();

router.get("/dashboard/:owner_id", (req, res) => {
    const owner_id = req.params.owner_id;

    db.query(
        `SELECT u.name,r.rating FROM ratings r
     JOIN users u ON r.user_id=u.id
     JOIN stores s ON r.store_id=s.id
     WHERE s.owner_id=?`,
        [owner_id],
        (err, result) => res.json(result)
    );
});

router.get("/average/:owner_id", (req, res) => {
    db.query(
        `SELECT AVG(r.rating) AS avgRating FROM ratings r
     JOIN stores s ON r.store_id=s.id WHERE s.owner_id=?`,
        [req.params.owner_id],
        (err, result) => res.json(result[0])
    );
});

module.exports = router;
