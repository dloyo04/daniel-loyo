---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Home page (portfolio)

## Scope and mode

Single-page portfolio home (`app/page.tsx`): hero, about, work experience, projects, contact, footer. Visitor mode: **Experience**. The work leads from the first viewport.

## Audience, job, action

Hiring teams and freelance clients, served equally (see PRODUCT.md). Job: grasp the full stack range in seconds, verify it against real roles and projects, then make contact. Primary action: contact (form or email); secondary: download CV. Bilingual ES/EN switch in the nav.

## Constraints

Content comes from Sanity in both languages; nothing important is hardcoded. No invented metrics, users or clients. Light paper ground: the owner's brand forbids dark or dystopian looks, so the catalog world's black ground is translated to paper. Credit Takuya Matsuyama in the footer only if his MIT code is reused.

## Direction contract

THESIS: The full stack drawn as a man-machine wiring schematic: every layer of Daniel's work (web/front, mobile, API/cloud, data, ERP) is a node on one strict grid, and current travels between them as the visitor scrolls. It refuses the category default of a dark hero with a headline, two buttons and a row of equal project cards.

OWN-WORLD: Paper white ground (#F2EFE8) with a faint visible modular grid. Flat black (#111111) ink for type, frames and figures. One hazard red (#E3242B) carries every accent and the single rule that crosses the hero with a warning-triangle node. Signal amber (#F5A800) and brand cobalt (#1F4FD8, translated from the world's signal green to honor the brand palette) only as node and state signals, never as fields. Enamel-smooth flat fills, no gradients, no texture, no glow halos on paper. Wide squared grotesk in tracked caps for display; monospaced tracked caps for labels, readouts and serial codes (MOD-01, UNIT-04 style). Components are thin-ruled panels with corner brackets and numbered section headers (01 PERFIL, 02 EXPERIENCIA). Buttons are outlined rectangles that fill solid when active. Connectors are orthogonal SVG lines only. One 3D object: a compact beige all-in-one CRT computer in the spirit of the 1984 Macintosh (no Apple logo or marks, not a replica; not a Pip-Boy or any Fallout shape), its enamel matching the paper ground, with a CRT screen of amber phosphor on near-black. The screen runs a terminal UI with boot sequence, tabs (PERFIL, STACK, LOG, PROYECTOS, CONTACTO), scanlines and typed text, adapted from the free Framer Community PipBoy component (license 7.3.1: use and modify in own projects, no standalone redistribution) and restyled amber with no Fallout or Bethesda assets; the screen content is real HTML from Sanity (bilingual, accessible, indexable), never text baked into the model.

STORY: The visitor reads who Daniel is and that he covers the whole chain, then enters a pinned scroll sequence: the diagram stays fixed on the left and the console on the right; each scroll step moves the current to the next node (web/front, mobile, API/cloud, data, ERP, then each role and project wired to the layers it touched) and the console shows that node's details. Clicking a node jumps to it. The sequence ends at a contact panel where the circuit closes.

FIRST VIEWPORT: Top: thin nav with name code left, ES/EN and contact right. Left upper third: DANIEL LOYO in wide tracked caps (about 96px desktop) over FULL STACK DEVELOPER in red tracked caps. A full-width hazard-red rule crosses below the title. Lower two thirds: the wiring diagram across the full width with nodes WEB · FRONT, MÓVIL, API · AWS, DATOS, ERP · SAP plus language sub-nodes (GO, KOTLIN, PYTHON), lines drawn in red, amber and cobalt. Primary action: an outlined CONTACTO button and a CV.PDF button sit at the diagram's terminal node, bottom right, inside the circuit.

FORM: Challenger kraftwerk-man-machine, won by the owner's choice over the assigned direction (verdict competitive); seed: 5d872ebe7b19be0a. Signature interaction: in the pinned sequence, scroll drives current along the connectors (stroke-dashoffset); when it reaches a node, the node lights from dim rule to full color, the console turns toward the visitor, the CRT flickers on and the node's details type themselves in. Reduced motion lights nodes instantly, keeps the console still and shows text at once. Phones: console on top, a compact horizontal strip of the diagram below, same scroll steps. Without WebGL the console falls back to a CSS-3D or flat rendition with identical HTML content. Motion grammar: stepped, signal-like, snapping to the grid; nothing floats or eases loosely.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Owner decisions after build

- 2026-11-23: add a WEB · FRONT layer node (Next.js, React, Vue) to the circuit, because most of the owner's evidence is web work; roles and projects declare the layers they touched explicitly.

- 2026-11-23: the owner explicitly accepts the desktop fold as a cited adaptation: the hero keeps the landscape staircase and the pinned stage uses the portrait column drawing of the same circuit (same nodes, same order). Owner's choice, verbatim option: "Ronda + acepto el pliegue" ("Tú aceptas explícitamente que en escritorio la portada sea escalera y la secuencia columna (mismo circuito, mismo orden)").

## Unresolved decisions

- Exact display and mono faces (resolve at build; avoid the training-data default list).
- Intelix role details and real figures for the "thousands of users" claim (content, pending from the owner).
- LEGO-style figure: set aside by this direction; figures, if any, are drawn as line diagrams in the world's grammar. The single 3D object is the lab console (owner-approved).
- Console model: author it in code from primitives (react-three-fiber) unless a CC0 model proves better; decide at build.
- Framer PipBoy component imports the `framer` runtime (addPropertyControls, useIsStaticRenderer); strip it when porting to Next.js.
