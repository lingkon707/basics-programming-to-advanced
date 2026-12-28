var containers = [
  { id: "SG1001", owner: "Maersk", weight: 18000 },
  { id: "SG1002", owner: "CMA CGM", weight: 22000 },
  { id: "SG1003", owner: "MSC", weight: 19500 }
];

// Find a specific container
var targetContainer = containers.find(function(container) {
  return container.id === "SG1002";
});


console.log(targetContainer);