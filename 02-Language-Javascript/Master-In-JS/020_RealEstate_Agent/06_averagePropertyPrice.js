// 06_averagePropertyPrice.js

var prices = [250000, 350000, 450000];
function getTotal(total, price) {
    return total + price;
}

var average = prices.reduce(getTotal, 0) / prices.length;

console.log("Average Price: $" + average);