// 17_analyzeVesselTurnaround.js

var vesselRecords = [
  { name: "Ever Ace", arrival: 4, departure: 16 },
  { name: "Ocean Crown", arrival: 6, departure: 20 },
  { name: "Pacific Star", arrival: 8, departure: 18 },
  { name: "Maersk Edirne", arrival: 10, departure: 15 }
];

// Identify the vessel with the longest turnaround

function analyzeTurnaround(data) {
  return data.reduce(function(slowest, vessel) {
    return vessel.departure - vessel.arrival > slowest.departure - slowest.arrival ? vessel : slowest;
  });
}

var result = analyzeTurnaround(vesselRecords);
console.log(result);