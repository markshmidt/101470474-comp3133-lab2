const { expect } = require("chai");
const { add, sub, mul, div } = require("../calculator");

function logResult(op, inputA, inputB, expected, actual) {
  const passed = expected === actual;
  if (passed) {
    console.log(`${op}(${inputA}, ${inputB}) expected ${expected} PASS`);
  } else {
    console.log(`${op}(${inputA}, ${inputB}) expected ${expected} FAIL (actual ${actual})`);
  }
}

describe("Calculator Tests (PASS + FAIL cases)", () => {
  // ---------------- ADD ----------------
  it("add(5, 2) expected 7 PASS", () => {
    const actual = add(5, 2);
    logResult("add", 5, 2, 7, actual);
    expect(actual).to.equal(7); 
  });

  it("add(5, 2) expected 8 FAIL", () => {
    const actual = add(5, 2);
    logResult("add", 5, 2, 8, actual);
    expect(actual).to.equal(8); 
  });

  // ---------------- SUB ----------------
  it("sub(5, 2) expected 3 PASS", () => {
    const actual = sub(5, 2);
    logResult("sub", 5, 2, 3, actual);
    expect(actual).to.equal(3); 
  });

  it("sub(5, 2) expected 5 FAIL", () => {
    const actual = sub(5, 2);
    logResult("sub", 5, 2, 5, actual);
    expect(actual).to.equal(5);
  });

  // ---------------- MUL ----------------
  it("mul(5, 2) expected 10 PASS", () => {
    const actual = mul(5, 2);
    logResult("mul", 5, 2, 10, actual);
    expect(actual).to.equal(10);
  });

  it("mul(5, 2) expected 12 FAIL", () => {
    const actual = mul(5, 2);
    logResult("mul", 5, 2, 12, actual);
    expect(actual).to.equal(12); 
  });

  // ---------------- DIV ----------------
  it("div(10, 2) expected 5 PASS", () => {
    const actual = div(10, 2);
    logResult("div", 10, 2, 5, actual);
    expect(actual).to.equal(5);
  });

  it("div(10, 2) expected 2 FAIL", () => {
    const actual = div(10, 2);
    logResult("div", 10, 2, 2, actual);
    expect(actual).to.equal(2); 
  });
});
