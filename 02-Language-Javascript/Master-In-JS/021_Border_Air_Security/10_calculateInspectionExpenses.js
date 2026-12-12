// 10_calculateInspectionExpenses.js

var expenses = [1200, 1800, 950, 1500];

function addExpenses(total, amount) {
    return total + amount;
}

console.log("Total Expenses: $" + expenses.reduce(addExpenses, 0));