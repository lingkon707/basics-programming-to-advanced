// 21_validateEquipmentInventory.js

var equipment = [{name: "Scanner", quantity: 12}, {name: "Radio", quantity: 25}, {name: "Computer", quantity: 8}];

function hasStock(item) {
    return item.quantity > 0;
}

console.log("All Available:", equipment.every(hasStock));