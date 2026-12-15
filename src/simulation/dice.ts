import { Random } from "random";

export function rollDie(sides: number, _random?: Random): number {
  const random = _random ?? new Random();
  if (!Number.isSafeInteger(sides) || sides < 2) {
    throw new RangeError(
      "A die must have a whole number of sides greater than one.",
    );
  }

  return random.int(1, sides);
}
