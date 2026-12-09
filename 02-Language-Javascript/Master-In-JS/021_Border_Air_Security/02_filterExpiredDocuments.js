// 02_filterExpiredDocuments.js

var documents = [{id: 101, valid: true}, {id: 102, valid: false}, {id: 103, valid: true}];

function isExpired(document) {
    return !document.valid;
}

console.log(documents.filter(isExpired));