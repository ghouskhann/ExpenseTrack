const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

async function handleRes(res) {
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.error || err.message || 'API Error');
  }
  return res.json();
}

export default {
  getTransactions: () => fetch(`${API_BASE}/transactions`).then(handleRes),
  createTransaction: (tx) => fetch(`${API_BASE}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(tx)
  }).then(handleRes),
  deleteTransaction: (id) => fetch(`${API_BASE}/transactions/${id}`, { method: 'DELETE' }).then(handleRes)
};
