// 01_validatePassportRecords.js

function validatePassport(record) {
    return record.number && record.expiry && record.status === "valid";
}

var passport = {number: "US12345", expiry: "2029-10-20", status: "valid"};

console.log("Passport Valid:", validatePassport(passport));