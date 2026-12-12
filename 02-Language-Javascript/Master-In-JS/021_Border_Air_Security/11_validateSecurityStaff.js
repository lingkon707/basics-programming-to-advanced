// 11_validateSecurityStaff.js

function validateStaff(person) {
    return person.id > 0 && person.training === true && person.active === true;
}

var staff = {id: 501, training: true, active: true};

console.log("Valid Staff:", validateStaff(staff));