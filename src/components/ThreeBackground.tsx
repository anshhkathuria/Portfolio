import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b0e14, 0.00165);

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 200;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const wireShared = {
      wireframe: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    };

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    function wireMesh(
      geom: THREE.BufferGeometry,
      hex: number,
      opacity: number,
      pos: THREE.Vector3,
      rot?: { x?: number; y?: number; z?: number }
    ) {
      geometries.push(geom);
      const mat = new THREE.MeshBasicMaterial({
        color: hex,
        opacity,
        ...wireShared,
      });
      materials.push(mat);
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.copy(pos);
      if (rot) mesh.rotation.set(rot.x || 0, rot.y || 0, rot.z || 0);
      scene.add(mesh);
      return mesh;
    }

    // Floating 3D wireframe geometry positioned in the far-left and far-right margins
    // so the center content area stays clean and readable
    const ico = wireMesh(
      new THREE.IcosahedronGeometry(55, 1),
      0x61afef,
      0.11,
      new THREE.Vector3(-235, -35, -10)
    );
    const oct = wireMesh(
      new THREE.OctahedronGeometry(44, 0),
      0x61afef,
      0.095,
      new THREE.Vector3(-210, 85, -30)
    );
    const dodec = wireMesh(
      new THREE.DodecahedronGeometry(42, 0),
      0xa78bfa,
      0.09,
      new THREE.Vector3(225, 65, -25)
    );
    const box = wireMesh(
      new THREE.BoxGeometry(62, 62, 62),
      0x5eead4,
      0.065,
      new THREE.Vector3(-250, 30, -60),
      { x: 0.35, y: 0.65, z: 0.2 }
    );
    const knot = wireMesh(
      new THREE.TorusKnotGeometry(38, 9, 96, 12),
      0x61afef,
      0.085,
      new THREE.Vector3(235, -60, -10)
    );

    // 2000-particle 3D starfield
    const particlesCount = 2000;
    const particleGeom = new THREE.BufferGeometry();
    geometries.push(particleGeom);

    const posArray = new Float32Array(particlesCount * 3);
    const baseY = new Float32Array(particlesCount);
    const colorArray = new Float32Array(particlesCount * 3);

    const colorBlue = new THREE.Color('#61AFEF');
    const colorCyan = new THREE.Color('#5eead4');
    const colorPurple = new THREE.Color('#a78bfa');

    for (let i = 0; i < particlesCount; i++) {
      const i3 = i * 3;
      posArray[i3] = (Math.random() - 0.5) * 600;
      const y0 = (Math.random() - 0.5) * 600;
      posArray[i3 + 1] = y0;
      baseY[i] = y0;
      posArray[i3 + 2] = (Math.random() - 0.5) * 400;

      const r = Math.random();
      const mixedColor =
        r < 0.5
          ? colorBlue.clone().lerp(colorCyan, Math.random())
          : colorCyan.clone().lerp(colorPurple, Math.random());

      colorArray[i3] = mixedColor.r;
      colorArray[i3 + 1] = mixedColor.g;
      colorArray[i3 + 2] = mixedColor.b;
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particleGeom.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 1.65,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });
    materials.push(particleMat);

    const particlesMesh = new THREE.Points(particleGeom, particleMat);
    scene.add(particlesMesh);

    // Interactive mouse parallax
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX - window.innerWidth * 0.5;
      mouseY = e.clientY - window.innerHeight * 0.5;
    };
    document.addEventListener('mousemove', handleMouseMove, { passive: true });

    const clock = new THREE.Clock();
    let animationFrameId = 0;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      const targetX = mouseX * 0.001;
      const targetY = mouseY * 0.001;

      particlesMesh.rotation.y += 0.001;
      particlesMesh.rotation.x += 0.0005;
      particlesMesh.rotation.y += 0.05 * (targetX - particlesMesh.rotation.y);
      particlesMesh.rotation.x += 0.05 * (targetY - particlesMesh.rotation.x);

      const positions = particleGeom.attributes.position.array as Float32Array;
      for (let i = 0; i < particlesCount; i++) {
        const i3 = i * 3;
        const x = positions[i3];
        const z = positions[i3 + 2];
        positions[i3 + 1] =
          baseY[i] + Math.sin(elapsedTime * 0.45 + x * 0.01 + z * 0.01) * 3.2;
      }
      particleGeom.attributes.position.needsUpdate = true;

      ico.rotation.x += 0.0009;
      ico.rotation.y += 0.0007;
      oct.rotation.y += 0.0012;
      oct.rotation.x += 0.00045;
      dodec.rotation.y -= 0.00085;
      box.rotation.x += 0.00038;
      box.rotation.y += 0.00052;
      knot.rotation.x += 0.00055;
      knot.rotation.y += 0.0009;

      renderer.render(scene, camera);
    };

    animate();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      }, 120);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimer);
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0 opacity-75"
      aria-hidden="true"
    />
  );
};
