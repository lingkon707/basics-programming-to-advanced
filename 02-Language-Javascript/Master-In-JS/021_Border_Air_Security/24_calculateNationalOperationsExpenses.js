// 24_calculateNationalOperationsExpenses.js


function calculateExpenses(data) {
    return data.reduce(function(total, item) {
        return total + item.transport + item.staff + item.maintenance;
    }, 0);
}


console.log(calculateExpenses([{transport: 5000, staff: 10000, maintenance: 2000}, {transport: 4000, staff: 8000, maintenance: 3000}]));