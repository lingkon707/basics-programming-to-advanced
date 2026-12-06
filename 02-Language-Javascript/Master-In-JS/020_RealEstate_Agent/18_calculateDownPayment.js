// 18_calculateDownPayment.js

function calculateDownPayment(price, percentage) {
    return price * percentage / 100;
}

var downPayment = calculateDownPayment(400000, 20);

console.log("Down Payment: $" + downPayment);