import express from "express";
import cors from "cors";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";
import { nanoid } from "nanoid";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname (not available in ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// DB (lowdb v6 ESM)
const file = path.join(__dirname, "db.json");
const adapter = new JSONFile(file);
const db = new Low(adapter, { transactions: [] });

// Ensure DB loaded
await db.read();

// GET all transactions
app.get("/transactions", async (req, res) => {
  await db.read();
  res.json(db.data.transactions);
});

// POST a new transaction
app.post("/transactions", async (req, res) => {
  const { text, amount } = req.body;

  if (typeof text !== "string" || typeof amount !== "number") {
    return res.status(400).json({ error: "Invalid payload" });
  }

  const newTx = { id: nanoid(), text, amount };
  db.data.transactions.push(newTx);
  await db.write();

  res.status(201).json(newTx);
});

// DELETE
app.delete("/transactions/:id", async (req, res) => {
  const { id } = req.params;

  await db.read();
  db.data.transactions = db.data.transactions.filter(t => t.id !== id);
  await db.write();

  res.json({ success: true });
});

// Server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`Backend running on http://localhost:${PORT}`)
);
