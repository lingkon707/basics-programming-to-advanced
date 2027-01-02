// 18_generatePortEfficiencyReport.js

var operations = [
  { terminal: "A", target: 5000, actual: 4800 },
  { terminal: "B", target: 6000, actual: 6300 },
  { terminal: "C", target: 4500, actual: 4200 },
  { terminal: "D", target: 5500, actual: 5700 }
];

// Calculate terminal performance against targets
function generateEfficiencyReport(data) {
  return data.map(function(operation) {
    return {
      terminal: operation.terminal,
      achievement: operation.actual / operation.target * 100,
      difference: operation.actual - operation.target
    };
  });
}

var result = generateEfficiencyReport(operations);
console.log(result);