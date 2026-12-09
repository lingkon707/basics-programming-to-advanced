// 24_checkSalesTarget.js

function checkTarget(sales, target) {
    var total = sales.reduce(function(a, b) {
        return a + b;
    }, 0);
    return total >= target;
}

console.log(checkTarget([200000, 150000, 250000], 500000));