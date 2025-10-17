
// Substitua API_URL pela sua URL do MockAPI (ex.: https://xxxx.mockapi.io/expenses)
export const API_URL = "https://mockapi.io/clone/68f0ea270b966ad50034b20f";

export async function getExpenses() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Falha ao buscar despesas');
  return await res.json();
}

export async function createExpense(expense) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  });
  return await res.json();
}

export async function updateExpense(id, expense) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expense),
  });
  return await res.json();
}

export async function deleteExpense(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  return res.ok;
}




