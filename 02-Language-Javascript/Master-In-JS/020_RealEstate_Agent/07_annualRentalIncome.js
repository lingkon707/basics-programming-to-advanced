// 07_annualRentalIncome.js

function calculateAnnualRent(monthlyRent) {
    return monthlyRent * 12;
}

var rent = [1800, 2200, 2500];
var annual = rent.map(calculateAnnualRent);

console.log(annual);