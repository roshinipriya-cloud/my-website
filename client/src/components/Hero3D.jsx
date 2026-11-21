import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

export default function Hero3D() {
  const mountRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Color definitions based on theme
    const isDark = theme === 'dark';
    const primaryColor = isDark ? 0x22d3ee : 0x0d9488;
    const secondaryColor = isDark ? 0x2dd4bf : 0x0284c7;
    const outerCageColor = isDark ? 0x0e7490 : 0x38bdf8;
    const particleColor = isDark ? 0x38bdf8 : 0x0f766e;

    // Root Group for interactive rotation
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Complex Wireframe Object: Torus Knot (matches reference image)
    const torusKnotGeo = new THREE.TorusKnotGeometry(1.6, 0.42, 120, 24, 2, 3);
    const torusKnotMat = new THREE.MeshBasicMaterial({
      color: primaryColor,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.88 : 0.75
    });
    const torusKnot = new THREE.Mesh(torusKnotGeo, torusKnotMat);
    mainGroup.add(torusKnot);

    // Secondary inner wireframe glow mesh
    const innerKnotGeo = new THREE.TorusKnotGeometry(1.58, 0.4, 60, 16, 2, 3);
    const innerKnotMat = new THREE.MeshBasicMaterial({
      color: secondaryColor,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.35 : 0.25
    });
    const innerKnot = new THREE.Mesh(innerKnotGeo, innerKnotMat);
    mainGroup.add(innerKnot);

    // 2. Outer Geodesic Sphere / Icosahedron Cage (surrounding the knot like in reference image)
    const cageGeo = new THREE.IcosahedronGeometry(2.7, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: outerCageColor,
      wireframe: true,
      transparent: true,
      opacity: isDark ? 0.45 : 0.35
    });
    const cage = new THREE.Mesh(cageGeo, cageMat);
    mainGroup.add(cage);

    // 3. Floating Geometric Polyhedra (drifting in orbit around the central object)
    const floatingGroup = new THREE.Group();
    mainGroup.add(floatingGroup);

    const shapes = [];
    const geometries = [
      new THREE.OctahedronGeometry(0.35, 0),
      new THREE.TetrahedronGeometry(0.35, 0),
      new THREE.IcosahedronGeometry(0.3, 0),
      new THREE.BoxGeometry(0.35, 0.35, 0.35)
    ];

    const numFloating = 14;
    for (let i = 0; i < numFloating; i++) {
      const geo = geometries[i % geometries.length];
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? primaryColor : secondaryColor,
        wireframe: true,
        transparent: true,
        opacity: isDark ? 0.65 : 0.55
      });
      const mesh = new THREE.Mesh(geo, mat);

      // Distribute in a spherical cloud around the central knot
      const radius = 2.8 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      mesh.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      );

      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);

      // Store initial animation metadata
      shapes.push({
        mesh,
        rotSpeedX: (Math.random() - 0.5) * 0.02,
        rotSpeedY: (Math.random() - 0.5) * 0.02,
        orbitSpeed: 0.002 + Math.random() * 0.003,
        initialPos: mesh.position.clone(),
        phase: Math.random() * Math.PI * 2
      });

      floatingGroup.add(mesh);
    }

    // 4. Subtle background particle field
    const particleCount = 70;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 16;
      particlePositions[i + 1] = (Math.random() - 0.5) * 16;
      particlePositions[i + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: particleColor,
      size: 0.05,
      transparent: true,
      opacity: isDark ? 0.5 : 0.35
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse Interaction Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      targetX = (x / rect.width) * 1.2;
      targetY = (y / rect.height) * 1.2;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Scroll reaction
    let scrollYOffset = 0;
    const onScroll = () => {
      scrollYOffset = window.scrollY * 0.001;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    // Window Resize Handling
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', onResize);

    // Animation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse easing (lerp)
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      if (!prefersReducedMotion) {
        // Rotate central knot
        torusKnot.rotation.x += 0.006;
        torusKnot.rotation.y += 0.008;

        // Rotate cage in counter-direction
        cage.rotation.x -= 0.003;
        cage.rotation.y -= 0.004;

        // Apply mouse tilt and scroll tilt
        mainGroup.rotation.y = mouseX * 0.8 + scrollYOffset * 0.5;
        mainGroup.rotation.x = -mouseY * 0.8 + Math.sin(elapsedTime * 0.5) * 0.05;

        // Animate floating shapes
        shapes.forEach((item, index) => {
          item.mesh.rotation.x += item.rotSpeedX;
          item.mesh.rotation.y += item.rotSpeedY;

          // Bobbing float motion
          const floatOffset = Math.sin(elapsedTime * 1.5 + item.phase) * 0.15;
          item.mesh.position.y = item.initialPos.y + floatOffset;
        });

        // Floating particles slow drift
        particles.rotation.y = elapsedTime * 0.02;
      } else {
        // In reduced motion, subtle static elegance
        mainGroup.rotation.y = mouseX * 0.2;
        mainGroup.rotation.x = -mouseY * 0.2;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup on unmount or theme change
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Dispose geometries and materials
      torusKnotGeo.dispose();
      torusKnotMat.dispose();
      innerKnotGeo.dispose();
      innerKnotMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      geometries.forEach(g => g.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div
      ref={mountRef}
      className="hero-3d-canvas-container"
      role="img"
      aria-label="Interactive 3D wireframe geometry and floating polyhedra"
    />
  );
}
