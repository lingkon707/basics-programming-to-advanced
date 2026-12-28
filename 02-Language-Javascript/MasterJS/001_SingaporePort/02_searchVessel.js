// 02_searchVessel.js
var vessels = [
  { name: "Ever Ace", imo: "9893890", status: "Docked" },
  { name: "Maersk Edirne", imo: "9434928", status: "Departed" },
  { name: "Ocean Crown", imo: "9123456", status: "Anchored" }
];

// Search vessel by IMO number
function searchVessel(data, imoNumber) {
  return data.find(function(vessel) {
    return vessel.imo === imoNumber;
  });
}

var result = searchVessel(vessels, "9434928");
console.log(result);