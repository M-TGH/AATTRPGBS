// @vitest-environment jsdom

import { expect, it, vi } from 'vitest';
import page from '../index.html?raw';

it('rolls the selected die and replaces the previous result', async () => {
  const parsedPage = new DOMParser().parseFromString(page, 'text/html');
  document.body.innerHTML = parsedPage.body.innerHTML;

  const random = vi.spyOn(Math, 'random');
  try {
    await import('./main');

    const sides = document.querySelector<HTMLSelectElement>('#sides')!;
    const roll = document.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const result = document.querySelector('output')!;

    expect(sides.value).toBe('20');
    expect(result.value).toBe('');

    random.mockReturnValue(0.5);
    roll.click();
    expect(result.value).toBe('11');

    sides.value = '6';
    random.mockReturnValue(0.25);
    roll.click();
    expect(result.value).toBe('2');
  } finally {
    random.mockRestore();
    document.body.replaceChildren();
  }
});
