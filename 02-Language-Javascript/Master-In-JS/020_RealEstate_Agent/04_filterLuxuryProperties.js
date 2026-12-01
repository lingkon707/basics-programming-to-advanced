// 04_filterLuxuryProperties.js

var prices = [250000, 450000, 750000, 300000];

function isLuxury(price) {
    return price >= 500000;
}

var luxury = prices.filter(isLuxury);

console.log(luxury);