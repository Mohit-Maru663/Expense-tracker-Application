document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("transaction-form");
  const title = document.getElementById("title");
  const amount = document.getElementById("amount");
  const type = document.getElementById("type");
  const transactionsEl = document.getElementById("transactions");
  const balanceEl = document.getElementById("balance");
  const incomeEl = document.getElementById("income");
  const expenseEl = document.getElementById("expense");
  const filter = document.getElementById("filter");
  const dateEl = document.getElementById("date");

  dateEl.textContent = new Date().toDateString();

  let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  function getFilteredTransactions() {
    const now = new Date();
    return transactions.filter((t) => {
      const d = new Date(t.date);
      if (filter.value === "24h") return now - d <= 86400000;
      if (filter.value === "7d") return now - d <= 604800000;
      if (filter.value === "30d") return now - d <= 2592000000;
      return true;
    });
  }

  function updateUI() {
    transactionsEl.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach((t) => {
      t.type === "income" ? (income += t.amount) : (expense += t.amount);
    });

    balanceEl.textContent = `₹${income - expense}`;
    incomeEl.textContent = `₹${income}`;
    expenseEl.textContent = `₹${expense}`;

    getFilteredTransactions().forEach((t) => {
      const div = document.createElement("div");
      div.className = `transaction ${t.type}`;
      div.innerHTML = `
        <span>${t.title} — ₹${t.amount}</span>
        <button data-id="${t.id}">✕</button>
      `;
      transactionsEl.appendChild(div);
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));
  }

  transactionsEl.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const id = Number(e.target.dataset.id);
      transactions = transactions.filter((t) => t.id !== id);
      updateUI();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!title.value.trim() || !amount.value) return;

    transactions.push({
      id: Date.now(),
      title: title.value.trim(),
      amount: Number(amount.value),
      type: type.value,
      date: new Date().toISOString(),
    });

    form.reset();
    title.focus(); 
    updateUI();
  });

  filter.addEventListener("change", updateUI);

  updateUI();
});
