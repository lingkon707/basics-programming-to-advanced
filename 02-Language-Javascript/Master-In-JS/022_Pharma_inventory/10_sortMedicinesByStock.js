// 10_sortMedicinesByStock.js

var medicines = [{name:"Napa",qty:500},{name:"Ace",qty:100},{name:"Seclo",qty:300}];

function sortStock(a, b) {
    return a.qty - b.qty;
}

console.log(medicines.slice().sort(sortStock));