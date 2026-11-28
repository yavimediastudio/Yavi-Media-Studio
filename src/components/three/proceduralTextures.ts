import * as THREE from 'three';

import woodMacroUrl from '../../assets/images/wood_walnut_macro_1795898819380.jpg';
import lavaMacroUrl from '../../assets/images/lava_magma_macro_1795898819464.jpg';
import brushedMetalUrl from '../../assets/images/brushed_metal_macro_1795898820978.jpg';
import crystalMacroUrl from '../../assets/images/crystal_facets_macro_1795898821643.jpg';
import goldMacroUrl from '../../assets/images/gold_luxury_macro_1795898839993.jpg';
import carbonMacroUrl from '../../assets/images/carbon_forged_macro_1795898845200.jpg';

import envChromeUrl from '../../assets/images/env_chrome_studio_1795899084719.jpg';
import envCrystalUrl from '../../assets/images/env_crystal_pure_1795899109617.jpg';
import envLavaUrl from '../../assets/images/env_lava_pure_1795899108840.jpg';
import envWoodUrl from '../../assets/images/env_wood_pure_1795899109498.jpg';
import envGoldUrl from '../../assets/images/env_gold_vault_1795899090948.jpg';
import envNeonUrl from '../../assets/images/env_neon_pure_1795899110372.jpg';

export interface DerivedPBRMaps {
  map: THREE.Texture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  emissiveMap?: THREE.CanvasTexture;
}

export interface BackdropTextures {
  chrome: THREE.Texture;
  crystal: THREE.Texture;
  fire: THREE.Texture;
  wood: THREE.Texture;
  gold: THREE.Texture;
  neon: THREE.Texture;
}

export interface HyperTexturePack {
  yaviSpectrumMap: THREE.CanvasTexture;
  yaviSpectrumBrushedMap: THREE.CanvasTexture;
  metal: DerivedPBRMaps;
  wood: DerivedPBRMaps;
  woodEmblemMap: THREE.CanvasTexture;
  lava: DerivedPBRMaps;
  crystal: DerivedPBRMaps;
  gold: DerivedPBRMaps;
  carbon: DerivedPBRMaps;
  backdrops: BackdropTextures;
  vignetteMap: THREE.CanvasTexture;
  dispose: () => void;
}

function createPlaceholderTexture(hex: string, srgb = true): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 4;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = hex;
  ctx.fillRect(0, 0, 4, 4);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  return t;
}

function createSoftVignetteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  // Gentle dark center depth cushion + soft studio edge vignette so 3D logo always pops crisply
  const grad = ctx.createRadialGradient(256, 128, 30, 256, 128, 280);
  grad.addColorStop(0.0, 'rgba(4, 4, 8, 0.42)');
  grad.addColorStop(0.55, 'rgba(4, 4, 8, 0.24)');
  grad.addColorStop(1.0, 'rgba(3, 3, 6, 0.72)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createYaviSpectrumCanvas(width = 1024, height = 512): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, height * 0.84, width, height * 0.08);
  grad.addColorStop(0.0, '#0C35FF');
  grad.addColorStop(0.16, '#00C2FF');
  grad.addColorStop(0.32, '#73F59B');
  grad.addColorStop(0.45, '#FFE61A');
  grad.addColorStop(0.60, '#FF6800');
  grad.addColorStop(0.74, '#FF1744');
  grad.addColorStop(0.88, '#D926C7');
  grad.addColorStop(1.0, '#7B3FF2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
  return canvas;
}

function deriveMapsFromImage(
  img: HTMLImageElement,
  normalStrength: number,
  roughMin: number,
  roughMax: number,
  invertRoughness: boolean,
  extractLavaEmissive: boolean
): {
  normalCanvas: HTMLCanvasElement;
  roughCanvas: HTMLCanvasElement;
  emissiveCanvas?: HTMLCanvasElement;
} {
  const size = 512;
  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = size;
  srcCanvas.height = size;
  const srcCtx = srcCanvas.getContext('2d')!;
  srcCtx.drawImage(img, 0, 0, size, size);
  const srcData = srcCtx.getImageData(0, 0, size, size).data;

  const lum = new Float32Array(size * size);
  for (let i = 0; i < size * size; i++) {
    const r = srcData[i * 4];
    const g = srcData[i * 4 + 1];
    const b = srcData[i * 4 + 2];
    lum[i] = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  const normalCanvas = document.createElement('canvas');
  normalCanvas.width = size;
  normalCanvas.height = size;
  const nCtx = normalCanvas.getContext('2d')!;
  const nImg = nCtx.createImageData(size, size);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;
  const rImg = rCtx.createImageData(size, size);

  let emissiveCanvas: HTMLCanvasElement | undefined;
  let eCtx: CanvasRenderingContext2D | null = null;
  let eImg: ImageData | null = null;
  if (extractLavaEmissive) {
    emissiveCanvas = document.createElement('canvas');
    emissiveCanvas.width = size;
    emissiveCanvas.height = size;
    eCtx = emissiveCanvas.getContext('2d')!;
    eImg = eCtx.createImageData(size, size);
  }

  const sample = (x: number, y: number) => {
    const wx = (x + size) % size;
    const wy = (y + size) % size;
    return lum[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const tl = sample(x - 1, y - 1);
      const t = sample(x, y - 1);
      const tr = sample(x + 1, y - 1);
      const l = sample(x - 1, y);
      const r = sample(x + 1, y);
      const bl = sample(x - 1, y + 1);
      const b = sample(x, y + 1);
      const br = sample(x + 1, y + 1);

      const dx = (tr + 2 * r + br - (tl + 2 * l + bl)) * normalStrength;
      const dy = (bl + 2 * b + br - (tl + 2 * t + tr)) * normalStrength;
      const dz = 1.0;
      const invLen = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz);

      const idx = (y * size + x) * 4;
      nImg.data[idx] = Math.floor((-dx * invLen * 0.5 + 0.5) * 255);
      nImg.data[idx + 1] = Math.floor((dy * invLen * 0.5 + 0.5) * 255);
      nImg.data[idx + 2] = Math.floor((dz * invLen * 0.5 + 0.5) * 255);
      nImg.data[idx + 3] = 255;

      const hVal = lum[y * size + x];
      const rf = invertRoughness ? 1 - hVal : hVal;
      const rByte = Math.floor((roughMin + rf * (roughMax - roughMin)) * 255);
      rImg.data[idx] = rByte;
      rImg.data[idx + 1] = rByte;
      rImg.data[idx + 2] = rByte;
      rImg.data[idx + 3] = 255;

      if (eImg) {
        const sr = srcData[idx];
        const sg = srcData[idx + 1];
        const sb = srcData[idx + 2];
        const warmth = Math.max(0, (sr - sb * 0.85) / 255);
        const heat = Math.max(0, Math.min(1, (warmth * 1.45 - 0.16) * (0.4 + hVal * 1.4)));
        const boost = Math.pow(heat, 1.15);
        eImg.data[idx] = Math.min(255, Math.floor(sr * boost * 1.35));
        eImg.data[idx + 1] = Math.min(255, Math.floor(sg * boost * 1.25));
        eImg.data[idx + 2] = Math.min(255, Math.floor(sb * boost * 1.1));
        eImg.data[idx + 3] = 255;
      }
    }
  }

  nCtx.putImageData(nImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  if (eCtx && eImg) eCtx.putImageData(eImg, 0, 0);

  return { normalCanvas, roughCanvas, emissiveCanvas };
}

function loadHyperPBRSet(
  loader: THREE.TextureLoader,
  url: string,
  repeat: [number, number],
  opts: {
    normalStrength: number;
    roughMin: number;
    roughMax: number;
    invertRoughness?: boolean;
    extractLavaEmissive?: boolean;
    anisotropy: number;
    onImageLoaded?: (img: HTMLImageElement) => void;
  }
): DerivedPBRMaps {
  const normalMap = createPlaceholderTexture('#8080ff', false);
  const roughnessMap = createPlaceholderTexture('#777777', false);
  const emissiveMap = opts.extractLavaEmissive
    ? createPlaceholderTexture('#000000', true)
    : undefined;

  const map = loader.load(url, (loadedTex) => {
    const img = loadedTex.image as HTMLImageElement | undefined;
    if (!img) return;

    const derived = deriveMapsFromImage(
      img,
      opts.normalStrength,
      opts.roughMin,
      opts.roughMax,
      !!opts.invertRoughness,
      !!opts.extractLavaEmissive
    );

    normalMap.image = derived.normalCanvas;
    normalMap.needsUpdate = true;

    roughnessMap.image = derived.roughCanvas;
    roughnessMap.needsUpdate = true;

    if (emissiveMap && derived.emissiveCanvas) {
      emissiveMap.image = derived.emissiveCanvas;
      emissiveMap.needsUpdate = true;
    }

    opts.onImageLoaded?.(img);
  });

  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeat[0], repeat[1]);
  map.anisotropy = opts.anisotropy;

  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(repeat[0], repeat[1]);
  normalMap.anisotropy = opts.anisotropy;

  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeat[0], repeat[1]);
  roughnessMap.anisotropy = opts.anisotropy;

  if (emissiveMap) {
    emissiveMap.wrapS = THREE.RepeatWrapping;
    emissiveMap.wrapT = THREE.RepeatWrapping;
    emissiveMap.repeat.set(repeat[0], repeat[1]);
    emissiveMap.anisotropy = opts.anisotropy;
  }

  return { map, normalMap, roughnessMap, emissiveMap };
}

function loadBackdropTex(loader: THREE.TextureLoader, url: string, aniso: number): THREE.Texture {
  const tex = loader.load(url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

export function createHyperTexturePack(maxAnisotropy: number): HyperTexturePack {
  const aniso = Math.min(8, Math.max(1, maxAnisotropy));
  const loader = new THREE.TextureLoader();

  const spectrumCanvas = createYaviSpectrumCanvas(1024, 512);
  const yaviSpectrumMap = new THREE.CanvasTexture(spectrumCanvas);
  yaviSpectrumMap.colorSpace = THREE.SRGBColorSpace;
  yaviSpectrumMap.anisotropy = aniso;

  const brushedRainbowCanvas = createYaviSpectrumCanvas(1024, 512);
  const yaviSpectrumBrushedMap = new THREE.CanvasTexture(brushedRainbowCanvas);
  yaviSpectrumBrushedMap.colorSpace = THREE.SRGBColorSpace;
  yaviSpectrumBrushedMap.anisotropy = aniso;

  const woodEmblemMap = createPlaceholderTexture('#8c5327', true);
  woodEmblemMap.repeat.set(1.2, 1.2);
  woodEmblemMap.anisotropy = aniso;

  const metal = loadHyperPBRSet(loader, brushedMetalUrl, [1.8, 1.2], {
    normalStrength: 1.8,
    roughMin: 0.08,
    roughMax: 0.28,
    invertRoughness: true,
    anisotropy: aniso,
    onImageLoaded: (img) => {
      const ctx = brushedRainbowCanvas.getContext('2d')!;
      ctx.clearRect(0, 0, 1024, 512);
      ctx.drawImage(spectrumCanvas, 0, 0);
      ctx.save();
      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = 0.45;
      ctx.drawImage(img, 0, 0, 1024, 512);
      ctx.restore();
      yaviSpectrumBrushedMap.needsUpdate = true;
    },
  });

  const wood = loadHyperPBRSet(loader, woodMacroUrl, [1.3, 1.0], {
    normalStrength: 3.4,
    roughMin: 0.26,
    roughMax: 0.82,
    invertRoughness: true,
    anisotropy: aniso,
    onImageLoaded: (img) => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext('2d')!;
      ctx.filter = 'brightness(1.26) saturate(1.22) contrast(1.06)';
      ctx.drawImage(img, 0, 0, 512, 512);
      woodEmblemMap.image = c;
      woodEmblemMap.needsUpdate = true;
    },
  });

  const lava = loadHyperPBRSet(loader, lavaMacroUrl, [1.4, 1.0], {
    normalStrength: 4.5,
    roughMin: 0.18,
    roughMax: 0.92,
    invertRoughness: true,
    extractLavaEmissive: true,
    anisotropy: aniso,
  });

  const crystal = loadHyperPBRSet(loader, crystalMacroUrl, [1.5, 1.1], {
    normalStrength: 2.8,
    roughMin: 0.02,
    roughMax: 0.22,
    invertRoughness: true,
    anisotropy: aniso,
  });

  const gold = loadHyperPBRSet(loader, goldMacroUrl, [1.6, 1.2], {
    normalStrength: 2.2,
    roughMin: 0.12,
    roughMax: 0.34,
    invertRoughness: true,
    anisotropy: aniso,
  });

  const carbon = loadHyperPBRSet(loader, carbonMacroUrl, [2.0, 1.4], {
    normalStrength: 3.6,
    roughMin: 0.14,
    roughMax: 0.58,
    invertRoughness: true,
    anisotropy: aniso,
  });

  const backdrops: BackdropTextures = {
    chrome: loadBackdropTex(loader, envChromeUrl, aniso),
    crystal: loadBackdropTex(loader, envCrystalUrl, aniso),
    fire: loadBackdropTex(loader, envLavaUrl, aniso),
    wood: loadBackdropTex(loader, envWoodUrl, aniso),
    gold: loadBackdropTex(loader, envGoldUrl, aniso),
    neon: loadBackdropTex(loader, envNeonUrl, aniso),
  };

  const vignetteMap = createSoftVignetteTexture();

  return {
    yaviSpectrumMap,
    yaviSpectrumBrushedMap,
    metal,
    wood,
    woodEmblemMap,
    lava,
    crystal,
    gold,
    carbon,
    backdrops,
    vignetteMap,
    dispose: () => {
      const sets = [metal, wood, lava, crystal, gold, carbon];
      sets.forEach((s) => {
        s.map.dispose();
        s.normalMap.dispose();
        s.roughnessMap.dispose();
        s.emissiveMap?.dispose();
      });
      Object.values(backdrops).forEach((t) => t.dispose());
      vignetteMap.dispose();
      yaviSpectrumMap.dispose();
      yaviSpectrumBrushedMap.dispose();
      woodEmblemMap.dispose();
    },
  };
}
