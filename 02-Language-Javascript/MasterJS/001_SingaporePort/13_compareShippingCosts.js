// 13_compareShippingCosts.js
var shippingRoutes = [
  { route: "Singapore-Dhaka", cost: 1200 },
  { route: "Singapore-Chittagong", cost: 950 },
  { route: "Singapore-Kolkata", cost: 850 },
  { route: "Singapore-Colombo", cost: 1050 }
];

// Identify the cheapest shipping route
function findCheapestRoute(data) {
  return data.reduce(function(best, route) {
    return route.cost < best.cost ? route : best;
  });
}

var result = findCheapestRoute(shippingRoutes);
console.log(result);