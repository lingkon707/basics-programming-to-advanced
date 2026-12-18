// 19_findPendingInspections.js

var inspections = [{id: 301, status: "complete"}, {id: 302, status: "pending"}, {id: 303, status: "pending"}];

function hasPending(item) {
    return item.status === "pending";
}

console.log(inspections.filter(hasPending));