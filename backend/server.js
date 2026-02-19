const express = require("express");
const cors = require("cors");

const membersRoute = require("./routes/members");
const expensesRoute = require("./routes/expenses");
const debtsRoute = require("./routes/debts");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/members", membersRoute);
app.use("/expenses", expensesRoute);
app.use("/debts", debtsRoute);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
