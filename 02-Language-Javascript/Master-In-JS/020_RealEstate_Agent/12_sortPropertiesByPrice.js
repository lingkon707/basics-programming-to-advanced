// 12_sortPropertiesByPrice.js

var prices = [450000, 200000, 600000, 350000];

function sortPrices(a, b) {
    return a - b;
}

var sorted = prices.slice().sort(sortPrices);

console.log(sorted);