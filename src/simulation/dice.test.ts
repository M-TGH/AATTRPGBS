import { Random } from "random";
import { describe, expect, it, vi } from "vitest";
import { rollDie } from "./dice";

describe("rollDie", () => {
  it.each([2, 4, 6, 8, 10, 12, 20])(
    "can roll both endpoints on a d%i",
    (sides) => {
      expect(rollDie(sides, new Random(() => 0))).toBe(1);
      expect(rollDie(sides, new Random(() => 1 - Number.EPSILON))).toBe(sides);
    },
  );

  it("uses one random sample and rounds down to the corresponding face", () => {
    const sample = vi.fn(() => 0.6);

    expect(rollDie(6, new Random(sample))).toBe(4);
    expect(sample).toHaveBeenCalledTimes(1);
  });

  it.each([-1, 0, 1, 2.5, NaN, Infinity, Number.MAX_SAFE_INTEGER + 1])(
    "rejects an invalid side count of %s before sampling",
    (sides) => {
      const sample = vi.fn(() => 0);

      expect(() => rollDie(sides, new Random(sample))).toThrow(RangeError);
      expect(sample).not.toHaveBeenCalled();
    },
  );
});
