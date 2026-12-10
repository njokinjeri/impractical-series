import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { DEG_TO_RAD, IS_SMALL_VIEWPORT } from '../config/parameters.ts';
import { EMBER_FRAGMENT_SHADER } from '../shaders/ember.frag.ts';
import { EMBER_VERTEX_SHADER } from '../shaders/ember.vert.ts';
import type { ThemeMode } from '../types/embers.ts';
import { Item } from 'three/examples/jsm/inspector/ui/Item.js';
import { WaterNode } from 'three/examples/jsm/objects/Water2Mesh.js';

export interface EmberUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uEmberDrift: THREE.IUniform<number>;
  uTime: THREE.IUniform<number>;
  uForm: THREE.IUniform<number>;
  uScale: THREE.IUniform<number>;
  uSize: THREE.IUniform<number>;
  uA0: THREE.IUniform<number>;
  uWr: THREE.IUniform<number>;
  uFan: THREE.IUniform<number>;
  uBend: THREE.IUniform<number>;
  uLen: THREE.IUniform<number>;
  uTailLen: THREE.IUniform<number>;
  uPh: THREE.IUniform<number>;
  uLight: THREE.IUniform<number>;
  uC0: THREE.IUniform<THREE.Vector3>;
  uC1: THREE.IUniform<THREE.Vector3>;
  uC2: THREE.IUniform<THREE.Vector3>;
  uC3: THREE.IUniform<THREE.Vector3>;
}

export interface EmberSceneContext {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  material: THREE.ShaderMaterial;
  uniforms: EmberUniforms;
  points: THREE.Points;
  resize: () => void;
  applySceneTheme: (theme: ThemeMode) => void;
  renderFrame: (theme: ThemeMode, glowStrength: number) => void;
  getBaseDistance: () => number;
}

export function createEmberScene(
  canvas: HTMLCanvasElement,
  geometry: THREE.BufferGeometry,
  initialParams: { featLen: number; tailLen: number; glow: number },
): EmberSceneContext {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: 'high-performance',
  });

  const pixelRatio = Math.min(window.devicePixelRatio || 1, IS_SMALL_VIEWPORT ? 1.15 : 1.25);
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x020101, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x020101, 0.026);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);

  const uniforms: EmberUniforms = {
    uEmberDrift: { value: 1.0 },
    uTime: { value: 0 },
    uForm: { value: 0 },
    uScale: { value: 800 },
    uSize: { value: 0.0145 },
    uA0: { value: 0 },
    uWr: { value: 0 },
    uFan: { value: 0 },
    uBend: { value: 0.5 },
    uLen: { value: initialParams.featLen },
    uTailLen: { value: initialParams.tailLen },
    uPh: { value: 0 },
    uLight: { value: 0 },
    uC0: { value: new THREE.Vector3() },
    uC1: { value: new THREE.Vector3() },
    uC2: { value: new THREE.Vector3() },
    uC3: { value: new THREE.Vector3() },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: EMBER_VERTEX_SHADER,
    fragmentShader: EMBER_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  let baseDistance = 11.5;
  let composer: EffectComposer | null = null;
  let bloomPass: UnrealBloomPass | null = null;

  const resize = (): void => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height, false);
    if (composer) {
      composer.setPixelRatio(pixelRatio);
      composer.setSize(width, height);
    }
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.uScale.value = (height * pixelRatio) / (2 * Math.tan((camera.fov * DEG_TO_RAD) / 2));
    baseDistance = Math.max(11 / camera.aspect, 11.5);
  };

  resize();

  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    initialParams.glow * 0.65,
    0.95,
    0.08,
  );
  composer.addPass(bloomPass);
  composer.setPixelRatio(pixelRatio);
  composer.setSize(window.innerWidth, window.innerHeight);

  const applySceneTheme = (theme: ThemeMode): void => {
    const isLight = theme === 'light';
    uniforms.uLight.value = isLight ? 1.0 : 0.0;
    material.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
    material.needsUpdate = true;

    const bgHex = isLight ? 0xf4efe9 : 0x020101;
    renderer.setClearColor(bgHex, 1);
    if (scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.setHex(bgHex);
      scene.fog.density = isLight ? 0.016 : 0.026;
    }
  };

  const renderFrame = (theme: ThemeMode, glowStrength: number): void => {
    if (bloomPass && composer && theme === 'dark') {
      bloomPass.strength = glowStrength * 0.65;
      composer.render();
    } else {
      renderer.render(scene, camera);
    }
  };

  return {
    renderer,
    scene,
    camera,
    material,
    uniforms,
    points,
    resize,
    applySceneTheme,
    renderFrame,
    getBaseDistance: () => baseDistance,
  };
}

