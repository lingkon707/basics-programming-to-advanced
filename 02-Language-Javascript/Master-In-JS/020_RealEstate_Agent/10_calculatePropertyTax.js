// 10_calculatePropertyTax.js

function calculateTax(value, rate) {
    return value * rate / 100;
}

var properties = [300000, 400000, 500000];

var taxes = properties.map(function(value) {
    return calculateTax(value, 1.5);
});

console.log(taxes);