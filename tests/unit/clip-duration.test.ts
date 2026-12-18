import { describe, it, expect } from "vitest";
import { calculateClipDuration } from "@/lib/clips/duration";

describe("calculateClipDuration", () => {
  it("returns end minus start for a valid clip", () => {
    expect(calculateClipDuration(10, 30)).toBe(20);
  });

  it("returns the full duration when start is zero", () => {
    expect(calculateClipDuration(0, 60)).toBe(60);
  });

  it("throws when start is greater than end", () => {
    expect(() => calculateClipDuration(30, 10)).toThrow();
  });

  it("throws when start equals end", () => {
    expect(() => calculateClipDuration(20, 20)).toThrow();
  });

  it("throws when start is negative", () => {
    expect(() => calculateClipDuration(-5, 10)).toThrow();
  });
});
