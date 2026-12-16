// 13_calculateAirportOperations.js
var operations = [{flights: 45}, {flights: 52}, {flights: 48}];
function totalFlights(total, item) {
    return total + item.flights;
}
console.log("Total Flights:", operations.reduce(totalFlights, 0));