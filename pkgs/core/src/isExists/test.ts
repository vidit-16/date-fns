import { describe, expect, it } from "vitest";
import { isExists } from "./index.ts";

describe("isValid", () => {
  it("returns true if the given date is valid", () => {
    const result = isExists(2018, 0, 31);
    expect(result).toBe(true);
  });

  it("returns false if the given date is invalid", () => {
    const result = isExists(2018, 1 /* Feb */, 31);
    expect(result).toBe(false);
  });

  it("returns false for a fractional year", () => {
    const result = isExists(2018.5, 0, 31);
    expect(result).toBe(false);
  });

  it("returns false for a fractional month", () => {
    const result = isExists(2018, 1.5, 15);
    expect(result).toBe(false);
  });

  it("returns false for a fractional day", () => {
    const result = isExists(2018, 1, 15.5);
    expect(result).toBe(false);
  });
});
