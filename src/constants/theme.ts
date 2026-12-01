/**
 * CampusStore design tokens.
 *
 * Every screen and component reads colours, spacing and font sizes from here,
 * so the whole look of the app can be changed in one place.
 *
 * Palette: navy blue for the brand, cool grey for the page and white for
 * surfaces – a clean, professional look with strong text contrast.
 */

export const Colors = {
  primary: '#1B2A4A', // navy – header, brand, highlights
  primaryDark: '#132038', // deeper navy – location strip inside header
  onPrimary: '#FFFFFF', // text placed on top of primary
  onPrimaryMuted: '#B8C3D9', // secondary text on top of primary

  accent: '#DCE3EF', // soft blue-grey – app name, hours badge
  onAccent: '#1B2A4A',

  background: '#F3F4F6', // light grey – page background
  surface: '#FFFFFF', // cards, search box
  border: '#E1E4EA',

  textPrimary: '#111827',
  textSecondary: '#4B5563',
  placeholder: '#9CA3AF',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const FontSize = {
  caption: 12,
  body: 14,
  bodyLarge: 16,
  title: 20,
  headline: 26,
} as const;
