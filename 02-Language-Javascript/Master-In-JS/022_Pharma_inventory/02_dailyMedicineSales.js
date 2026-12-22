// 02_dailyMedicineSales.js

var sales = [{name:"Napa",qty:50,price:2},{name:"Ace",qty:30,price:3}];

function calculateSale(item) {
    return item.qty * item.price;
}

console.log(sales.map(calculateSale));