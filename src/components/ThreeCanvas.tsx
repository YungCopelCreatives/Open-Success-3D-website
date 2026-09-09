import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { SceneConfig, SceneMode, VisualTheme } from '../types';
import { soundManager } from '../utils/audio';

interface ThreeCanvasProps {
  config: SceneConfig;
  onFpsUpdate?: (fps: number) => void;
  className?: string;
  interactive?: boolean;
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({
  config,
  onFpsUpdate,
  className = '',
  interactive = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const coreGroupRef = useRef<THREE.Group | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const lightsRef = useRef<{ corePoint: THREE.PointLight; dir1: THREE.DirectionalLight } | null>(null);

  const [isInteracting, setIsInteracting] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const dragRef = useRef({
    isDown: false,
    startX: 0,
    startY: 0,
    rotX: 0.2,
    rotY: 0,
    targetRotX: 0.2,
    targetRotY: 0,
  });

  // Color mapping based on visual theme
  const getThemeColors = useCallback((theme: VisualTheme) => {
    switch (theme) {
      case 'obsidianGold':
        return {
          primary: 0xf59e0b,
          secondary: 0xd97706,
          accent: 0xfde68a,
          core: 0xffedd5,
          wire: 0x78350f,
          particle: 0xfbbf24,
        };
      case 'neonCyan':
        return {
          primary: 0x06b6d4,
          secondary: 0x3b82f6,
          accent: 0x22d3ee,
          core: 0xe0f2fe,
          wire: 0x0891b2,
          particle: 0x67e8f9,
        };
      case 'matrix':
        return {
          primary: 0x10b981,
          secondary: 0x059669,
          accent: 0x34d399,
          core: 0xd1fae5,
          wire: 0x065f46,
          particle: 0x6ee7b7,
        };
      case 'hologram':
      default:
        return {
          primary: 0x6366f1,
          secondary: 0x8b5cf6,
          accent: 0x38bdf8,
          core: 0xffffff,
          wire: 0x4338ca,
          particle: 0xc084fc,
        };
    }
  }, []);

  // Build the 3D scene objects according to mode
  const buildObjectsForMode = useCallback(
    (mode: SceneMode, theme: VisualTheme, wireframe: boolean) => {
      const group = new THREE.Group();
      const colors = getThemeColors(theme);

      if (mode === 'monolith') {
        // Multi-tier crystal spire / prism
        const geometry = new THREE.OctahedronGeometry(2.2, 0);
        const material = new THREE.MeshPhysicalMaterial({
          color: colors.primary,
          metalness: 0.2,
          roughness: 0.15,
          transmission: 0.65,
          thickness: 1.2,
          wireframe: wireframe,
          emissive: colors.secondary,
          emissiveIntensity: 0.25,
          clearcoat: 1.0,
          clearcoatRoughness: 0.1,
        });
        const mainMesh = new THREE.Mesh(geometry, material);
        mainMesh.scale.set(1, 1.8, 1);
        group.add(mainMesh);

        // Core glowing inner diamond
        const innerGeo = new THREE.IcosahedronGeometry(0.8, 0);
        const innerMat = new THREE.MeshBasicMaterial({
          color: colors.core,
          wireframe: true,
        });
        const innerMesh = new THREE.Mesh(innerGeo, innerMat);
        group.add(innerMesh);

        // Surrounding orbital rings
        const ringGeo1 = new THREE.TorusGeometry(3.2, 0.03, 16, 100);
        const ringMat1 = new THREE.MeshStandardMaterial({
          color: colors.accent,
          roughness: 0.3,
          metalness: 0.8,
          wireframe: wireframe,
        });
        const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
        ring1.rotation.x = Math.PI / 3;
        ring1.name = 'orbitRing1';
        group.add(ring1);

        const ringGeo2 = new THREE.TorusGeometry(2.8, 0.02, 16, 100);
        const ring2 = new THREE.Mesh(ringGeo2, ringMat1);
        ring2.rotation.x = -Math.PI / 4;
        ring2.rotation.y = Math.PI / 6;
        ring2.name = 'orbitRing2';
        group.add(ring2);

        // Satellite data markers
        const satGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2);
        const satMat = new THREE.MeshStandardMaterial({ color: colors.accent, emissive: colors.accent });
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
          const sat = new THREE.Mesh(satGeo, satMat);
          sat.position.set(Math.cos(angle) * 3.2, Math.sin(angle * 2) * 0.4, Math.sin(angle) * 3.2);
          sat.name = `satellite_${i}`;
          group.add(sat);
        }
      } else if (mode === 'portal') {
        // Quantum Portal Ring / Torus Knot
        const torusKnotGeo = new THREE.TorusKnotGeometry(1.8, 0.45, 128, 32, 2, 3);
        const knotMat = new THREE.MeshPhysicalMaterial({
          color: colors.primary,
          metalness: 0.4,
          roughness: 0.2,
          wireframe: wireframe,
          emissive: colors.secondary,
          emissiveIntensity: 0.4,
        });
        const knot = new THREE.Mesh(torusKnotGeo, knotMat);
        group.add(knot);

        // Center event horizon disk
        const diskGeo = new THREE.RingGeometry(0.1, 1.3, 32);
        const diskMat = new THREE.MeshBasicMaterial({
          color: colors.accent,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.6,
          wireframe: true,
        });
        const disk = new THREE.Mesh(diskGeo, diskMat);
        disk.name = 'horizonDisk';
        group.add(disk);
      } else if (mode === 'network') {
        // Interconnected Neural Grid / Constellation Nodes
        const nodesGroup = new THREE.Group();
        const sphereGeo = new THREE.SphereGeometry(0.2, 16, 16);
        const sphereMat = new THREE.MeshStandardMaterial({
          color: colors.accent,
          emissive: colors.primary,
          emissiveIntensity: 0.6,
        });

        const nodeCount = 18;
        const positions: THREE.Vector3[] = [];
        for (let i = 0; i < nodeCount; i++) {
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const r = 1.8 + Math.random() * 1.4;
          const pos = new THREE.Vector3(
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.sin(phi) * Math.sin(theta),
            r * Math.cos(phi)
          );
          positions.push(pos);

          const nodeMesh = new THREE.Mesh(sphereGeo, sphereMat);
          nodeMesh.position.copy(pos);
          nodesGroup.add(nodeMesh);
        }

        // Connecting dynamic line segments
        const lineMat = new THREE.LineBasicMaterial({
          color: colors.wire,
          transparent: true,
          opacity: 0.45,
        });
        const lineGeo = new THREE.BufferGeometry();
        const linePositions: number[] = [];

        for (let i = 0; i < positions.length; i++) {
          for (let j = i + 1; j < positions.length; j++) {
            if (positions[i].distanceTo(positions[j]) < 2.2) {
              linePositions.push(positions[i].x, positions[i].y, positions[i].z);
              linePositions.push(positions[j].x, positions[j].y, positions[j].z);
            }
          }
        }
        lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
        const lines = new THREE.LineSegments(lineGeo, lineMat);
        nodesGroup.add(lines);

        // Core central nexus
        const centralGeo = new THREE.DodecahedronGeometry(0.9, 0);
        const centralMat = new THREE.MeshPhysicalMaterial({
          color: colors.core,
          roughness: 0.1,
          metalness: 0.8,
          wireframe: wireframe,
          emissive: colors.primary,
          emissiveIntensity: 0.5,
        });
        const centralNexus = new THREE.Mesh(centralGeo, centralMat);
        nodesGroup.add(centralNexus);

        group.add(nodesGroup);
      } else {
        // cyberSphere: Geodesic multi-layer structure
        const outerGeo = new THREE.IcosahedronGeometry(2.0, 2);
        const outerMat = new THREE.MeshPhysicalMaterial({
          color: colors.primary,
          metalness: 0.7,
          roughness: 0.2,
          wireframe: wireframe,
          clearcoat: 1.0,
        });
        const outerSphere = new THREE.Mesh(outerGeo, outerMat);
        group.add(outerSphere);

        const innerGeo = new THREE.IcosahedronGeometry(1.2, 1);
        const innerMat = new THREE.MeshStandardMaterial({
          color: colors.accent,
          wireframe: true,
          emissive: colors.secondary,
          emissiveIntensity: 0.8,
        });
        const innerSphere = new THREE.Mesh(innerGeo, innerMat);
        innerSphere.name = 'innerPulsar';
        group.add(innerSphere);

        // Outer shards
        for (let i = 0; i < 8; i++) {
          const shardGeo = new THREE.ConeGeometry(0.2, 0.8, 4);
          const shardMat = new THREE.MeshStandardMaterial({ color: colors.accent });
          const shard = new THREE.Mesh(shardGeo, shardMat);
          const angle = (i / 8) * Math.PI * 2;
          shard.position.set(Math.cos(angle) * 2.8, Math.sin(angle * 3) * 0.5, Math.sin(angle) * 2.8);
          shard.rotation.z = Math.PI / 2;
          shard.name = `shard_${i}`;
          group.add(shard);
        }
      }

      return group;
    },
    [getThemeColors]
  );

  // Initialize and maintain Three.js canvas lifecycle
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.5);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    // Ensure clean DOM injection
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dir1 = new THREE.DirectionalLight(0xffffff, 1.8);
    dir1.position.set(5, 8, 5);
    scene.add(dir1);

    const dir2 = new THREE.DirectionalLight(0x4338ca, 1.2);
    dir2.position.set(-5, -6, -3);
    scene.add(dir2);

    const colors = getThemeColors(config.theme);
    const corePoint = new THREE.PointLight(colors.core, 2.5, 12);
    corePoint.position.set(0, 0, 0);
    scene.add(corePoint);

    lightsRef.current = { corePoint, dir1 };

    // Starfield Particle system
    const particleCount = config.particlesCount || 350;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 16;
      particlePositions[i + 1] = (Math.random() - 0.5) * 16;
      particlePositions[i + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: colors.particle,
      size: 0.05,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    particlesRef.current = particles;

    // Build initial core geometry
    const coreGroup = buildObjectsForMode(config.mode, config.theme, config.wireframe);
    scene.add(coreGroup);
    coreGroupRef.current = coreGroup;

    // Render loop and FPS tracker
    let animationFrameId: number;
    let lastTime = performance.now();
    let frameCount = 0;
    let fpsTimer = performance.now();

    const animate = (currentTime: number) => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // FPS Calculation
      frameCount++;
      if (currentTime - fpsTimer >= 1000) {
        if (onFpsUpdate) {
          onFpsUpdate(Math.round((frameCount * 1000) / (currentTime - fpsTimer)));
        }
        frameCount = 0;
        fpsTimer = currentTime;
      }

      // Smooth pointer parallax
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Smooth drag rotation
      dragRef.current.rotX += (dragRef.current.targetRotX - dragRef.current.rotX) * 0.1;
      dragRef.current.rotY += (dragRef.current.targetRotY - dragRef.current.rotY) * 0.1;

      if (coreGroupRef.current) {
        if (config.autoRotate && !dragRef.current.isDown) {
          dragRef.current.targetRotY += delta * config.rotationSpeed * 0.8;
        }

        coreGroupRef.current.rotation.x = dragRef.current.rotX + mouseRef.current.y * 0.3;
        coreGroupRef.current.rotation.y = dragRef.current.rotY + mouseRef.current.x * 0.4;

        // Sub-elements dynamic animations
        const orbit1 = coreGroupRef.current.getObjectByName('orbitRing1');
        if (orbit1) orbit1.rotation.z += delta * 0.6;

        const orbit2 = coreGroupRef.current.getObjectByName('orbitRing2');
        if (orbit2) orbit2.rotation.z -= delta * 0.4;

        const horizon = coreGroupRef.current.getObjectByName('horizonDisk');
        if (horizon) horizon.rotation.z += delta * 0.8;

        const pulsar = coreGroupRef.current.getObjectByName('innerPulsar');
        if (pulsar) {
          const s = 1.0 + Math.sin(currentTime * 0.003) * 0.12;
          pulsar.scale.set(s, s, s);
        }
      }

      // Particles subtle drift
      if (particlesRef.current) {
        particlesRef.current.rotation.y += delta * 0.04;
        particlesRef.current.rotation.x = mouseRef.current.y * 0.1;
      }

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
        }
      }
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (rendererRef.current && rendererRef.current.domElement) {
        rendererRef.current.dispose();
      }
      if (container.firstChild) {
        container.removeChild(container.firstChild);
      }
    };
  }, [buildObjectsForMode, config.mode, config.theme, config.wireframe, getThemeColors, onFpsUpdate]);

  // Handle updates when mode or theme or wireframe changes dynamically
  useEffect(() => {
    if (!sceneRef.current) return;

    if (coreGroupRef.current) {
      sceneRef.current.remove(coreGroupRef.current);
    }

    const newGroup = buildObjectsForMode(config.mode, config.theme, config.wireframe);
    sceneRef.current.add(newGroup);
    coreGroupRef.current = newGroup;

    // Update lights
    const colors = getThemeColors(config.theme);
    if (lightsRef.current) {
      lightsRef.current.corePoint.color.setHex(colors.core);
      lightsRef.current.corePoint.intensity = 2.0 * (config.glowIntensity || 1);
    }
    if (particlesRef.current) {
      (particlesRef.current.material as THREE.PointsMaterial).color.setHex(colors.particle);
    }
  }, [config.mode, config.theme, config.wireframe, config.glowIntensity, buildObjectsForMode, getThemeColors]);

  // Pointer event handlers for mouse & touch orbit
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    dragRef.current.isDown = true;
    dragRef.current.startX = e.clientX;
    dragRef.current.startY = e.clientY;
    setIsInteracting(true);
    soundManager.playClick(480);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

    mouseRef.current.targetX = nx;
    mouseRef.current.targetY = ny;

    if (dragRef.current.isDown && interactive) {
      const deltaX = (e.clientX - dragRef.current.startX) * 0.008;
      const deltaY = (e.clientY - dragRef.current.startY) * 0.008;

      dragRef.current.targetRotY += deltaX;
      dragRef.current.targetRotX += deltaY;

      dragRef.current.startX = e.clientX;
      dragRef.current.startY = e.clientY;
    }
  };

  const handlePointerUp = () => {
    dragRef.current.isDown = false;
    setIsInteracting(false);
  };

  return (
    <div
      id="open-success-three-canvas-container"
      ref={containerRef}
      className={`relative w-full h-full cursor-grab active:cursor-grabbing select-none overflow-hidden touch-none ${className}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      {isInteracting && (
        <div className="absolute top-4 right-4 pointer-events-none px-3 py-1 rounded-full glass-panel text-xs text-cyan-300 animate-pulse border border-cyan-500/30">
          Orbiting 3D Vector
        </div>
      )}
    </div>
  );
};
