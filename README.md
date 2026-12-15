# Actually Accurate Tabletop RPG Battle Simulator

An early-stage TypeScript project for exploring how character builds, tactics, and encounter design affect tabletop RPG combat. The idea is to simulate an encounter thousands of times and see how changes to the setup affect the range of outcomes.

## What could it answer?

- Does spending a turn on defense help the party win more often?
- How differently does an encounter play out against one tough adversary or several weaker ones?
- How much does a build's performance depend on when it uses its limited abilities?

The interesting part is seeing how choices and dice rolls compound across rounds. Two parties could win equally often while having very different chances of losing a member along the way.

## What it could become

- A configurable combat engine that can vary character builds, adversaries, abilities, rules, and how combatants choose their actions.
- A browser interface for setting up encounters and comparing win rates, fight lengths, and how often party members go down across thousands of Monte Carlo simulations.
- Reproducible fights with a turn-by-turn replay, so an unusual result can be traced back to specific rolls and decisions.
- Parallel simulation batches in Web Workers, with benchmarks showing when additional workers speed things up.

## About the project

This is a spare-time project, and the simulation engine is the part I want to build hands-on. I plan to use AI agents for help with the browser interface, code review, and testing.

## Run locally

Use Node.js 22.22.2 or newer in the 22.x series, 24.15.0 or newer in the 24.x series, or Node.js 26 or newer.

```sh
npm ci
npm run dev
```

Enter stats for both combatants, a round limit, and a seed to run an encounter and see its outcome. The browser also includes a standalone dice roller. Run `npm test` to check the simulation and browser UI, or `npm run build` to type-check the project and create a production build.
