// 08_sortImmigrationApplications.js

var applications = [{id: 101, priority: 3}, {id: 102, priority: 1}, {id: 103, priority: 2}];

function sortPriority(a, b) {
    return a.priority - b.priority;
}

console.log(applications.slice().sort(sortPriority));