// 03_totalDailyRevenue.js

var sales = [{qty:50,price:2},{qty:30,price:3},{qty:40,price:4}];

function addRevenue(total, item) {
    return total + item.qty * item.price;
}

console.log("Revenue: " + sales.reduce(addRevenue, 0));