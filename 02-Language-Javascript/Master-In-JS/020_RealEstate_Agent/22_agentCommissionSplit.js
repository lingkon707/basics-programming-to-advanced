// 22_agentCommissionSplit.js

function calculateSplit(price, rate, agentShare) {
    var commission = price * rate / 100;
    return commission * agentShare / 100;
}

var earnings = calculateSplit(500000, 5, 60);

console.log("Agent Share: $" + earnings);