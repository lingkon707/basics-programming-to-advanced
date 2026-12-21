// 01_dailyStockRecords.js

var stock = [{name:"Napa",qty:500},{name:"Seclo",qty:300},{name:"Ace",qty:250}];

function showStock(item) {
    return item.name + ": " + item.qty + " units";
}

console.log(stock.map(showStock));