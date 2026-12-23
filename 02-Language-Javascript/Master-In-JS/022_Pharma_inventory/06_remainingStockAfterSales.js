// 06_remainingStockAfterSales.js

var stock = [{name:"Napa",qty:500,sold:80},{name:"Ace",qty:300,sold:45}];

function calculateRemaining(item) {
    return {name:item.name,remaining:item.qty - item.sold};
}

console.log(stock.map(calculateRemaining));