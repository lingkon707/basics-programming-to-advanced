// 03_calculateMultipleCommissions.js

function commission(price) {
    return price * 0.05;
}

var sales = [250000, 350000, 450000];

var results = sales.map(commission);

console.log(results);