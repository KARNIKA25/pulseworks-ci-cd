const calculator = require("../src/calculator");

describe("calculator", () => {
  test("adds two numbers", () => {
    expect(calculator(2, 3, "add")).toBe(5);
  });

  test("subtracts two numbers", () => {
    expect(calculator(5, 3, "subtract")).toBe(2);
  });

  test("multiplies two numbers", () => {
    expect(calculator(2, 3, "multiply")).toBe(6);
  });

  test("divides two numbers", () => {
    expect(calculator(6, 3, "divide")).toBe(2);
  });

  test("throws when dividing by zero", () => {
    expect(() => calculator(6, 0, "divide")).toThrow(
      "Cannot divide by zero"
    );
  });

  test("throws for an unsupported operation", () => {
    expect(() => calculator(2, 3, "modulo")).toThrow(
      "Invalid operation"
    );
  });
});