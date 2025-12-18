// api.js - Date layer for json-server

const BASE_URL = "http://localhost:3000/bills";

export async function getBills() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch bills");
  return res.json();
}

export async function addBill(bill) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bill),
  });
  if (!res.ok) throw new Error("Failed to add bill");
  return res.json();
}

export async function updateBill(id, bill) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bill),
  });
  if (!res.ok) throw new Error("Failed to update bill");
  return res.json();
}

export async function deleteBill(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete bill");
}

/**
 * Integration Tip
Later, these same function names can map to Express routes (e.g., GET /api/bills, PUT /api/bills/:id).
*/
