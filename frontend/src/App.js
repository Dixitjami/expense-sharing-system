import { useState, useEffect } from "react";
import "./index.css";

function App() {
  const API = "http://localhost:5000";

  const [members, setMembers] = useState([]);
  const [name, setName] = useState("");

  const [paidBy, setPaidBy] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const [debts, setDebts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  const refreshAll = () => {
    fetch(`${API}/members`).then(r => r.json()).then(setMembers);
    fetch(`${API}/debts`).then(r => r.json()).then(setDebts);
    fetch(`${API}/expenses`).then(r => r.json()).then(setTransactions);
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const addMember = () => {
    if (!name) return;

    fetch(`${API}/members`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name })
    }).then(() => {
      setName("");
      refreshAll();
    });
  };

  const addExpense = () => {
    if (!paidBy || !amount) return;

    fetch(`${API}/expenses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paidBy, amount, description })
    }).then(() => {
      setAmount("");
      setDescription("");
      refreshAll();
    });
  };

  const deleteExpense = (id) => {
    fetch(`${API}/expenses/${id}`, {
      method: "DELETE"
    }).then(refreshAll);
  };

  const resetAll = () => {
    if (!window.confirm("Are you sure? This will delete everything.")) return;

    fetch(`${API}/expenses/reset`, {
      method: "DELETE"
    }).then(refreshAll);
  };

  return (
    <div className="container">
      <h1>Expense Sharing System</h1>

      {/* Add Member */}
      <div className="card">
        <h2>Add Member</h2>
        <div className="form-row">
          <input
            type="text"
            placeholder="Member name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button type="button" className="add-btn" onClick={addMember}>
            Add
          </button>
        </div>

        <div style={{ marginTop: "15px" }}>
          {members.map((m, i) => (
            <p key={i}>• {m}</p>
          ))}
        </div>
      </div>

      {/* Add Expense */}
      <div className="card">
        <h2>Add Expense</h2>

        <div className="form-row">
          <select onChange={(e) => setPaidBy(e.target.value)}>
            <option value="">Select Member</option>
            {members.map((m, i) => (
              <option key={i} value={m}>
                {m}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button type="button" className="add-btn" onClick={addExpense}>
            Add Expense
          </button>
        </div>
      </div>

      {/* Debts */}
      <div className="card">
        <h2>Pairwise Debts</h2>

        {debts.length === 0 && <p>No debts</p>}

        {debts.map((d, i) => (
          <p key={i} className="debt">
            {d.from} owes {d.to} ₹{d.amount.toFixed(2)}
          </p>
        ))}
      </div>

      {/* Transactions */}
      <div className="card">
        <h2>Transaction History</h2>

        {transactions.map((t) => (
          <div key={t.id} className="transaction">
            <span>
              {t.paidBy} paid ₹{t.amount} for {t.description}
            </span>

            <button
              type="button"
              className="delete-btn"
              onClick={() => deleteExpense(t.id)}
            >
              Delete
            </button>
          </div>
        ))}

        {transactions.length === 0 && <p>No transactions yet</p>}

        <button
          type="button"
          className="reset-btn"
          onClick={resetAll}
        >
          Reset All Data
        </button>
      </div>
    </div>
  );
}

export default App;
