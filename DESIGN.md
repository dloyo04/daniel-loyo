---
name: Daniel Loyo
description: A full stack portfolio drawn as a man-machine wiring schematic on lab paper.
colors:
  paper: "#F2EFE8"
  ink: "#111111"
  hazard: "#E3242B"
  hazard-text: "#B3191F"
  signal-amber: "#F5A800"
  signal-cobalt: "#1F4FD8"
  steel-rule: "#8C9196"
  steel-muted: "#4F5357"
  grid-line: "rgba(94, 98, 102, 0.16)"
  phosphor: "#FFB000"
  phosphor-soft: "#D99A1A"
  phosphor-dim: "#A87400"
  crt-screen: "#0E0C08"
  enamel: "#E6DFCD"
  enamel-shade: "#D6CDB6"
  enamel-deep: "#BDB299"
  slot: "#2B2720"
typography:
  # Font roles use the code's token names: Heading (fonts.heading), Body (fonts.body), Mono (fonts.mono).
  display:
    fontFamily: "Michroma, Satoshi, sans-serif"
    fontSize: "calc(var(--grid-cell) * 1.6)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.06em"
  headline:
    fontFamily: "Michroma, Satoshi, sans-serif"
    fontSize: "clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.06em"
  title:
    fontFamily: "Share Tech Mono, ui-monospace, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.18em"
  body:
    fontFamily: "Satoshi, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Share Tech Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.18em"
  terminal:
    fontFamily: "Share Tech Mono, ui-monospace, monospace"
    fontSize: "clamp(12px, 3.3cqi, 15px)"
    fontWeight: 400
    letterSpacing: "0.08em"
rounded:
  none: "0"
  console-slot: "1px"
spacing:
  module: "8px"
  panel-sm: "20px"
  panel-md: "24px"
  cell-sm: "32px"
  cell-md: "40px"
  cell-lg: "60px"
components:
  button-signal:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 20px"
    height: "44px"
  button-signal-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
  button-signal-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.steel-muted}"
  panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.panel-md}"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 12px"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "44px"
  nav-link-hover:
    textColor: "{colors.hazard-text}"
  terminal-tab-active:
    backgroundColor: "{colors.phosphor}"
    textColor: "{colors.crt-screen}"
    rounded: "{rounded.none}"
---

# Design System: Daniel Loyo

## Overview

**Creative North Star: "The Lab Schematic"**

The site is a technical drawing pinned to a light lab bench. Warm paper carries a faint, visible modular grid; flat black ink draws every frame, figure and letter; one hazard red rule crosses the page like the warning line on a control panel. The full stack is a wiring diagram: layers are round nodes, connectors are orthogonal lines, and current steps along them as the visitor scrolls. Everything snaps to the grid cell, including type sizes and block heights, so the page reads as one sheet rather than a stack of sections.

The single object with volume is a beige all-in-one CRT computer whose enamel is a shade warmer than the paper. It is the only place the world allows soft curves, a cast shadow, inset bevels, scanlines and phosphor glow, because those belong to the object, not to the sheet. Its screen is a dark amber terminal; everything around it stays light. The brand rule holds throughout: optimistic retrofuturism, sober voice, bold object, never dark or dystopian.

Density is sparse and measured. Copy is short, labels are monospaced tracked caps that read like serial codes, and motion is stepped and signal-like: things switch on, they never drift or ease.

**Key Characteristics:**
- Paper ground with a visible grid whose cell (32 / 40 / 60px) is the layout unit.
- Ink-only frames with square corners and corner brackets.
- One red accent family; amber and cobalt exist only as wire and node signals.
- Wide squared display caps, monospaced tracked-caps labels, a quiet sans for running copy.
- One volumetric object, the CRT console, with its own enamel and phosphor palette.
- Stepped motion (`steps()` timing) everywhere; reduced motion switches states instantly.

## Colors

A paper-and-ink drafting palette with one hazard red, two signal colors kept to wires and nodes, and a separate enamel and phosphor set that lives only on the console.

### Primary
- **Hazard Red** (#E3242B): the hero's full-width rule and its warning-triangle node, the corner brackets of an active panel, focus outlines, selection highlight, the caret, and red display text at 24px or larger (the hero subtitle on desktop). It holds only 4.0:1 on paper, so it never sets text under 24px.
- **Hazard Text Red** (#B3191F): the red for small text: section numbers ("01"), nav and switch hovers, and the hero subtitle below the desktop breakpoint (6.0:1 on paper).

### Secondary
- **Signal Amber** (#F5A800): wire and node color for one signal path in the diagram, and the console's power lamp. About 1.9:1 on paper: it never carries text.
- **Signal Cobalt** (#1F4FD8): the brand blue, wire and node color for another signal path. Signal only, never a field or a background.

### Tertiary (console object only)
- **Amber Phosphor** (#FFB000): terminal text, the active tab fill, and the screen's glow.
- **Soft Phosphor** (#D99A1A): longer body copy on the screen (7.9:1 on the screen black).
- **Dim Phosphor** (#A87400): screen rules, tab borders and dashed dividers only; too low for text.
- **CRT Black** (#0E0C08): the screen glass.
- **Console Enamel** (#E6DFCD), **Enamel Shade** (#D6CDB6), **Enamel Deep** (#BDB299): chassis face, bezel and side, and recesses of the computer.
- **Slot Brown** (#2B2720): the floppy slot.

### Neutral
- **Lab Paper** (#F2EFE8): the page ground and every panel fill.
- **Drafting Ink** (#111111): all type, frames, filled nodes and solid button states (16.4:1 on paper).
- **Steel Muted** (#4F5357): secondary text, serial codes, placeholders, disabled controls; holds 4.5:1 even across a grid line.
- **Steel Rule** (#8C9196): dim, unlit wires and node rings in the sequence diagram.
- **Grid Line** (rgba(94, 98, 102, 0.16)): the 1px page grid drawn on the body.

### Named Rules
**The One Hazard Rule.** Red is the only accent on paper. It marks the hero rule, the active panel, focus and section numbers; it is never a fill for a block or a button.

**The Signals Are Not Fields Rule.** Amber and cobalt appear only as strokes and node fills in the wiring diagram (and amber as the console lamp). No background, button, or text uses them.

**The Small Red Rule.** Red text under 24px uses Hazard Text Red, never Hazard Red.

## Typography

**Display Font (Heading, `fonts.heading`, `--font-display`):** Michroma (with Satoshi, sans-serif)
**Body Font (Body, `fonts.body`, `--font-satoshi`):** Satoshi variable (with system-ui, sans-serif)
**Label/Mono Font (Mono, `fonts.mono`, `--font-mono`):** Share Tech Mono (with ui-monospace, monospace)

These three roles, Heading, Body and Mono, are the only font families in the system; no other face is loaded.

**Character:** A wide, squared grotesk in tracked caps gives the name and node labels the look of panel lettering; a narrow monospace does the instrument readouts. Satoshi stays out of the way for the few sentences of real copy.

### Hierarchy
- **Display** (400, sized in grid cells: 1.15 cells on phones, 1.45 on tablet, 1.6 on wide screens, about 96px; line-height 1.05; 0.06em; uppercase): the hero name only.
- **Headline** (400, clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem), 1.05, 0.06em, uppercase): large display headings. The hero subtitle uses the display face at 0.4 to 0.45 cells, tracked 0.14em to 0.2em, in red.
- **Title** (Share Tech Mono 400, 0.875rem on phones, 1rem from tablet, 1.3, 0.18em, uppercase): numbered section headers, "01 PERFIL" style, number in Hazard Text Red.
- **Body** (Satoshi 400, 0.875rem, line-height 1.7; 1rem in the contact panel at max 40ch): running copy and form input text.
- **Label** (Share Tech Mono 400, 0.8125rem, 1.2, 0.18em, uppercase): nav links, buttons, field labels, footer links, serial codes. The muted variant uses 0.12em in Steel Muted.
- **Terminal** (Share Tech Mono 400, clamp(12px, 3.3cqi, 15px), 0.08em): console screen text, sized to the screen's container.

### Named Rules
**The Tracked Caps Rule.** Display and label text is always uppercase and tracked (0.06em display, 0.12 to 0.18em labels). Only body copy is set in sentence case.

**The Grid-Sized Type Rule.** Hero type is sized in multiples of `--grid-cell`, not in fixed rem, so it fits the frame and lands on the grid at every breakpoint.

## Layout

The spatial unit is the visible grid cell `--grid-cell`: 32px on phones, 40px from 48em, 60px from 62em, built on an 8px module. Content sits in a grid-snapped frame `--frame-width` of `--frame-cols` cells (10 narrow, 16 from 48em, 20 from 80em), centred by a whole number of cells with CSS `round()` so anything placed in cell units lands on the grid lines; without `round()` support the frame sits flush left.

Block heights are whole cells: the nav is one cell tall from tablet up (two on phones), the hero title block is 5 / 4 / 3 cells. The hero is title, then the full-bleed hazard rule exactly on the grid line, then the full-width wiring diagram with the contact and CV buttons at its terminal node.

The circuit is one drawing with several layouts that keep the same nodes (WEB · FRONT, MÓVIL, API · AWS, DATOS, ERP · SAP, the language sub-nodes, the terminal) in the same order. On desktop the hero is a landscape staircase and the pinned stage uses a portrait column drawing that fills the left column, with the console on the right. Below 62em the stage drawing is replaced by a strip: the phone hero drawing scaled into an inset (16 rows in min(16rem, 30svh)) beside the layer readout, with the console on top. The strip draws strokes, nodes and mono labels larger in user units so its labels render near 11px and its node hit targets are at least 24px square. Panels pad 20px on phones and 24px from tablet. Page controls (buttons, nav, footer links) are at least 44px tall.

## Elevation & Depth

The sheet is flat. Paper, panels, buttons and diagram carry no shadows, gradients or glow; depth on paper comes from ink weight and the corner brackets alone. The one exception is the CRT console, which is a physical object and is lit as one: a soft cast shadow under the chassis, inset bevels on the face and screen recess, scanlines and a faint phosphor glow on the screen.

### Shadow Vocabulary
- **Chassis cast** (`box-shadow: inset 0 -3px 0 <enamel-shade>, 0 18px 28px -16px color-mix(in srgb, #111111 45%, transparent)`): the console body only.
- **Screen recess** (`box-shadow: inset 0 3px 6px color-mix(in srgb, <enamel-deep> 80%, transparent)`): the bezel around the CRT glass.
- **Phosphor glow** (`text-shadow: 0 0 0.3em color-mix(in srgb, #FFB000 32%, transparent)`; active tab `box-shadow: 0 0 0.6em` of the same): screen text and the active tab, on the black screen only.

### Named Rules
**The Flat Sheet Rule.** Nothing on the paper casts a shadow, glows or carries a gradient. Volume, shadow and glow belong only to the console object.

## Shapes

Every corner on the sheet is square: Chakra's radius scale is set to 0 for all levels, and buttons, inputs, panels and chips have no rounding. Frames are 1px ink rules; buttons use a 1.5px rule. Panels carry 14px corner brackets of 2px stroke set 3px outside the frame. Connectors are orthogonal paths with mitred joins and square caps; nodes are circles (filled ink layer nodes, ringed language nodes, a ringed terminal node). The hero warning node is a paper-filled triangle with a 2.5px red stroke and an exclamation mark.

The console is the one rounded silhouette (chassis radius 7% / 5.6%, screen 5% / 6%, and the 1px softened floppy slot), because it is a moulded object, not part of the drawing. These console radii are a scoped exception; no element on the sheet takes a radius.

## Components

### Buttons
Outlined signal switches that latch solid.
- **Shape:** square rectangle (0), 1.5px ink rule, at least 44px tall, 8px by 20px padding, 12px gap to a trailing arrow icon.
- **Default:** transparent fill, ink label in mono tracked caps (0.875rem, 0.18em).
- **Hover / Active / Latched:** fills solid ink with paper text, instantly, with no easing.
- **Focus:** the solid state plus a 2px Hazard Red outline at 3px offset.
- **Loading:** a small blinking block (1s, `steps(1)`) replaces the trailing icon and the control disables.
- **Disabled:** dashed Steel Muted rule and text on transparent.

### Cards / Containers (Panel)
- **Corner Style:** square (0) with four 14px corner brackets; brackets turn Hazard Red on the active panel.
- **Background:** Lab Paper.
- **Shadow Strategy:** none (see The Flat Sheet Rule).
- **Border:** 1px Drafting Ink.
- **Internal Padding:** 20px phones, 24px tablet up; an optional numbered header sits above the content.

### Inputs / Fields
- **Style:** 1px ink rule, transparent fill, square corners, Satoshi 1rem, 12px inline padding; labels in the mono label style above.
- **Focus:** rule turns Hazard Red plus a 2px red outline at 2px offset; no glow.
- **Error:** red rule; the message in mono 0.8125rem below.

### Navigation
- **Style:** one grid row; name code at left with a muted serial suffix ("// MOD-DL-01", hidden on phones), language switch and contact at right, all in the label style at 44px targets.
- **Hover:** text turns Hazard Text Red; no underline.
- **Language switch:** "ES / EN" codes; the current one sits in a 1px ink chip, the other is plain with a red hover.

### Section Header
"01 PERFIL": the zero-padded number in Hazard Text Red and the label in ink, mono tracked caps, inside one heading element.

### Hazard Rule
The single red line: 4px by default, 6px in the hero, optionally full-bleed, optionally carrying the warning-triangle node. Decorative and hidden from assistive technology.

### Wiring Diagram (signature)
Orthogonal connectors in red, amber and cobalt joining round layer and language nodes, labels in the display face (layers) and mono (languages). In the sequence, unlit wires and node rings are Steel Rule; the current is a single dash that steps along the wire (`stroke-dashoffset`, 160ms per slot, `steps(6, end)`), and a node switches from dim to full color in one step when the current arrives. Nodes are links with a red focus ring.

### Retro Console (signature)
A compact beige all-in-one CRT computer (WebGL, with a CSS-3D or flat fallback carrying the same HTML). The screen is an amber phosphor terminal on CRT Black with a boot sequence, tabs (active tab filled phosphor with black text), typed records, scanlines and a slow flicker.
- **Records:** each role and project shows its summary, its meta line and the layers it touched. A record longer than the screen is paginated: breaks fall at a sentence, then a clause, then a word; a status row shows the page readout and a bracketed key ("[MÁS ▸]" / "[MORE ▸]") to advance. Status text is phosphor-soft at 0.8em, 0.14em tracked caps, over a dim phosphor rule.
- **Sequence motion:** the console waits for the current to reach the node, then turns toward the visitor in 240ms over 4 quantised steps while the screen powers on (420ms, `steps(12, end)`, only scale and opacity move). The first reveal runs the full boot and typing; later steps type only the title and meta line (within 420ms), then show the body and chips at once. A new step cancels any power-on or typing still in flight.
- **Reduced motion:** the console stays still and every text shows at once.

## Do's and Don'ts

### Do:
- **Do** size and place blocks in whole `--grid-cell` units inside the grid frame so they land on the visible grid.
- **Do** draw frames, nodes and type in Drafting Ink (#111111) on Lab Paper (#F2EFE8), with square corners.
- **Do** keep red to the hazard rule, active-panel brackets, focus outlines and section numbers; use Hazard Text Red (#B3191F) for any red text under 24px.
- **Do** time every state change with `steps()` (signal switching on), and make reduced motion switch states instantly.
- **Do** keep labels, buttons and readouts in Share Tech Mono tracked caps (0.18em), and display text in Michroma tracked caps.
- **Do** keep page controls at least 44px tall, and diagram node targets at least 24px square where the drawing is scaled down.
- **Do** keep every circuit layout on the same nodes in the same order; only the drawing's shape changes per breakpoint.

### Don't:
- **Don't** add shadows, glows, gradients or texture to anything on the paper; those belong only to the console object.
- **Don't** round corners on the sheet; the console's moulded silhouette (including its 1px slot) is the only curve.
- **Don't** use amber or cobalt as fills, backgrounds or text; they are wire and node signals.
- **Don't** set Hazard Red (#E3242B) text under 24px, or Signal Amber or Dim Phosphor as text at all.
- **Don't** use smooth easing curves or floating motion; nothing drifts or eases loosely.
- **Don't** make the page dark: the only dark surface is the console's screen.
