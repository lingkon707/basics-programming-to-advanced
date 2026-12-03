// 11_calculateAgentEarnings.js

function calculateEarnings(sales) {
    return sales.reduce(function(total, sale) {
        return total + sale * 0.05;
    }, 0);
}

var earnings = calculateEarnings([300000, 400000, 250000]);

console.log("Earnings: $" + earnings);