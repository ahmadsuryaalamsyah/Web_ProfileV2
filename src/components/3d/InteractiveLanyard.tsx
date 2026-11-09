'use client';

import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { createCardTexture, createStrapTexture } from './cardTexture';
import { motion } from 'framer-motion';
import { Move } from 'lucide-react';

interface LanyardProps {
  photoSrc?: string;
}

interface VerletNode {
  pos: THREE.Vector3;
  oldPos: THREE.Vector3;
}

// Fallback 2.5D interactive CSS card for non-WebGL devices
function FallbackInteractiveCard({ photoSrc = '/img/profile23.png' }: LanyardProps) {
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  return (
    <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[620px] flex flex-col items-center justify-center select-none touch-pan-y">
      <div className="w-5 h-5 rounded-full border-[3px] border-neutral-400 bg-neutral-200 shadow-sm" />
      <div
        className="w-4 bg-neutral-900 rounded-full shadow-inner transition-transform duration-75"
        style={{
          height: `${130 + Math.max(0, dragOffset.y * 0.3)}px`,
          transform: `rotate(${dragOffset.x * 0.04}deg)`,
          transformOrigin: 'top center',
        }}
      />
      <div className="w-8 h-4 bg-gradient-to-r from-neutral-300 via-neutral-100 to-neutral-300 border border-neutral-400 rounded-sm shadow-sm -mt-0.5" />
      <motion.div
        drag
        dragConstraints={{ left: -140, right: 140, top: -50, bottom: 140 }}
        dragElastic={0.2}
        onDrag={(_, info) => setDragOffset({ x: info.offset.x, y: info.offset.y })}
        onDragEnd={() => setDragOffset({ x: 0, y: 0 })}
        whileHover={{ scale: 1.01 }}
        whileTap={{ cursor: 'grabbing' }}
        className="relative w-72 bg-white rounded-3xl border border-neutral-200/90 shadow-xl p-5 cursor-grab active:cursor-grabbing text-center"
      >
        <div className="w-14 h-2.5 bg-neutral-800 rounded-full mx-auto mb-3" />
        <div className="relative w-36 h-44 mx-auto rounded-2xl border border-neutral-200 overflow-hidden bg-neutral-50 mb-3.5 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} alt="Ahmad Surya Alam Syah" className="w-full h-full object-cover" />
        </div>
        <h3 className="font-bold text-base text-neutral-900 tracking-tight">Ahmad Surya Alam Syah</h3>
        <p className="text-xs font-semibold text-purple-700 tracking-wide mt-0.5">
          IT Staff &amp; Web Developer
        </p>
        <div className="mt-3 py-1 px-3 bg-neutral-50 rounded-full border border-neutral-200 text-[11px] font-semibold text-neutral-700">
          Universitas Brawijaya • Cum Laude (3.90)
        </div>
      </motion.div>
    </div>
  );
}

export default function InteractiveLanyard({ photoSrc = '/img/profile23.png' }: LanyardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    // Detect WebGL
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
      setHasWebGL(true);
    } catch {
      setHasWebGL(false);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    // --- THREE.JS SCENE SETUP ---
    const scene = new THREE.Scene();

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 560;

    const initialZ = width < 480 ? 12.2 : width < 1024 ? 11.5 : 11.0;
    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100);
    camera.position.set(0, 0, initialZ);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    // Optimized pixel ratio: crisp retina visual without excessive GPU load
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Canvas styling: allow normal vertical touch-scroll on mobile, lock during active drag
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.style.userSelect = 'none';
    renderer.domElement.style.cursor = 'grab';

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1.8);
    dirLight1.position.set(4, 6, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xf5f3ff, 0.8);
    dirLight2.position.set(-4, -3, -3);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xffffff, 0.4);
    pointLight.position.set(0, -1, 4);
    scene.add(pointLight);

    // --- TEXTURES ---
    let frontTex: THREE.CanvasTexture;
    let backTex: THREE.CanvasTexture;
    let strapTex: THREE.CanvasTexture;

    const { frontTexture, backTexture } = createCardTexture(photoSrc, () => {
      if (frontTex) frontTex.needsUpdate = true;
    });
    const strapCanvas = createStrapTexture();

    frontTex = new THREE.CanvasTexture(frontTexture);
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.generateMipmaps = true;
    frontTex.minFilter = THREE.LinearMipmapLinearFilter;
    frontTex.magFilter = THREE.LinearFilter;

    backTex = new THREE.CanvasTexture(backTexture);
    backTex.colorSpace = THREE.SRGBColorSpace;
    backTex.generateMipmaps = true;
    backTex.minFilter = THREE.LinearMipmapLinearFilter;
    backTex.magFilter = THREE.LinearFilter;

    strapTex = new THREE.CanvasTexture(strapCanvas);
    strapTex.wrapS = THREE.RepeatWrapping;
    strapTex.wrapT = THREE.RepeatWrapping;
    strapTex.colorSpace = THREE.SRGBColorSpace;

    // --- CARD GEOMETRY & EXACT UV MAPPING ---
    // Aspect ratio 2.4 / 3.6 = 2:3, matching 800 x 1200 canvas texture exactly
    const cardW = 2.4;
    const cardH = 3.6;
    const r = 0.16;
    const x = -cardW / 2;
    const y = -cardH / 2;

    const shape = new THREE.Shape();
    shape.moveTo(x + r, y);
    shape.lineTo(x + cardW - r, y);
    shape.quadraticCurveTo(x + cardW, y, x + cardW, y + r);
    shape.lineTo(x + cardW, y + cardH - r);
    shape.quadraticCurveTo(x + cardW, y + cardH, x + cardW - r, y + cardH);
    shape.lineTo(x + r, y + cardH);
    shape.quadraticCurveTo(x, y + cardH, x, y + cardH - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);

    // 1. Front Rounded Face with Normalized UVs [0, 1]
    const frontGeom = new THREE.ShapeGeometry(shape);
    const fPos = frontGeom.attributes.position.array;
    const frontUvs = new Float32Array((fPos.length / 3) * 2);
    for (let i = 0, j = 0; i < fPos.length; i += 3, j += 2) {
      frontUvs[j] = (fPos[i] - x) / cardW;
      frontUvs[j + 1] = (fPos[i + 1] - y) / cardH;
    }
    frontGeom.setAttribute('uv', new THREE.BufferAttribute(frontUvs, 2));

    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      roughness: 0.35,
      metalness: 0.05,
    });
    const frontMesh = new THREE.Mesh(frontGeom, frontMat);
    frontMesh.position.set(0, 0, 0.016);

    // 2. Back Rounded Face with Horizontally Flipped UVs (reads correctly when rotated)
    const backGeom = new THREE.ShapeGeometry(shape);
    const bPos = backGeom.attributes.position.array;
    const backUvs = new Float32Array((bPos.length / 3) * 2);
    for (let i = 0, j = 0; i < bPos.length; i += 3, j += 2) {
      backUvs[j] = 1 - (bPos[i] - x) / cardW;
      backUvs[j + 1] = (bPos[i + 1] - y) / cardH;
    }
    backGeom.setAttribute('uv', new THREE.BufferAttribute(backUvs, 2));

    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      roughness: 0.35,
      metalness: 0.05,
    });
    const backMesh = new THREE.Mesh(backGeom, backMat);
    backMesh.position.set(0, 0, -0.016);
    backMesh.rotation.set(0, Math.PI, 0);

    // 3. Card Core Plastic Edge (Solid rounded extruded core)
    const bodyGeom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.03,
      bevelEnabled: false,
    });
    const sideMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.5,
      metalness: 0.1,
    });
    const bodyMesh = new THREE.Mesh(bodyGeom, sideMat);
    bodyMesh.position.set(0, 0, -0.015);

    // Grouping
    const cardGroup = new THREE.Group();
    cardGroup.add(bodyMesh);
    cardGroup.add(frontMesh);
    cardGroup.add(backMesh);
    scene.add(cardGroup);

    // Top Anchor Ring
    const anchorPos = new THREE.Vector3(0, 3.6, 0);
    const ringGeom = new THREE.TorusGeometry(0.16, 0.03, 12, 24);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness: 0.9,
      roughness: 0.2,
    });
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.position.copy(anchorPos);
    scene.add(ringMesh);

    // Metallic Card Clip
    const clipGroup = new THREE.Group();
    const clipBoxGeom = new THREE.BoxGeometry(0.28, 0.14, 0.08);
    const clipMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.15,
    });
    const clipBox = new THREE.Mesh(clipBoxGeom, clipMat);
    clipBox.position.set(0, -0.04, 0);
    clipGroup.add(clipBox);

    const clipCylGeom = new THREE.CylinderGeometry(0.035, 0.035, 0.12, 16);
    const clipCyl = new THREE.Mesh(clipCylGeom, clipMat);
    clipCyl.position.set(0, -0.14, 0);
    clipGroup.add(clipCyl);
    scene.add(clipGroup);

    // --- FLAT WOVEN LANYARD STRAP (PRE-ALLOCATED BUFFERGEOMETRY) ---
    // Zero-allocation flat ribbon: updates vertex buffer in-place every frame (no garbage collection!)
    const ribbonSegments = 24;
    const strapGeom = new THREE.BufferGeometry();
    const ribbonPositions = new Float32Array((ribbonSegments + 1) * 2 * 3);
    const ribbonUvs = new Float32Array((ribbonSegments + 1) * 2 * 2);
    const ribbonIndices: number[] = [];

    for (let i = 0; i <= ribbonSegments; i++) {
      const v = (i / ribbonSegments) * 2.5; // repeat strap texture along length
      ribbonUvs[i * 4 + 0] = 0;
      ribbonUvs[i * 4 + 1] = v;
      ribbonUvs[i * 4 + 2] = 1;
      ribbonUvs[i * 4 + 3] = v;

      if (i < ribbonSegments) {
        const a = i * 2;
        const b = i * 2 + 1;
        const c = (i + 1) * 2;
        const d = (i + 1) * 2 + 1;
        ribbonIndices.push(a, b, c, b, d, c);
      }
    }

    strapGeom.setAttribute('position', new THREE.BufferAttribute(ribbonPositions, 3));
    strapGeom.setAttribute('uv', new THREE.BufferAttribute(ribbonUvs, 2));
    strapGeom.setIndex(ribbonIndices);

    const strapMat = new THREE.MeshStandardMaterial({
      map: strapTex,
      roughness: 0.65,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const strapMesh = new THREE.Mesh(strapGeom, strapMat);
    scene.add(strapMesh);

    // --- PHYSICS STATE ---
    const restPos = new THREE.Vector3(0, -0.4, 0);
    const cardPos = new THREE.Vector3(0, -0.4, 0);
    const cardVel = new THREE.Vector3(0, 0, 0);
    const cardRot = new THREE.Euler(0, 0, 0);
    const cardAngVel = new THREE.Vector3(0, 0, 0);
    const clipOffset = 1.85;
    const restLength = 4.0;

    // 16 Verlet rope nodes
    const nodeCount = 16;
    const nodes: VerletNode[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const alpha = i / (nodeCount - 1);
      const p = new THREE.Vector3().lerpVectors(
        anchorPos,
        new THREE.Vector3(restPos.x, restPos.y + clipOffset, restPos.z),
        alpha
      );
      nodes.push({ pos: p.clone(), oldPos: p.clone() });
    }

    // Reusable math objects (zero heap allocations in render loop)
    const ribbonHalfWidth = 0.045;
    const splinePoints: THREE.Vector3[] = [];
    for (let i = 0; i <= ribbonSegments; i++) splinePoints.push(new THREE.Vector3());
    const tempTangent = new THREE.Vector3();
    const tempNormal = new THREE.Vector3();
    const camZ = new THREE.Vector3(0, 0, 1);

    // --- INTERACTION & DRAGGING ---
    let isDragging = false;
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2(-999, -999);
    const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const planeIntersect = new THREE.Vector3();

    const updatePointerCoords = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointerCoords(e);
      raycaster.setFromCamera(mouse, camera);

      const intersects = raycaster.intersectObjects([frontMesh, backMesh, bodyMesh], false);
      if (intersects.length > 0 || Math.hypot(cardPos.x - mouse.x * 4, cardPos.y - mouse.y * 4) < 2.5) {
        isDragging = true;
        renderer.domElement.style.touchAction = 'none';
        renderer.domElement.style.cursor = 'grabbing';
        renderer.domElement.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointerCoords(e);
      if (!isDragging) {
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects([frontMesh, backMesh, bodyMesh], false);
        renderer.domElement.style.cursor = intersects.length > 0 ? 'grab' : 'default';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging) {
        isDragging = false;
        renderer.domElement.style.touchAction = 'pan-y';
        renderer.domElement.style.cursor = 'grab';
        try {
          renderer.domElement.releasePointerCapture(e.pointerId);
        } catch {}
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointercancel', onPointerUp);

    // --- INTERSECTION OBSERVER FOR LOW CPU/GPU USAGE ---
    let isVisible = true;
    let animId: number;
    let lastTime = performance.now();

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            lastTime = performance.now();
          }
        }
      },
      { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

    // --- ZERO-ALLOCATION MATH OBJECTS (PREVENT GC STUTTER) ---
    const currentClipPos = new THREE.Vector3();
    const followForce = new THREE.Vector3();
    const toRest = new THREE.Vector3();
    const toAnchor = new THREE.Vector3();
    const springForce = new THREE.Vector3();
    const gravity = new THREE.Vector3(0, -9.8 * 0.6, 0);
    const totalAcc = new THREE.Vector3();
    const rotTorque = new THREE.Vector3();
    const ropeGravity = new THREE.Vector3(0, -9.8 * 0.4, 0);
    const deltaVec = new THREE.Vector3();
    const velDelta = new THREE.Vector3();
    const pullDir = new THREE.Vector3();

    // Reusable CatmullRomCurve3 (points reference the exact nodes[i].pos Vector3 objects)
    const curvePoints = nodes.map((n) => n.pos);
    const curve = new THREE.CatmullRomCurve3(curvePoints);

    // --- ANIMATION & PHYSICS LOOP ---
    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Skip render when user scrolled away to save 90% CPU/GPU
      if (!isVisible) return;

      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;
      const time = now / 1000;

      currentClipPos.set(cardPos.x, cardPos.y + clipOffset, cardPos.z);

      if (isDragging) {
        raycaster.setFromCamera(mouse, camera);
        raycaster.ray.intersectPlane(dragPlane, planeIntersect);

        if (planeIntersect) {
          const targetX = THREE.MathUtils.clamp(planeIntersect.x, -3.2, 3.2);
          const targetY = THREE.MathUtils.clamp(planeIntersect.y, -2.8, 1.8);
          const targetZ = THREE.MathUtils.clamp(planeIntersect.z, -1.0, 1.5);

          followForce.set(
            (targetX - cardPos.x) * 45,
            (targetY - cardPos.y) * 45,
            (targetZ - cardPos.z) * 45
          );

          cardVel.addScaledVector(followForce, delta);
          cardVel.multiplyScalar(0.72);
          cardPos.addScaledVector(cardVel, delta);

          const targetRz = -cardVel.x * 0.12;
          const targetRx = cardVel.y * 0.08;
          const targetRy = THREE.MathUtils.clamp(-cardVel.x * 0.08, -0.4, 0.4);

          cardRot.z = THREE.MathUtils.lerp(cardRot.z, targetRz, 0.2);
          cardRot.x = THREE.MathUtils.lerp(cardRot.x, targetRx, 0.2);
          cardRot.y = THREE.MathUtils.lerp(cardRot.y, targetRy, 0.2);
        }
      } else {
        // Natural pendulum & spring physics
        toRest.subVectors(restPos, cardPos);
        const idleSwayX = Math.sin(time * 1.6) * 0.06;
        const idleSwayZ = Math.cos(time * 1.3) * 0.04;
        toRest.x += idleSwayX;
        toRest.z += idleSwayZ;

        springForce.copy(toRest).multiplyScalar(22.0);

        toAnchor.subVectors(currentClipPos, anchorPos);
        const distToAnchor = toAnchor.length();
        if (distToAnchor > restLength) {
          pullDir.copy(toAnchor).normalize().negate();
          const overstretch = distToAnchor - restLength;
          springForce.addScaledVector(pullDir, -overstretch * 90);
        }

        totalAcc.addVectors(springForce, gravity);

        cardVel.addScaledVector(totalAcc, delta);
        cardVel.multiplyScalar(0.96);
        cardPos.addScaledVector(cardVel, delta);

        const rotRestZ = -cardVel.x * 0.14 + Math.sin(time * 1.8) * 0.02;
        const rotRestX = cardVel.y * 0.1 + Math.cos(time * 1.5) * 0.02;
        const rotRestY = Math.sin(cardVel.x * 0.5) * 0.2;

        rotTorque.set(
          (rotRestX - cardRot.x) * 35,
          (rotRestY - cardRot.y) * 25,
          (rotRestZ - cardRot.z) * 35
        );

        cardAngVel.addScaledVector(rotTorque, delta);
        cardAngVel.multiplyScalar(0.92);

        cardRot.x += cardAngVel.x * delta;
        cardRot.y += cardAngVel.y * delta;
        cardRot.z += cardAngVel.z * delta;
      }

      // Update Card Group
      cardGroup.position.copy(cardPos);
      cardGroup.rotation.set(cardRot.x, cardRot.y, cardRot.z);

      // --- VERLET ROPE SIMULATION ---
      const ropeDamping = 0.94;

      for (let i = 1; i < nodes.length - 1; i++) {
        const n = nodes[i];
        velDelta.subVectors(n.pos, n.oldPos).multiplyScalar(ropeDamping);
        n.oldPos.copy(n.pos);
        n.pos.add(velDelta).addScaledVector(ropeGravity, delta * delta);
      }

      nodes[0].pos.copy(anchorPos);
      nodes[0].oldPos.copy(anchorPos);

      nodes[nodes.length - 1].pos.copy(currentClipPos);
      nodes[nodes.length - 1].oldPos.copy(currentClipPos);

      const targetSegLen = restLength / (nodes.length - 1);
      for (let iter = 0; iter < 5; iter++) {
        for (let i = 0; i < nodes.length - 1; i++) {
          const n1 = nodes[i];
          const n2 = nodes[i + 1];
          deltaVec.subVectors(n2.pos, n1.pos);
          const currentLen = deltaVec.length();
          if (currentLen > 0.0001) {
            const diff = (currentLen - targetSegLen) / currentLen;
            if (i === 0) {
              n2.pos.addScaledVector(deltaVec, -diff);
            } else if (i + 1 === nodes.length - 1) {
              n1.pos.addScaledVector(deltaVec, diff);
            } else {
              n1.pos.addScaledVector(deltaVec, diff * 0.5);
              n2.pos.addScaledVector(deltaVec, -diff * 0.5);
            }
          }
        }
      }

      // --- IN-PLACE RIBBON BUFFER UPDATE (ZERO ALLOCATIONS) ---
      curve.updateArcLengths();

      for (let i = 0; i <= ribbonSegments; i++) {
        const t = i / ribbonSegments;
        curve.getPoint(t, splinePoints[i]);
      }

      const posAttr = strapGeom.attributes.position as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;

      for (let i = 0; i <= ribbonSegments; i++) {
        const curr = splinePoints[i];
        if (i < ribbonSegments) {
          tempTangent.subVectors(splinePoints[i + 1], curr).normalize();
        } else {
          tempTangent.subVectors(curr, splinePoints[i - 1]).normalize();
        }

        tempNormal.crossVectors(tempTangent, camZ).normalize();
        if (tempNormal.lengthSq() < 0.001) tempNormal.set(1, 0, 0);

        const idx = i * 6;
        posArr[idx + 0] = curr.x - tempNormal.x * ribbonHalfWidth;
        posArr[idx + 1] = curr.y - tempNormal.y * ribbonHalfWidth;
        posArr[idx + 2] = curr.z;

        posArr[idx + 3] = curr.x + tempNormal.x * ribbonHalfWidth;
        posArr[idx + 4] = curr.y + tempNormal.y * ribbonHalfWidth;
        posArr[idx + 5] = curr.z;
      }

      posAttr.needsUpdate = true;

      // Update metallic clip
      clipGroup.position.copy(currentClipPos);
      clipGroup.rotation.set(cardRot.x, cardRot.y, cardRot.z);

      renderer.render(scene, camera);
    };

    animate();

    // --- RESIZE OBSERVER ---
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.position.z = newW < 480 ? 12.2 : newW < 1024 ? 11.5 : 11.0;
          camera.updateProjectionMatrix();
          renderer.setSize(newW, newH);
        }
      }
    });
    resizeObserver.observe(container);

    // --- CLEANUP ---
    return () => {
      cancelAnimationFrame(animId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointercancel', onPointerUp);

      if (container.contains(dom)) {
        container.removeChild(dom);
      }

      frontGeom.dispose();
      backGeom.dispose();
      bodyGeom.dispose();
      ringGeom.dispose();
      clipBoxGeom.dispose();
      clipCylGeom.dispose();
      strapGeom.dispose();

      frontMat.dispose();
      backMat.dispose();
      sideMat.dispose();
      ringMat.dispose();
      clipMat.dispose();
      strapMat.dispose();

      frontTex.dispose();
      backTex.dispose();
      strapTex.dispose();

      renderer.dispose();
    };
  }, [photoSrc]);

  if (hasWebGL === false) {
    return <FallbackInteractiveCard photoSrc={photoSrc} />;
  }

  return (
    <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[620px] flex items-center justify-center">
      {/* Subtle soft ambient glow */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-purple-200/20 dark:bg-purple-900/15 blur-3xl pointer-events-none -z-10" />

      {/* Floating refined instruction pill */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-2 sm:bottom-4 z-20 pointer-events-none"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-full border border-neutral-200/80 dark:border-zinc-800 shadow-sm text-xs font-semibold text-neutral-700 dark:text-neutral-300">
          <Move className="w-3.5 h-3.5 text-purple-600" />
          <span>Drag or pull badge</span>
        </div>
      </motion.div>

      {/* Three.js Canvas Container */}
      <div ref={containerRef} className="w-full h-full touch-pan-y select-none" />
    </div>
  );
}
