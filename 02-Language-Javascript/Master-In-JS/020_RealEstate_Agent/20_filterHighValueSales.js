// 20_filterHighValueSales.js

var sales = [250000, 550000, 700000, 350000];

function isHighValue(price) {
    return price >= 500000;
}

console.log(sales.filter(isHighValue));