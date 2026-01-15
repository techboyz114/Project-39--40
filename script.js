let income = 0;
let expense = 0;
let credit = 0;
let debit = 0;

document.getElementById("add-entry").addEventListener("click", function () {
    const name = document.getElementById("entry-name").value;
    const amount = parseFloat(document.getElementById("entry-amount").value);
    const type = document.getElementById("entry-type").value;

    if (name && !isNaN(amount)) {
        const li = document.createElement("li");
        li.innerHTML = `${name} - ₹${amount} (${type}) <button class="delete">X</button>`;
        document.getElementById("entry-list").appendChild(li);

        if (type === "income") {
            income += amount;
            credit += amount;   // income also counts as credit
        } else {
            expense += amount;
            debit += amount;    // expense also counts as debit
        }

        updateSummary();

        li.querySelector(".delete").addEventListener("click", function () {
            li.remove();
            if (type === "income") {
                income -= amount;
                credit -= amount;
            } else {
                expense -= amount;
                debit -= amount;
            }
            updateSummary();
        });

        document.getElementById("entry-name").value = "";
        document.getElementById("entry-amount").value = "";
    }
});

function updateSummary() {
    document.getElementById("income-total").textContent = `Income: ₹${income.toFixed(2)}`;
    document.getElementById("expense-total").textContent = `Expense: ₹${expense.toFixed(2)}`;
    document.getElementById("balance-total").textContent = `Balance: ₹${(income - expense).toFixed(2)}`;

    document.getElementById("credit-total").textContent = `Credit: ₹${credit.toFixed(2)}`;
    document.getElementById("debit-total").textContent = `Debit: ₹${debit.toFixed(2)}`;
}
