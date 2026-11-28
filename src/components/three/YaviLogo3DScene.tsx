import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { YAVI_LOGO_SHAPES, LogoVectorShape } from './yaviLogoPaths';
import { createHyperTexturePack } from './proceduralTextures';

export type LogoMaterialMode = 'chrome' | 'crystal' | 'fire' | 'wood' | 'gold' | 'neon';

interface YaviLogo3DSceneProps {
  materialMode: LogoMaterialMode;
  className?: string;
}

const YAVI_SPECTRUM_HEX = [
  0x00d2ff,
  0x1de9b6,
  0xffb800,
  0xff6b2b,
  0xff3d68,
  0xd946ef,
  0x8b5cf6,
];

const FIRE_EMBER_HEX = [0xfff3b0, 0xffb703, 0xfb8500, 0xff4800, 0xd00000];
const WOOD_DUST_HEX = [0xf5d0a9, 0xd4a373, 0xb07d4f, 0xffd166];
const GOLD_SPARK_HEX = [0xfff0b3, 0xffd166, 0xf5b700, 0xd49b27];

function detectSoftwareWebGL(): { supported: boolean; isSoftware: boolean } {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = (probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return { supported: false, isSoftware: false };
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    const isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return { supported: true, isSoftware };
  } catch {
    return { supported: false, isSoftware: false };
  }
}

/**
 * Builds a high-contrast cinema studio softbox environment dome (Octane/Cycles style).
 */
function buildStudioSoftboxEnv(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x040408);

  const disposableGeos: THREE.BufferGeometry[] = [];
  const disposableMats: THREE.Material[] = [];

  const addSoftbox = (
    w: number,
    h: number,
    colorHex: number,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const col = new THREE.Color(colorHex).multiplyScalar(intensity);
    const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.lookAt(lookAt[0], lookAt[1], lookAt[2]);
    envScene.add(mesh);
    disposableGeos.push(geo);
    disposableMats.push(mat);
  };

  addSoftbox(18, 3.4, 0xffffff, 7.8, [0, 9.5, 2.5]);
  addSoftbox(10, 4.5, 0xfff8ee, 5.4, [-9.5, 5.5, 7.5]);
  addSoftbox(3.2, 12, 0xe8f4ff, 5.0, [10.5, 2.0, 6.5]);
  addSoftbox(12, 1.5, 0x00d2ff, 4.4, [-8, -3.5, -8]);
  addSoftbox(12, 1.5, 0xff7a33, 4.0, [8, -2.5, -8]);
  addSoftbox(16, 4.0, 0xa8b3c7, 1.5, [0, -8.5, 5.0]);

  const rt = pmrem.fromScene(envScene, 0.025);
  disposableGeos.forEach((g) => g.dispose());
  disposableMats.forEach((m) => m.dispose());
  pmrem.dispose();
  return rt;
}

function buildSculptedLogoGeometry(
  shapeData: LogoVectorShape,
  emblemBounds: { minX: number; maxX: number; minY: number; maxY: number },
  globalBounds: { minX: number; maxX: number; minY: number; maxY: number },
  useEmblemGradientUV: boolean
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shapeData.outer.forEach(([x, y], idx) => {
    if (idx === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();

  shapeData.holes.forEach((holePts) => {
    const path = new THREE.Path();
    holePts.forEach(([x, y], idx) => {
      if (idx === 0) path.moveTo(x, y);
      else path.lineTo(x, y);
    });
    path.closePath();
    shape.holes.push(path);
  });

  const isMedia = shapeData.role === 'media';
  const isEmblem = shapeData.role === 'emblem_base' || shapeData.role === 'emblem_bar';

  const depth = isEmblem ? 0.42 : isMedia ? 0.19 : 0.34;
  const bevelSize = isMedia ? 0.009 : isEmblem ? 0.028 : 0.024;
  const bevelThickness = isMedia ? 0.02 : isEmblem ? 0.058 : 0.05;

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness,
    bevelSize,
    bevelSegments: 6,
    curveSegments: 12,
  });

  geo.translate(0, 0, -depth * 0.5);
  geo.computeVertexNormals();

  const posAttr = geo.attributes.position;
  const normAttr = geo.attributes.normal;
  const uvAttr = geo.attributes.uv;

  const bounds = useEmblemGradientUV ? emblemBounds : globalBounds;
  const spanX = Math.max(0.001, bounds.maxX - bounds.minX);
  const spanY = Math.max(0.001, bounds.maxY - bounds.minY);
  const tileScale = 0.48;

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    const nx = Math.abs(normAttr.getX(i));
    const ny = Math.abs(normAttr.getY(i));
    const nz = Math.abs(normAttr.getZ(i));

    if (useEmblemGradientUV) {
      const u = (x - bounds.minX) / spanX;
      const v = (y - bounds.minY) / spanY + (1 - nz) * z * 0.15;
      uvAttr.setXY(i, u, v);
    } else if (nz >= nx && nz >= ny) {
      uvAttr.setXY(i, x * tileScale + 0.5, y * tileScale + 0.5);
    } else if (nx >= ny) {
      uvAttr.setXY(i, z * tileScale + 0.5, y * tileScale + 0.5);
    } else {
      uvAttr.setXY(i, x * tileScale + 0.5, z * tileScale + 0.5);
    }
  }
  uvAttr.needsUpdate = true;

  return geo;
}

export const YaviLogo3DScene: React.FC<YaviLogo3DSceneProps> = ({
  materialMode,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const materialModeRef = useRef<LogoMaterialMode>(materialMode);
  const applyMaterialRef = useRef<((mode: LogoMaterialMode) => void) | null>(null);
  const pulseRef = useRef<number>(0);
  const [fallbackMode, setFallbackMode] = useState<'none' | 'reduced' | 'no-webgl'>('none');

  useEffect(() => {
    materialModeRef.current = materialMode;
    if (applyMaterialRef.current) {
      applyMaterialRef.current(materialMode);
      pulseRef.current = Math.max(pulseRef.current, 0.72);
    }
  }, [materialMode]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setFallbackMode('reduced');
      return;
    }

    const { supported, isSoftware } = detectSoftwareWebGL();
    if (!supported) {
      setFallbackMode('no-webgl');
      return;
    }

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftware,
      alpha: false,
      powerPreference: 'high-performance',
    });
    const dpr = isSoftware ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    const initialW = container.clientWidth || 960;
    const initialH = container.clientHeight || 380;
    renderer.setSize(initialW, initialH);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const textures = createHyperTexturePack(renderer.capabilities.getMaxAnisotropy());

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050508);

    const envRT = buildStudioSoftboxEnv(renderer);
    scene.environment = envRT.texture;

    // Camera
    const camera = new THREE.PerspectiveCamera(31, initialW / initialH, 0.1, 100);

    // =========================================================================
    // CINEMA PARALLAX ENVIRONMENTAL BACKDROP SYSTEM (INSIDE 3D SCENE!)
    // Allows optical crystal transmission to refract the real ice cave, and
    // UnrealBloomPass to unify the lava cavern & glowing logo in one film frame!
    // =========================================================================
    const BACKDROP_Z = -4.6;
    const backdropGeo = trackGeo(new THREE.PlaneGeometry(1, 1));

    const prevBackdropMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: textures.backdrops[materialModeRef.current],
        color: 0xd8dce8,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        fog: false,
      })
    );
    const prevBackdropMesh = new THREE.Mesh(backdropGeo, prevBackdropMat);
    prevBackdropMesh.position.set(0, 0, BACKDROP_Z - 0.08);
    prevBackdropMesh.renderOrder = -3;
    scene.add(prevBackdropMesh);

    const activeBackdropMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: textures.backdrops[materialModeRef.current],
        color: 0xd8dce8,
        transparent: true,
        opacity: 1,
        depthWrite: false,
        fog: false,
      })
    );
    const activeBackdropMesh = new THREE.Mesh(backdropGeo, activeBackdropMat);
    activeBackdropMesh.position.set(0, 0, BACKDROP_Z);
    activeBackdropMesh.renderOrder = -2;
    scene.add(activeBackdropMesh);

    // Soft studio depth scrim between backdrop and logo so foreground 3D letters always pop cleanly
    const scrimMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: textures.vignetteMap,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        fog: false,
      })
    );
    const scrimMesh = new THREE.Mesh(backdropGeo, scrimMat);
    scrimMesh.position.set(0, 0, BACKDROP_Z + 0.16);
    scrimMesh.renderOrder = -1;
    scene.add(scrimMesh);

    // Compute exact camera distance & cover-fit backdrop scale for any aspect ratio (zero black bars!)
    const fitCameraAndBackdrop = (w: number, h: number) => {
      const aspect = Math.max(0.5, w / Math.max(1, h));
      camera.aspect = aspect;
      const halfFovRad = THREE.MathUtils.degToRad(camera.fov * 0.5);
      const tanHalfFov = Math.tan(halfFovRad);
      const distForWidth = 7.1 / (2 * tanHalfFov * aspect);
      const distForHeight = 2.7 / (2 * tanHalfFov);
      const camZ = Math.max(distForWidth, distForHeight, 5.2);
      camera.position.set(0, 0.04, camZ);
      camera.updateProjectionMatrix();

      // Frustum size at BACKDROP_Z with 1.24x overscan for silky 3D parallax motion
      const distToBg = camZ - BACKDROP_Z;
      const visH = 2 * distToBg * tanHalfFov * 1.24;
      const visW = visH * aspect;

      // Preserve 16:9 image aspect cleanly with CSS-cover math
      const imgAspect = 16 / 9;
      let planeW = visW;
      let planeH = visW / imgAspect;
      if (planeH < visH) {
        planeH = visH;
        planeW = visH * imgAspect;
      }

      activeBackdropMesh.scale.set(planeW, planeH, 1);
      prevBackdropMesh.scale.set(planeW, planeH, 1);
      scrimMesh.scale.set(visW * 1.15, visH * 1.15, 1);
    };
    fitCameraAndBackdrop(initialW, initialH);

    // Post-processing: Selective Cinematic UnrealBloomPass on hardware WebGL
    let composer: EffectComposer | null = null;
    let bloomPass: UnrealBloomPass | null = null;
    if (!isSoftware) {
      composer = new EffectComposer(renderer);
      composer.setPixelRatio(dpr);
      composer.setSize(initialW, initialH);
      composer.addPass(new RenderPass(scene, camera));
      bloomPass = new UnrealBloomPass(
        new THREE.Vector2(initialW, initialH),
        0.24,
        0.55,
        0.88
      );
      composer.addPass(bloomPass);
      composer.addPass(new OutputPass());
    }

    // Precision Studio Lighting Rig (color-synced to each environment!)
    const hemiLight = new THREE.HemisphereLight(0xf1f5ff, 0x0a0a12, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.5);
    keyLight.position.set(4.5, 6.0, 6.5);
    scene.add(keyLight);

    const rimLeft = new THREE.PointLight(0x00d2ff, 6.5, 18, 1.4);
    rimLeft.position.set(-4.6, 2.0, -1.6);
    scene.add(rimLeft);

    const rimRight = new THREE.PointLight(0xff3d68, 6.0, 18, 1.4);
    rimRight.position.set(4.6, -1.5, -1.6);
    scene.add(rimRight);

    const underGlowLight = new THREE.PointLight(0x00d2ff, 2.4, 12, 1.6);
    underGlowLight.position.set(0, -2.1, 1.2);
    scene.add(underGlowLight);

    const cursorLight = new THREE.PointLight(0xffffff, 4.4, 14, 1.5);
    cursorLight.position.set(0, 0.4, 4.4);
    scene.add(cursorLight);

    // =========================================================================
    // HYPERREALISTIC PBR MATERIAL LIBRARY
    // =========================================================================
    const materialLibrary: Record<
      LogoMaterialMode,
      {
        emblem: THREE.MeshPhysicalMaterial;
        letters: THREE.MeshPhysicalMaterial;
        emblemUsesGradientUV: boolean;
      }
    > = {
      chrome: {
        emblemUsesGradientUV: true,
        emblem: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.yaviSpectrumBrushedMap,
            normalMap: textures.metal.normalMap,
            normalScale: new THREE.Vector2(0.42, 0.42),
            roughnessMap: textures.metal.roughnessMap,
            metalness: 0.94,
            roughness: 0.85,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            iridescence: 0.35,
            iridescenceIOR: 1.38,
            envMapIntensity: 1.85,
          })
        ),
        letters: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.metal.map,
            normalMap: textures.metal.normalMap,
            normalScale: new THREE.Vector2(0.55, 0.55),
            roughnessMap: textures.metal.roughnessMap,
            color: 0xf6f8fc,
            metalness: 1.0,
            roughness: 0.8,
            clearcoat: 1.0,
            clearcoatRoughness: 0.04,
            envMapIntensity: 2.1,
          })
        ),
      },
      crystal: {
        emblemUsesGradientUV: false,
        emblem: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.crystal.map,
            normalMap: textures.crystal.normalMap,
            normalScale: new THREE.Vector2(0.78, 0.78),
            roughnessMap: textures.crystal.roughnessMap,
            color: 0xdff6ff,
            metalness: 0.08,
            roughness: 0.62,
            transmission: isSoftware ? 0 : 0.84,
            transparent: true,
            opacity: isSoftware ? 0.78 : 1.0,
            ior: 1.56,
            thickness: 1.0,
            attenuationColor: new THREE.Color(0x00d2ff),
            attenuationDistance: 1.9,
            iridescence: 1.0,
            iridescenceIOR: 1.45,
            clearcoat: 1.0,
            clearcoatRoughness: 0.02,
            envMapIntensity: 2.3,
          })
        ),
        letters: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.crystal.map,
            normalMap: textures.crystal.normalMap,
            normalScale: new THREE.Vector2(0.68, 0.68),
            roughnessMap: textures.crystal.roughnessMap,
            color: 0xf4fcff,
            metalness: 0.06,
            roughness: 0.52,
            transmission: isSoftware ? 0 : 0.88,
            transparent: true,
            opacity: isSoftware ? 0.7 : 1.0,
            ior: 1.52,
            thickness: 0.85,
            attenuationColor: new THREE.Color(0x93c5fd),
            attenuationDistance: 2.3,
            iridescence: 0.92,
            iridescenceIOR: 1.4,
            clearcoat: 1.0,
            clearcoatRoughness: 0.02,
            envMapIntensity: 2.45,
          })
        ),
      },
      fire: {
        emblemUsesGradientUV: false,
        emblem: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.lava.map,
            normalMap: textures.lava.normalMap,
            normalScale: new THREE.Vector2(1.45, 1.45),
            roughnessMap: textures.lava.roughnessMap,
            emissiveMap: textures.lava.emissiveMap,
            emissive: 0xff7b00,
            emissiveIntensity: 3.1,
            metalness: 0.12,
            roughness: 0.95,
            envMapIntensity: 0.55,
          })
        ),
        letters: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.lava.map,
            normalMap: textures.lava.normalMap,
            normalScale: new THREE.Vector2(1.3, 1.3),
            roughnessMap: textures.lava.roughnessMap,
            emissiveMap: textures.lava.emissiveMap,
            emissive: 0xff5900,
            emissiveIntensity: 2.6,
            metalness: 0.14,
            roughness: 0.96,
            envMapIntensity: 0.5,
          })
        ),
      },
      wood: {
        emblemUsesGradientUV: false,
        emblem: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.woodEmblemMap,
            normalMap: textures.wood.normalMap,
            normalScale: new THREE.Vector2(1.18, 1.18),
            roughnessMap: textures.wood.roughnessMap,
            metalness: 0.0,
            roughness: 0.95,
            clearcoat: 0.45,
            clearcoatRoughness: 0.22,
            envMapIntensity: 1.05,
          })
        ),
        letters: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.wood.map,
            normalMap: textures.wood.normalMap,
            normalScale: new THREE.Vector2(1.12, 1.12),
            roughnessMap: textures.wood.roughnessMap,
            metalness: 0.0,
            roughness: 0.98,
            clearcoat: 0.3,
            clearcoatRoughness: 0.28,
            envMapIntensity: 0.95,
          })
        ),
      },
      gold: {
        emblemUsesGradientUV: false,
        emblem: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.gold.map,
            normalMap: textures.gold.normalMap,
            normalScale: new THREE.Vector2(0.7, 0.7),
            roughnessMap: textures.gold.roughnessMap,
            color: 0xffd56b,
            metalness: 1.0,
            roughness: 0.82,
            clearcoat: 0.78,
            clearcoatRoughness: 0.08,
            envMapIntensity: 2.05,
          })
        ),
        letters: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.gold.map,
            normalMap: textures.gold.normalMap,
            normalScale: new THREE.Vector2(0.65, 0.65),
            roughnessMap: textures.gold.roughnessMap,
            color: 0xf4c55c,
            metalness: 0.98,
            roughness: 0.88,
            clearcoat: 0.58,
            clearcoatRoughness: 0.13,
            envMapIntensity: 1.9,
          })
        ),
      },
      neon: {
        emblemUsesGradientUV: true,
        emblem: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.yaviSpectrumBrushedMap,
            normalMap: textures.carbon.normalMap,
            normalScale: new THREE.Vector2(0.65, 0.65),
            roughnessMap: textures.carbon.roughnessMap,
            emissiveMap: textures.yaviSpectrumMap,
            emissive: 0xffffff,
            emissiveIntensity: 1.35,
            metalness: 0.55,
            roughness: 0.7,
            clearcoat: 1.0,
            clearcoatRoughness: 0.04,
            iridescence: 1.0,
            envMapIntensity: 1.7,
          })
        ),
        letters: trackMat(
          new THREE.MeshPhysicalMaterial({
            map: textures.carbon.map,
            normalMap: textures.carbon.normalMap,
            normalScale: new THREE.Vector2(1.25, 1.25),
            roughnessMap: textures.carbon.roughnessMap,
            color: 0xd0d6e5,
            emissive: 0x0066aa,
            emissiveIntensity: 0.3,
            metalness: 0.8,
            roughness: 0.84,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            iridescence: 0.68,
            iridescenceIOR: 1.45,
            envMapIntensity: 1.85,
          })
        ),
      },
    };

    // =========================================================================
    // BUILD COMPLETE EXTRUDED 3D YAVI MEDIA LOGO
    // =========================================================================
    const logoRoot = new THREE.Group();
    scene.add(logoRoot);

    const emblemShapes = YAVI_LOGO_SHAPES.filter(
      (s) => s.role === 'emblem_base' || s.role === 'emblem_bar'
    );
    const computeBounds = (list: LogoVectorShape[]) => {
      let minX = Infinity,
        maxX = -Infinity,
        minY = Infinity,
        maxY = -Infinity;
      list.forEach((s) =>
        s.outer.forEach(([x, y]) => {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        })
      );
      return { minX, maxX, minY, maxY };
    };
    const emblemBounds = computeBounds(emblemShapes);
    const globalBounds = computeBounds(YAVI_LOGO_SHAPES);

    interface AnimatedLogoPiece {
      mesh: THREE.Mesh;
      role: LogoVectorShape['role'];
      orderIndex: number;
      cx: number;
      gradientGeo?: THREE.ExtrudeGeometry;
      triplanarGeo: THREE.ExtrudeGeometry;
    }
    const logoPieces: AnimatedLogoPiece[] = [];

    YAVI_LOGO_SHAPES.forEach((shapeData, idx) => {
      const isEmblem = shapeData.role === 'emblem_base' || shapeData.role === 'emblem_bar';
      const triplanarGeo = trackGeo(
        buildSculptedLogoGeometry(shapeData, emblemBounds, globalBounds, false)
      );
      const gradientGeo = isEmblem
        ? trackGeo(buildSculptedLogoGeometry(shapeData, emblemBounds, globalBounds, true))
        : undefined;

      const initialSet = materialLibrary[materialModeRef.current];
      const useGrad = isEmblem && initialSet.emblemUsesGradientUV && gradientGeo;
      const mesh = new THREE.Mesh(
        useGrad ? gradientGeo : triplanarGeo,
        isEmblem ? initialSet.emblem : initialSet.letters
      );
      logoRoot.add(mesh);
      logoPieces.push({
        mesh,
        role: shapeData.role,
        orderIndex: shapeData.role === 'emblem_bar' ? shapeData.index : idx,
        cx: shapeData.cx,
        gradientGeo,
        triplanarGeo,
      });
    });

    // =========================================================================
    // INSTANCED AMBIENT PARTICLES
    // =========================================================================
    const MOTE_COUNT = isSoftware ? 38 : 80;
    const moteGeo = trackGeo(new THREE.OctahedronGeometry(0.022, 0));
    const moteMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.25,
        metalness: 0.5,
        emissive: 0x333344,
        emissiveIntensity: 0.7,
      })
    );
    const motesMesh = new THREE.InstancedMesh(moteGeo, moteMat, MOTE_COUNT);
    motesMesh.frustumCulled = false;

    const moteData: { x: number; y: number; z: number; speed: number; phase: number; scale: number }[] = [];
    const dummy = new THREE.Object3D();
    const tempColor = new THREE.Color();

    for (let i = 0; i < MOTE_COUNT; i++) {
      moteData.push({
        x: (Math.random() - 0.5) * 8.4,
        y: (Math.random() - 0.5) * 3.4,
        z: (Math.random() - 0.5) * 2.6 - 0.4,
        speed: 0.24 + Math.random() * 0.56,
        phase: Math.random() * Math.PI * 2,
        scale: 0.45 + Math.random() * 1.0,
      });
    }
    scene.add(motesMesh);

    // Crossfade progress between environments (0 -> 1)
    let bgTransition = 1.0;

    // Live Material, Backdrop Crossfade, Bloom & Lighting Re-tuner
    const applyMaterialMode = (mode: LogoMaterialMode) => {
      const matSet = materialLibrary[mode];
      logoPieces.forEach((piece) => {
        const isEmblem = piece.role === 'emblem_base' || piece.role === 'emblem_bar';
        piece.mesh.material = isEmblem ? matSet.emblem : matSet.letters;
        if (isEmblem && piece.gradientGeo) {
          piece.mesh.geometry = matSet.emblemUsesGradientUV
            ? piece.gradientGeo
            : piece.triplanarGeo;
        }
      });

      // Trigger smooth cinema crossfade to the matching environmental backdrop!
      const nextTex = textures.backdrops[mode];
      if (activeBackdropMat.map !== nextTex) {
        prevBackdropMat.map = activeBackdropMat.map;
        prevBackdropMat.opacity = activeBackdropMat.opacity;
        prevBackdropMat.needsUpdate = true;

        activeBackdropMat.map = nextTex;
        activeBackdropMat.opacity = 0;
        activeBackdropMat.needsUpdate = true;
        bgTransition = 0;
      }

      if (mode === 'fire') {
        activeBackdropMat.color.setHex(0xe8d0c4);
        scrimMat.opacity = 0.62;
        rimLeft.color.setHex(0xff5500);
        rimLeft.intensity = 9.0;
        rimRight.color.setHex(0xffae00);
        rimRight.intensity = 7.5;
        underGlowLight.color.setHex(0xff4500);
        underGlowLight.intensity = 6.5;
        cursorLight.color.setHex(0xffaa33);
        keyLight.color.setHex(0xffd7b0);
        keyLight.intensity = 1.75;
        if (bloomPass) {
          bloomPass.strength = 0.58;
          bloomPass.radius = 0.62;
          bloomPass.threshold = 0.62;
        }
        moteMat.emissive.setHex(0xff5a00);
        moteMat.emissiveIntensity = 2.4;
        for (let i = 0; i < MOTE_COUNT; i++) {
          tempColor.setHex(FIRE_EMBER_HEX[i % FIRE_EMBER_HEX.length]);
          motesMesh.setColorAt(i, tempColor);
        }
      } else if (mode === 'wood') {
        activeBackdropMat.color.setHex(0xd6c8ba);
        scrimMat.opacity = 0.56;
        rimLeft.color.setHex(0xffe0b2);
        rimLeft.intensity = 5.4;
        rimRight.color.setHex(0xd49b54);
        rimRight.intensity = 4.6;
        underGlowLight.color.setHex(0x8c5327);
        underGlowLight.intensity = 1.8;
        cursorLight.color.setHex(0xfff4e0);
        keyLight.color.setHex(0xfff5e4);
        keyLight.intensity = 3.2;
        if (bloomPass) {
          bloomPass.strength = 0.08;
          bloomPass.radius = 0.35;
          bloomPass.threshold = 0.96;
        }
        moteMat.emissive.setHex(0x7c4d28);
        moteMat.emissiveIntensity = 0.45;
        for (let i = 0; i < MOTE_COUNT; i++) {
          tempColor.setHex(WOOD_DUST_HEX[i % WOOD_DUST_HEX.length]);
          motesMesh.setColorAt(i, tempColor);
        }
      } else if (mode === 'gold') {
        activeBackdropMat.color.setHex(0xdcd0be);
        scrimMat.opacity = 0.62;
        rimLeft.color.setHex(0xffd166);
        rimLeft.intensity = 6.8;
        rimRight.color.setHex(0xffa62b);
        rimRight.intensity = 5.8;
        underGlowLight.color.setHex(0xffcb47);
        underGlowLight.intensity = 3.0;
        cursorLight.color.setHex(0xfff7d6);
        keyLight.color.setHex(0xfff8e6);
        keyLight.intensity = 2.7;
        if (bloomPass) {
          bloomPass.strength = 0.28;
          bloomPass.radius = 0.5;
          bloomPass.threshold = 0.85;
        }
        moteMat.emissive.setHex(0xe0a82e);
        moteMat.emissiveIntensity = 1.1;
        for (let i = 0; i < MOTE_COUNT; i++) {
          tempColor.setHex(GOLD_SPARK_HEX[i % GOLD_SPARK_HEX.length]);
          motesMesh.setColorAt(i, tempColor);
        }
      } else if (mode === 'crystal') {
        activeBackdropMat.color.setHex(0xd2e6f5);
        scrimMat.opacity = 0.52;
        rimLeft.color.setHex(0x00e5ff);
        rimLeft.intensity = 8.2;
        rimRight.color.setHex(0xd946ef);
        rimRight.intensity = 7.0;
        underGlowLight.color.setHex(0x38bdf8);
        underGlowLight.intensity = 3.8;
        cursorLight.color.setHex(0xe8f9ff);
        keyLight.color.setHex(0xffffff);
        keyLight.intensity = 2.85;
        if (bloomPass) {
          bloomPass.strength = 0.34;
          bloomPass.radius = 0.56;
          bloomPass.threshold = 0.85;
        }
        moteMat.emissive.setHex(0x38bdf8);
        moteMat.emissiveIntensity = 1.0;
        for (let i = 0; i < MOTE_COUNT; i++) {
          tempColor.setHex(YAVI_SPECTRUM_HEX[i % YAVI_SPECTRUM_HEX.length]);
          motesMesh.setColorAt(i, tempColor);
        }
      } else if (mode === 'neon') {
        activeBackdropMat.color.setHex(0xc8d2e6);
        scrimMat.opacity = 0.58;
        rimLeft.color.setHex(0x00d2ff);
        rimLeft.intensity = 8.5;
        rimRight.color.setHex(0xff3d68);
        rimRight.intensity = 8.5;
        underGlowLight.color.setHex(0x8b5cf6);
        underGlowLight.intensity = 4.2;
        cursorLight.color.setHex(0xd946ef);
        keyLight.color.setHex(0xe0f2fe);
        keyLight.intensity = 2.2;
        if (bloomPass) {
          bloomPass.strength = 0.48;
          bloomPass.radius = 0.58;
          bloomPass.threshold = 0.66;
        }
        moteMat.emissive.setHex(0x00d2ff);
        moteMat.emissiveIntensity = 1.8;
        for (let i = 0; i < MOTE_COUNT; i++) {
          tempColor.setHex(YAVI_SPECTRUM_HEX[i % YAVI_SPECTRUM_HEX.length]);
          motesMesh.setColorAt(i, tempColor);
        }
      } else {
        // chrome
        activeBackdropMat.color.setHex(0xd0d8e6);
        scrimMat.opacity = 0.6;
        rimLeft.color.setHex(0x00d2ff);
        rimLeft.intensity = 6.5;
        rimRight.color.setHex(0xff3d68);
        rimRight.intensity = 5.8;
        underGlowLight.color.setHex(0x38bdf8);
        underGlowLight.intensity = 2.6;
        cursorLight.color.setHex(0xffffff);
        keyLight.color.setHex(0xfff8f0);
        keyLight.intensity = 2.55;
        if (bloomPass) {
          bloomPass.strength = 0.24;
          bloomPass.radius = 0.48;
          bloomPass.threshold = 0.88;
        }
        moteMat.emissive.setHex(0x44445a);
        moteMat.emissiveIntensity = 0.7;
        for (let i = 0; i < MOTE_COUNT; i++) {
          tempColor.setHex(YAVI_SPECTRUM_HEX[i % YAVI_SPECTRUM_HEX.length]);
          motesMesh.setColorAt(i, tempColor);
        }
      }

      if (motesMesh.instanceColor) {
        motesMesh.instanceColor.needsUpdate = true;
      }
    };

    applyMaterialRef.current = applyMaterialMode;
    applyMaterialMode(materialModeRef.current);

    // =========================================================================
    // INTERACTION: CURSOR TILT + DRAG ORBIT + CLICK WAVE + 3D PARALLAX BACKDROP
    // =========================================================================
    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragOffsetY = 0;
    let dragOffsetX = 0;
    let dragMoved = false;
    let pulseEnergy = 0;

    const onWindowPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerTarget.x = Math.max(-1, Math.min(1, nx));
      pointerTarget.y = Math.max(-1, Math.min(1, ny));

      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.hypot(dx, dy) > 4) dragMoved = true;
        dragOffsetY = THREE.MathUtils.clamp(dx * 0.007, -1.05, 1.05);
        dragOffsetX = THREE.MathUtils.clamp(dy * 0.0045, -0.5, 0.5);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    };

    const onWindowPointerUp = () => {
      if (isDragging && !dragMoved) {
        pulseRef.current = 1.0;
      }
      isDragging = false;
    };

    window.addEventListener('pointermove', onWindowPointerMove, { passive: true });
    window.addEventListener('pointerup', onWindowPointerUp, { passive: true });
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      fitCameraAndBackdrop(w, h);
      renderer.setSize(w, h);
      if (composer) composer.setSize(w, h);
      if (bloomPass) bloomPass.setSize(w, h);
    });
    resizeObserver.observe(container);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // =========================================================================
    // ANIMATION LOOP
    // =========================================================================
    let rafId = 0;
    let timerId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const glCtx = renderer.getContext();
    const isWebGL2 =
      typeof WebGL2RenderingContext !== 'undefined' && glCtx instanceof WebGL2RenderingContext;

    const scheduleNext = (fn: () => void) => {
      if (disposed) return;
      if (!isSoftware) {
        rafId = requestAnimationFrame(fn);
        return;
      }
      if (isWebGL2) {
        const gl2 = glCtx as WebGL2RenderingContext;
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl2.flush();
          const poll = () => {
            if (disposed) {
              gl2.deleteSync(sync);
              return;
            }
            const status = gl2.clientWaitSync(sync, 0, 0);
            if (status === gl2.TIMEOUT_EXPIRED) {
              timerId = window.setTimeout(poll, 16);
            } else {
              gl2.deleteSync(sync);
              rafId = requestAnimationFrame(fn);
            }
          };
          timerId = window.setTimeout(poll, 16);
          return;
        }
      }
      timerId = window.setTimeout(() => {
        rafId = requestAnimationFrame(fn);
      }, 32);
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      if (!contextLost && !document.hidden) {
        if (pulseRef.current > 0) {
          pulseEnergy = Math.min(1.5, pulseEnergy + pulseRef.current);
          pulseRef.current = 0;
        }
        pulseEnergy = THREE.MathUtils.damp(pulseEnergy, 0, 2.6, dt);

        if (!isDragging) {
          dragOffsetY = THREE.MathUtils.damp(dragOffsetY, 0, 3.8, dt);
          dragOffsetX = THREE.MathUtils.damp(dragOffsetX, 0, 3.8, dt);
        }

        // Smooth environmental backdrop crossfade
        if (bgTransition < 1.0) {
          bgTransition = Math.min(1.0, bgTransition + dt * 2.6);
          const eased = bgTransition * bgTransition * (3 - 2 * bgTransition);
          activeBackdropMat.opacity = eased;
          prevBackdropMat.opacity = 1 - eased;
        }

        pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 4.5, dt);
        pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 4.5, dt);

        // True 3D camera-like parallax on the backdrop plane (opposite cursor direction)
        const bgShiftX = -pointerSmooth.x * 0.42 - dragOffsetY * 0.5;
        const bgShiftY = -pointerSmooth.y * 0.22 + dragOffsetX * 0.25;
        activeBackdropMesh.position.x = bgShiftX;
        activeBackdropMesh.position.y = bgShiftY;
        prevBackdropMesh.position.x = bgShiftX;
        prevBackdropMesh.position.y = bgShiftY;

        const targetRotY = pointerSmooth.x * 0.34 + dragOffsetY + Math.sin(elapsed * 0.55) * 0.08;
        const targetRotX = -pointerSmooth.y * 0.22 + dragOffsetX + Math.cos(elapsed * 0.42) * 0.045;
        logoRoot.rotation.y = THREE.MathUtils.damp(logoRoot.rotation.y, targetRotY, 5.0, dt);
        logoRoot.rotation.x = THREE.MathUtils.damp(logoRoot.rotation.x, targetRotX, 5.0, dt);
        logoRoot.position.y = Math.sin(elapsed * 0.9) * 0.05;

        for (let i = 0; i < logoPieces.length; i++) {
          const piece = logoPieces[i];
          if (piece.role === 'emblem_bar') {
            const waveIdle = Math.sin(elapsed * 2.0 - piece.orderIndex * 0.65) * 0.04;
            const clickWave =
              Math.max(0, Math.sin(elapsed * 8.5 - piece.orderIndex * 0.6)) * 0.44 * pulseEnergy;
            piece.mesh.position.z = waveIdle + clickWave;
          } else if (piece.role === 'emblem_base') {
            piece.mesh.position.z = Math.sin(elapsed * 1.4) * 0.02 + pulseEnergy * 0.14;
          } else {
            const letterPhase = (piece.cx + 3.1) * 0.8;
            piece.mesh.position.z = Math.sin(elapsed * 7.5 - letterPhase) * 0.14 * pulseEnergy;
          }
        }

        if (materialModeRef.current === 'fire') {
          const driftY = -(elapsed * 0.045) % 1;
          textures.lava.map.offset.y = driftY;
          textures.lava.normalMap.offset.y = driftY;
          textures.lava.roughnessMap.offset.y = driftY;
          if (textures.lava.emissiveMap) {
            textures.lava.emissiveMap.offset.y = driftY;
          }
          const flicker = 1.0 + Math.sin(elapsed * 11.5) * 0.16 + Math.cos(elapsed * 21.0) * 0.09;
          materialLibrary.fire.emblem.emissiveIntensity = (2.9 + pulseEnergy * 1.1) * flicker;
          materialLibrary.fire.letters.emissiveIntensity = (2.35 + pulseEnergy * 0.85) * flicker;
          underGlowLight.intensity = 6.2 * flicker;
        }

        const isFire = materialModeRef.current === 'fire';
        for (let i = 0; i < MOTE_COUNT; i++) {
          const m = moteData[i];
          if (isFire) {
            const rise = ((m.y + 1.8 + elapsed * m.speed * 1.5) % 3.8) - 1.9;
            dummy.position.set(m.x + Math.sin(elapsed * 2.2 + m.phase) * 0.24, rise, m.z);
          } else {
            dummy.position.set(
              m.x + Math.cos(elapsed * 0.4 + m.phase) * 0.18,
              m.y + Math.sin(elapsed * 0.65 + m.phase) * 0.14,
              m.z
            );
          }
          dummy.rotation.set(elapsed * 0.9 + i, elapsed * 0.7, 0);
          const s = m.scale * (1 + pulseEnergy * 0.35);
          dummy.scale.set(s, s, s);
          dummy.updateMatrix();
          motesMesh.setMatrixAt(i, dummy.matrix);
        }
        motesMesh.instanceMatrix.needsUpdate = true;

        cursorLight.position.x = pointerSmooth.x * 5.0;
        cursorLight.position.y = pointerSmooth.y * 2.5;
        cursorLight.intensity = 4.4 + pulseEnergy * 2.8;

        if (composer) {
          composer.render();
        } else {
          renderer.render(scene, camera);
        }
      }

      scheduleNext(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      applyMaterialRef.current = null;
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerUp);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.dispose();
      envRT.dispose();
      composer?.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackMode !== 'none') {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center p-6 select-none ${className}`}
      >
        <img
          src="/logo.png"
          alt="Yavi Media Studio"
          className="max-h-40 sm:max-h-52 w-auto object-contain"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full cursor-grab active:cursor-grabbing select-none ${className}`}
      role="img"
      aria-label="Escultura 3D hiperrealista del logo oficial de Yavi Media Studio"
    />
  );
};
