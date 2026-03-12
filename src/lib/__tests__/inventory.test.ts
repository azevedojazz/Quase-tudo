import { describe, expect, it } from "vitest";

import {
  calculateNextStock,
  describeMovement,
  getStockStatus,
} from "@/lib/inventory";

describe("inventory helpers", () => {
  it("calculates stock increases and decreases", () => {
    expect(calculateNextStock(5, "in", 3)).toBe(8);
    expect(calculateNextStock(5, "out", 2)).toBe(3);
  });

  it("treats adjustment as the new absolute stock", () => {
    expect(calculateNextStock(10, "adjustment", 4)).toBe(4);
  });

  it("classifies stock health correctly", () => {
    expect(getStockStatus(0, 2)).toBe("empty");
    expect(getStockStatus(2, 2)).toBe("low");
    expect(getStockStatus(5, 2)).toBe("healthy");
  });

  it("describes adjustment movements with resulting stock", () => {
    expect(describeMovement("adjustment", 4, 4)).toContain("4");
  });
});
