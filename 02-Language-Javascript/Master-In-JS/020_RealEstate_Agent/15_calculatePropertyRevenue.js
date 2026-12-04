// 15_calculatePropertyRevenue.js

function calculateRevenue(properties) {
    return properties.reduce(function(total, item) {
        return total + item.price * item.commission / 100;
    }, 0);
}

var revenue = calculateRevenue([{price: 400000, commission: 5}, {price: 300000, commission: 4}]);

console.log("Revenue: $" + revenue);