// 12_findIncompleteApplications.js

var applications = [{id: 101, complete: true}, {id: 102, complete: false}, {id: 103, complete: false}];

function isIncomplete(application) {
    return !application.complete;
}

console.log(applications.filter(isIncomplete));