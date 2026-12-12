// 09_securityDepartmentReport.js

function generateReport(data) {
    return data.map(function(item) {
        return item.department + ": " + item.employees + " personnel";
    });
}

console.log(generateReport([{department: "Airport", employees: 250}, {department: "Border", employees: 400}]));