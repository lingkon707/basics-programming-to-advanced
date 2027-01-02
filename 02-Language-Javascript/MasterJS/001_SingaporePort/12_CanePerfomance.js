// 12_analyzeCranePerformance.js
var cranes = [
  { name: "Crane A", handled: 450, hours: 10 },
  { name: "Crane B", handled: 520, hours: 12 },
  { name: "Crane C", handled: 380, hours: 8 },
  { name: "Crane D", handled: 600, hours: 15 }
];

// Calculate crane handling efficiency
function analyzeCranes(data) {
  return data.map(function(crane) {
    return {
      name: crane.name,
      hourlyRate: crane.handled / crane.hours
    };
  });
}

var result = analyzeCranes(cranes);
console.log(result);