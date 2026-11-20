# Retro schematic redesign

- Feature: `retro-schematic-redesign`
- Branch: `feat/retro-schematic-redesign` (from `main`)
- Engram mirror: `odd/retro-schematic-redesign/tasks`
- Created: 2026-11-20 11:32
- Direction contract: `.impeccable/surfaces/app-page-tsx.md`
- Product context: `PRODUCT.md`

## Objective

Rebuild the portfolio home as a light, minimalist, optimistic-retrofuturist experience: the full stack drawn as a man-machine wiring schematic, plus a pinned scroll sequence in which a 3D beige compact CRT computer shows each node's details in an amber terminal UI.

## Problem

The current site is a generic dark portfolio, its positioning is outdated ("Focused in Frontend"), it is Spanish only, and it does not reflect the owner's brand (light, optimistic retrofuturism, industrial lab voice).

## Why

The owner needs one site that wins over hiring teams and freelance clients alike, demonstrates full stack range with proof, and carries their own visual identity.

## Scope

In: design tokens and fonts, hero with wiring diagram, 3D CRT console with amber terminal, pinned scroll sequence, ES/EN UI switch, finish review and DESIGN.md.

Out: Sanity Studio schema changes (the studio is not in this repo), new copy claims or metrics not supplied by the owner, the LEGO-style figure.

## Constraints

- Follow the direction contract exactly; no Fallout, Bethesda or Apple assets or marks.
- Framer Community PipBoy component may be adapted (Community Terms 7.3.1); strip the `framer` runtime.
- Real HTML for all console text (accessible, indexable, from Sanity).
- Respect `prefers-reduced-motion`; provide a non-WebGL fallback.
- Keep the hexagonal structure (`features/portfolio/*`) and `UIComponents/` conventions.
- No invented metrics, users or clients.

## Acceptance criteria

- First viewport matches the chosen sketch (`.impeccable/mocks/decision/challenger-kraftwerk.html`) on desktop and adapts on mobile.
- Scrolling advances current node by node; each node's details appear in the console; clicking a node jumps to it.
- Reduced motion and no-WebGL paths show the same content without animation.
- ES/EN switch changes all UI strings; CMS content falls back gracefully when a translation is missing.
- `npm run lint` and `npm run build` pass.
- Impeccable finish review returns `ship` and DESIGN.md plus `.impeccable/design.json` exist.

## Applicable checks

- `npm run lint`
- `npm run build`
- `impeccable detect --json` on changed UI files
- `impeccable first-viewport` captures (desktop, mobile)
- Test-first exception: the project has no test runner; behavior is verified with lint, build and rendered captures.

## Delivery

- Forecast: about 1,500 to 2,000 authored changed lines (above the ~400 line budget).
- Strategy: `ask-on-risk` (default); chain strategy: `feature-branch-chain` (owner, 2026-11-20).
- Tracker: `feat/retro-schematic-redesign` (draft, no-merge tracker PR to `main` when the owner decides to push). Child branches: `feat/retro-schematic-redesign-0N-<slug>`; child 01 targets the tracker, each later child targets its parent. Push and PR creation remain the owner's decision.

| Slice | Branch | Tasks | Commits |
|-------|--------|-------|---------|
| 01 | `feat/retro-schematic-redesign-01-foundation` | T1 | `f0d7305` |
| 02 | `feat/retro-schematic-redesign-02-hero` | T2 | `d6447ba` |
| 03 | `feat/retro-schematic-redesign-03-console` | T3 | `f07ade0` |
| 04 | `feat/retro-schematic-redesign-04-sequence` | T4 | `cdb1c49` |
| 05 | `feat/retro-schematic-redesign-05-i18n` | T5 | — |

## Tasks

- [x] T1 — Foundation: palette and grid tokens, display and mono fonts, light paper ground (drop forced dark), panel/button primitives in the world's grammar. Commit docs (`PRODUCT.md`, `.impeccable/` committed files, this document) alongside.
- [x] T2 — Hero: name, red rule, SVG wiring diagram with stack nodes, CTA and CV at the terminal node, responsive.
- [x] T3 — Console: three.js / react-three-fiber beige compact CRT from primitives, amber terminal UI adapted from the Framer PipBoy component (boot, tabs, scanlines, typing), HTML screen, non-WebGL fallback.
- [x] T4 — Scroll sequence: pinned diagram + console, scroll-driven current (stroke-dashoffset) and node activation, console content per node (stack layers, roles, projects), click-to-jump, reduced motion, mobile layout, contact panel closing the circuit.
- [ ] T5 — Bilingual ES/EN: locale switch, UI dictionaries, repository locale parameter with fallback to the available language.
- [ ] T6 — Finish: first-viewport captures, detector, impeccable finish review, documenter writes DESIGN.md.

## Route per task

| Task | Route | Trigger evidence |
|------|-------|------------------|
| T1 | delegated | Writer trigger: theme, layout, fonts and primitives span 2+ non-trivial files |
| T2 | delegated | Writer trigger: hero component plus diagram component |
| T3 | delegated | Writer trigger: 3D scene, terminal UI, fallback |
| T4 | delegated | Writer trigger: scroll orchestration across several components |
| T5 | delegated | Writer trigger: routing, dictionaries, repository changes |
| T6 | delegated | Per-action: impeccable finish reviewer and documenter agents |

## Progress

| Task | Status | Commit | Checks | Review tier |
|------|--------|--------|--------|-------------|
| T1 | done | `f0d7305` | lint 0 errors (19 warnings, pre-existing/generated); `tsc --noEmit` pass (parent re-run pass); build compiles then fails on missing RESEND/Sanity env (environmental) | medium, review_due false (`under_budget`), pending in slice |
| T2 | done | `d6447ba` | lint 0 errors; `tsc --noEmit` pass (parent re-run pass); build pass without env (mock fallback); screenshots 1440/1280/768/390, parent viewed 1440 | medium, review_due false (`under_budget`, 1956 lines base-diff reported) |
| T3 | done | `f07ade0` | lint 0 errors; `tsc --noEmit` pass (parent re-run pass); build pass (three.js lazy chunk); WebGL verified headless (SwiftShader) at 1440/390, fallback and reduced motion checked; parent viewed final pair | medium, review_due false (`under_budget` reported at 4350 base-diff lines; flagged as suspicious to the owner) |
| T4 | done | `cdb1c49` | writer: lint 0 errors, tsc pass, runtime 8 steps at 1440/390 (console switches per step), click/Enter jump, reduced motion, no-JS list; parent: dropped `--turbopack` (cause of React #418 per writer's webpack vs turbopack test), fixed mock Daka period to CV (Oct 2025), re-ran tsc pass and `npm run build` pass; parent viewed step 5 capture | medium, review_due false (`under_budget`, 6047 base-diff lines); a transient run during an index.lock reported high/0 lines and was discarded |

## Known environmental failures

- Resolved in T2: `npm run build` used to fail without `RESEND_API_KEY` and a Sanity `projectId`; clients are now lazy and the repository falls back to mock content.

## Decisions

- T1: Chakra UI v3 `theme.ts` is the only live styling system (Panda `styled-system/` unused, Tailwind has no CSS entry). Fonts: Michroma (display), Share Tech Mono (mono), Satoshi (body). Numbered section headers kept per contract over the craft-floor default.

- T2: diagram is typed static data in `UIComponents/heroSection/wiringDiagram.data.ts` with `data-node`/`data-edge` hooks and `pathLength=1` paths for T4; three SVG layouts (narrow/medium/wide) switched by CSS. Owner's CV is the content source of truth (PRODUCT.md).

- T3: drei `<Html transform>` replaced by a DOM screen mapped with a projected `matrix3d` (React 19 / fiber v9 issues). Deps: three 0.187, @react-three/fiber 9.8, @react-three/drei 10.7. `RetroConsole` API: content, activeNodeId, activeTab/defaultTab/onTabChange.

## Follow-ups (from T2)

- Resolved in T4: sections restructured on the grid frame; footer is static.
- Motion review (impeccable motion reviewer) not run yet: T6.
- Mock project images return 404 (mock content).
- Mock work logo `/images/tiendas-daka.png` is missing (mock content).
- Resolved in T4: React #418 came from turbopack production builds; `build` now uses webpack.
- Resolved in T4: root `app/loading.tsx` removed; no-JS renders the step list.
- Phone console text bottoms out at 11px (T3).
- `PortfolioRepository` interface lives in the singleton file; consider moving it to `domain/`.

## Open items

- Intelix role details and real figures behind "thousands of users" (owner).
- Hero subtitle lives in Sanity content; the owner updates it there (or provides copy).
- Bilingual CMS content requires Sanity Studio schema changes outside this repo.
- Untracked `.gemini/` folder created by the impeccable installer: keep out of commits.

## Next step

Run T5 (bilingual ES/EN) on slice 05; Intelix details pending from the owner.
