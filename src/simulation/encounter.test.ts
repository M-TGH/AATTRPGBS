import { Random } from "random";
import { describe, expect, it, vi } from "vitest";
import { Combatant } from "./combatant";
import { Encounter, Side } from "./encounter";

const player = new Combatant({
  name: "Player",
  maxHp: 10,
  defense: 11,
  attackBonus: 3,
  damage: 4,
});

const adversary = new Combatant({
  name: "Adversary",
  maxHp: 8,
  defense: 12,
  attackBonus: 2,
  damage: 3,
});

function scriptedD20(...faces: number[]) {
  const random = new Random(42);
  const roll = vi.spyOn(random, "int").mockImplementation(() => {
    throw new Error("The encounter used more rolls than expected.");
  });

  for (const face of faces) {
    roll.mockReturnValueOnce(face);
  }

  return { random, roll };
}

describe("first combat encounter", () => {
  it("declares the player the winner after reducing the adversary to zero HP", () => {
    const encounter = new Encounter(player, adversary, 10);
    const { random } = scriptedD20(12, 7, 9, 7);

    expect(encounter.simulate(42, random)).toMatchObject({
      outcome: Side.Player,
      rounds: 2,
      remainingHp: { player: 10, adversary: 0 },
    });
  });

  it("clamps HP at zero when the adversary deals more damage than the player has left", () => {
    const encounter = new Encounter(player, adversary, 10);
    const { random, roll } = scriptedD20(1, 15, 1, 15, 1, 15, 1, 15);

    const result = encounter.simulate(42, random);
    expect(result).toMatchObject({
      outcome: Side.Adversary,
      rounds: 4,
      remainingHp: { player: 0, adversary: 8 },
    });
    expect(result.transcript.at(-1)).toMatchObject({
      targetHpBefore: 1,
      targetHpAfter: 0,
    });
    expect(roll).toHaveBeenCalledTimes(8);
  });

  it("draws after the round limit when both combatants are still standing", () => {
    const encounter = new Encounter(player, adversary, 2);
    const { random, roll } = scriptedD20(1, 1, 1, 1);

    expect(encounter.simulate(42, random)).toMatchObject({
      outcome: "draw",
      rounds: 2,
      remainingHp: { player: 10, adversary: 8 },
    });
    expect(roll).toHaveBeenCalledTimes(4);
  });

  it("replays the same encounter from full HP with the same seed", () => {
    const encounter = new Encounter(
      new Combatant(player.stats),
      new Combatant(adversary.stats),
      10,
    );
    const first = encounter.simulate(42);

    expect(first.transcript.length).toBeGreaterThan(0);
    expect(first.transcript[0].targetHpBefore).toBe(adversary.stats.maxHp);
    encounter.player.hp = 1;
    encounter.adversary.hp = 1;
    expect(encounter.simulate(42)).toEqual(first);
  });
});
