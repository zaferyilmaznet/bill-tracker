// main.js - Controller: orchestrates fetching and rendering

import { getBills, addBill, updateBill, deleteBill } from "./api.js";
import { renderBills } from "./ui.js";

const billForm = document.querySelector("#billForm");
const toggleFormBtn = document.querySelector("#toggleFormBtn");
const billList = document.querySelector("#billList");

async function init() {
  try {
    const bills = await getBills();
    renderBills(bills, handleTogglePaid, handleDelete);
  } catch (err) {
    console.error("Error loading bills:", err);
    billList.innerHTML = "<p>Failed to load bills 😢</p>";
  }
}

toggleFormBtn.addEventListener("click", () => {
  billForm.classList.toggle("hidden");
  toggleFormBtn.textContent = billForm.classList.contains("hidden")
    ? "+ Add New Bill"
    : "Cancel";
});

billForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const newBill = {
    name: document.querySelector("#name").value.trim(),
    category: document.querySelector("#category").value.trim(),
    amount: parseFloat(document.querySelector("#amount").value),
    dueDate: document.querySelector("#dueDate").value,
    frequency: document.querySelector("#frequency").value,
    paid: false,
  };

  if (!newBill.name || !newBill.category || !newBill.amount) return;

  await addBill(newBill);

  billForm.reset();
  billForm.classList.add("hidden");
  toggleFormBtn.textContent = "+ Add New Bill";
  init(); // reload init
});

// Toggle paid/unpaid
async function handleTogglePaid(bill) {
  const updatedBill = { ...bill, paid: !bill.paid };
  await updateBill(bill.id, updatedBill);
  init();
}

// Delete a bill
async function handleDelete(id) {
  if (!confirm("Delete this bill?")) return;
  await deleteBill(id);
  init();
}

init();
