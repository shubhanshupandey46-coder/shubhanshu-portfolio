import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SceneFallback } from './SceneFallback';

interface HeroSceneProps {
  reducedMotion: boolean;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export default function HeroScene({ reducedMotion }: HeroSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const reducedMotionRef = useRef(reducedMotion);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = false;

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural studio reflections for dark titanium & smoked glass
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 8.1);
    camera.lookAt(0, 0, 0);

    // Dramatic dark studio lighting: indigo key + luminous teal rim + subtle ivory highlight
    const hemiLight = new THREE.HemisphereLight(0x818cf8, 0x10131c, 0.68);
    scene.add(hemiLight);

    const ivoryKey = new THREE.DirectionalLight(0xf4f1ea, 1.85);
    ivoryKey.position.set(5.5, 6.2, 5.5);
    scene.add(ivoryKey);

    const indigoRim = new THREE.DirectionalLight(0x596cff, 3.2);
    indigoRim.position.set(-5.8, 2.2, 3.4);
    scene.add(indigoRim);

    const tealRim = new THREE.DirectionalLight(0x20d6c2, 2.9);
    tealRim.position.set(5.2, -2.8, -3.5);
    scene.add(tealRim);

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

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Dark smoked obsidian machined core
    const coreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x151b2a,
        metalness: 0.88,
        roughness: 0.24,
        clearcoat: 1.0,
        clearcoatRoughness: 0.12,
      }),
    );
    const coreGeo = trackGeo(new THREE.OctahedronGeometry(0.76, 0));
    const core = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(core);

    // 2. Subtle inner glowing teal energy meridian
    const coreEdgeGeo = trackGeo(new THREE.EdgesGeometry(coreGeo));
    const coreEdgeMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x20d6c2,
        transparent: true,
        opacity: 0.9,
      }),
    );
    core.add(new THREE.LineSegments(coreEdgeGeo, coreEdgeMat));

    // 3. Nested chamfered indigo glass prism
    const indigoGlassMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x596cff,
        metalness: 0.12,
        roughness: 0.08,
        transmission: isSoftwareGl ? 0 : 0.72,
        thickness: 1.4,
        ior: 1.56,
        attenuationColor: new THREE.Color(0x3b48cc),
        attenuationDistance: 2.2,
        transparent: true,
        opacity: isSoftwareGl ? 0.36 : 0.88,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        depthWrite: false,
      }),
    );
    const midGeo = trackGeo(new THREE.OctahedronGeometry(1.24, 0));
    const midShell = new THREE.Mesh(midGeo, indigoGlassMat);
    midShell.renderOrder = 2;
    rootGroup.add(midShell);

    // 4. Outer dark architectural wireframe geodesic cage
    const outerGeo = trackGeo(new THREE.IcosahedronGeometry(1.66, 0));
    const outerMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x202938,
        metalness: 0.08,
        roughness: 0.16,
        transparent: true,
        opacity: 0.16,
        clearcoat: 0.9,
        depthWrite: false,
      }),
    );
    const outerShell = new THREE.Mesh(outerGeo, outerMat);
    outerShell.renderOrder = 3;
    const outerWireGeo = trackGeo(new THREE.EdgesGeometry(outerGeo));
    const outerWireMat = trackMat(
      new THREE.LineBasicMaterial({
        color: 0x8ea0ff,
        transparent: true,
        opacity: 0.34,
      }),
    );
    outerShell.add(new THREE.LineSegments(outerWireGeo, outerWireMat));
    rootGroup.add(outerShell);

    // 5. Primary dark brushed titanium gimbal ring
    const titaniumMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x3b4559,
        metalness: 0.94,
        roughness: 0.22,
        clearcoat: 0.6,
        clearcoatRoughness: 0.2,
      }),
    );
    const ringPrimaryGroup = new THREE.Group();
    const ringPrimaryGeo = trackGeo(new THREE.TorusGeometry(2.14, 0.052, 24, 100));
    ringPrimaryGroup.add(new THREE.Mesh(ringPrimaryGeo, titaniumMat));
    ringPrimaryGroup.rotation.set(Math.PI * 0.34, -0.35, 0.2);
    rootGroup.add(ringPrimaryGroup);

    // 6. Instanced precision radial dial markers (48 markers)
    const tickCount = 48;
    const tickGeo = trackGeo(new THREE.BoxGeometry(0.022, 0.14, 0.022));
    const tickMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.5,
        roughness: 0.28,
        emissive: 0x202938,
        emissiveIntensity: 0.4,
      }),
    );
    const ticks = new THREE.InstancedMesh(tickGeo, tickMat, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 2.14, Math.sin(a) * 2.14, 0);
      _dummy.rotation.set(0, 0, a + Math.PI / 2);
      const scaleY = i % 12 === 0 ? 1.7 : i % 4 === 0 ? 1.15 : 0.62;
      _dummy.scale.set(1, scaleY, 1);
      _dummy.updateMatrix();
      ticks.setMatrixAt(i, _dummy.matrix);
      _color.set(i % 12 === 0 ? 0x20d6c2 : i % 4 === 0 ? 0x596cff : 0x64748b);
      ticks.setColorAt(i, _color);
    }
    ticks.instanceMatrix.needsUpdate = true;
    if (ticks.instanceColor) ticks.instanceColor.needsUpdate = true;
    ticks.computeBoundingSphere();
    ringPrimaryGroup.add(ticks);

    // 7. Secondary electric indigo precision ring
    const indigoRingMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x596cff,
        emissive: 0x3b48cc,
        emissiveIntensity: 0.35,
        metalness: 0.8,
        roughness: 0.2,
        clearcoat: 1.0,
      }),
    );
    const ringSecondaryGroup = new THREE.Group();
    const ringSecondaryGeo = trackGeo(new THREE.TorusGeometry(1.86, 0.026, 18, 96));
    ringSecondaryGroup.add(new THREE.Mesh(ringSecondaryGeo, indigoRingMat));
    ringSecondaryGroup.rotation.set(-Math.PI * 0.26, 0.42, -0.36);
    rootGroup.add(ringSecondaryGroup);

    // 8. Luminous sea-teal optical aperture ring
    const tealRingMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x20d6c2,
        emissive: 0x20d6c2,
        emissiveIntensity: 0.82,
        metalness: 0.25,
        roughness: 0.16,
      }),
    );
    const ringInnerGeo = trackGeo(new THREE.TorusGeometry(1.48, 0.014, 14, 84));
    const ringInner = new THREE.Mesh(ringInnerGeo, tealRingMat);
    ringInner.rotation.set(Math.PI * 0.5, 0.3, 0);
    rootGroup.add(ringInner);

    // 9. Instanced orbital telemetry nodes (24 precision octahedra)
    const nodeCount = 24;
    const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.056, 0));
    const nodeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.5,
        roughness: 0.22,
        emissive: 0x596cff,
        emissiveIntensity: 0.28,
      }),
    );
    const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const nodeSeeds: Array<{ radius: number; theta: number; yAmp: number; speed: number; scale: number }> = [];
    for (let i = 0; i < nodeCount; i++) {
      const ratio = i / nodeCount;
      const radius = 2.42 + (i % 3) * 0.32;
      const theta = ratio * Math.PI * 2;
      const yAmp = 0.24 + (i % 4) * 0.18;
      const speed = 0.14 + (i % 5) * 0.04;
      const scale = 0.72 + (i % 3) * 0.28;
      nodeSeeds.push({ radius, theta, yAmp, speed, scale });
      _dummy.position.set(
        Math.cos(theta) * radius,
        Math.sin(theta * 2) * yAmp,
        Math.sin(theta) * radius * 0.7,
      );
      _dummy.scale.setScalar(scale);
      _dummy.updateMatrix();
      nodes.setMatrixAt(i, _dummy.matrix);
      _color.set(i % 3 === 0 ? 0x20d6c2 : i % 3 === 1 ? 0x596cff : 0xf4f1ea);
      nodes.setColorAt(i, _color);
    }
    nodes.instanceMatrix.needsUpdate = true;
    if (nodes.instanceColor) nodes.instanceColor.needsUpdate = true;
    nodes.frustumCulled = false;
    rootGroup.add(nodes);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let targetRotX = 0.14;
    let targetRotY = -0.22;
    let currentRotX = targetRotX;
    let currentRotY = targetRotY;
    let frameId = 0;
    let disposed = false;
    let elapsed = 0;
    let lastTime = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = px * 0.48 - 0.12;
      targetRotX = py * 0.32 + 0.12;
    };

    const handlePointerLeave = () => {
      targetRotY = -0.22;
      targetRotX = 0.14;
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      if (!disposed) setWebglUnavailable(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const nextW = Math.max(container.clientWidth, 1);
      const nextH = Math.max(container.clientHeight, 1);
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
      if (reducedMotionRef.current) renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 120);
      }
    }

    function updateScene(dt: number) {
      const isReduced = reducedMotionRef.current;
      if (!isReduced) elapsed += dt;

      currentRotX = THREE.MathUtils.damp(currentRotX, targetRotX, 4.2, dt);
      currentRotY = THREE.MathUtils.damp(currentRotY, targetRotY, 4.2, dt);

      rootGroup.rotation.x = currentRotX + (isReduced ? 0 : Math.sin(elapsed * 0.42) * 0.05);
      rootGroup.rotation.y = currentRotY + (isReduced ? 0.4 : elapsed * 0.14);
      rootGroup.position.y = isReduced ? 0 : Math.sin(elapsed * 0.78) * 0.09;

      if (!isReduced) {
        outerShell.rotation.y = -elapsed * 0.09;
        outerShell.rotation.z = elapsed * 0.05;
        midShell.rotation.y = elapsed * 0.22;
        midShell.rotation.x = elapsed * 0.11;
        core.rotation.y = -elapsed * 0.3;
        ringPrimaryGroup.rotation.z = 0.2 + elapsed * 0.13;
        ringSecondaryGroup.rotation.y = 0.42 - elapsed * 0.16;
        ringInner.rotation.z = elapsed * 0.24;

        for (let i = 0; i < nodeCount; i++) {
          const seed = nodeSeeds[i];
          const a = seed.theta + elapsed * seed.speed;
          _dummy.position.set(
            Math.cos(a) * seed.radius,
            Math.sin(a * 2 + i) * seed.yAmp,
            Math.sin(a) * seed.radius * 0.7,
          );
          _dummy.rotation.set(elapsed * 0.5 + i, elapsed * 0.3 + i, 0);
          _dummy.scale.setScalar(seed.scale);
          _dummy.updateMatrix();
          nodes.setMatrixAt(i, _dummy.matrix);
        }
        nodes.instanceMatrix.needsUpdate = true;
      }
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      updateScene(dt);
      renderer.render(scene, camera);

      if (reducedMotionRef.current) {
        frameId = window.setTimeout(() => {
          if (!disposed) tick();
        }, 250);
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    updateScene(0.016);
    renderer.render(scene, camera);

    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglUnavailable) return <SceneFallback />;

  return (
    <div
      className="relative h-full w-full"
      role="img"
      aria-label="Interactive dark 3D optical engineering sculpture with cobalt and seafoam lighting"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 52% 46%, rgba(79, 117, 255, 0.22) 0%, rgba(122, 215, 201, 0.14) 36%, rgba(20, 21, 24, 0) 70%)',
        }}
      />
      <div ref={mountRef} className="relative h-full w-full cursor-grab active:cursor-grabbing" />
    </div>
  );
}
