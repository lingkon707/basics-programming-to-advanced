// 05_updateMedicineStock.js

var stock = [{name:"Napa",qty:100},{name:"Ace",qty:80}];

function addPurchase(item) {
    return {name:item.name,qty:item.qty + 50};
}

console.log(stock.map(addPurchase));