const express = require("express");
const fs = require("fs");
const calculateDebts = require("../utils/calculateDebts");
const router = express.Router();

router.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync("data/db.json"));
  const debts = calculateDebts(data.members, data.expenses);
  res.json(debts);
});

module.exports = router;
