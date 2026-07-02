const { add, multiply } = require("./app");

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`✅ PASS: ${message}`);
    passed++;
  } else {
    console.log(`❌ FAIL: ${message}`);
    failed++;
  }
}

assert(add(2, 3) === 5, "2 + 3 should equal 5");
assert(add(-1, 1) === 0, "-1 + 1 should equal 0");
assert(multiply(3, 4) === 12, "3 * 4 should equal 12");
assert(multiply(0, 100) === 0, "0 * 100 should equal 0");

console.log(`\nResults: ${passed} passed, ${failed} failed`);

if (failed > 0) process.exit(1);