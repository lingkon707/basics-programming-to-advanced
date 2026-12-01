// 01_calculateAgentCommission.js

function calculateCommission(price, rate) {
    return price * rate / 100;
}

var commission = calculateCommission(450000, 5);

console.log("Agent Commission: $" + commission);