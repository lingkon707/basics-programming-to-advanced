// 16_validatePropertyPrice.js

function validatePrice(price) {
    return typeof price === "number" && isFinite(price) && price > 0;
}

var price = 350000;

console.log("Valid Price: " + validatePrice(price));