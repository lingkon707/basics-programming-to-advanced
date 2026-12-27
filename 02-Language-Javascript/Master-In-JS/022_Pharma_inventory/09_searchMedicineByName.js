// 09_searchMedicineByName.js

var medicines = [{name:"Napa",price:2},{name:"Ace",price:3},{name:"Seclo",price:5}];

function searchMedicine(item) {
    return item.name.toLowerCase() === "napa";
}

console.log(medicines.filter(searchMedicine));