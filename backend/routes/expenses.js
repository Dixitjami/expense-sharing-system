const express = require("express");
const fs = require("fs");
const router = express.Router();

router.get("/", (req, res) => {
  const data = JSON.parse(fs.readFileSync("./data/db.json"));
  res.json(data.expenses);
});

router.post("/", (req, res) => {
  const { paidBy, amount, description } = req.body;
  const data = JSON.parse(fs.readFileSync("./data/db.json"));

  const expense = {
    id: Date.now(),
    paidBy,
    amount: Number(amount),
    description,
    date: new Date()
  };

  data.expenses.push(expense);
  fs.writeFileSync("./data/db.json", JSON.stringify(data, null, 2));

  res.json(expense);
});


// 🔥 RESET MUST COME BEFORE :id
router.delete("/reset", (req, res) => {
  const emptyData = {
    members: [],
    expenses: []
  };

  fs.writeFileSync("./data/db.json", JSON.stringify(emptyData, null, 2));
  res.json({ message: "All data cleared" });
});


// 🔥 :id MUST COME LAST
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const data = JSON.parse(fs.readFileSync("./data/db.json"));

  data.expenses = data.expenses.filter(exp => exp.id !== id);

  fs.writeFileSync("./data/db.json", JSON.stringify(data, null, 2));

  res.json({ message: "Expense deleted" });
});
module.exports = router;
