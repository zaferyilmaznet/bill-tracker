// ui.js - handles rendering of bill list

const billList = document.querySelector("#billList");

export function renderBills(bills, onTogglePaid, onDelete) {
  billList.innerHTML = "";

  if (!bills.length) {
    billList.innerHTML = "<p>No bills found.</p>";
    return;
  }

  bills.forEach((bill) => {
    const div = document.createElement("div");
    div.className = `bill ${bill.paid ? "paid" : ""}`;
    div.innerHTML = `
    <h3>${bill.name}</h3>
    <p><strong>Category:</strong> ${bill.category}</p>
    <p><strong>Amount:</strong> ${bill.amount.toFixed(2)}</p>
    <p><strong>Due:</strong> ${bill.dueDate}</p>
    <p><strong>Frequency:</strong> ${bill.frequency}</p>
    <div class="actions">
        <button class="toggle-paid-btn">${
          bill.paid ? "Unmark" : "Mark Paid"
        }</button>
        <button class="delete-btn">Delete</button>
    </div>
    `;

    div
      .querySelector(".toggle-paid-btn")
      .addEventListener("click", () => onTogglePaid(bill));

    div
      .querySelector(".delete-btn")
      .addEventListener("click", () => onDelete(bill.id));

    billList.appendChild(div);
  });
}
