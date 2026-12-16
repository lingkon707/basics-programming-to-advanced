// 15_calculateSecurityBudget.js


var departments = [{name: "Airport", budget: 500000}, {name: "Border", budget: 750000}, {name: "Administration", budget: 250000}];
function addBudget(total, department) {
    return total + department.budget;
}
console.log("National Budget: $" + departments.reduce(addBudget, 0));