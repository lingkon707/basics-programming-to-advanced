// 15_generateCargoDashboard.js

var cargo = [
  { type: "Import", containers: 4500 },
  { type: "Export", containers: 3800 },
  { type: "Transshipment", containers: 6200 },
  { type: "Import", containers: 2100 }
];

// Generate cargo category dashboard metrics

function generateDashboard(data) {
  var dashboard = { total: 0, categories: {} };

  data.forEach(function(item) {
    dashboard.total += item.containers;
    dashboard.categories[item.type] = (dashboard.categories[item.type] || 0) + item.containers;
  });

  return dashboard;
}

var result = generateDashboard(cargo);
console.log(result);