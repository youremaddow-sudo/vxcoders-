import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CITIES } from '../data/content';

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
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

const _origin = new THREE.Vector3(0, 0, 0);

function latLonToVec3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

interface CitiesGlobeCanvasProps {
  activeCityId?: string;
}

export function CitiesGlobeCanvas({ activeCityId }: CitiesGlobeCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeCityRef = useRef<string | undefined>(activeCityId);

  useEffect(() => {
    activeCityRef.current = activeCityId;
  }, [activeCityId]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Core dark obsidian sphere
    const globeGeo = new THREE.SphereGeometry(1.65, 36, 36);
    const globeMat = new THREE.MeshStandardMaterial({
      color: 0x0d0e12,
      emissive: 0x111827,
      emissiveIntensity: 0.45,
      metalness: 0.45,
      roughness: 0.35,
      transparent: true,
      opacity: 0.92,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    rootGroup.add(globeMesh);

    // Wireframe sapphire meridian grid
    const wireGeo = new THREE.SphereGeometry(1.67, 24, 18);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Outer orbital halo ring
    const ringGeo = new THREE.RingGeometry(2.15, 2.18, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.4;
    ringMesh.rotation.y = Math.PI / 8;
    rootGroup.add(ringMesh);

    // Horn of Africa Node Cluster
    const nodeGroup = new THREE.Group();
    nodeGroup.rotation.y = -2.35;
    nodeGroup.rotation.x = 0.12;
    rootGroup.add(nodeGroup);

    const hubGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const hubMat = new THREE.MeshBasicMaterial({ color: 0xd4af37 });
    const cityGeo = new THREE.SphereGeometry(0.038, 12, 12);
    const cityMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
    const activeMat = new THREE.MeshBasicMaterial({ color: 0xffe088 });
    const pulseGeo = new THREE.RingGeometry(0.075, 0.095, 24);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xd4af37,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
    });

    const cityMeshMap = new Map<string, THREE.Mesh>();
    const nodePositions: { pos: THREE.Vector3; hub: boolean }[] = [];
    const arcGeometries: THREE.BufferGeometry[] = [];

    CITIES.forEach((c) => {
      const pos = latLonToVec3(c.lat, c.lon, 1.7);
      nodePositions.push({ pos, hub: c.hub });

      const mesh = new THREE.Mesh(c.hub ? hubGeo : cityGeo, c.hub ? hubMat : cityMat);
      mesh.position.copy(pos);
      nodeGroup.add(mesh);
      cityMeshMap.set(c.id, mesh);

      if (c.hub) {
        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        pulse.position.copy(pos);
        pulse.lookAt(_origin);
        nodeGroup.add(pulse);
      }
    });

    // Connect Hargeisa hub to regional cities with glowing violet Bezier arcs
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x7c3aed,
      transparent: true,
      opacity: 0.5,
    });
    const hargeisaPos = nodePositions[0].pos;
    for (let i = 1; i < nodePositions.length; i++) {
      const targetPos = nodePositions[i].pos;
      const mid = hargeisaPos
        .clone()
        .add(targetPos)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(1.95);
      const curve = new THREE.QuadraticBezierCurve3(hargeisaPos, mid, targetPos);
      const points = curve.getPoints(24);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
      arcGeometries.push(arcGeo);
      const arcLine = new THREE.Line(arcGeo, lineMat);
      nodeGroup.add(arcLine);
    }

    // Ambient particles
    const pCount = 140;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount * 3; i++) {
      pPos[i] = (Math.random() - 0.5) * 9;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x06b6d4,
      size: 0.035,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Lighting
    const hemi = new THREE.HemisphereLight(0xb7c4ff, 0x121318, 0.7);
    scene.add(hemi);
    const keyLight = new THREE.PointLight(0x06b6d4, 2.5, 20);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xd4af37, 2.0, 20);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.7;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetX = (e.touches[0].clientX / window.innerWidth - 0.5) * 0.7;
        targetY = (e.touches[0].clientY / window.innerHeight - 0.5) * 0.5;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 440;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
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
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const speedFactor = delta * 60;

      if (!prefersReducedMotion) {
        rootGroup.rotation.y += 0.0025 * speedFactor;
        ringMesh.rotation.z += 0.0015 * speedFactor;
        particles.rotation.y -= 0.0008 * speedFactor;
      }

      const dampAlpha = 1 - Math.exp(-2.4 * delta);
      rootGroup.rotation.y += (targetX - rootGroup.rotation.y * 0.25) * dampAlpha;
      rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * dampAlpha;

      // Highlight active city node cleanly
      const currentActive = activeCityRef.current;
      CITIES.forEach((c) => {
        const mesh = cityMeshMap.get(c.id);
        if (!mesh) return;
        const isActive = c.id === currentActive;
        mesh.scale.setScalar(isActive ? 1.65 : 1.0);
        mesh.material = isActive ? activeMat : c.hub ? hubMat : cityMat;
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      globeGeo.dispose();
      globeMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      hubGeo.dispose();
      hubMat.dispose();
      cityGeo.dispose();
      cityMat.dispose();
      activeMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      lineMat.dispose();
      arcGeometries.forEach((g) => g.dispose());
      pGeo.dispose();
      pMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}
