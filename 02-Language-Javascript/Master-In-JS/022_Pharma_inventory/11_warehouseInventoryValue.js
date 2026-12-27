// 11_warehouseInventoryValue.js

var stock = [{qty:500,cost:2},{qty:300,cost:4},{qty:200,cost:5}];

function calculateValue(total, item) {
    return total + item.qty * item.cost;
}

console.log("Inventory Value: " + stock.reduce(calculateValue, 0));