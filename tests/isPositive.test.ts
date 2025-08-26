
import { describe, it, expect } from "vitest";
import { isPositive } from "../src/isPositive";

describe("isPositive function", () => {
  it("should return true for positive numbers", () => {
    expect(isPositive(5)).toBe(true);
  });

  it("should return false for zero", () => {
    expect(isPositive(0)).toBe(false);
  });

  it("should return false for negative numbers", () => {
    expect(isPositive(-3)).toBe(false);
  });
});
