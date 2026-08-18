import { createTamagui } from "tamagui";
import {
  createV5Theme,
  defaultChildrenThemes,
  defaultLightPalette,
  defaultDarkPalette,
  adjustPalette,
  type HSL,
} from "@tamagui/config/v5";
import { defaultConfig } from "@tamagui/config/v5";
import { animations } from "@tamagui/config/v5-css";
import { v5ComponentThemesWithInverses } from "@tamagui/themes/v5";
import { blue, blueDark, green, greenDark, orange, orangeDark } from "@tamagui/colors";

// Pastel-ify a Radix color scale: lower saturation and lift lightness toward
// white *proportionally* (not multiplicatively) so already-light steps
// (used for subtle component backgrounds like Button's default surface)
// don't collapse to near-white and lose visible contrast against the page
// background - a flat `l * 1.06` was doing exactly that in testing.
function pastelLight(hsl: HSL): HSL {
  return { ...hsl, s: hsl.s * 0.75, l: hsl.l + (100 - hsl.l) * 0.12 };
}
function pastelDark(hsl: HSL): HSL {
  return { ...hsl, s: hsl.s * 0.65 };
}

// Exported (not just used locally) so components that need raw color
// values for things Tamagui tokens can't reach into - like the `colors`
// array of a CSS gradient string - can reference the same pastel shades
// instead of hardcoding separate hex values. See src/lib/theme-gradients.ts.
export const pastelBlue = adjustPalette(blue, (hsl) => pastelLight(hsl));
export const pastelBlueDark = adjustPalette(blueDark, (hsl) => pastelDark(hsl));
export const pastelGreen = adjustPalette(green, (hsl) => pastelLight(hsl));
export const pastelGreenDark = adjustPalette(greenDark, (hsl) => pastelDark(hsl));
export const pastelOrange = adjustPalette(orange, (hsl) => pastelLight(hsl));
export const pastelOrangeDark = adjustPalette(orangeDark, (hsl) => pastelDark(hsl));

// Subtle blue-green tint on the base neutral scale (used everywhere via
// $background, $color1-12, $borderColor, etc.) so the whole app reads as
// blue-green-leaning rather than plain gray. Lightness is left untouched so
// existing contrast ratios between background/text steps don't change --
// only hue/saturation shift, giving surfaces a cohesive cool cast.
const BASE_TINT_HUE = 190;
function tintNeutral(hsl: HSL): HSL {
  return { ...hsl, h: BASE_TINT_HUE, s: Math.min(hsl.s + 4, 12) };
}

const tintedLightPalette = Object.values(
  adjustPalette(
    Object.fromEntries(defaultLightPalette.map((c, i) => [i, c])),
    (hsl) => tintNeutral(hsl),
  ),
);
const tintedDarkPalette = Object.values(
  adjustPalette(
    Object.fromEntries(defaultDarkPalette.map((c, i) => [i, c])),
    (hsl) => tintNeutral(hsl),
  ),
);

const themes = createV5Theme({
  lightPalette: tintedLightPalette,
  darkPalette: tintedDarkPalette,
  childrenThemes: {
    ...defaultChildrenThemes,
    blue: { light: pastelBlue, dark: pastelBlueDark },
    green: { light: pastelGreen, dark: pastelGreenDark },
  },
  // Accent drives every `theme="accent"` usage in the app (CTA buttons,
  // selected states, progress/slider fill, sent chat bubbles, etc.) - using
  // pastel orange here makes those existing highlight moments double as the
  // "orange as an accent color" requirement without touching each component.
  accent: { light: pastelOrange, dark: pastelOrangeDark },
  // Default componentThemes puts SliderThumb/ProgressIndicator/Tooltip on a
  // pale "surface" step, which (combined with a real accent color instead of
  // the default inverted-base accent) made the Slider thumb and Progress
  // fill nearly invisible. The "WithInverses" variant is Tamagui's own
  // built-in fix for exactly this: it points those three at the "accent"
  // template instead, so they render in the vivid accent color.
  componentThemes: v5ComponentThemesWithInverses,
  // The library's default $borderColor sits at the neutral palette's step 4,
  // which barely differs from $background in either scheme (measured via
  // getComputedStyle: light 85% lightness vs a 97% background; dark 14% vs an
  // 8% background) - and $borderColorHover/Focus/Press move it even closer to
  // $background instead of gaining contrast, a bug this app has been working
  // around ad-hoc in many individual components (RadioGroupItem, InputSimpleText,
  // etc.) by hardcoding `borderColor="$color7"`. Promoting the theme-wide
  // $borderColor to step 7 - and pinning hover/focus/press to that same step
  // instead of the library's relative offsets - fixes this at the token level:
  // light borders read darker (step 7 is 59% vs the old step 4's 85%), dark
  // borders read brighter (40% vs 14%), and hover/focus/press no longer fade
  // toward invisibility. `theme` here is the fully-resolved color1-12 set for
  // whichever theme is being built; component-only sub-themes (Button's
  // "surface2" template, etc.) don't carry a color7, so the guard leaves those
  // untouched rather than blanking their border with `undefined`.
  getTheme: ({ theme }): Record<string, string> =>
    theme.color7
      ? {
          borderColor: theme.color7,
          borderColorHover: theme.color7,
          borderColorFocus: theme.color7,
          borderColorPress: theme.color7,
        }
      : {},
});

export const config = createTamagui({
  ...defaultConfig,
  themes,
  animations,
});

export type Conf = typeof config;

export default config;
