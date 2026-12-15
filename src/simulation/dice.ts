/** The random source returns a value in [0, 1). */
export function rollDie(sides: number, random: () => number): number {
  if (!Number.isSafeInteger(sides) || sides < 2) {
    throw new RangeError('A die must have a whole number of sides greater than one.');
  }

  return Math.floor(random() * sides) + 1;
}
