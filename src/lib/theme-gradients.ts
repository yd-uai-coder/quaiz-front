import {
  pastelBlue,
  pastelBlueDark,
  pastelGreen,
  pastelGreenDark,
  pastelOrange,
  pastelOrangeDark,
} from "../../tamagui.config";

// LinearGradient/backgroundImage strings can't resolve Tamagui `$tokens`
// (they're plain CSS), so these are built from the same pastel palettes the
// theme itself uses, picked directly per light/dark instead.

// Subtle wash for large surfaces (Header) - light enough that the default
// text color stays legible without an explicit white/black override.
export const BLUE_GREEN_GRADIENT_LIGHT = `linear-gradient(120deg, ${pastelBlue.blue4} 0%, ${pastelGreen.green4} 100%)`;
export const BLUE_GREEN_GRADIENT_DARK = `linear-gradient(120deg, ${pastelBlueDark.blue4} 0%, ${pastelGreenDark.green4} 100%)`;

// Bolder/more saturated variant for "hero" cards that use solid white text
// on top (matches the vividness of the $color9 solid fill it replaces).
export const BLUE_GREEN_GRADIENT_VIVID_LIGHT = `linear-gradient(120deg, ${pastelBlue.blue9} 0%, ${pastelGreen.green9} 100%)`;
export const BLUE_GREEN_GRADIENT_VIVID_DARK = `linear-gradient(120deg, ${pastelBlueDark.blue9} 0%, ${pastelGreenDark.green9} 100%)`;

// Header can't gate this on `resolvedTheme` React state (that would need the
// same mounted-until-hydrated guard as everywhere else, which visibly delays
// applying the dark gradient on every reload until hydration completes).
// Instead it renders both rules and lets plain CSS pick one via the
// `t_dark`/`t_light` class NextThemeProvider's pre-hydration blocking script
// already sets on <html> (see ThemeScript in
// @tamagui/next-theme/src/NextThemeProvider.tsx) - same class the rest of
// the app's Tamagui-token-driven colors rely on to avoid a flash already.
export const BLUE_GREEN_GRADIENT_CSS = `
.appHeaderGradient {
  background-image: ${BLUE_GREEN_GRADIENT_LIGHT};
}
html.t_dark .appHeaderGradient {
  background-image: ${BLUE_GREEN_GRADIENT_DARK};
}
`;

// AppShell's page background in light mode only - dark mode is left as the
// ambient theme background (unchanged). Applied via plain CSS gated on the
// `t_light` class (same technique as BLUE_GREEN_GRADIENT_CSS above) rather
// than React state, to avoid a flash before hydration.
export const APP_BACKGROUND_LIGHT = "#F5F7FD";
export const APP_BACKGROUND_CSS = `
html.t_light .appBackground {
  background-color: ${APP_BACKGROUND_LIGHT};
}
`;

export function useBlueGreenGradientVivid(resolvedTheme: string | undefined) {
  return resolvedTheme === "dark"
    ? BLUE_GREEN_GRADIENT_VIVID_DARK
    : BLUE_GREEN_GRADIENT_VIVID_LIGHT;
}

// Chart palette in the requested green/blue/orange distribution order, with
// a lighter green as the 4th shade so a fourth slice still reads as part of
// the green-majority scheme rather than introducing a new hue. A 5th shade
// (lighter blue) was added because PieChart assigns colors via
// `shades[index % shades.length]`, and with only 4 shades a 5th slice wrapped
// around to shades[0] and became indistinguishable from the 1st slice.
const CHART_PALETTE_LIGHT = [
  pastelGreen.green9,
  pastelBlue.blue9,
  pastelOrange.orange9,
  pastelGreen.green6,
  pastelBlue.blue6,
];
const CHART_PALETTE_DARK = [
  pastelGreenDark.green9,
  pastelBlueDark.blue9,
  pastelOrangeDark.orange9,
  pastelGreenDark.green6,
  pastelBlueDark.blue6,
];

export function useChartPalette(resolvedTheme: string | undefined) {
  return resolvedTheme === "dark" ? CHART_PALETTE_DARK : CHART_PALETTE_LIGHT;
}

// Raw solid green, for spots where a Tamagui `theme="green"` scope doesn't
// reach the element that needs it (e.g. Switch's outer frame only themes its
// Thumb sub-component, so `backgroundColor="$color9"` on the frame itself
// resolves against the ambient/base palette instead of green and stays pale).
export function useGreenSolid(resolvedTheme: string | undefined) {
  return resolvedTheme === "dark" ? pastelGreenDark.green9 : pastelGreen.green9;
}
