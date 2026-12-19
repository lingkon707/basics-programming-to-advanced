// 20_passengerProcessingStatistics.js

var records = [{processed: 450}, {processed: 520}, {processed: 380}];

function addRecords(total, item) {
    return total + item.processed;
}

console.log("Processed:", records.reduce(addRecords, 0));