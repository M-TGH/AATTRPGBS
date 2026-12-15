import { Combatant } from './simulation/combatant';
import { rollDie } from './simulation/dice';
import { Encounter, Side } from './simulation/encounter';
import './style.css';

const encounterForm = document.querySelector<HTMLFormElement>('#encounter-form')!;
const encounterResult = encounterForm.querySelector('output')!;

function readCombatant(fields: FormData, side: Side): Combatant {
  const defaultName = side === Side.Player ? 'Player' : 'Adversary';

  return new Combatant({
    name: String(fields.get(`${side}-name`) ?? '').trim() || defaultName,
    maxHp: Number(fields.get(`${side}-maxHp`)),
    defense: Number(fields.get(`${side}-defense`)),
    attackBonus: Number(fields.get(`${side}-attackBonus`)),
    damage: Number(fields.get(`${side}-damage`)),
  });
}

encounterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(encounterForm);
  const player = readCombatant(fields, Side.Player);
  const adversary = readCombatant(fields, Side.Adversary);
  const encounter = new Encounter(player, adversary, Number(fields.get('maxRounds')));
  const { outcome, rounds, remainingHp } = encounter.simulate(Number(fields.get('seed')));
  const names = { [Side.Player]: player.stats.name, [Side.Adversary]: adversary.stats.name };
  const verdict = outcome === 'draw' ? 'Draw' : `${names[outcome]} wins`;
  const duration = `${rounds} ${rounds === 1 ? 'round' : 'rounds'}`;

  encounterResult.value = `${verdict} after ${duration}. ${names.player} has ${remainingHp.player} HP and ${names.adversary} has ${remainingHp.adversary} HP.`;
});

const diceForm = document.querySelector<HTMLFormElement>('#dice-form')!;
const sides = diceForm.querySelector('select')!;
const rollResult = diceForm.querySelector('output')!;

diceForm.addEventListener('submit', (event) => {
  event.preventDefault();
  rollResult.value = String(rollDie(Number(sides.value)));
});
