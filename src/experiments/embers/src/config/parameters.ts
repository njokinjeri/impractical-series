import type { EmberParameters, SliderConfig } from '../types/embers.ts';

export const DEG_TO_RAD = Math.PI / 180;

export const PREFERS_REDUCED_MOTION =
  typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const IS_SMALL_VIEWPORT =
  typeof window !== 'undefined' && matchMedia('(pointer:coarse)').matches;

export const QUALITY_SCALE = IS_SMALL_VIEWPORT ? 0.32 : 1;

export const DEFAULT_PARAMETERS: Readonly<EmberParameters> = Object.freeze({
  fan: 118,
  featLen: 5.6,
  tailLen: 6.0,
  flapSpeed: PREFERS_REDUCED_MOTION ? 0 : 0.5,
  glow: 0.30,
  emberDrift: 1.0,
  palette: 'cold',
});

export const SLIDER_CONFIGS: readonly SliderConfig[] = [
  ['fan', 'Wing spread', 40, 150, 1],
  ['featLen', 'Feather length', 2.5, 7.5, 0.01],
  ['tailLen', 'Tail length', 4.0, 8.0, 0.05],
  ['flapSpeed', 'Flap speed', 0, 3, 0.05],
  ['glow', 'Glow', 0, 1.5, 0.05],
  ['emberDrift', 'Ember drift', 0, 2.5, 0.05],
];


export function createInitialParameters(): EmberParameters {
  return { ...DEFAULT_PARAMETERS };
}