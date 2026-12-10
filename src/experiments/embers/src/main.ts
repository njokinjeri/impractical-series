import './styles/main.css';
import { createInitialParameters, DEG_TO_RAD, PREFERS_REDUCED_MOTION } from './config/parameters.ts';
import { createPhoenixGeometry } from './geometry/phoenixGeometry.ts';
import { createCameraController } from './scene/cameraController.ts';
import { createEmberScene } from './scene/renderer.ts';
import { initControls } from './ui/controls.ts';
import { createThemeController } from './ui/theme.ts';

const TARGET_FRAME_MS = 1000 / 60;

function bootstrap(): void {
  const canvasEl = document.getElementById('c');
  if (!(canvasEl instanceof HTMLCanvasElement)) {
    throw new Error('Expected canvas element with id "c".');
  }

  const params = createInitialParameters();
  const { geometry, particleCount } = createPhoenixGeometry();
  const sceneCtx = createEmberScene(canvasEl, geometry, {
    featLen: params.featLen,
    tailLen: params.tailLen,
    glow: params.glow,
  });

  const themeController = createThemeController(params, sceneCtx.uniforms, (theme) => {
    sceneCtx.applySceneTheme(theme);
  });

  const autoStartMs = performance.now();
  let riseStartMs = autoStartMs;

  const cameraController = createCameraController(canvasEl, sceneCtx.camera, autoStartMs);

  initControls(params, particleCount, {
    onPaletteChange: (palette) => {
      themeController.applyPalette(palette);
    },
    onReplayRise: () => {
      riseStartMs = performance.now();
    },
  });

  window.addEventListener('resize', sceneCtx.resize);

  const fpsEl = document.getElementById('fps');
  let lastFpsSampleMs = performance.now();
  let frameCounter = 0;
  let lastRenderMs = 0;
  let flapPhase = 0;
  let prevTimeSec = 0;

  const wingWave = (x: number): number => Math.sin(x) - 0.28 * Math.sin(2 * x);

  const renderLoop = (nowMs: number): void => {
    requestAnimationFrame(renderLoop);

    const timeSec = nowMs / 1000;

    if (document.hidden) {
      prevTimeSec = timeSec;
      return;
    }

    if (nowMs - lastRenderMs < TARGET_FRAME_MS - 1) {
      return;
    }
    lastRenderMs = nowMs;

    const formProgress = PREFERS_REDUCED_MOTION ? 1 : Math.min(1, (nowMs - riseStartMs) / 8000);

    flapPhase += Math.min(0.1, timeSec - prevTimeSec) * params.flapSpeed;
    prevTimeSec = timeSec;

    const wingAmplitude = 13 * DEG_TO_RAD * formProgress;

    sceneCtx.uniforms.uPh.value = flapPhase;
    sceneCtx.uniforms.uTime.value = timeSec;
    sceneCtx.uniforms.uForm.value = formProgress;
    sceneCtx.uniforms.uA0.value = -6 * DEG_TO_RAD + wingAmplitude * wingWave(flapPhase);
    sceneCtx.uniforms.uWr.value = 0.7 * wingAmplitude * wingWave(flapPhase - 0.9);
    sceneCtx.uniforms.uFan.value = params.fan * DEG_TO_RAD;
    sceneCtx.uniforms.uLen.value = params.featLen;
    sceneCtx.uniforms.uTailLen.value = params.tailLen;
    sceneCtx.uniforms.uEmberDrift.value = params.emberDrift;

    sceneCtx.points.rotation.y = Math.sin(timeSec * 0.3) * 0.08;
    sceneCtx.points.position.y = -0.12 * Math.cos(flapPhase) * (13 / 20) * formProgress;

    cameraController.update(nowMs, sceneCtx.getBaseDistance());
    sceneCtx.renderFrame(themeController.getTheme(), params.glow);

    frameCounter++;
    if (nowMs - lastFpsSampleMs > 500) {
      if (fpsEl) {
        fpsEl.textContent = String(Math.round((frameCounter * 1000) / (nowMs - lastFpsSampleMs)));
      }
      frameCounter = 0;
      lastFpsSampleMs = nowMs;
    }
  };

  requestAnimationFrame(renderLoop);
}

if (document.readyState === 'complete') {
  bootstrap();
} else {
  window.addEventListener('load', bootstrap, { once: true });
}