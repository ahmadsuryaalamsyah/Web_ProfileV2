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
    <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[600px] flex flex-col items-center justify-center select-none touch-pan-y">
      <div className="w-5 h-5 rounded-full border-[3px] border-neutral-400 bg-neutral-200 shadow-sm" />
      <div
        className="w-4 bg-neutral-900 rounded-full shadow-inner transition-transform duration-75"
        style={{
          height: `${110 + Math.max(0, dragOffset.y * 0.3)}px`,
          transform: `rotate(${dragOffset.x * 0.04}deg)`,
          transformOrigin: 'top center',
        }}
      />
      <div className="w-8 h-4 bg-gradient-to-r from-neutral-300 via-neutral-100 to-neutral-300 border border-neutral-400 rounded-sm shadow-sm -mt-0.5" />
      <motion.div
        drag
        dragConstraints={{ left: -110, right: 110, top: -40, bottom: 110 }}
        dragElastic={0.2}
        onDrag={(_, info) => setDragOffset({ x: info.offset.x, y: info.offset.y })}
        onDragEnd={() => setDragOffset({ x: 0, y: 0 })}
        whileHover={{ scale: 1.01 }}
        whileTap={{ cursor: 'grabbing' }}
        className="relative w-64 sm:w-72 bg-white rounded-3xl border border-neutral-200/90 shadow-xl p-4 sm:p-5 cursor-grab active:cursor-grabbing text-center"
      >
        <div className="w-14 h-2.5 bg-neutral-800 rounded-full mx-auto mb-3" />
        <div className="relative w-32 h-40 sm:w-36 sm:h-44 mx-auto rounded-2xl border border-neutral-200 overflow-hidden bg-neutral-50 mb-3 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photoSrc} alt="Ahmad Surya Alam Syah" className="w-full h-full object-cover" />
        </div>
        <h3 className="font-bold text-sm sm:text-base text-neutral-900 tracking-tight">Ahmad Surya Alam Syah</h3>
        <p className="text-[11px] sm:text-xs font-semibold text-purple-700 tracking-wide mt-0.5">
          Quality Assurance &amp; Front-End Web Developer
        </p>
        <div className="mt-2.5 py-1 px-3 bg-neutral-50 rounded-full border border-neutral-200 text-[10px] sm:text-[11px] font-semibold text-neutral-700">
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

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 400;

    // Responsive camera framing centered at Y = 0.2 so top ring and bottom card never clip
    const getCameraZ = (w: number) => (w < 480 ? 14.0 : w < 1024 ? 13.0 : 12.2);
    const camera = new THREE.PerspectiveCamera(28, width / height, 0.1, 100);
    camera.position.set(0, 0.2, getCameraZ(width));
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'default',
    });
    renderer.setSize(width, height);
    // Cap pixel ratio at 1.5 for crisp visuals without heavy mobile GPU strain
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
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
    // Aspect ratio 2.133 / 3.2 = 2:3, matching 800 x 1200 canvas texture with optimal framing
    const cardW = 2.133;
    const cardH = 3.2;
    const r = 0.14;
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

    // Top Anchor Ring (framed safely inside mobile, tablet & desktop camera bounds)
    const anchorPos = new THREE.Vector3(0, 2.75, 0);
    const ringGeom = new THREE.TorusGeometry(0.14, 0.028, 12, 24);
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
    const clipBoxGeom = new THREE.BoxGeometry(0.26, 0.13, 0.08);
    const clipMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.15,
    });
    const clipBox = new THREE.Mesh(clipBoxGeom, clipMat);
    clipBox.position.set(0, -0.04, 0);
    clipGroup.add(clipBox);

    const clipCylGeom = new THREE.CylinderGeometry(0.032, 0.032, 0.11, 16);
    const clipCyl = new THREE.Mesh(clipCylGeom, clipMat);
    clipCyl.position.set(0, -0.13, 0);
    clipGroup.add(clipCyl);
    scene.add(clipGroup);

    // --- FLAT WOVEN LANYARD STRAP (PRE-ALLOCATED BUFFERGEOMETRY) ---
    const ribbonSegments = 20;
    const strapGeom = new THREE.BufferGeometry();
    const ribbonPositions = new Float32Array((ribbonSegments + 1) * 2 * 3);
    const ribbonUvs = new Float32Array((ribbonSegments + 1) * 2 * 2);
    const ribbonIndices: number[] = [];

    for (let i = 0; i <= ribbonSegments; i++) {
      const v = (i / ribbonSegments) * 2.0;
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
    // Exact geometry alignment: anchorPos.y (2.75) to clip at rest (-0.75 + 1.65 = 0.90) => exact dist = 1.85
    const restPos = new THREE.Vector3(0, -0.75, 0);
    const cardPos = new THREE.Vector3(0, -0.75, 0);
    const cardVel = new THREE.Vector3(0, 0, 0);
    const cardRot = new THREE.Euler(0, 0, 0);
    const cardAngVel = new THREE.Vector3(0, 0, 0);
    const clipOffset = 1.65;
    const restLength = 1.88;

    // 12 Verlet rope nodes (optimal stability without over-flexing/kinking)
    const nodeCount = 12;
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
    const grabOffset = new THREE.Vector2(0, 0);

    const updatePointerCoords = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointerCoords(e);
      raycaster.setFromCamera(mouse, camera);
      const hitPlane = raycaster.ray.intersectPlane(dragPlane, planeIntersect);
      const intersects = raycaster.intersectObjects([frontMesh, backMesh, bodyMesh], false);

      const nearCard =
        hitPlane !== null &&
        Math.abs(planeIntersect.x - cardPos.x) < 1.3 &&
        Math.abs(planeIntersect.y - cardPos.y) < 1.8;

      if (intersects.length > 0 || nearCard) {
        isDragging = true;
        if (hitPlane) {
          grabOffset.set(cardPos.x - planeIntersect.x, cardPos.y - planeIntersect.y);
        } else {
          grabOffset.set(0, 0);
        }
        renderer.domElement.style.touchAction = 'none';
        renderer.domElement.style.cursor = 'grabbing';
        try {
          renderer.domElement.setPointerCapture(e.pointerId);
        } catch {}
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

    // --- ZERO-ALLOCATION MATH OBJECTS (PREVENT GC STUTTER) ---
    const currentClipPos = new THREE.Vector3();
    const followForce = new THREE.Vector3();
    const toRest = new THREE.Vector3();
    const toAnchor = new THREE.Vector3();
    const springForce = new THREE.Vector3();
    const rotTorque = new THREE.Vector3();
    const ropeGravity = new THREE.Vector3(0, -6.0, 0);
    const deltaVec = new THREE.Vector3();
    const velDelta = new THREE.Vector3();
    const pullDir = new THREE.Vector3();

    // Reusable CatmullRomCurve3 (points reference the exact nodes[i].pos Vector3 objects)
    const curvePoints = nodes.map((n) => n.pos);
    const curve = new THREE.CatmullRomCurve3(curvePoints);

    // --- INTERSECTION OBSERVER: ZERO CPU/GPU WHEN OFFSCREEN ---
    let isVisible = true;
    let animId = 0;
    let lastTime = performance.now();

    // --- ANIMATION & PHYSICS LOOP ---
    const animate = () => {
      if (!isVisible) {
        animId = 0;
        return;
      }
      animId = requestAnimationFrame(animate);

      const now = performance.now();
      const delta = Math.min(Math.max((now - lastTime) / 1000, 0.001), 0.032);
      lastTime = now;
      const time = now / 1000;

      // Frame-rate independent exponential damping
      const dragDamping = Math.exp(-16.0 * delta);
      const linDamping = Math.exp(-3.4 * delta);
      const angDamping = Math.exp(-5.2 * delta);

      if (isDragging) {
        raycaster.setFromCamera(mouse, camera);
        const hitPlane = raycaster.ray.intersectPlane(dragPlane, planeIntersect);

        if (hitPlane) {
          let targetX = planeIntersect.x + grabOffset.x;
          let targetY = planeIntersect.y + grabOffset.y;

          // Keep card within realistic tethered reach from top anchor
          const clipTargetY = targetY + clipOffset;
          const dx = targetX - anchorPos.x;
          const dy = clipTargetY - anchorPos.y;
          const dist = Math.hypot(dx, dy);
          const maxPullDist = restLength + 0.85;
          if (dist > maxPullDist) {
            const scale = maxPullDist / dist;
            targetX = anchorPos.x + dx * scale;
            targetY = anchorPos.y + dy * scale - clipOffset;
          }

          targetX = THREE.MathUtils.clamp(targetX, -2.5, 2.5);
          targetY = THREE.MathUtils.clamp(targetY, -2.1, 1.0);

          followForce.set(
            (targetX - cardPos.x) * 85,
            (targetY - cardPos.y) * 85,
            (0 - cardPos.z) * 40
          );

          cardVel.addScaledVector(followForce, delta);
          cardVel.multiplyScalar(dragDamping);
          cardPos.addScaledVector(cardVel, delta);

          const targetRz = THREE.MathUtils.clamp(-cardVel.x * 0.06, -0.45, 0.45);
          const targetRx = THREE.MathUtils.clamp(cardVel.y * 0.04, -0.25, 0.25);
          const targetRy = THREE.MathUtils.clamp(cardVel.x * 0.05, -0.4, 0.4);

          cardRot.z = THREE.MathUtils.lerp(cardRot.z, targetRz, 0.22);
          cardRot.x = THREE.MathUtils.lerp(cardRot.x, targetRx, 0.22);
          cardRot.y = THREE.MathUtils.lerp(cardRot.y, targetRy, 0.22);
          cardAngVel.set(0, 0, 0);
        }
      } else {
        // Balanced pendulum & spring return physics (no gravity fighting restPos)
        toRest.subVectors(restPos, cardPos);
        toRest.x += Math.sin(time * 1.4) * 0.035;
        toRest.z += Math.cos(time * 1.1) * 0.025;

        springForce.copy(toRest).multiplyScalar(28.0);

        currentClipPos.set(cardPos.x, cardPos.y + clipOffset, cardPos.z);
        toAnchor.subVectors(currentClipPos, anchorPos);
        const distToAnchor = toAnchor.length();
        if (distToAnchor > restLength && distToAnchor > 0.001) {
          // pullDir points TOWARD anchor; positive scalar pulls card back cleanly
          pullDir.copy(toAnchor).normalize().negate();
          const overstretch = distToAnchor - restLength;
          springForce.addScaledVector(pullDir, overstretch * 60.0);
        }

        cardVel.addScaledVector(springForce, delta);
        cardVel.multiplyScalar(linDamping);
        cardPos.addScaledVector(cardVel, delta);

        // Safety clamp in case of rapid window focus transitions
        cardPos.x = THREE.MathUtils.clamp(cardPos.x, -3.0, 3.0);
        cardPos.y = THREE.MathUtils.clamp(cardPos.y, -2.5, 1.4);

        const rotRestZ = -cardVel.x * 0.08 + Math.sin(time * 1.5) * 0.015;
        const rotRestX = cardVel.y * 0.06 + Math.cos(time * 1.2) * 0.012;
        const rotRestY = THREE.MathUtils.clamp(cardVel.x * 0.09, -0.45, 0.45);

        rotTorque.set(
          (rotRestX - cardRot.x) * 32,
          (rotRestY - cardRot.y) * 24,
          (rotRestZ - cardRot.z) * 32
        );

        cardAngVel.addScaledVector(rotTorque, delta);
        cardAngVel.multiplyScalar(angDamping);

        cardRot.x += cardAngVel.x * delta;
        cardRot.y += cardAngVel.y * delta;
        cardRot.z += cardAngVel.z * delta;
      }

      currentClipPos.set(cardPos.x, cardPos.y + clipOffset, cardPos.z);

      // Update Card Group
      cardGroup.position.copy(cardPos);
      cardGroup.rotation.set(cardRot.x, cardRot.y, cardRot.z);

      // --- VERLET ROPE SIMULATION ---
      const ropeDamping = Math.exp(-3.5 * delta);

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

      const targetSegLen = Math.max(restLength, anchorPos.distanceTo(currentClipPos)) / (nodes.length - 1);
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

      // --- IN-PLACE RIBBON BUFFER UPDATE (ZERO ALLOCATIONS, NO ARCLENGTH OVERHEAD) ---
      for (let i = 0; i <= ribbonSegments; i++) {
        const t = i / ribbonSegments;
        curve.getPoint(t, splinePoints[i]);
      }

      const posAttr = strapGeom.attributes.position as THREE.BufferAttribute;
      const posArr = posAttr.array as Float32Array;

      for (let i = 0; i <= ribbonSegments; i++) {
        const curr = splinePoints[i];
        if (i < ribbonSegments) {
          tempTangent.subVectors(splinePoints[i + 1], curr);
        } else {
          tempTangent.subVectors(curr, splinePoints[i - 1]);
        }
        if (tempTangent.lengthSq() > 0.00001) {
          tempTangent.normalize();
        } else {
          tempTangent.set(0, -1, 0);
        }

        tempNormal.crossVectors(tempTangent, camZ);
        if (tempNormal.lengthSq() > 0.00001) {
          tempNormal.normalize();
        } else {
          tempNormal.set(1, 0, 0);
        }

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

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const nextVisible = entry.isIntersecting;
          if (nextVisible && !isVisible) {
            isVisible = true;
            lastTime = performance.now();
            if (!animId) animId = requestAnimationFrame(animate);
          } else if (!nextVisible && isVisible) {
            isVisible = false;
            if (animId) {
              cancelAnimationFrame(animId);
              animId = 0;
            }
          }
        }
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(container);

    animate();

    // --- RESIZE OBSERVER ---
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newW, height: newH } = entry.contentRect;
        if (newW > 0 && newH > 0) {
          camera.aspect = newW / newH;
          camera.position.set(0, 0.2, getCameraZ(newW));
          camera.lookAt(0, 0.2, 0);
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
    <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[600px] flex items-center justify-center">
      {/* Lightweight ambient glow (zero expensive CSS blur filter) */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(167, 139, 250, 0.16), transparent 65%)',
        }}
      />

      {/* Floating refined instruction pill */}
      <div className="absolute bottom-2 sm:bottom-3 z-20 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/95 dark:bg-zinc-900/95 rounded-full border border-neutral-200/80 dark:border-zinc-800 shadow-sm text-xs font-semibold text-neutral-700 dark:text-neutral-300">
          <Move className="w-3.5 h-3.5 text-purple-600" />
          <span>Drag or pull badge</span>
        </div>
      </div>

      {/* Three.js Canvas Container */}
      <div ref={containerRef} className="w-full h-full touch-pan-y select-none" />
    </div>
  );
}
