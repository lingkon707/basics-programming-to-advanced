// 05_calculatePersonnelSalaries.js

var salaries = [3500, 4200, 3900, 4500];

function calculateTotal(total, salary) {
    return total + salary;
}

console.log("Payroll: $" + salaries.reduce(calculateTotal, 0));