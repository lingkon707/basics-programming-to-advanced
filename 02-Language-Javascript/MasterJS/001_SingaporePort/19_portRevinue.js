// 19_analyzePortRevenue.js
var revenueRecords = [
  { service: "Berthing", revenue: 850000 },
  { service: "Cargo Handling", revenue: 1250000 },
  { service: "Storage", revenue: 450000 },
  { service: "Pilotage", revenue: 350000 }
];

// Calculate revenue contribution by service
function analyzeRevenue(data) {
  var totalRevenue = data.reduce(function(total, item) {
    return total + item.revenue;
  }, 0);

  return data.map(function(item) {
    return {
      service: item.service,
      revenue: item.revenue,
      percentage: item.revenue / totalRevenue * 100
    };
  });
}

var result = analyzeRevenue(revenueRecords);
console.log(result);