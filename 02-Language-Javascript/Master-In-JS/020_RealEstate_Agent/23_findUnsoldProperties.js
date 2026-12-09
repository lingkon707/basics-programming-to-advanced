// 23_findUnsoldProperties.js

var listings = [
    {name: "Lake House", sold: false},
    {name: "City Apartment", sold: true}
];

function isUnsold(property) {
    return !property.sold;
}

console.log(listings.filter(isUnsold));