import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { portfolioData } from '../data/portfolioData';

interface ProfileAvatarProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  className = '',
}) => {
  const [showPhoto, setShowPhoto] = useState(false);
  const [boost, setBoost] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const boostRef = useRef(0);

  useEffect(() => {
    if (showPhoto) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = 320;
    const height = 320;
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Studio Lighting for 3D depth
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x61afef, 3.2, 20);
    keyLight.position.set(3, 3, 4);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x5eead4, 2.4, 20);
    fillLight.position.set(-3, -2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xa78bfa, 2.0, 20);
    rimLight.position.set(0, 4, -3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // 1. Central Glowing 3D Crystal Core
    const coreSolidGeom = new THREE.IcosahedronGeometry(0.76, 0);
    const coreSolidMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a5f,
      emissive: 0x61afef,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.85,
      flatShading: true,
    });
    geometries.push(coreSolidGeom);
    materials.push(coreSolidMat);
    const coreSolid = new THREE.Mesh(coreSolidGeom, coreSolidMat);
    rootGroup.add(coreSolid);

    // Outer Wireframe Lattice around Core
    const coreWireGeom = new THREE.IcosahedronGeometry(0.96, 1);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0x5eead4,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    geometries.push(coreWireGeom);
    materials.push(coreWireMat);
    const coreWire = new THREE.Mesh(coreWireGeom, coreWireMat);
    rootGroup.add(coreWire);

    // 2. Three Interlocking 3D Gyroscope Rings
    const ring1Geom = new THREE.TorusGeometry(1.38, 0.032, 16, 80);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0x61afef,
      emissive: 0x61afef,
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.2,
    });
    geometries.push(ring1Geom);
    materials.push(ring1Mat);
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    rootGroup.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(1.62, 0.025, 16, 80);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x5eead4,
      emissive: 0x5eead4,
      emissiveIntensity: 0.3,
      metalness: 0.8,
      roughness: 0.2,
    });
    geometries.push(ring2Geom);
    materials.push(ring2Mat);
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2.rotation.x = Math.PI / 3;
    rootGroup.add(ring2);

    const ring3Geom = new THREE.TorusGeometry(1.86, 0.02, 16, 90);
    const ring3Mat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0xa78bfa,
      emissiveIntensity: 0.25,
      metalness: 0.8,
      roughness: 0.25,
    });
    geometries.push(ring3Geom);
    materials.push(ring3Mat);
    const ring3 = new THREE.Mesh(ring3Geom, ring3Mat);
    ring3.rotation.y = Math.PI / 2.5;
    rootGroup.add(ring3);

    // 3. Orbiting 3D Data Satellites
    const satGeom = new THREE.OctahedronGeometry(0.085, 0);
    const satMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x5eead4,
      emissiveIntensity: 0.8,
    });
    geometries.push(satGeom);
    materials.push(satMat);

    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; tilt: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const sat = new THREE.Mesh(satGeom, satMat);
      rootGroup.add(sat);
      satellites.push({
        mesh: sat,
        radius: 1.45 + (i % 3) * 0.22,
        speed: 0.9 + i * 0.22,
        phase: (i * Math.PI) / 3,
        tilt: (i % 2 === 0 ? 1 : -1) * (0.4 + i * 0.15),
      });
    }

    // 4. Swirling 3D Particle Aura
    const pCount = 150;
    const pGeom = new THREE.BufferGeometry();
    geometries.push(pGeom);
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.2 + Math.random() * 1.1;
      pPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPos[i * 3 + 2] = r * Math.cos(phi);
    }
    pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.04,
      color: 0x61afef,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    materials.push(pMat);
    const particles = new THREE.Points(pGeom, pMat);
    rootGroup.add(particles);

    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smoothly decay click boost
      boostRef.current *= 0.94;
      const speedMult = 1 + boostRef.current * 4;

      // Core breathing & rotation
      const pulse = 1 + Math.sin(t * 2.2) * 0.045;
      coreSolid.scale.setScalar(pulse);
      coreSolid.rotation.y += 0.009 * speedMult;
      coreSolid.rotation.x += 0.005 * speedMult;

      coreWire.scale.setScalar(1 + Math.sin(t * 2.2 + 0.6) * 0.035);
      coreWire.rotation.y -= 0.007 * speedMult;
      coreWire.rotation.z += 0.004 * speedMult;

      // 3-axis gyroscope motion
      ring1.rotation.x += 0.011 * speedMult;
      ring1.rotation.y += 0.006 * speedMult;

      ring2.rotation.y -= 0.012 * speedMult;
      ring2.rotation.z += 0.008 * speedMult;

      ring3.rotation.x -= 0.008 * speedMult;
      ring3.rotation.z -= 0.01 * speedMult;

      // Orbit satellites
      satellites.forEach((s) => {
        const angle = t * s.speed + s.phase;
        s.mesh.position.x = Math.cos(angle) * s.radius;
        s.mesh.position.y = Math.sin(angle) * s.radius * Math.sin(s.tilt);
        s.mesh.position.z = Math.sin(angle) * s.radius * Math.cos(s.tilt);
        s.mesh.rotation.y += 0.04;
      });

      particles.rotation.y += 0.0025;
      particles.rotation.x += 0.0012;

      // Mouse-follow 3D tilt + gentle float
      rootGroup.rotation.y += (mouseRef.current.x * 0.55 - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (-mouseRef.current.y * 0.55 - rootGroup.rotation.x) * 0.06;
      rootGroup.position.y = Math.sin(t * 1.5) * 0.08;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [showPhoto]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: 0, y: 0 };
  };

  const triggerBoost = () => {
    boostRef.current = 1.6;
    setBoost(true);
    setTimeout(() => setBoost(false), 450);
  };

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] flex items-center justify-center">
        {/* Ambient radial glow behind the 3D gyroscope */}
        <div
          className={`absolute inset-6 rounded-full blur-2xl pointer-events-none transition-all duration-300 ${
            boost
              ? 'bg-gradient-to-tr from-[#61AFEF]/40 via-[#5eead4]/30 to-[#a78bfa]/40 scale-110'
              : 'bg-gradient-to-tr from-[#61AFEF]/20 via-[#5eead4]/10 to-[#a78bfa]/20'
          }`}
        />

        {!showPhoto ? (
          <canvas
            ref={canvasRef}
            onClick={triggerBoost}
            className="w-full h-full cursor-pointer relative z-10"
            title="Click to boost 3D gyroscope spin"
          />
        ) : (
          <div className="w-[228px] h-[228px] sm:w-[260px] sm:h-[260px] rounded-full p-[3px] bg-gradient-to-br from-[#61AFEF] via-[#5eead4]/70 to-[#a78bfa] shadow-2xl relative z-10">
            <img
              src={portfolioData.personal.avatarImage}
              alt={portfolioData.personal.name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        )}

        {/* Subtle Toggle Pill */}
        <button
          type="button"
          onClick={() => setShowPhoto((prev) => !prev)}
          className="absolute bottom-1 right-2 z-20 px-2.5 py-1 text-[10px] font-mono bg-[#0b0e14]/85 border border-[#61AFEF]/50 text-[#61AFEF] hover:bg-[#61AFEF] hover:text-[#0b0e14] transition-colors cursor-pointer"
          title="Switch between 3D Gyroscope Core and Photo"
        >
          {showPhoto ? '[ 3D Core ]' : '[ Photo ]'}
        </button>
      </div>
    </div>
  );
};
