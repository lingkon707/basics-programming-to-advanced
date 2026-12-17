// 16_findHighestPersonnelAllocation.js


var departments = [{name: "Airport", staff: 250}, {name: "Border", staff: 450}, {name: "Admin", staff: 150}];
function compareStaff(a, b) {
    return a.staff > b.staff ? a : b;
}


console.log(departments.reduce(compareStaff));