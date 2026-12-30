// 06_analyzePortTraffic.js

var monthlyTraffic = [
  { month: "January", ships: 120 },
  { month: "February", ships: 145 },
  { month: "March", ships: 160 },
  { month: "April", ships: 135 }
];

// Calculate total vessel movements

function analyzeTraffic(data) {
  return data.reduce(function(total, record) {
    return total + record.ships;
  }, 0);
}

var result = analyzeTraffic(monthlyTraffic);
console.log(result);