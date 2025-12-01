import React, { useContext } from 'react';
import { GlobalContext } from "../context/GlobalContext";

export default function Balance(){
  const { transactions } = useContext(GlobalContext);
  const amounts = transactions.map(t => t.amount);
  const total = amounts.reduce((acc, val) => acc + val, 0).toFixed(2);

  return (
    <>
      <h4>Your Balance</h4>
      <h1>${Number(total).toLocaleString()}</h1>
    </>
  );
}
