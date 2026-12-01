// 05_calculateTotalPropertyValue.js

var prices = [250000, 350000, 450000];

function addPrices(total, price) {
    return total + price;
}

var total = prices.reduce(addPrices, 0);

console.log("Portfolio: $" + total);