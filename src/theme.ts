import "@fontsource-variable/source-serif-4";
import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

export const serif = "'Source Serif 4 Variable', Georgia, 'Times New Roman', serif";

/**
 * The site reads like a newspaper: serif type, ink on warm paper, hairline
 * rules and square corners. The gray scale is swapped for a warm one, so
 * everything built on gray (buttons, borders, muted text) follows along.
 */
const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: serif },
        body: { value: serif },
      },
      colors: {
        gray: {
          50: { value: "#faf8f2" },
          100: { value: "#f1ece1" },
          200: { value: "#e2dbcb" },
          300: { value: "#ccc3b0" },
          400: { value: "#a79e8b" },
          500: { value: "#857c6b" },
          600: { value: "#645d50" },
          700: { value: "#4a443a" },
          800: { value: "#312d27" },
          900: { value: "#1f1c18" },
          950: { value: "#141210" },
        },
      },
    },
    semanticTokens: {
      colors: {
        bg: {
          DEFAULT: { value: { _light: "{colors.gray.50}", _dark: "{colors.gray.950}" } },
          panel: { value: { _light: "{colors.gray.50}", _dark: "{colors.gray.900}" } },
        },
        fg: {
          DEFAULT: { value: { _light: "{colors.gray.950}", _dark: "{colors.gray.50}" } },
        },
        /** The color of section labels, like a paper's red kicker. */
        kicker: { value: { _light: "{colors.red.700}", _dark: "{colors.red.300}" } },
      },
      radii: {
        l1: { value: "0" },
        l2: { value: "1px" },
        l3: { value: "2px" },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
