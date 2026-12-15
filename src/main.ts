import { rollDie } from './simulation/dice';
import './style.css';

const form = document.querySelector('form')!;
const sides = document.querySelector<HTMLSelectElement>('#sides')!;
const result = document.querySelector('output')!;

form.addEventListener('submit', (event) => {
  event.preventDefault();
  result.value = String(rollDie(Number(sides.value), Math.random));
});
