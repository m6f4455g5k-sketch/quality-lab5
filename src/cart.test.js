import { describe, it, expect } from "vitest";
import { calculateTotal, applyDiscount, formatCurrency } from "./cart.js";

describe("calculateTotal", () => {
  it("should return 0 for empty array", () => {
    expect(calculateTotal([])).toBe(0);
  });

  it("should sum prices correctly", () => {
    const items = [
      { price: 100, quantity: 2 },
      { price: 50, quantity: 1 },
    ];
    expect(calculateTotal(items)).toBe(250);
  });

  it("should throw error for non-array", () => {
    expect(() => calculateTotal("invalid")).toThrow("Items must be an array");
  });

  it("should throw error for negative price", () => {
    const items = [{ price: -10 }];
    expect(() => calculateTotal(items)).toThrow("Invalid price");
  });
  it("should use quantity 1 by default", () => {
    expect(calculateTotal([{ price: 10 }])).toBe(10);
  });

  it("should throw error for non-number price", () => {
    expect(() => calculateTotal([{ price: "5" }])).toThrow("Invalid price");
  });
});

describe("applyDiscount", () => {
  it("should apply 10% discount", () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });

  it("should throw error for discount > 100", () => {
    expect(() => applyDiscount(100, 150)).toThrow(
      "Discount must be between 0 and 100",
    );
  });
  it("should throw error for negative discount", () => {
    expect(() => applyDiscount(100, -5)).toThrow(
      "Discount must be between 0 and 100",
    );
  });
});

describe("formatCurrency", () => {
  it("should format positive USD amount with thousands separator", () => {
    expect(formatCurrency(1234.5, "USD")).toBe("$1,234.50");
  });

  it("should format zero correctly", () => {
    expect(formatCurrency(0, "USD")).toBe("$0.00");
  });

  it("should format negative amount with minus before symbol", () => {
    expect(formatCurrency(-100, "USD")).toBe("-$100.00");
  });

  it("should format EUR currency with euro symbol", () => {
    expect(formatCurrency(99.99, "EUR")).toBe("€99.99");
  });

  it("should default to USD when currency is not provided", () => {
    expect(formatCurrency(50)).toBe("$50.00");
  });

  it("should throw error for non-number amount", () => {
    expect(() => formatCurrency("abc", "USD")).toThrow(
      "Amount must be a valid number",
    );
  });
});
