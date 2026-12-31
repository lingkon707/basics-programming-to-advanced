// 14_analyzeContainerDwellTime.js
var containers = [
  { id: "SG001", arrival: 2, departure: 5 },
  { id: "SG002", arrival: 3, departure: 9 },
  { id: "SG003", arrival: 4, departure: 12 },
  { id: "SG004", arrival: 6, departure: 8 }
];

// Calculate average container dwell time
function analyzeDwellTime(data) {
  var totalHours = data.reduce(function(total, container) {
    return total + container.departure - container.arrival;
  }, 0);

  return totalHours / data.length;
}

var result = analyzeDwellTime(containers);
console.log(result.toFixed(2) + " hours");