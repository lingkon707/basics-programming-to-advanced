// 08_rankTerminals.js

var terminals = [
  { name: "Terminal A", containers: 8500 },
  { name: "Terminal B", containers: 12000 },
  { name: "Terminal C", containers: 9700 },
  { name: "Terminal D", containers: 7200 }
];

// Rank terminals by container handling volume
function rankTerminals(data) {
  return data.slice().sort(function(a, b) {
    return b.containers - a.containers;
  });
}

var result = rankTerminals(terminals);
console.log(result);