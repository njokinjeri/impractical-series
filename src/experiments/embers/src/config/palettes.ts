import type { PaletteKey, ThemePaletteEntry, TitleGradientEntry } from '../types/embers.ts';

export const PALETTE_KEYS: readonly PaletteKey[] = ['fire', 'cold', 'ember', 'divine'];

export const PALETTES: Record<PaletteKey, ThemePaletteEntry> = {
  fire: {
    dark: [
      [1.0, 0.96, 0.8],
      [1.0, 0.74, 0.22],
      [1.0, 0.36, 0.05],
      [0.55, 0.08, 0.02],
    ],
    light: [
      [0.98, 0.68, 0.12],
      [0.86, 0.26, 0.04],
      [0.54, 0.09, 0.02],
      [0.18, 0.04, 0.02],
    ],
  },
  cold: {
    dark: [
      [1.0, 0.98, 0.95],
      [0.7, 0.9, 1.0],
      [0.2, 0.55, 0.95],
      [0.04, 0.1, 0.35],
    ],
    light: [
      [0.24, 0.64, 0.96],
      [0.08, 0.36, 0.76],
      [0.04, 0.18, 0.48],
      [0.02, 0.07, 0.22],
    ],
  },
  ember: {
    dark: [
      [1.0, 0.85, 0.65],
      [0.95, 0.4, 0.2],
      [0.7, 0.12, 0.08],
      [0.28, 0.03, 0.02],
    ],
    light: [
      [0.92, 0.42, 0.14],
      [0.68, 0.14, 0.06],
      [0.38, 0.05, 0.03],
      [0.14, 0.02, 0.02],
    ],
  },
  divine: {
    dark: [
      [1.0, 0.99, 0.92],
      [1.0, 0.9, 0.55],
      [0.95, 0.7, 0.25],
      [0.55, 0.32, 0.08],
    ],
    light: [
      [0.92, 0.7, 0.16],
      [0.72, 0.44, 0.06],
      [0.46, 0.24, 0.03],
      [0.2, 0.1, 0.02],
    ],
  },
};

export const PALETTE_LABELS: Record<PaletteKey, string> = {
  fire: 'Fire',
  cold: 'Cold',
  ember: 'Ember',
  divine: 'Divine',
};

export const TITLE_GRADIENTS: Record<PaletteKey, TitleGradientEntry> = {
  fire: {
    dark: 'linear-gradient(180deg, #ffffff 0%, #ffd584 42%, #ff6a1a 78%, #b81d04 100%)',
    light: 'linear-gradient(180deg, #1a0703 0%, #8f1d07 45%, #e04810 80%, #f59e0b 100%)',
  },
  cold: {
    dark: 'linear-gradient(180deg, #ffffff 0%, #b8e4ff 42%, #3b9eff 78%, #0c2b7a 100%)',
    light: 'linear-gradient(180deg, #061838 0%, #0d3b7d 45%, #1d70c8 80%, #64b5f6 100%)',
  },
  ember: {
    dark: 'linear-gradient(180deg, #fff0de 0%, #ff9e75 42%, #d9381e 78%, #5c0905 100%)',
    light: 'linear-gradient(180deg, #1c0504 0%, #73130b 45%, #c42b16 80%, #f07844 100%)',
  },
  divine: {
    dark: 'linear-gradient(180deg, #fffef5 0%, #ffe999 42%, #e6a82e 78%, #7a4609 100%)',
    light: 'linear-gradient(180deg, #1f1202 0%, #754906 45%, #c98614 80%, #f5c43d 100%)',
  },
};