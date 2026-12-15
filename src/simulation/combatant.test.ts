import { Random } from "random";
import { describe, expect, it, vi } from "vitest";
import { Combatant } from "./combatant";

const stats = {
  name: "Player",
  maxHp: 10,
  defense: 12,
  attackBonus: 3,
  damage: 4,
};

describe("Combatant", () => {
  it.each([
    { roll: 8, total: 11, hit: false, damage: 0, targetHp: 10 },
    { roll: 9, total: 12, hit: true, damage: 4, targetHp: 6 },
  ])("returns hit=$hit when the attack total is $total against defense 12", ({
    roll,
    total,
    hit,
    damage,
    targetHp,
  }) => {
    const attacker = new Combatant(stats);
    const target = new Combatant({ ...stats, name: "Adversary" });
    const random = new Random(42);
    vi.spyOn(random, "int").mockReturnValueOnce(roll);

    expect(attacker.attack(target, random)).toEqual({ roll, total, hit, damage });
    expect(target.hp).toBe(targetHp);
    expect(attacker.hp).toBe(stats.maxHp);
  });

  it("restores a defeated combatant to full HP", () => {
    const combatant = new Combatant(stats);
    expect(combatant.hp).toBe(stats.maxHp);
    combatant.hp = 0;

    combatant.restore();

    expect(combatant.hp).toBe(stats.maxHp);
  });
});
