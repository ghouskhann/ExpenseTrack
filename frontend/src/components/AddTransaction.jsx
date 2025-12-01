import React, { useState, useContext } from "react";
import { GlobalContext } from "../context/GlobalContext";

export default function AddTransaction() {
  // Access context
  const { addTransaction } = useContext(GlobalContext);

  // Debug: ensure context is available
  console.log("AddTransaction mounted. addTransaction:", addTransaction);

  // Local state
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");

  // Handle form submit
  const onSubmit = (e) => {
    e.preventDefault();

    // Validate inputs
    if (!text || amount === "") {
      alert("Enter text and amount");
      return;
    }

    const parsedAmount = Number(amount);
    if (isNaN(parsedAmount)) {
      alert("Amount must be a number");
      return;
    }

    // Call context function
    if (addTransaction) {
      addTransaction({ text, amount: parsedAmount });
    } else {
      console.warn("addTransaction is undefined!");
    }

    // Reset inputs
    setText("");
    setAmount("");
  };

  // Render
  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", marginTop: "1rem" }}>
      <h3>Add New Transaction</h3>
      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>Text</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text..."
            style={{ marginLeft: "0.5rem" }}
          />
        </div>
        <div style={{ marginBottom: "0.5rem" }}>
          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount..."
            style={{ marginLeft: "0.5rem" }}
          />
          <small style={{ display: "block" }}>(negative = expense, positive = income)</small>
        </div>
        <button type="submit" style={{ padding: "0.5rem 1rem" }}>
          Add Transaction
        </button>
      </form>
    </div>
  );
}
