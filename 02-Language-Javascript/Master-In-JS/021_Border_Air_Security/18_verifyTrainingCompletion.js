// 18_verifyTrainingCompletion.js


var personnel = [{name: "John", trained: true}, {name: "David", trained: true}, {name: "Mike", trained: false}];
function completedTraining(person) {
    return person.trained;
}


console.log("All Trained:", personnel.every(completedTraining));