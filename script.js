
// PocketPilot JavaScript

// Store all transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions") || "[]"
);

// Add a new transaction
function addTransaction() {

    let description = document.getElementById("description").value;

    let amount = Number(document.getElementById("amount").value);

    let type = document.getElementById("type").value;

    if (description.trim() === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount!");
        return;
    }

    let transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    saveTransactions();

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    updateDashboard();
}

// Save transactions in browser
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Delete a transaction
function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();

    updateDashboard();
}

// Update dashboard
function updateDashboard() {

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

    });

    document.getElementById("balance").innerText =
        "₹" + (income - expense).toFixed(2);

    document.getElementById("income").innerText =
        "₹" + income.toFixed(2);

    document.getElementById("expense").innerText =
        "₹" + expense.toFixed(2);

    let list = document.getElementById("transactionList");

    list.innerHTML = "";

    if (transactions.length === 0) {
        list.innerHTML = "<li>No transactions yet</li>";
        return;
    }

    transactions.forEach(transaction => {

        let li = document.createElement("li");

        let name = document.createElement("span");
        name.textContent = transaction.description;

        let details = document.createElement("span");
        details.textContent =
            (transaction.type === "income" ? "+" : "-") +
            "₹" + transaction.amount.toFixed(2);

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "X";
        deleteButton.className = "delete";

        deleteButton.onclick = function() {
            deleteTransaction(transaction.id);
        };

        li.append(name, details, deleteButton);

        list.appendChild(li);

    });
}

// Display saved transactions when website opens
updateDashboard();
