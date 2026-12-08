// 21_agentSalesTotal.js

var sales = [{agent: "John", amount: 300000}, {agent: "John", amount: 250000}];

function getAgentTotal(data, name) {
    return data.filter(function(s) {
        return s.agent === name;
    }).reduce(function(total, s) { return total + s.amount; }, 0);
}

console.log(getAgentTotal(sales, "John"));