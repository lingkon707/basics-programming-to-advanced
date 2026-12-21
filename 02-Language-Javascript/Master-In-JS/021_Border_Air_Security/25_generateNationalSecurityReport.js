// 25_generateNationalSecurityReport.js

function generateReport(data) {
    return data.reduce(function(report, item) {
        report[item.department] = {staff: item.staff, budget: item.budget};
        return report;
    }, {});
}

console.log(generateReport([{department: "Airport", staff: 250, budget: 500000}, {department: "Border", staff: 450, budget: 750000}]));