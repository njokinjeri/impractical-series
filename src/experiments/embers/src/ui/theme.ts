import {
  PALETTES,
  PALETTE_LABELS,
  TITLE_GRADIENTS,
} from '../config/palettes.ts';
import type { EmberUniforms } from '../scene/renderer.ts';
import type {
  EmberParameters,
  PaletteKey,
  ThemeMode,
} from '../types/embers.ts';

const THEME_STORAGE_KEY = 'embers-theme';

export interface ThemeController {
  getTheme: () => ThemeMode;
  setTheme: (theme: ThemeMode, immediate: boolean) => void;
  applyPalette: (paletteKey: PaletteKey) => void;
}

export function createThemeController(
  params: EmberParameters,
  uniforms: EmberUniforms,
  onThemeApplied: (theme: ThemeMode) => void
): ThemeController {
  const rootEl = document.documentElement;
  const vignetteEl = document.getElementById('vignette');
  const palNameEl = document.getElementById('palName');
  const themeBtn = document.getElementById('theme');

  let currentTheme: ThemeMode = 'dark';

  const applyPalette = (paletteKey: PaletteKey): void => {
    const entry = PALETTES[paletteKey] ?? PALETTES.fire;
    const ramp = currentTheme === 'light' ? entry.light : entry.dark;

    uniforms.uC0.value.set(...ramp[0]);
    uniforms.uC1.value.set(...ramp[1]);
    uniforms.uC2.value.set(...ramp[2]);
    uniforms.uC3.value.set(...ramp[3]);

    const gradients = TITLE_GRADIENTS[paletteKey] ?? TITLE_GRADIENTS.fire;
    rootEl.style.setProperty(
      '--title-grad',
      currentTheme === 'light' ? gradients.light : gradients.dark
    );

    document.querySelectorAll<HTMLElement>('.pal').forEach((btn) => {
      btn.classList.toggle('sel', btn.dataset.k === paletteKey);
    });

    const accentSource =
      currentTheme === 'light' ? entry.light[1] : entry.dark[2];
    const accentHex =
      '#' +
      accentSource
        .map((channel) =>
          Math.round(Math.min(1, channel) * 255)
            .toString(16)
            .padStart(2, '0')
        )
        .join('');
    rootEl.style.setProperty('--accent', accentHex);

    if (palNameEl) {
      palNameEl.textContent = PALETTE_LABELS[paletteKey];
    }
  };

  const setTheme = (theme: ThemeMode, immediate: boolean): void => {
    const isLight = theme === 'light';

    if (!immediate) {
      document.body.style.transition = 'none';
      rootEl.style.transition = 'none';
      if (vignetteEl) {
        vignetteEl.style.transition = 'none';
      }
      window.setTimeout(() => {
        document.body.style.transition = '';
        rootEl.style.transition = '';
        if (vignetteEl) {
          vignetteEl.style.transition = '';
        }
      }, 50);
    }

    currentTheme = theme;
    rootEl.classList.toggle('light', isLight);
    onThemeApplied(theme);
    applyPalette(params.palette);

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  };

  let savedTheme: ThemeMode = 'dark';
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      savedTheme = stored;
    }
  } catch {
    // Ignore storage access errors
  }

  setTheme(savedTheme, true);

  themeBtn?.addEventListener('click', () => {
    setTheme(currentTheme === 'light' ? 'dark' : 'light', false);
  });

  return {
    getTheme: () => currentTheme,
    setTheme,
    applyPalette,
  };
}
