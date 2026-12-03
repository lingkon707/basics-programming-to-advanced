// 08_findAvailableProperties.js

var properties = [
    { name: "Austin House", available: true },
    { name: "Dallas Villa", available: false }
];

function isAvailable(property) {
    return property.available;
}

console.log(properties.filter(isAvailable));