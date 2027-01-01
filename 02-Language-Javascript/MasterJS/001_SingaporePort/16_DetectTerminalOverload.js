// 16_detectTerminalOverload.js

var terminals = [
  { name: "Terminal A", capacity: 10000, current: 9500 },
  { name: "Terminal B", capacity: 12000, current: 8500 },
  { name: "Terminal C", capacity: 8000, current: 7900 },
  { name: "Terminal D", capacity: 15000, current: 11000 }
];

// Detect terminals operating above 90 percent capacity

function detectOverload(data) {
  return data.filter(function(terminal) {
    return terminal.current / terminal.capacity >= 0.9;
  });
}

var result = detectOverload(terminals);
console.log(result);