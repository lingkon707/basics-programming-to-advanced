// 04_filterCargo.js

var cargoItems = [
  { name: "Electronics", weight: 120, status: "Cleared" },
  { name: "Machinery", weight: 450, status: "Pending" },
  { name: "Textiles", weight: 300, status: "Cleared" },
  { name: "Chemicals", weight: 200, status: "Inspection" }
];

// Identify cargo awaiting customs clearance
function filterPendingCargo(data) {
  return data.filter(function(cargo) {
    return cargo.status !== "Cleared";
  });
}

var result = filterPendingCargo(cargoItems);
console.log(result);