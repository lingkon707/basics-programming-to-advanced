// 03_compareBerths.js
var berths = [
  { name: "Berth 01", capacity: 18000, occupied: 12000 },
  { name: "Berth 02", capacity: 22000, occupied: 19000 },
  { name: "Berth 03", capacity: 15000, occupied: 7000 }
];

// Find berth with maximum available capacity
function compareBerths(data) {
  return data.reduce(function(best, berth) {
    return berth.capacity - berth.occupied > best.capacity - best.occupied ? berth : best;
  });
}

var result = compareBerths(berths);
console.log(result);