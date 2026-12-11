// 04_filterAirportStaff.js

var staff = [{name: "John", active: true}, {name: "David", active: false}, {name: "Robert", active: true}];

function isActive(person) {
    return person.active;
}

console.log(staff.filter(isActive));