# 💰 Manual Bill Tracker

A simple, local-first bill tracking app powered by **JSON Server**.  
Track subscriptions, recurring bills, and occasional payments — right from your browser.

---

## 🚀 Features

- Add new bills (name, category, amount, due date, frequency)
- View all bills in a simple list
- Mark bills as **paid/unpaid**
- Delete bills
- Filter by **category**, **payment status**, and **sort by date or amount**
- View total, paid, and unpaid summary

---

## 🛠️ Tech Stack

- **Frontend:** Vanilla JavaScript, HTML, CSS
- **Backend (mock):** [JSON Server](https://github.com/typicode/json-server)

---

## ⚙️ Setup & Run

1. **Install dependencies**

   ```bash
   npm install

   ```

2. Start the fake API

npm run start:server

→ Runs on http://localhost:3000/bills

3. Run the frontend
   Open public/index.html via VS Code Live Server or any static server.

---

## Concepts Learned

- Modular JavaScript (api / ui / main)
- RESTful CRUD operations
- Local data filtering & sorting
- Integration with json-server
- Simple state handling and DOM rendering

## Future Enhancements

- Monthly spending chart
- Recurring bill reminders
- Export to CSV or Google Sheets
- Dark / light theme toggle

---

**Made for learning full-stack fundamentals.**
