// 07_analyzeContainerStatus.js

var containers = [
  { id: "C101", status: "Loaded" },
  { id: "C102", status: "Pending" },
  { id: "C103", status: "Loaded" }
];

var loadedCount = containers.filter(function(container) {
  return container.status === "Loaded";
}).length;

console.log(loadedCount);