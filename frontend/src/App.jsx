import React from 'react';
import { GlobalProvider } from './context/GlobalState';
import Balance from "./components/Balance";
import IncomeExpense from "./components/Income";
import History from "./components/History";
import AddTransaction from "./components/AddTransaction";

export default function App() {
  return (
   <GlobalProvider>
  <div className="container">
    <h2>Expense Tracker</h2>
    <div className="card"><Balance /></div>
    <div className="card"><IncomeExpense /></div>
    <div className="card"><History /></div>
    <div className="card"><AddTransaction /></div>
  </div>
</GlobalProvider>

  );
}
