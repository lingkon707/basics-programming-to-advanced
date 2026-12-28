// Registered vessels and arrival status
var vessels = [
  { name: "Ever Glory", status: "Arrived", delay: 0 },
  { name: "Ocean Star", status: "Expected", delay: 2 },
  { name: "Pacific Queen", status: "Arrived", delay: 1 }
];

// Filter vessels that have arrived
var arrivedVessels = vessels.filter(function(vessel) {
  return vessel.status === "Arrived";
});

// Display arrived vessels
console.log(arrivedVessels);