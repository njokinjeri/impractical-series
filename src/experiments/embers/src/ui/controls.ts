import {
  DEFAULT_PARAMETERS,
  IS_SMALL_VIEWPORT,
  SLIDER_CONFIGS,
} from '../config/parameters.ts';
import { PALETTES, PALETTE_KEYS, PALETTE_LABELS } from '../config/palettes.ts';
import type { EmberParameters, PaletteKey } from '../types/embers.ts';

export interface ControlsCallbacks {
  onPaletteChange: (palette: PaletteKey) => void;
  onReplayRise: () => void;
}

export function initControls(
  params: EmberParameters,
  particleCount: number,
  callbacks: ControlsCallbacks
): void {
  const slidersContainer = document.getElementById('sliders');
  const palettesContainer = document.getElementById('palettes');
  const panelEl = document.getElementById('panel');
  const shutBtn = document.getElementById('shut');
  const resetBtn = document.getElementById('reset');
  const replayBtn = document.getElementById('replay');
  const cntEl = document.getElementById('cnt');

  if (cntEl) {
    cntEl.textContent = particleCount.toLocaleString();
  }

  const syncFunctions: Array<() => void> = [];

  for (const [key, label, min, max, step] of SLIDER_CONFIGS) {
    const row = document.createElement('label');
    row.className = 'row';

    const labelSpan = document.createElement('span');
    labelSpan.textContent = label;

    const outputEl = document.createElement('output');

    const inputEl = document.createElement('input');
    inputEl.type = 'range';
    inputEl.min = String(min);
    inputEl.max = String(max);
    inputEl.step = String(step);

    const decimals = step < 0.01 ? 3 : step < 1 ? 2 : 0;
    const formatValue = (val: number): string => Number(val).toFixed(decimals);

    const sync = (): void => {
      const currentValue = params[key];
      inputEl.value = String(currentValue);
      outputEl.textContent = formatValue(currentValue);
    };

    inputEl.addEventListener('input', () => {
      const numericValue = Number(inputEl.value);
      params[key] = numericValue;
      outputEl.textContent = formatValue(numericValue);
    });

    row.append(labelSpan, outputEl, inputEl);
    syncFunctions.push(sync);
    sync();
    slidersContainer?.appendChild(row);
  }

  const toHex = (rgb: readonly [number, number, number]): string =>
    '#' +
    rgb
      .map((channel) =>
        Math.round(Math.min(1, channel) * 255)
          .toString(16)
          .padStart(2, '0')
      )
      .join('');

  for (const key of PALETTE_KEYS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pal';
    btn.dataset.k = key;
    btn.title = PALETTE_LABELS[key];
    btn.setAttribute('aria-label', `${PALETTE_LABELS[key]} palette`);

    const darkRamp = PALETTES[key].dark;
    btn.style.background = `linear-gradient(135deg,${toHex(darkRamp[0])} 0%,${toHex(
      darkRamp[1]
    )} 35%,${toHex(darkRamp[2])} 68%,${toHex(darkRamp[3])} 100%)`;

    btn.addEventListener('click', () => {
      params.palette = key;
      callbacks.onPaletteChange(key);
    });

    palettesContainer?.appendChild(btn);
  }

  callbacks.onPaletteChange(params.palette);

  if (IS_SMALL_VIEWPORT) {
    panelEl?.classList.add('shut');
  }

  shutBtn?.addEventListener('click', () => {
    panelEl?.classList.toggle('shut');
  });

  resetBtn?.addEventListener('click', () => {
    Object.assign(params, DEFAULT_PARAMETERS);
    for (const sync of syncFunctions) {
      sync();
    }
    callbacks.onPaletteChange(params.palette);
  });

  replayBtn?.addEventListener('click', () => {
    callbacks.onReplayRise();
  });
}
