// 03_countImmigrationApplications.js

var applications = ["approved", "pending", "approved", "rejected", "pending"];

function countPending(total, status) {
    return total + (status === "pending" ? 1 : 0);
}

console.log("Pending:", applications.reduce(countPending, 0));