const express = require("express");
const fs = require("fs");
const router = express.Router();

router.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync("data/db.json"));
  res.json(data.members);
});

router.post("/", (req, res) => {
  const { name } = req.body;
  const data = JSON.parse(fs.readFileSync("data/db.json"));

  if (!name) {
    return res.status(400).json({ message: "Name required" });
  }

  if (data.members.includes(name)) {
    return res.status(400).json({ message: "Duplicate member" });
  }

  data.members.push(name);
  fs.writeFileSync("data/db.json", JSON.stringify(data, null, 2));
  res.json(data.members);
});

module.exports = router;
