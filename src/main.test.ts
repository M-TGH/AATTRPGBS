// @vitest-environment jsdom

import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { Random } from 'random';
import page from '../index.html?raw';

beforeEach(async () => {
  vi.resetModules();
  const parsedPage = new DOMParser().parseFromString(page, 'text/html');
  document.body.innerHTML = parsedPage.body.innerHTML;
  await import('./main');
});

afterEach(() => {
  vi.restoreAllMocks();
  document.body.replaceChildren();
});

it('rolls the selected die and replaces the previous result', () => {
  const random = vi.spyOn(Random.prototype, 'int');

  const sides = document.querySelector<HTMLSelectElement>('#sides')!;
  const roll = document.querySelector<HTMLButtonElement>('#dice-form button')!;
  const result = document.querySelector<HTMLOutputElement>('#dice-form output')!;

  expect(sides.value).toBe('20');
  expect(result.value).toBe('');

  random.mockReturnValueOnce(11);
  roll.click();
  expect(result.value).toBe('11');
  expect(random).toHaveBeenNthCalledWith(1, 1, 20);

  sides.value = '6';
  random.mockReturnValueOnce(2);
  roll.click();
  expect(result.value).toBe('2');
  expect(random).toHaveBeenNthCalledWith(2, 1, 6);
});

it('runs an encounter using the entered stats, round limit, and seed', async () => {
  const { Encounter } = await import('./simulation/encounter');
  const simulate = vi.spyOn(Encounter.prototype, 'simulate');
  const random = vi.spyOn(Random.prototype, 'int');
  const form = document.querySelector<HTMLFormElement>('#encounter-form')!;
  const run = form.querySelector('button')!;
  const result = form.querySelector('output')!;

  const fields = {
    'player-name': 'Scout',
    'player-maxHp': '13',
    'player-defense': '19',
    'player-attackBonus': '6',
    'player-damage': '3',
    'adversary-name': 'Sentinel',
    'adversary-maxHp': '6',
    'adversary-defense': '12',
    'adversary-attackBonus': '1',
    'adversary-damage': '2',
    maxRounds: '1',
    seed: '123',
  };
  for (const [name, value] of Object.entries(fields)) {
    (form.elements.namedItem(name) as HTMLInputElement).value = value;
  }

  random.mockReturnValueOnce(6).mockReturnValueOnce(18);
  run.click();
  expect(simulate).toHaveBeenLastCalledWith(123);
  expect(result.value).toBe('Draw after 1 round. Scout has 11 HP and Sentinel has 3 HP.');

  (form.elements.namedItem('maxRounds') as HTMLInputElement).value = '2';
  random.mockReturnValueOnce(6).mockReturnValueOnce(18)
    .mockReturnValueOnce(6).mockReturnValueOnce(17);
  run.click();
  expect(result.value).toBe('Scout wins after 2 rounds. Scout has 11 HP and Sentinel has 0 HP.');
});

it('rejects a round limit below one', async () => {
  const { Encounter } = await import('./simulation/encounter');
  const simulate = vi.spyOn(Encounter.prototype, 'simulate');
  const form = document.querySelector<HTMLFormElement>('#encounter-form')!;
  (form.elements.namedItem('maxRounds') as HTMLInputElement).value = '0';

  form.querySelector('button')!.click();

  expect(form.checkValidity()).toBe(false);
  expect(simulate).not.toHaveBeenCalled();
});
