// 23_searchAdministrativeRecords.js

var records = [{id: 101, type: "passport"}, {id: 102, type: "visa"}, {id: 103, type: "passport"}];

function findPassports(record) {
    return record.type === "passport";
}

console.log(records.filter(findPassports));