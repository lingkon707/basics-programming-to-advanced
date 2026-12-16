// 14_filterApprovedApplications.js
var applications = [{id: 101, status: "approved"}, {id: 102, status: "pending"}, {id: 103, status: "approved"}];
function isApproved(item) {
    return item.status === "approved";
}
console.log(applications.filter(isApproved));