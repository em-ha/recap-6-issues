# CLAUDE.md

## Stack

- React 19, TypeScript (strict), Vite
- React Router 8 (import from `react-router`), SWR for data fetching
- Vitest with React Testing Library and jsdom
- Deployed on Vercel

## Commands

- `npm run dev`: development server on port 3000
- `npm run build`: production build
- `npm run serve`: preview the build
- `npm run check`: type-check
- `npm run lint`: lint with ESLint
- `npm run format`: format with Prettier
- `npm run format:check`: check the formatting
- `npm run test:run`: all tests once
- `npm run coverage`: tests with a coverage report in `coverage/lcov.info`
- `npx vitest run src/path/to/File.test.tsx`: one test file
- `npx vitest run -t "test name"`: tests by name

## Conventions

- Function components in TypeScript, with typed props and state.
- Tests sit next to the file they test, as `*.test.tsx` or `*.test.ts`.
- Format as set in `.prettierrc.json`.
- Vitest is set up in `vite.config.ts`. Do not add a `vitest.config.ts`.
- When you add or change a component, update its style guide entry in `src/styleguide/entries.ts` and the states shown in `src/styleguide/levels/`. "Uses" and "Used in" are generated; do not type them.
- Ask before adding a token to `src/styles.css`.
- One issue per branch (`feature/<n>-<slug>`) and per pull request. Plans are in `docs/plans/`.

## Off limits

- Never use `npm test` (watch mode).
- Never change a test to make it pass.
- Never lower a threshold or disable a rule to make a check green.
- Only do what the current issue asks for.
