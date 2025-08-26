
import { describe, it, expect } from "vitest";
import { sum } from "../src/sum";

describe("sum function", () => {
  it("should return 5 when adding 2 + 3", () => {
    expect(sum(2, 3)).toBe(5);
  });

  it("should return -1 when adding -2 + 1", () => {
    expect(sum(-2, 1)).toBe(-1);
  });
});
