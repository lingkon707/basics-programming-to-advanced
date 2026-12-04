// 14_filterPropertiesByCity.js

var properties = [
    { city: "Austin", price: 350000 },
    { city: "Dallas", price: 450000 },
    { city: "Austin", price: 500000 }
];

function isAustin(property) {
    return property.city === "Austin";
}

console.log(properties.filter(isAustin));