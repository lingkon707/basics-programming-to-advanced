// 13_findHighestPropertyPrice.js

var prices = [350000, 750000, 450000, 600000];

function findHighest(a, b) {
    return Math.max(a, b);
}
var highest = prices.reduce(findHighest);

console.log("Highest: $" + highest);