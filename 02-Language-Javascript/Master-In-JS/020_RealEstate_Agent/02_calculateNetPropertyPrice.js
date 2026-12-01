// 02_calculateNetPropertyPrice.js

function calculateNetPrice(price, discount, fee) {
    return price - discount + fee;
}

var result = calculateNetPrice(500000, 20000, 5000);

console.log("Net Price: $" + result);