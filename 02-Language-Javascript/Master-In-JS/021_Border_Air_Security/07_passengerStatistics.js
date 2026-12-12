// 07_passengerStatistics.js

var passengers = [1200, 1500, 1800, 1400, 1600];

function addPassengers(total, count) {
    return total + count;
}

console.log("Total Passengers:", passengers.reduce(addPassengers, 0));