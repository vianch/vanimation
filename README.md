# vanimation

Web-native sprite-sheet animator. Slice a PNG sheet, build named sequences, preview live, export GIF / CSS / HTML.

<img width="1883" height="997" alt="Screenshot 2026-05-25 at 15 32 40" src="https://github.com/user-attachments/assets/b1781ff4-a49d-4a05-b59b-e1dcb7c037da" />
<img width="1884" height="992" alt="Screenshot 2026-05-25 at 15 32 46" src="https://github.com/user-attachments/assets/9a5db237-75ba-495d-9588-55aa47bd2617" />
<img width="1875" height="1138" alt="Screenshot 2026-05-25 at 15 34 00" src="https://github.com/user-attachments/assets/47d2fa5f-7875-4d22-a695-f3a0b5fc8ac5" />


## Tech

- Next.js 16.2.6 (App Router) + React 19.2
- TypeScript strict (`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`)
- Tailwind CSS 4.3 (CSS-first `@theme` config)
- Zustand 5 (project + ui + export stores, `persist` middleware)
- Web Workers for sheet parsing, GIF (`gif.js`), and video encoding (WebCodecs → `ffmpeg.wasm` fallback)
- `fflate` for HTML zip bundle
- ESLint immutability rules via core `prefer-const` / `no-var` / `no-param-reassign` + `@typescript-eslint/prefer-readonly` (replaces deprecated `eslint-plugin-functional@7.3.1`)

## Scripts

All scripts use **pnpm**.

```bash
pnpm install          # install deps + activate husky hooks
pnpm dev              # next dev
pnpm build            # production build
pnpm typecheck        # tsc --noEmit
pnpm lint             # eslint
pnpm lint:fix         # eslint --fix
pnpm format           # prettier --write .
pnpm test             # vitest run
pnpm test:e2e         # playwright
pnpm audit            # high+ severity gate (used by pre-push hook)
```

## Git hooks (husky)

| Hook         | Runs                                                                                |
| ------------ | ----------------------------------------------------------------------------------- |
| `pre-commit` | `lint-staged` (eslint + prettier on staged files) → `pnpm typecheck` → `pnpm build` |
| `pre-push`   | `pnpm audit` (blocks push on high+ severity in production deps)                     |

Hooks are installed automatically by `pnpm install` via the `prepare` script.

## Project Layout

```
app/                  # Next App Router (layout, page, globals.css)
components/           # React components (Pixelify/Finlandica typography)
lib/
  animation/          # keyframes generator, easing, rAF playback state machine
  constants/          # every const enum + shared constant (single source of truth)
  export/             # CSS, sprite strip, frame, GIF, video, HTML bundle
  grid/               # frameMath, grid auto-detect, parseSheet pipeline
  ids.ts              # SequenceId / FrameIndex factories
  persistence/        # storageKeys + rehydrate (drops blob: URLs)
stores/               # Zustand stores (project, ui, export)
types/                # *.d.ts only — declarations imported by everything else
workers/              # parseSheet, encodeGif, encodeVideo
public/demo/          # procedural first-run sample sprite
tests/                # vitest unit + playwright smoke
```

## Conventions (enforced)

- All `const enum` declarations live in `lib/constants/`
- **No hardcoded strings in conditionals.** Every `if`, `case`, `===` must compare against a constant — see `CLAUDE.md`
- Files in `types/` are `.d.ts` only (declarations); runtime helpers live under `lib/`
- No `let`, no in-place mutation (ESLint `eslint-plugin-functional`)
- One named export per file; no barrels outside `types/index.d.ts`

## Storage

| Key                     | Schema                                      |
| ----------------------- | ------------------------------------------- |
| `vanimation.project.v1` | Sprite + grid + sequences                   |
| `vanimation.ui.v1`      | Theme, scale, background, panel state       |
| `vanimation.theme`      | Bootstrap theme (set before React hydrates) |

`blob:` URLs are dropped on rehydrate; project resets to "needs sheet upload" state.

## Browser support

| Browser       | Min   | Path                            |
| ------------- | ----- | ------------------------------- |
| Chrome / Edge | 113+  | WebCodecs                       |
| Safari        | 16.4+ | WebCodecs partial → ffmpeg.wasm |
| Firefox       | 115+  | ffmpeg.wasm                     |

## Status

Scaffold + types + grid math + animation engine + stores + workspace shell.
See task list / build doc for remaining work (sheet upload, preview, exports).
