let transactions = JSON.parse(localStorage.getItem("txns")) || [];

function save() {
  localStorage.setItem("txns", JSON.stringify(transactions));
}

function addTransaction() {
  let amount = +document.getElementById("amount").value;
  let type = document.getElementById("type").value;
  let category = document.getElementById("category").value;
  let person = document.getElementById("person").value;

  if (!amount || !category || !person) return;

  transactions.push({
    amount,
    type,
    category,
    person
  });

  save();
  render();
}

function render() {

  let income = 0;
  let expense = 0;

  let personMap = {};

  let list = document.getElementById("list");
  list.innerHTML = "";

  transactions.forEach(t => {

    if (t.type === "income") income += t.amount;
    else expense += t.amount;

    if (t.type === "expense") {
      personMap[t.person] = (personMap[t.person] || 0) + t.amount;
    }

    list.innerHTML += `
      <tr>
        <td>${t.amount}</td>
        <td>${t.type}</td>
        <td>${t.category}</td>
        <td>${t.person}</td>
      </tr>
    `;
  });

  let balance = income - expense;

  document.getElementById("income").innerText = income;
  document.getElementById("expense").innerText = expense;
  document.getElementById("balance").innerText = balance;

  // PERSON PERCENTAGE
  let html = "<table><tr><th>Person</th><th>Expense</th><th>% Share</th></tr>";

  for (let p in personMap) {
    let percent = ((personMap[p] / expense) * 100).toFixed(2);

    html += `
      <tr>
        <td>${p}</td>
        <td>${personMap[p]}</td>
        <td>${percent}%</td>
      </tr>
    `;
  }

  html += "</table>";

  document.getElementById("personStats").innerHTML = html;
}

render();