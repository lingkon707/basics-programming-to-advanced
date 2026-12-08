// 19_remainingMortgage.js
function remainingBalance(principal, payment) {
    return principal - payment;
}
var balance = remainingBalance(320000, 45000);
console.log("Remaining: $" + balance);