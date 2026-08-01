import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Maximize2, Sparkles, Layers, Sun, Moon, Zap, ShieldCheck } from 'lucide-react';

interface ThreeDProductViewerProps {
  modelType: 'sneaker' | 'perfume' | 'hoodie';
  accentColor?: string;
  productName?: string;
  height?: string;
}

export const ThreeDProductViewer: React.FC<ThreeDProductViewerProps> = ({
  modelType,
  accentColor = '#3b82f6',
  productName = 'AURACLUB 3D Experience',
  height = 'h-[480px]'
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isExploded, setIsExploded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [lightingPreset, setLightingPreset] = useState<'aurora' | 'neon' | 'studio' | 'dark'>('aurora');
  const [isHovered, setIsHovered] = useState(false);

  // References for Three.js objects
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const subPartsRef = useRef<{ mesh: THREE.Object3D; originalPos: THREE.Vector3; explodeOffset: THREE.Vector3 }[]>([]);
  const lightsRef = useRef<{ main: THREE.Light; fill: THREE.Light; rim: THREE.Light } | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth;
    const currentHeight = container.clientHeight || 480;

    // SCENE
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // CAMERA
    const camera = new THREE.PerspectiveCamera(45, width / currentHeight, 0.1, 1000);
    camera.position.set(0, 1.2, 4.2);

    // RENDERER
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, currentHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    rendererRef.current = renderer;

    // Clear previous children
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // LIGHTING
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.5);
    mainLight.position.set(5, 8, 5);
    scene.add(mainLight);

    const fillLight = new THREE.PointLight(new THREE.Color(accentColor), 3, 10);
    fillLight.position.set(-4, -2, -2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x00f0ff, 2);
    rimLight.position.set(-5, 5, -5);
    scene.add(rimLight);

    lightsRef.current = { main: mainLight, fill: fillLight, rim: rimLight };

    // PRODUCT MESH GROUP
    const rootGroup = new THREE.Group();
    groupRef.current = rootGroup;
    scene.add(rootGroup);

    subPartsRef.current = [];

    // COLOR HELPER
    const mainColor = new THREE.Color(accentColor);

    // CREATE GEOMETRY BASED ON MODEL TYPE
    if (modelType === 'sneaker') {
      // SNEAKER MESH GROUP
      const soleGeo = new THREE.BoxGeometry(2.4, 0.4, 1.1);
      const soleMat = new THREE.MeshStandardMaterial({
        color: 0x18181b,
        roughness: 0.3,
        metalness: 0.2
      });
      const soleMesh = new THREE.Mesh(soleGeo, soleMat);
      soleMesh.position.set(0, -0.4, 0);
      rootGroup.add(soleMesh);
      subPartsRef.current.push({
        mesh: soleMesh,
        originalPos: soleMesh.position.clone(),
        explodeOffset: new THREE.Vector3(0, -0.6, 0)
      });

      // Air Bubble Pod
      const airGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.3, 32);
      const airMat = new THREE.MeshPhysicalMaterial({
        color: mainColor,
        transmission: 0.85,
        opacity: 0.9,
        transparent: true,
        roughness: 0.1,
        ior: 1.5,
        thickness: 0.5
      });
      const airMesh = new THREE.Mesh(airGeo, airMat);
      airMesh.rotation.z = Math.PI / 2;
      airMesh.position.set(-0.7, -0.4, 0);
      rootGroup.add(airMesh);
      subPartsRef.current.push({
        mesh: airMesh,
        originalPos: airMesh.position.clone(),
        explodeOffset: new THREE.Vector3(-0.8, -0.8, 0)
      });

      // Upper Leather
      const upperGeo = new THREE.BoxGeometry(2.1, 0.7, 0.95);
      const upperMat = new THREE.MeshStandardMaterial({
        color: 0xf4f5f7,
        roughness: 0.4,
        metalness: 0.1
      });
      const upperMesh = new THREE.Mesh(upperGeo, upperMat);
      upperMesh.position.set(0, 0.1, 0);
      rootGroup.add(upperMesh);
      subPartsRef.current.push({
        mesh: upperMesh,
        originalPos: upperMesh.position.clone(),
        explodeOffset: new THREE.Vector3(0, 0.4, 0)
      });

      // Tongue & Collar
      const collarGeo = new THREE.CylinderGeometry(0.4, 0.45, 0.6, 16);
      const collarMat = new THREE.MeshStandardMaterial({
        color: mainColor,
        roughness: 0.5
      });
      const collarMesh = new THREE.Mesh(collarGeo, collarMat);
      collarMesh.position.set(0.4, 0.5, 0);
      rootGroup.add(collarMesh);
      subPartsRef.current.push({
        mesh: collarMesh,
        originalPos: collarMesh.position.clone(),
        explodeOffset: new THREE.Vector3(0.5, 0.9, 0)
      });

      // Metallic Logo Stripe
      const stripeGeo = new THREE.TorusGeometry(0.5, 0.05, 16, 32, Math.PI);
      const stripeMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.9,
        roughness: 0.1
      });
      const stripeMesh = new THREE.Mesh(stripeGeo, stripeMat);
      stripeMesh.rotation.x = Math.PI / 2;
      stripeMesh.position.set(-0.1, 0.15, 0.5);
      rootGroup.add(stripeMesh);
      subPartsRef.current.push({
        mesh: stripeMesh,
        originalPos: stripeMesh.position.clone(),
        explodeOffset: new THREE.Vector3(0, 0.3, 0.4)
      });

    } else if (modelType === 'perfume') {
      // PERFUME BOTTLE GROUP
      // Glass Body
      const bottleGeo = new THREE.CylinderGeometry(0.7, 0.7, 1.8, 32);
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transmission: 0.92,
        opacity: 0.95,
        transparent: true,
        roughness: 0.05,
        ior: 1.52,
        thickness: 0.8,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
      });
      const bottleMesh = new THREE.Mesh(bottleGeo, glassMat);
      bottleMesh.position.set(0, 0, 0);
      rootGroup.add(bottleMesh);

      // Inner Liquid
      const liquidGeo = new THREE.CylinderGeometry(0.62, 0.62, 1.4, 32);
      const liquidMat = new THREE.MeshPhysicalMaterial({
        color: mainColor,
        transmission: 0.4,
        opacity: 0.85,
        transparent: true,
        roughness: 0.2,
        ior: 1.33
      });
      const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
      liquidMesh.position.set(0, -0.15, 0);
      rootGroup.add(liquidMesh);
      subPartsRef.current.push({
        mesh: liquidMesh,
        originalPos: liquidMesh.position.clone(),
        explodeOffset: new THREE.Vector3(0, -0.4, 0)
      });

      // Spray Atomizer Neck
      const neckGeo = new THREE.CylinderGeometry(0.25, 0.25, 0.4, 24);
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        metalness: 0.95,
        roughness: 0.15
      });
      const neckMesh = new THREE.Mesh(neckGeo, goldMat);
      neckMesh.position.set(0, 1.1, 0);
      rootGroup.add(neckMesh);
      subPartsRef.current.push({
        mesh: neckMesh,
        originalPos: neckMesh.position.clone(),
        explodeOffset: new THREE.Vector3(0, 0.5, 0)
      });

      // Magnetic Cap
      const capGeo = new THREE.BoxGeometry(0.8, 0.6, 0.8);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0x111115,
        roughness: 0.2,
        metalness: 0.8
      });
      const capMesh = new THREE.Mesh(capGeo, capMat);
      capMesh.position.set(0, 1.55, 0);
      rootGroup.add(capMesh);
      subPartsRef.current.push({
        mesh: capMesh,
        originalPos: capMesh.position.clone(),
        explodeOffset: new THREE.Vector3(0, 1.1, 0)
      });

      // Floating Aura Particles
      const particleGeo = new THREE.BufferGeometry();
      const pCount = 40;
      const positions = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 1.2;
        positions[i + 1] = (Math.random() - 0.5) * 1.5;
        positions[i + 2] = (Math.random() - 0.5) * 1.2;
      }
      particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const pMat = new THREE.PointsMaterial({
        color: mainColor,
        size: 0.05,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
      });
      const particleSystem = new THREE.Points(particleGeo, pMat);
      rootGroup.add(particleSystem);

    } else {
      // HOODIE / CLOTHING MESH GROUP
      // Main Torso
      const torsoGeo = new THREE.BoxGeometry(1.6, 1.8, 0.8, 8, 8, 8);
      const fabricMat = new THREE.MeshStandardMaterial({
        color: mainColor,
        roughness: 0.8,
        metalness: 0.05
      });
      const torsoMesh = new THREE.Mesh(torsoGeo, fabricMat);
      torsoMesh.position.set(0, -0.1, 0);
      rootGroup.add(torsoMesh);

      // Left Sleeve
      const sleeveLGeo = new THREE.CylinderGeometry(0.35, 0.25, 1.2, 16);
      const sleeveL = new THREE.Mesh(sleeveLGeo, fabricMat);
      sleeveL.rotation.z = Math.PI / 4;
      sleeveL.position.set(-1.1, 0.2, 0);
      rootGroup.add(sleeveL);
      subPartsRef.current.push({
        mesh: sleeveL,
        originalPos: sleeveL.position.clone(),
        explodeOffset: new THREE.Vector3(-0.6, 0.2, 0)
      });

      // Right Sleeve
      const sleeveR = new THREE.Mesh(sleeveLGeo, fabricMat);
      sleeveR.rotation.z = -Math.PI / 4;
      sleeveR.position.set(1.1, 0.2, 0);
      rootGroup.add(sleeveR);
      subPartsRef.current.push({
        mesh: sleeveR,
        originalPos: sleeveR.position.clone(),
        explodeOffset: new THREE.Vector3(0.6, 0.2, 0)
      });

      // Hood
      const hoodGeo = new THREE.SphereGeometry(0.6, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.7);
      const hoodMat = new THREE.MeshStandardMaterial({
        color: 0x111318,
        roughness: 0.7
      });
      const hoodMesh = new THREE.Mesh(hoodGeo, hoodMat);
      hoodMesh.position.set(0, 0.8, -0.1);
      rootGroup.add(hoodMesh);
      subPartsRef.current.push({
        mesh: hoodMesh,
        originalPos: hoodMesh.position.clone(),
        explodeOffset: new THREE.Vector3(0, 0.6, 0)
      });
    }

    // INTERACTION DRAGGING & ROTATION
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging || !groupRef.current) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      groupRef.current.rotation.y += deltaX * 0.01;
      groupRef.current.rotation.x += deltaY * 0.01;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // ANIMATION LOOP
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (groupRef.current) {
        if (autoRotate && !isDragging) {
          groupRef.current.rotation.y += 0.008;
        }
        // Subtle floating motion
        groupRef.current.position.y = Math.sin(elapsedTime * 1.5) * 0.08;
      }

      renderer.render(scene, camera);
    };

    animate();

    // RESIZE HANDLER
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current) return;
      const newW = mountRef.current.clientWidth;
      const newH = mountRef.current.clientHeight || 480;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      renderer.dispose();
    };
  }, [modelType, accentColor]);

  // HANDLE LIGHTING PRESET CHANGES
  useEffect(() => {
    if (!lightsRef.current) return;
    const { main, fill, rim } = lightsRef.current;
    if (lightingPreset === 'aurora') {
      main.color.setHex(0xffffff);
      fill.color.set(accentColor);
      rim.color.setHex(0x00f0ff);
    } else if (lightingPreset === 'neon') {
      main.color.setHex(0xa855f7);
      fill.color.setHex(0x06b6d4);
      rim.color.setHex(0xec4899);
    } else if (lightingPreset === 'studio') {
      main.color.setHex(0xffffff);
      fill.color.setHex(0xfef08a);
      rim.color.setHex(0xffffff);
    } else {
      main.color.setHex(0x3b82f6);
      fill.color.setHex(0x000000);
      rim.color.setHex(0x8b5cf6);
    }
  }, [lightingPreset, accentColor]);

  // HANDLE EXPLODE ANIMATION
  useEffect(() => {
    subPartsRef.current.forEach(item => {
      const target = isExploded
        ? item.originalPos.clone().add(item.explodeOffset)
        : item.originalPos.clone();
      
      // Animate smoothly
      let step = 0;
      const interval = setInterval(() => {
        step += 0.1;
        item.mesh.position.lerp(target, 0.2);
        if (step >= 1) clearInterval(interval);
      }, 16);
    });
  }, [isExploded]);

  return (
    <div 
      className={`relative w-full ${height} rounded-3xl overflow-hidden bg-gradient-to-b from-neutral-900/40 via-black/80 to-neutral-950 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-500 group`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Liquid Ambient Lighting Glow behind 3D model */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 blur-3xl transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${accentColor} 0%, transparent 70%)`
        }}
      />

      {/* Top Header Badge */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md text-xs font-mono tracking-wider text-white">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
          <span className="uppercase">Interactive 3D Render</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping ml-1" />
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Lighting Selector */}
          <div className="flex items-center bg-black/70 border border-white/15 rounded-full p-1 backdrop-blur-md">
            <button
              onClick={() => setLightingPreset('aurora')}
              title="Aurora Glow"
              className={`p-1.5 rounded-full text-xs transition-all ${
                lightingPreset === 'aurora' ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLightingPreset('neon')}
              title="Cyber Neon"
              className={`p-1.5 rounded-full text-xs transition-all ${
                lightingPreset === 'neon' ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setLightingPreset('studio')}
              title="Studio Pure"
              className={`p-1.5 rounded-full text-xs transition-all ${
                lightingPreset === 'studio' ? 'bg-white text-black shadow-lg shadow-white/30' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* THREE.JS CANVAS MOUNT */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Bottom Floating Control Bar */}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between">
        <div className="text-xs font-medium text-neutral-300 bg-black/60 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
          {productName}
        </div>

        <div className="flex items-center gap-2">
          {/* Explode View Toggle */}
          <button
            onClick={() => setIsExploded(!isExploded)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border backdrop-blur-md transition-all ${
              isExploded 
                ? 'bg-cyan-500 text-black border-cyan-400 font-bold shadow-lg shadow-cyan-500/30 scale-105'
                : 'bg-black/60 text-white border-white/15 hover:bg-white/10'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {isExploded ? 'Reassemble 3D' : 'Deconstruct 3D'}
          </button>

          {/* Auto Rotation Toggle */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`p-2 rounded-full border backdrop-blur-md transition-all ${
              autoRotate ? 'bg-white/20 text-white border-white/30' : 'bg-black/60 text-neutral-400 border-white/10'
            }`}
            title="360 Orbit"
          >
            <RotateCw className={`w-3.5 h-3.5 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '8s' }} />
          </button>
        </div>
      </div>

      {/* Mouse Drag Instruction Overlay */}
      {isHovered && !isExploded && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="px-4 py-2 rounded-full bg-black/70 text-neutral-300 text-xs font-mono border border-white/10 backdrop-blur-md animate-pulse">
            Drag to Orbit 360°
          </div>
        </div>
      )}
    </div>
  );
};
