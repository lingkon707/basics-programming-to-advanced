// 07_findExpiredMedicines.js

var medicines = [{name:"Napa",expired:true},{name:"Ace",expired:false},{name:"Seclo",expired:true}];

function isExpired(item) {
    return item.expired;
}

console.log(medicines.filter(isExpired));