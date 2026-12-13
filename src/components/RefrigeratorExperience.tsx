import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { SCENES, YOGURT_DOOR_VIDEO_URL } from '../config/storeConfig';
import { SafeImage } from './SafeImage';

interface RefrigeratorExperienceProps {
  fridgeOpen: boolean;
  mistBurstKey: number;
  isMobile: boolean;
  onToggleFridge: () => void;
  onReplayVideoReady?: (replayFn: (() => void) | null) => void;
}

/**
 * Puerta de vidrio 3D física montada en bisagra derecha real (rotation.y 0 -> 1.65 rad)
 * sin mango/manija vertical y con marco de acero inoxidable al mismo tono de la heladera.
 */
function PhysicalGlassDoor({
  isOpen,
  isMobile,
}: {
  isOpen: boolean;
  isMobile: boolean;
}) {
  const pivotRef = useRef<THREE.Group>(null);
  const sheenRef = useRef<THREE.Mesh>(null);
  const { viewport, camera } = useThree();

  // Mapeo 1:1 con object-cover de zone-yogurt-open.webp (16:9) en cualquier viewport
  const imgAspect = 16 / 9;
  const vp = viewport.getCurrentViewport(camera, [0, 0, 0]);
  const viewAspect = vp.width / vp.height;
  const drawnW = viewAspect >= imgAspect ? vp.width : vp.height * imgAspect;
  const drawnH = viewAspect >= imgAspect ? vp.width / imgAspect : vp.height;
  const posX = isMobile ? 0.82 : 0.76;
  const posY = isMobile ? 0.18 : 0.5;
  const imgCenterX = (0.5 - posX) * (drawnW - vp.width);
  const imgCenterY = (posY - 0.5) * (drawnH - vp.height);

  const doorW = 0.1887 * drawnW;
  const doorH = 0.6461 * drawnH;
  const hingeX = imgCenterX + (0.8654 - 0.5) * drawnW;
  const hingeY = imgCenterY + (0.5 - 0.48385) * drawnH;

  useFrame((_, delta) => {
    const pivot = pivotRef.current;
    if (!pivot) return;
    const targetRot = isOpen ? 1.65 : 0;
    pivot.rotation.y = THREE.MathUtils.lerp(
      pivot.rotation.y,
      targetRot,
      Math.min(1, delta * 5.2)
    );

    if (sheenRef.current) {
      const targetX = isOpen ? doorW * 0.15 : -doorW * 0.25;
      sheenRef.current.position.x = THREE.MathUtils.lerp(
        sheenRef.current.position.x,
        targetX,
        Math.min(1, delta * 4)
      );
    }
  });

  const frameThickness = Math.max(0.038, doorW * 0.068);
  const frameDepth = 0.045;

  return (
    <group ref={pivotRef} position={[hingeX, hingeY, 0.03]}>
      {/* El centro de la puerta queda a -doorW/2 respecto a la bisagra derecha */}
      <group position={[-doorW / 2, 0, 0]}>
        {/* Vidrio físico translúcido */}
        <mesh>
          <planeGeometry args={[doorW - frameThickness, doorH - frameThickness]} />
          <meshPhysicalMaterial
            color="#e9f4ff"
            transparent
            opacity={0.35}
            roughness={0.08}
            metalness={0.1}
            reflectivity={0.9}
            clearcoat={1}
            clearcoatRoughness={0.06}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Reflejo diagonal especular sutil sobre el vidrio */}
        <mesh ref={sheenRef} position={[-doorW * 0.2, 0, 0.008]} rotation={[0, 0, -0.25]}>
          <planeGeometry args={[doorW * 0.28, doorH * 0.92]} />
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.16}
            depthWrite={false}
          />
        </mesh>

        {/* Marco acero inoxidable cepillado al tono exacto del refrigerador (sin manija/mango) */}
        <mesh position={[0, doorH / 2 - frameThickness / 2, 0]}>
          <boxGeometry args={[doorW, frameThickness, frameDepth]} />
          <meshStandardMaterial color="#b8b3ad" metalness={0.84} roughness={0.26} />
        </mesh>
        <mesh position={[0, -doorH / 2 + frameThickness / 2, 0]}>
          <boxGeometry args={[doorW, frameThickness, frameDepth]} />
          <meshStandardMaterial color="#aba6a0" metalness={0.84} roughness={0.28} />
        </mesh>
        <mesh position={[-doorW / 2 + frameThickness / 2, 0, 0]}>
          <boxGeometry args={[frameThickness, doorH, frameDepth]} />
          <meshStandardMaterial color="#b4afa9" metalness={0.85} roughness={0.26} />
        </mesh>
        <mesh position={[doorW / 2 - frameThickness / 2, 0, 0]}>
          <boxGeometry args={[frameThickness, doorH, frameDepth]} />
          <meshStandardMaterial color="#a49f99" metalness={0.86} roughness={0.24} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Partículas 3D (<points>) de vapor frío translúcido descendiendo lentamente
 * durante 2.5 segundos cada vez que se abre la heladera.
 */
function ColdMistPoints({
  burstKey,
  active,
  isMobile,
}: {
  burstKey: number;
  active: boolean;
  isMobile: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.PointsMaterial>(null);
  const { viewport, camera } = useThree();
  const count = 170;

  const spriteTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, 'rgba(242, 250, 255, 0.95)');
      grad.addColorStop(0.45, 'rgba(225, 243, 255, 0.45)');
      grad.addColorStop(1, 'rgba(225, 243, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  useEffect(() => {
    return () => spriteTex.dispose();
  }, [spriteTex]);

  const particlesData = useMemo(() => {
    const imgAspect = 16 / 9;
    const vp = viewport.getCurrentViewport(camera, [0, 0, 0]);
    const viewAspect = vp.width / vp.height;
    const drawnW = viewAspect >= imgAspect ? vp.width : vp.height * imgAspect;
    const drawnH = viewAspect >= imgAspect ? vp.width / imgAspect : vp.height;
    const posX = isMobile ? 0.82 : 0.76;
    const posY = isMobile ? 0.18 : 0.5;
    const imgCenterX = (0.5 - posX) * (drawnW - vp.width);
    const imgCenterY = (posY - 0.5) * (drawnH - vp.height);

    const bayX0 = imgCenterX + (0.688 - 0.5) * drawnW;
    const bayW = 0.166 * drawnW;
    const bayY0 = imgCenterY + (0.5 - 0.76) * drawnH;
    const bayH = 0.58 * drawnH;

    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = bayX0 + Math.random() * bayW;
      positions[i * 3 + 1] = bayY0 + Math.random() * bayH;
      positions[i * 3 + 2] = 0.15 + Math.random() * 0.35;

      velocities[i * 3] = (Math.random() - 0.42) * 0.18;
      velocities[i * 3 + 1] = -(0.35 + Math.random() * 0.42);
      velocities[i * 3 + 2] = 0.08 + Math.random() * 0.14;
    }
    return { positions, velocities };
  }, [burstKey, viewport.width, viewport.height, isMobile, camera, viewport]);

  const elapsedRef = useRef(0);

  useEffect(() => {
    elapsedRef.current = 0;
  }, [burstKey, active]);

  useFrame((_, delta) => {
    if (!active || !pointsRef.current || !matRef.current) return;
    elapsedRef.current += delta;
    const t = elapsedRef.current;
    if (t > 2.55) {
      matRef.current.opacity = 0;
      return;
    }

    const posAttr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3] += particlesData.velocities[i * 3] * delta;
      arr[i * 3 + 1] += particlesData.velocities[i * 3 + 1] * delta;
      arr[i * 3 + 2] += particlesData.velocities[i * 3 + 2] * delta;
    }
    posAttr.needsUpdate = true;

    const fadeIn = Math.min(1, t / 0.35);
    const fadeOut = t > 1.4 ? Math.max(0, 1 - (t - 1.4) / 1.1) : 1;
    matRef.current.opacity = 0.32 * fadeIn * fadeOut;
  });

  if (!active) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[particlesData.positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        map={spriteTex}
        size={0.42}
        transparent
        opacity={0.3}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export function RefrigeratorExperience({
  fridgeOpen,
  mistBurstKey,
  isMobile,
  onToggleFridge,
  onReplayVideoReady,
}: RefrigeratorExperienceProps) {
  const [hasVideo, setHasVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Modo Video Cinematográfico prioritario si existe /assets/videos/yogurt-door-open.mp4 real
  useEffect(() => {
    let active = true;
    fetch(YOGURT_DOOR_VIDEO_URL, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const ctype = res.headers.get('content-type') || '';
        if (res.ok && ctype.startsWith('video/')) {
          setHasVideo(true);
        }
      })
      .catch(() => {
        if (active) setHasVideo(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!onReplayVideoReady) return;
    if (!hasVideo) {
      onReplayVideoReady(null);
      return;
    }
    onReplayVideoReady(() => {
      const v = videoRef.current;
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    });
  }, [hasVideo, onReplayVideoReady]);

  if (hasVideo) {
    return (
      <div className="fixed inset-0 z-10 w-full h-full overflow-hidden bg-[#2B1810]">
        <video
          ref={videoRef}
          src={YOGURT_DOOR_VIDEO_URL}
          muted
          playsInline
          autoPlay
          className="h-full w-full object-cover"
          style={{
            objectPosition: isMobile ? '76% 24%' : '76% center',
          }}
        />
      </div>
    );
  }

  // Fallback automático WebGL: Interior iluminado + Puerta de vidrio 3D real + Partículas 3D de vapor frío
  return (
    <div className="fixed inset-0 z-10 w-full h-full overflow-hidden bg-[#2B1810]">
      <SafeImage
        src={fridgeOpen ? SCENES.yoguresOpen : SCENES.yoguresClosed}
        fallbackSrc={SCENES.overview}
        alt="Refrigerador de Yogures Artesanales Casa Quesera"
        style={{
          objectPosition: isMobile ? '82% 18%' : '76% center',
        }}
        className="h-full w-full object-cover transition-opacity duration-300"
        draggable={false}
      />

      {/* Viñeta sutil detrás del panel izquierdo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2B1810]/28 via-transparent to-transparent"
      />

      {/* Escena Three.js dedicada con puerta física de vidrio y partículas <points> de vapor frío */}
      <div
        onClick={onToggleFridge}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onToggleFridge();
        }}
        aria-label={fridgeOpen ? 'Cerrar puerta de la heladera' : 'Abrir puerta de la heladera'}
        className="absolute inset-0 z-10 cursor-pointer"
      >
        <Canvas
          camera={{ position: [0, 0, 5.2], fov: 44 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
          className="pointer-events-none"
        >
          <ambientLight intensity={0.9} color="#fffaf0" />
          <pointLight
            position={[1.8, 0.4, 1.5]}
            intensity={fridgeOpen ? 3.2 : 1.4}
            color="#e9f5ff"
            distance={10}
          />
          <directionalLight position={[-2, 3, 4]} intensity={1.1} color="#fff3dc" />

          <PhysicalGlassDoor isOpen={fridgeOpen} isMobile={isMobile} />
          <ColdMistPoints burstKey={mistBurstKey} active={fridgeOpen} isMobile={isMobile} />
        </Canvas>
      </div>
    </div>
  );
}
