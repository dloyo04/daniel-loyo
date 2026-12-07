import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

/**
 * Retro schematic visual system (light paper ground only).
 *
 * Raw values live under `colors.schematic.*`; components consume the semantic
 * tokens below. Contrast on paper (#F2EFE8), then on a grid line (#DAD8D3):
 * ink 16.4:1 / 13.3:1; hazard 4.0:1 / 3.2:1, so it only draws marks, rules
 * and text of 24px or more; hazardText 6.0:1 / 4.8:1 for smaller red text;
 * steel.800 (muted) 6.8:1 / 5.5:1. Signal amber is ~1.9:1, so it never
 * carries text on paper: it is a node/state signal only.
 */
const config = defineConfig({
  globalCss: {
    ":root": {
      // Visible modular grid cell: 8px module multiples, larger on wide screens.
      "--grid-cell": "32px",
      // Grid-snapped content frame (GridFrame). `--frame-cols` must match the
      // hero wiring diagram layouts: narrow 10, medium 16 (md), wide 20 (xl).
      "--frame-cols": "10",
      "--frame-width": "calc(var(--grid-cell) * var(--frame-cols))",
      // Fallback: frame flush left. With round() the frame is centred but
      // offset by whole cells, so its content stays on the grid lines.
      "--frame-offset": "0px",
      "@supports (width: round(down, 1px, 1px))": {
        "--frame-offset": "max(0px, round(down, (100% - var(--frame-width)) / 2, var(--grid-cell)))",
      },
      "@media screen and (min-width: 48em)": { "--grid-cell": "40px", "--frame-cols": "16" },
      "@media screen and (min-width: 62em)": { "--grid-cell": "60px" },
      "@media screen and (min-width: 80em)": { "--frame-cols": "20" },
    },
    html: {
      scrollbarColor: "{colors.ink} {colors.ground}",
      caretColor: "{colors.accent}",
    },
    body: {
      bg: "ground",
      color: "ink",
      fontFamily: "body",
      overflowX: "clip",
      backgroundImage:
        "linear-gradient({colors.grid} 1px, transparent 1px), linear-gradient(90deg, {colors.grid} 1px, transparent 1px)",
      backgroundSize: "var(--grid-cell) var(--grid-cell)",
      backgroundPosition: "-1px -1px",
    },
    "::selection": {
      bg: "accent",
      color: "ground",
    },
    "*, *::before, *::after": {
      _motionReduce: {
        animationDuration: "0.01ms !important",
        animationIterationCount: "1 !important",
        transitionDuration: "0.01ms !important",
        scrollBehavior: "auto !important",
      },
    },
  },

  theme: {
    tokens: {
      colors: {
        schematic: {
          paper: { value: "#F2EFE8" },
          ink: { value: "#111111" },
          hazard: { value: "#E3242B" },
          // Darker hazard for red text under 24px (numerals, counters, hovers).
          hazardText: { value: "#B3191F" },
          amber: { value: "#F5A800" },
          cobalt: { value: "#1F4FD8" },
          steel: {
            300: { value: "#C9CBCC" },
            500: { value: "#8C9196" },
            700: { value: "#5E6266" },
            // Muted text: holds 4.5:1 even where it crosses a grid line.
            800: { value: "#4F5357" },
          },
          phosphor: { value: "#FFB000" },
          phosphorDim: { value: "#A87400" },
          // Body copy on the CRT screen: 7.9:1 on `screen` (phosphorDim is ~3.7:1,
          // so it only draws rules and borders).
          phosphorSoft: { value: "#D99A1A" },
          screen: { value: "#0E0C08" },
          // Beige enamel of the console chassis, a shade warmer than the paper.
          enamel: {
            base: { value: "#E6DFCD" },
            shade: { value: "#D6CDB6" },
            deep: { value: "#BDB299" },
          },
          slot: { value: "#2B2720" },
          dark: {
            paper: { value: "#121315" },
            ink: { value: "#F0EDE6" },
            hazard: { value: "#FF4A50" },
            hazardText: { value: "#FF6B70" },
            muted: { value: "#A6ABB0" },
            rule: { value: "#52575E" },
            grid: { value: "rgba(240, 237, 230, 0.08)" },
            enamelBase: { value: "#2A2C30" },
            enamelShade: { value: "#1F2125" },
            enamelDeep: { value: "#141619" },
          },
        },
      },
      fonts: {
        body: { value: "var(--font-satoshi), system-ui, sans-serif" },
        heading: { value: "var(--font-display), var(--font-satoshi), sans-serif" },
        mono: { value: "var(--font-mono), ui-monospace, monospace" },
      },
      spacing: {
        module: { value: "8px" },
        cell: { value: "var(--grid-cell)" },
      },
    },

    semanticTokens: {
      colors: {
        // World tokens (light paper default, dark graphite supported)
        ground: { value: { _light: "{colors.schematic.paper}", _dark: "{colors.schematic.dark.paper}" } },
        ink: { value: { _light: "{colors.schematic.ink}", _dark: "{colors.schematic.dark.ink}" } },
        accent: { value: { _light: "{colors.schematic.hazard}", _dark: "{colors.schematic.dark.hazard}" } },
        accentText: { value: { _light: "{colors.schematic.hazardText}", _dark: "{colors.schematic.dark.hazardText}" } },
        signal: {
          amber: { value: "{colors.schematic.amber}" },
          cobalt: { value: "{colors.schematic.cobalt}" },
        },
        rule: { value: { _light: "{colors.schematic.steel.500}", _dark: "{colors.schematic.dark.rule}" } },
        grid: { value: { _light: "rgba(94, 98, 102, 0.16)", _dark: "{colors.schematic.dark.grid}" } },
        muted: { value: { _light: "{colors.schematic.steel.800}", _dark: "{colors.schematic.dark.muted}" } },
        crt: {
          phosphor: { value: "{colors.schematic.phosphor}" },
          phosphorDim: { value: "{colors.schematic.phosphorDim}" },
          phosphorSoft: { value: "{colors.schematic.phosphorSoft}" },
          screen: { value: "{colors.schematic.screen}" },
        },
        console: {
          enamel: { value: { _light: "{colors.schematic.enamel.base}", _dark: "{colors.schematic.dark.enamelBase}" } },
          shade: { value: { _light: "{colors.schematic.enamel.shade}", _dark: "{colors.schematic.dark.enamelShade}" } },
          deep: { value: { _light: "{colors.schematic.enamel.deep}", _dark: "{colors.schematic.dark.enamelDeep}" } },
          slot: { value: "{colors.schematic.slot}" },
        },

        // Legacy aliases still used by section components
        background: { value: "{colors.ground}" },
        heading: { value: "{colors.ink}" },
        text: { value: "{colors.ink}" },
        primary: { value: "{colors.ink}" },
        secondary: { value: "{colors.muted}" },

        // Chakra defaults remapped so built-in components sit on the paper ground
        bg: {
          DEFAULT: { value: "{colors.ground}" },
          panel: { value: "{colors.ground}" },
        },
        fg: {
          DEFAULT: { value: "{colors.ink}" },
          muted: { value: "{colors.muted}" },
        },
        border: {
          DEFAULT: { value: "{colors.ink}" },
        },
        gray: {
          focusRing: { value: "{colors.accent}" },
        },
      },
      radii: {
        // Square corners everywhere: the world has no rounded or pill shapes.
        l1: { value: "0" },
        l2: { value: "0" },
        l3: { value: "0" },
      },
    },

    keyframes: {
      signalBlink: {
        "0%, 49%": { opacity: "1" },
        "50%, 100%": { opacity: "0" },
      },
    },

    textStyles: {
      display: {
        value: {
          fontFamily: "heading",
          fontWeight: "normal",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          lineHeight: "1.05",
          color: "ink",
        },
      },
      h1: {
        value: {
          fontFamily: "heading",
          fontSize: "clamp(1.5rem, 1.1rem + 1.6vw, 2.25rem)",
          fontWeight: "normal",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          lineHeight: "1.05",
          color: "heading",
        },
      },
      h2: {
        value: {
          fontFamily: "heading",
          fontSize: "md",
          fontWeight: "normal",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "heading",
        },
      },
      h3: {
        value: {
          fontFamily: "heading",
          fontSize: "0.8125rem",
          fontWeight: "normal",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          lineHeight: "1.5",
          color: "heading",
        },
      },
      body: {
        value: {
          fontSize: "sm",
          fontWeight: "normal",
          color: "text",
          lineHeight: "1.7",
        },
      },
      muted: {
        value: {
          fontFamily: "mono",
          fontSize: "0.8125rem",
          fontWeight: "normal",
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          lineHeight: "1.5",
          color: "muted",
        },
      },
      label: {
        value: {
          fontFamily: "mono",
          fontSize: "0.8125rem",
          fontWeight: "normal",
          textTransform: "uppercase",
          letterSpacing: "0.18em",
          lineHeight: "1.2",
          color: "ink",
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
