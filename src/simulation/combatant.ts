import { rollDie } from "./dice";
import type { Random } from "random";

export interface CombatantStats {
  readonly name: string;
  readonly maxHp: number;
  readonly defense: number;
  readonly attackBonus: number;
  readonly damage: number;
}

export type AttackResult = {
  roll: number;
  total: number;
  hit: boolean;
  damage: number;
};

export class Combatant {
  private _hp: number;

  constructor(readonly stats: CombatantStats) {
    this._hp = stats.maxHp;
  }

  attack(target: Combatant, random?: Random): AttackResult {
    const roll = rollDie(20, random);
    const total = roll + this.stats.attackBonus;
    const hit = total >= target.stats.defense;
    const damage = hit ? this.stats.damage : 0;
    target.hp -= damage;
    return { roll, total, hit, damage };
  }

  restore() {
    this.hp = this.stats.maxHp;
  }

  get hp(): number {
    return this._hp;
  }

  set hp(value: number) {
    this._hp = Math.max(0, value);
  }
}
