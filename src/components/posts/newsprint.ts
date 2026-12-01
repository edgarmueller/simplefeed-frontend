import "@fontsource-variable/source-serif-4";
import "@fontsource/unifrakturmaguntia";

/** Shared look of the newspaper-styled feed. */
export const serif = "'Source Serif 4 Variable', Georgia, 'Times New Roman', serif";

/** A warm paper tone, or the plain dark background in dark mode. */
export const newsprint = { base: "#fbf9f4", _dark: "bg.subtle" } as const;

/** The color of section labels, like a paper's red kicker. */
export const kicker = { base: "red.700", _dark: "red.300" } as const;
