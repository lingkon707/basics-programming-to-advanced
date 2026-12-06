// 17_calculateMortgagePayment.js

function monthlyPayment(principal, annualRate, years) {
    var rate = annualRate / 1200;
    var months = years * 12;
    return principal * rate / (1 - Math.pow(1 + rate, -months));
}

console.log(monthlyPayment(320000, 6.5, 30).toFixed(2));