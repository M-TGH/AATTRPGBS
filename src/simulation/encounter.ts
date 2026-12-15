import { Random } from "random";
import { Combatant } from "./combatant";

export enum Side {
  Player = "player",
  Adversary = "adversary",
}

export interface AttackEvent {
  round?: number;
  attackerName: string;
  targetName: string;
  roll: number;
  total: number;
  hit: boolean;
  targetHpBefore: number;
  targetHpAfter: number;
}

export interface EncounterResult {
  seed: number;
  outcome: Side | "draw";
  rounds: number;
  remainingHp: Record<Side, number>;
  transcript: AttackEvent[];
}

export class Encounter {
  constructor(
    readonly player: Combatant,
    readonly adversary: Combatant,
    readonly maxRounds: number,
  ) {
    if (!Number.isSafeInteger(maxRounds) || maxRounds < 1) {
      throw new RangeError("maxRounds must be a whole number greater than zero.");
    }
  }

  /** Each run starts at full HP. Use a fresh source from the seed unless a caller supplies one. */
  simulate(_seed: number, _random?: Random): EncounterResult {
    this.player.restore();
    this.adversary.restore();
    const random = _random ?? new Random(_seed);
    let round = 1;
    const transcript: AttackEvent[] = [];

    while (
      round <= this.maxRounds &&
      this.player.hp > 0 &&
      this.adversary.hp > 0
    ) {
      const playerAttack = this.simulateAttack(
        this.player,
        this.adversary,
        random,
      );
      const adversaryAttack = this.simulateAttack(
        this.adversary,
        this.player,
        random,
      );

      transcript.push({
        round,
        ...playerAttack,
      });
      transcript.push({
        round,
        ...adversaryAttack,
      });

      round++;
    }

    return {
      seed: _seed,
      outcome: this.getOutcome(),
      rounds: round - 1,
      remainingHp: {
        [Side.Player]: this.player.hp,
        [Side.Adversary]: this.adversary.hp,
      },
      transcript,
    };
  }

  private getOutcome(): Side | "draw" {
    if (this.player.hp > 0 && this.adversary.hp <= 0) {
      return Side.Player;
    }
    if (this.adversary.hp > 0 && this.player.hp <= 0) {
      return Side.Adversary;
    }
    return "draw";
  }

  private simulateAttack(
    attacker: Combatant,
    target: Combatant,
    random?: Random,
  ): AttackEvent {
    const targetHpBefore = target.hp;
    const attack = attacker.attack(target, random);

    return {
      attackerName: attacker.stats.name,
      targetName: target.stats.name,
      roll: attack.roll,
      total: attack.total,
      hit: attack.hit,
      targetHpBefore,
      targetHpAfter: target.hp,
    };
  }
}
