import * as THREE from 'three';
import { QUALITY_SCALE } from '../config/parameters.ts';
import type { PhoenixParticleAttributes } from '../types/embers.ts';

export interface PhoenixGeometryBundle {
  geometry: THREE.BufferGeometry;
  particleCount: number;
}

function createParticleAttributes(): {
  attributes: PhoenixParticleAttributes;
  particleCount: number;
} {
  const attributes: PhoenixParticleAttributes = {
    t: [],
    u: [],
    s: [],
    side: [],
    r: [],
  };

  const pushParticle = (
    t: number,
    u: number,
    s: number,
    side: number
  ): void => {
    attributes.t.push(t);
    attributes.u.push(u);
    attributes.s.push(s);
    attributes.side.push(side);
    attributes.r.push(
      Math.random(),
      Math.random(),
      Math.random(),
      Math.random()
    );
  };

  /* 0: Wings (Feathered layers) */
  const wingFeatherCount = 70;
  const wingPointsPerFeather = Math.round(560 * QUALITY_SCALE);
  const wingLayers = 3;
  for (const side of [1, -1]) {
    for (let f = 0; f < wingFeatherCount; f++) {
      const u = 0.14 + (0.86 * (f + 0.5)) / wingFeatherCount;
      for (let layer = 0; layer < wingLayers; layer++) {
        for (let p = 0; p < wingPointsPerFeather; p++) {
          pushParticle(0, u, Math.pow(Math.random(), 1.25), side);
        }
      }
    }
  }

  /* 1: Torso & Neck */
  const bodyParticleCount = Math.round(30000 * QUALITY_SCALE);
  for (let i = 0; i < bodyParticleCount; i++) {
    const u =
      Math.random() < 0.12 ? 0.88 + 0.12 * Math.random() : 0.88 * Math.random();
    pushParticle(1, u, 0, 1);
  }

  /* 2: Flowing Tail Plumes */
  const tailStreamCount = 48;
  const tailPointsPerStream = Math.round(800 * QUALITY_SCALE);
  for (let k = 0; k < tailStreamCount; k++) {
    for (let p = 0; p < tailPointsPerStream; p++) {
      pushParticle(2, (k + 0.5) / tailStreamCount, Math.random(), 1);
    }
  }

  /* 3: Head, Beak & Crown Crest */
  const headParticleCount = Math.round(5500 * QUALITY_SCALE);
  for (let i = 0; i < headParticleCount; i++) {
    const u =
      Math.random() < 0.3
        ? Math.random() * 0.3
        : 0.3 + 0.7 * ((Math.floor(Math.random() * 6) + 0.5) / 6);
    pushParticle(3, u, Math.random(), 1);
  }

  /* 4: Stylized Ambient Rising Embers */
  const ambientEmberCount = Math.round(13500 * QUALITY_SCALE);
  for (let i = 0; i < ambientEmberCount; i++) {
    pushParticle(4, 0, 0, 1);
  }

  return {
    attributes,
    particleCount: attributes.t.length,
  };
}

function toScalarAttribute(values: readonly number[]): THREE.BufferAttribute {
  return new THREE.BufferAttribute(Float32Array.from(values), 1);
}

export function createPhoenixGeometry(): PhoenixGeometryBundle {
  const { attributes, particleCount } = createParticleAttributes();
  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(new Float32Array(particleCount * 3), 3)
  );
  geometry.setAttribute('aT', toScalarAttribute(attributes.t));
  geometry.setAttribute('aU', toScalarAttribute(attributes.u));
  geometry.setAttribute('aS', toScalarAttribute(attributes.s));
  geometry.setAttribute('aSide', toScalarAttribute(attributes.side));
  geometry.setAttribute(
    'aR',
    new THREE.BufferAttribute(Float32Array.from(attributes.r), 4)
  );

  return { geometry, particleCount };
}
