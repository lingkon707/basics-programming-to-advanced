// 17_calculateDocumentProcessingFees.js


function calculateFees(documents, fee) {
    return documents.length * fee;
}


var applications = ["A101", "A102", "A103", "A104"];


console.log("Processing Fees: $" + calculateFees(applications, 25));