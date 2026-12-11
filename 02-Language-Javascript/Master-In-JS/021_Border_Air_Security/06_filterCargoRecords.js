// 06_filterCargoRecords.js

var cargo = [{id: 201, status: "cleared"}, {id: 202, status: "pending"}, {id: 203, status: "cleared"}];

function isPending(item) {
    return item.status === "pending";
}

console.log(cargo.filter(isPending));