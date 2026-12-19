// 22_calculateDepartmentPerformance.js


var departments = [{name: "Airport", score: 85}, {name: "Border", score: 92}, {name: "Admin", score: 78}];


function calculateAverage(total, item) {
    return total + item.score;
}


console.log("Average Score:", departments.reduce(calculateAverage, 0) / departments.length);