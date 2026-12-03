// 09_searchPropertiesByBudget.js

var prices = [200000, 350000, 450000, 600000];

function withinBudget(price) {
    return price <= 400000;
}

var results = prices.filter(withinBudget);

console.log(results);