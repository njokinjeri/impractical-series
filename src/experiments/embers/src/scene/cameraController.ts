import * as THREE from 'three';
import { DEG_TO_RAD } from '../config/parameters.ts';

interface PointerState {
  x: number;
  y: number;
  pan: boolean;
}

interface PinchSnapshot {
  distance: number;
  midpoint: [number, number];
}

export interface CameraController {
  update: (nowMs: number, baseDistance: number) => void;
  resetView: () => void;
}

export function createCameraController(
  canvas: HTMLCanvasElement,
  camera: THREE.PerspectiveCamera,
  autoStartMs: number,
): CameraController {
  let yaw = 0;
  let pitch = 0.05;
  let zoom = 1;
  let currentBaseDistance = 11.5;
  const target = new THREE.Vector3(0, 0, 0);

  const pointers = new Map<number, PointerState>();
  let lastPinch: PinchSnapshot | null = null;
  let userInteracted = false;

  const basisRight = new THREE.Vector3();
  const basisUp = new THREE.Vector3();
  const basisForward = new THREE.Vector3();

  const resetView = (): void => {
    yaw = 0;
    pitch = 0.05;
    zoom = 1;
    target.set(0, 0, 0);
  };

  const panByScreenDelta = (dx: number, dy: number): void => {
    const scale =
      (currentBaseDistance * zoom * Math.tan((camera.fov * DEG_TO_RAD) / 2) * 2) /
      window.innerHeight;
    camera.matrixWorld.extractBasis(basisRight, basisUp, basisForward);
    target.addScaledVector(basisRight, -dx * scale).addScaledVector(basisUp, dy * scale);
  };

  canvas.addEventListener('contextmenu', (event: MouseEvent) => {
    event.preventDefault();
  });

  canvas.addEventListener('dblclick', () => {
    resetView();
  });

  canvas.addEventListener('pointerdown', (event: PointerEvent) => {
    canvas.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
      pan: event.button === 2 || event.shiftKey,
    });
    lastPinch = null;
    userInteracted = true;
  });

  const releasePointer = (event: PointerEvent): void => {
    pointers.delete(event.pointerId);
    lastPinch = null;
  };

  canvas.addEventListener('pointerup', releasePointer);
  canvas.addEventListener('pointercancel', releasePointer);

  canvas.addEventListener('pointermove', (event: PointerEvent) => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) {
      return;
    }

    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    pointer.x = event.clientX;
    pointer.y = event.clientY;

    if (pointers.size === 1) {
      if (pointer.pan) {
        panByScreenDelta(dx, dy);
      } else {
        yaw -= dx * 0.005;
        pitch = Math.max(-1.4, Math.min(1.4, pitch + dy * 0.005));
      }
    } else if (pointers.size === 2) {
      const [first, second] = [...pointers.values()];
      const distance = Math.hypot(first.x - second.x, first.y - second.y);
      const midpoint: [number, number] = [(first.x + second.x) / 2, (first.y + second.y) / 2];

      if (lastPinch && distance > 0) {
        zoom = Math.max(0.3, Math.min(2.5, zoom * (lastPinch.distance / distance)));
        panByScreenDelta(
          midpoint[0] - lastPinch.midpoint[0],
          midpoint[1] - lastPinch.midpoint[1],
        );
      }

      lastPinch = { distance, midpoint };
    }
  });

  canvas.addEventListener(
    'wheel',
    (event: WheelEvent) => {
      event.preventDefault();
      zoom = Math.max(0.3, Math.min(2.5, zoom * Math.exp(event.deltaY * 0.001)));
      userInteracted = true;
    },
    { passive: false },
  );

  const update = (nowMs: number, baseDistance: number): void => {
    currentBaseDistance = baseDistance;

    if (!userInteracted) {
      const elapsedSeconds = (nowMs - autoStartMs) / 1000;
      yaw = Math.sin(elapsedSeconds * 0.15) * 0.35;
      pitch = 0.05 + Math.sin(elapsedSeconds * 0.09) * 0.06;
    }

    const distance = currentBaseDistance * zoom;
    camera.position.set(
      target.x + distance * Math.sin(yaw) * Math.cos(pitch),
      target.y + distance * Math.sin(pitch),
      target.z + distance * Math.cos(yaw) * Math.cos(pitch),
    );
    camera.lookAt(target);
  };

  return { update, resetView };
}