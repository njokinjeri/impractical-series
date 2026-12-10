export type ThemeMode = 'dark' | 'light';

export type PaletteKey = 'fire' | 'cold' | 'ember' | 'divine';

export type RgbTuple = readonly [number, number, number];

export type PaletteRamp = readonly [RgbTuple, RgbTuple, RgbTuple, RgbTuple];

export type SliderParamKey = 'fan' | 'featLen' | 'tailLen' | 'flapSpeed' | 'glow' | 'emberDrift';

export interface ThemePaletteEntry {
  readonly dark: PaletteRamp;
  readonly light: PaletteRamp;
}

export interface TitleGradientEntry {
  readonly dark: string;
  readonly light: string;
}

export interface EmberParameters {
  fan: number;
  featLen: number;
  tailLen: number;
  flapSpeed: number;
  glow: number;
  palette: PaletteKey;
}

export type NumericParameterKey = Exclude<keyof EmberParameters, 'palette'>;

export type SliderConfig = readonly [
  key: NumericParameterKey,
  label: string,
  min: number,
  max: number,
  step: number,
];

export interface PhoenixParticleAttributes {
  t: number[];
  u: number[];
  s: number[];
  side: number[];
  r: number[];
}

export interface EmberParameters {
  fan: number;
  featLen: number;
  tailLen: number;
  flapSpeed: number;
  glow: number;
  emberDrift: number;
  palette: PaletteKey;
}

