# Agent instructions

## Responsibilities

- **Tests.** Write and maintain automated tests for the simulation engine and browser UI. Cover behavior changes and regressions, and run the relevant checks when making changes. Use fixed seeds or controlled random inputs when testing dice rolls and simulations.
- **Styling.** Own the browser UI styling, including layout, responsive behavior, and visible focus states.
- **UI wiring.** Connect UI components and event handlers to the underlying functions. Handle input and display results in the UI. Keep combat rules and simulation decisions in the engine.

The project owner leads implementation of the combat rules and simulation loop. Agents contribute to those areas when the task calls for it.

## Commit messages

When creating commits, follow the repository's Commitizen convention. Use `type: subject` or `type(scope): subject` when a scope helps. Write a short subject in the imperative mood. Add a body when the reason for the change needs more context.

```text
test: cover deterministic dice rolls
fix(ui): display the latest roll result
docs: describe agent responsibilities
```
