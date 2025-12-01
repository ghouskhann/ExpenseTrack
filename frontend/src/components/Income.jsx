import React, { useContext } from 'react';
import { GlobalContext } from "../context/GlobalContext";

export default function IncomeExpense(){
  const { transactions } = useContext(GlobalContext);
  const amounts = transactions.map(t => t.amount);
  const income = amounts.filter(a => a > 0).reduce((a,b) => a + b, 0).toFixed(2);
  const expense = (amounts.filter(a => a < 0).reduce((a,b) => a + b, 0) * -1).toFixed(2);

  return (
    <div className="inc-exp-container">
      <div>
        <h4>Income</h4>
        <p id="money-plus" className="money plus">${Number(income).toLocaleString()}</p>
      </div>
      <div>
        <h4>Expense</h4>
        <p id="money-minus" className="money minus">${Number(expense).toLocaleString()}</p>
      </div>
    </div>
  );
}
