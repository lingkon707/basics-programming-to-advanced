// 04_findLowStockMedicines.js

var stock = [{name:"Napa",qty:100},{name:"Ace",qty:15},{name:"Seclo",qty:8}];

function isLowStock(item) {
    return item.qty < 50;
}

console.log(stock.filter(isLowStock));