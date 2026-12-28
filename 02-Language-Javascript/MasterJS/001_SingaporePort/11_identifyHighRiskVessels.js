// 11_identifyHighRiskVessels.js

var vessels = [
  { name: "MV Pacific", risk: 35 },
  { name: "MV Ocean", risk: 85 },
  { name: "MV Atlantic", risk: 65 }
];

var highRiskVessels = vessels.filter(function(vessel) {
  return vessel.risk >= 70;
});

console.log(highRiskVessels);