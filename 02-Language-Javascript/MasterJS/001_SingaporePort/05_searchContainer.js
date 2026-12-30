// 05_searchContainer.js

var containers = [
  { id: "SGHU1001", size: 20, location: "Terminal A" },
  { id: "SGHU1002", size: 40, location: "Terminal B" },
  { id: "SGHU1003", size: 40, location: "Terminal C" }
];

// Locate a container by identification number

function searchContainer(data, containerId) {
  return data.find(function(container) {
    return container.id === containerId;
  });
}

var result = searchContainer(containers, "SGHU1002");
console.log(result);