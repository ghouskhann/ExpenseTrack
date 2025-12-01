import React, { useContext } from 'react';
import { GlobalContext } from "../context/GlobalContext";

export default function History(){
  const { transactions, deleteTransaction } = useContext(GlobalContext);

  return (
    <>
      <h3>History</h3>
      <ul id="list" className="list">
        {transactions.map(tx => (
          <li key={tx.id} className={tx.amount < 0 ? 'minus' : 'plus'}>
            {tx.text}
            <span>{tx.amount < 0 ? '-' : '+'}${Math.abs(tx.amount).toFixed(2)}</span>
            <button className="delete-btn" onClick={() => deleteTransaction(tx.id)}>x</button>
          </li>
        ))}
      </ul>
    </>
  );
}
