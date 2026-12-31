// detectOverdueVessels.js
var vessels = [
  { name: "Ever Ace", arrival: 8, departure: 14 },
  { name: "Ocean Crown", arrival: 10, departure: 19 },
  { name: "Pacific Star", arrival: 12, departure: 16 },
  { name: "Maersk Edirne", arrival: 7, departure: 13 }
];

// Find vessels exceeding the allowed stay
function detectOverdue(data, currentHour) {
  return data.filter(function(vessel) {
    return currentHour - vessel.arrival > 24 && vessel.departure === null;
  });
}

var result = detectOverdue(vessels, 36);
console.log(result);