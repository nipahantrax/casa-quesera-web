import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { Plus } from 'lucide-react';
import {
  CUBE_HOTSPOTS_3D,
  CUBE_WALL_TARGETS,
  SCENES,
  StationZone,
} from '../config/storeConfig';
import { useMarketStore } from '../store/useMarketStore';
import type { LayoutMode } from './MarketStage';

const ROOM_W = 16;
const ROOM_H = 9;
const ROOM_D = 16;
const HALF_W = ROOM_W / 2; // 8
const HALF_H = ROOM_H / 2; // 4.5
const HALF_D = ROOM_D / 2; // 8

/**
 * Puerta física de vidrio (MeshPhysicalMaterial) + marco metálico sin manija/mango
 * montada directamente sobre la bahía #4 del refrigerador en la Pared Oeste (x = -7.92).
 */
function WestFridgeDoor3D({
  isOpen,
  onToggle,
}: {
  isOpen: boolean;
  onToggle: () => void;
}) {
  const pivotRef = useRef<THREE.Group>(null);
  const sheenRef = useRef<THREE.Mesh>(null);
  const velocityRef = useRef(0);

  // Coordenadas exactas de la bahía #4 en wall-oeste-yogures.webp (2048x1152) sobre plano 16x9:
  // x: [1010..1253]/2048 -> [0.4932..0.6118] -> doorW = 1.898, hingeX = +1.789
  // y: [376..952]/1152 -> [0.3264..0.8264] -> doorH = 4.500, hingeY = -0.688
  const doorW = 1.898;
  const doorH = 4.5;
  const hingeX = 1.789;
  const hingeY = -0.688;
  const frameT = 0.088;
  const frameD = 0.075;

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.04);
    const pivot = pivotRef.current;
    if (!pivot) return;

    // Física de resorte suave (stiffness/damping realista de puerta hidráulica)
    const targetRot = isOpen ? 1.45 : 0;
    const displacement = targetRot - pivot.rotation.y;
    const stiffness = 36;
    const damping = 9.5;
    const accel = displacement * stiffness - velocityRef.current * damping;
    velocityRef.current += accel * dt;
    pivot.rotation.y += velocityRef.current * dt;

    if (sheenRef.current) {
      const targetSheenX = isOpen ? doorW * 0.16 : -doorW * 0.22;
      sheenRef.current.position.x = THREE.MathUtils.lerp(
        sheenRef.current.position.x,
        targetSheenX,
        Math.min(1, dt * 4.5)
      );
    }
  });

  return (
    <group>
      {/* Brillo frío interior sutil detrás de la bahía cuando la puerta está abierta */}
      {isOpen && (
        <>
          <mesh position={[hingeX - doorW / 2, hingeY, 0.015]}>
            <planeGeometry args={[doorW - 0.12, doorH - 0.12]} />
            <meshBasicMaterial
              color="#dff4ff"
              transparent
              opacity={0.14}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <pointLight
            position={[hingeX - doorW / 2, hingeY + 0.5, 0.65]}
            intensity={1.9}
            distance={4.5}
            color="#d8f1ff"
          />
        </>
      )}

      {/* Pivote en el borde derecho de la bahía (z = 0.08 local -> world x = -7.92) */}
      <group
        ref={pivotRef}
        position={[hingeX, hingeY, 0.08]}
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
      >
        <group position={[-doorW / 2, 0, 0]}>
          {/* Vidrio físico reflectivo */}
          <mesh>
            <planeGeometry args={[doorW - frameT, doorH - frameT]} />
            <meshPhysicalMaterial
              color="#eef8ff"
              transparent
              opacity={0.28}
              roughness={0.07}
              metalness={0.12}
              reflectivity={0.92}
              clearcoat={1}
              clearcoatRoughness={0.05}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>

          {/* Reflejo especular móvil diagonal */}
          <mesh ref={sheenRef} position={[-doorW * 0.22, 0, 0.012]} rotation={[0, 0, -0.24]}>
            <planeGeometry args={[doorW * 0.26, doorH * 0.9]} />
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.18}
              depthWrite={false}
            />
          </mesh>

          {/* Marco metálico acero inoxidable cepillado al tono de la heladera (sin manija) */}
          <mesh position={[0, doorH / 2 - frameT / 2, 0]}>
            <boxGeometry args={[doorW, frameT, frameD]} />
            <meshStandardMaterial
              color="#d8d4cd"
              emissive="#726d66"
              emissiveIntensity={0.28}
              metalness={0.38}
              roughness={0.26}
            />
          </mesh>
          <mesh position={[0, -doorH / 2 + frameT / 2, 0]}>
            <boxGeometry args={[doorW, frameT, frameD]} />
            <meshStandardMaterial
              color="#cbc7bf"
              emissive="#66615b"
              emissiveIntensity={0.25}
              metalness={0.38}
              roughness={0.28}
            />
          </mesh>
          <mesh position={[-doorW / 2 + frameT / 2, 0, 0]}>
            <boxGeometry args={[frameT, doorH, frameD]} />
            <meshStandardMaterial
              color="#d4d0c8"
              emissive="#6f6a63"
              emissiveIntensity={0.28}
              metalness={0.4}
              roughness={0.26}
            />
          </mesh>
          <mesh position={[doorW / 2 - frameT / 2, 0, 0]}>
            <boxGeometry args={[frameT, doorH, frameD]} />
            <meshStandardMaterial
              color="#c4bfb7"
              emissive="#625d57"
              emissiveIntensity={0.24}
              metalness={0.42}
              roughness={0.25}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/**
 * Partículas 3D <Points> de vapor/bruma fría saliendo al abrir la heladera en Pared Oeste.
 */
function WestFridgeColdMist({
  burstKey,
  active,
}: {
  burstKey: number;
  active: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.PointsMaterial>(null);
  const count = 170;

  const spriteTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, 'rgba(242, 250, 255, 0.92)');
      grad.addColorStop(0.45, 'rgba(220, 242, 255, 0.42)');
      grad.addColorStop(1, 'rgba(220, 242, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  useEffect(() => {
    return () => spriteTex.dispose();
  }, [spriteTex]);

  const particlesData = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Origen dentro de la bahía #4 (local x: -0.05..1.72, y: -2.7..1.4, z: 0.14..0.55)
      positions[i * 3] = 0.05 + Math.random() * 1.65;
      positions[i * 3 + 1] = -2.4 + Math.random() * 3.8;
      positions[i * 3 + 2] = 0.14 + Math.random() * 0.45;

      velocities[i * 3] = (Math.random() - 0.5) * 0.18;
      velocities[i * 3 + 1] = -(0.45 + Math.random() * 0.52);
      velocities[i * 3 + 2] = 0.22 + Math.random() * 0.28;
    }
    return { positions, velocities };
  }, [burstKey]);

  const elapsedRef = useRef(0);
  useEffect(() => {
    elapsedRef.current = 0;
  }, [burstKey, active]);

  useFrame((_, delta) => {
    if (!active || !pointsRef.current || !matRef.current) return;
    elapsedRef.current += delta;
    const t = elapsedRef.current;
    if (t > 2.8) {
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
    const fadeOut = t > 1.5 ? Math.max(0, 1 - (t - 1.5) / 1.3) : 1;
    matRef.current.opacity = 0.36 * fadeIn * fadeOut;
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
        size={0.58}
        transparent
        opacity={0.34}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

/**
 * Columnas esquineras 3D de madera espresso (#3B1E0E) con molduras,
 * más rodapié perimetral inferior y viga corona superior para ocultar uniones de 90°.
 */
function BoutiqueWoodArchitecture() {
  const cornerCoords: [number, number][] = [
    [-7.82, -7.82],
    [7.82, -7.82],
    [-7.82, 7.82],
    [7.82, 7.82],
  ];

  const woodColor = '#4a2815';
  const trimColor = '#5e351d';

  return (
    <group>
      {/* 4 columnas verticales en las esquinas a ±7.8 */}
      {cornerCoords.map(([cx, cz], idx) => (
        <group key={`col-${idx}`} position={[cx, 0, cz]}>
          {/* Núcleo del pilar */}
          <mesh>
            <boxGeometry args={[0.42, ROOM_H, 0.42]} />
            <meshStandardMaterial color={woodColor} roughness={0.78} metalness={0.05} />
          </mesh>
          {/* Bisel cruzado para relieve arquitectónico */}
          <mesh>
            <boxGeometry args={[0.46, ROOM_H - 0.55, 0.28]} />
            <meshStandardMaterial color={trimColor} roughness={0.74} metalness={0.05} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.28, ROOM_H - 0.55, 0.46]} />
            <meshStandardMaterial color={trimColor} roughness={0.74} metalness={0.05} />
          </mesh>
          {/* Capitel superior */}
          <mesh position={[0, HALF_H - 0.16, 0]}>
            <boxGeometry args={[0.56, 0.32, 0.56]} />
            <meshStandardMaterial color={woodColor} roughness={0.7} />
          </mesh>
          {/* Zócalo / base esquinera */}
          <mesh position={[0, -HALF_H + 0.18, 0]}>
            <boxGeometry args={[0.56, 0.36, 0.56]} />
            <meshStandardMaterial color={woodColor} roughness={0.75} />
          </mesh>
        </group>
      ))}

      {/* Rodapié perimetral inferior en las 4 paredes */}
      <mesh position={[0, -HALF_H + 0.1, -HALF_D + 0.06]}>
        <boxGeometry args={[ROOM_W, 0.2, 0.12]} />
        <meshStandardMaterial color={woodColor} roughness={0.78} />
      </mesh>
      <mesh position={[0, -HALF_H + 0.1, HALF_D - 0.06]}>
        <boxGeometry args={[ROOM_W, 0.2, 0.12]} />
        <meshStandardMaterial color={woodColor} roughness={0.78} />
      </mesh>
      <mesh position={[-HALF_W + 0.06, -HALF_H + 0.1, 0]}>
        <boxGeometry args={[0.12, 0.2, ROOM_D]} />
        <meshStandardMaterial color={woodColor} roughness={0.78} />
      </mesh>
      <mesh position={[HALF_W - 0.06, -HALF_H + 0.1, 0]}>
        <boxGeometry args={[0.12, 0.2, ROOM_D]} />
        <meshStandardMaterial color={woodColor} roughness={0.78} />
      </mesh>

      {/* Viga corona superior perimetral en las 4 paredes */}
      <mesh position={[0, HALF_H - 0.09, -HALF_D + 0.07]}>
        <boxGeometry args={[ROOM_W, 0.18, 0.14]} />
        <meshStandardMaterial color={woodColor} roughness={0.75} />
      </mesh>
      <mesh position={[0, HALF_H - 0.09, HALF_D - 0.07]}>
        <boxGeometry args={[ROOM_W, 0.18, 0.14]} />
        <meshStandardMaterial color={woodColor} roughness={0.75} />
      </mesh>
      <mesh position={[-HALF_W + 0.07, HALF_H - 0.09, 0]}>
        <boxGeometry args={[0.14, 0.18, ROOM_D]} />
        <meshStandardMaterial color={woodColor} roughness={0.75} />
      </mesh>
      <mesh position={[HALF_W - 0.07, HALF_H - 0.09, 0]}>
        <boxGeometry args={[0.14, 0.18, ROOM_D]} />
        <meshStandardMaterial color={woodColor} roughness={0.75} />
      </mesh>
    </group>
  );
}

/**
 * Habitación Cúbica 3D de 6 caras (4 paredes frontales independientes + techo + piso).
 */
function CubicStoreRoom({ onSelectZone }: { onSelectZone: (z: StationZone) => void }) {
  const fridgeOpen = useMarketStore((s) => s.fridgeOpen);
  const mistBurstKey = useMarketStore((s) => s.mistBurstKey);
  const toggleFridge = useMarketStore((s) => s.toggleFridge);

  const [northTex, westTex, southTex, eastTex, ceilTex, floorTex] = useTexture([
    SCENES.quesos,
    SCENES.yoguresClosed,
    SCENES.quesoCrema,
    SCENES.derivados,
    SCENES.ceiling,
    SCENES.floor,
  ]);

  useEffect(() => {
    [northTex, westTex, southTex, eastTex].forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      t.needsUpdate = true;
    });

    ceilTex.colorSpace = THREE.SRGBColorSpace;
    ceilTex.wrapS = THREE.RepeatWrapping;
    ceilTex.wrapT = THREE.RepeatWrapping;
    ceilTex.repeat.set(2, 2);
    ceilTex.anisotropy = 8;
    ceilTex.needsUpdate = true;

    floorTex.colorSpace = THREE.SRGBColorSpace;
    floorTex.wrapS = THREE.RepeatWrapping;
    floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(4, 4);
    floorTex.anisotropy = 8;
    floorTex.needsUpdate = true;
  }, [northTex, westTex, southTex, eastTex, ceilTex, floorTex]);

  return (
    <group>
      {/* Pared Norte (Frente, z = -8, rotY = 0) -> ZONA DE QUESOS */}
      <mesh
        position={[0, 0, -HALF_D]}
        rotation={[0, 0, 0]}
        onClick={(e) => {
          if (useMarketStore.getState().cameraState === 'overview') {
            e.stopPropagation();
          }
        }}
      >
        <planeGeometry args={[ROOM_W, ROOM_H]} />
        <meshBasicMaterial map={northTex} side={THREE.FrontSide} toneMapped={false} />
      </mesh>

      {/* Pared Oeste (Izquierda, x = -8, rotY = PI/2) -> YOGURES ARTESANALES + PUERTA 3D */}
      <group position={[-HALF_W, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <planeGeometry args={[ROOM_W, ROOM_H]} />
          <meshBasicMaterial map={westTex} side={THREE.FrontSide} toneMapped={false} />
        </mesh>
        <WestFridgeDoor3D isOpen={fridgeOpen} onToggle={toggleFridge} />
        <WestFridgeColdMist burstKey={mistBurstKey} active={fridgeOpen} />
      </group>

      {/* Pared Sur (Atrás, z = 8, rotY = PI) -> QUESO CREMA */}
      <mesh position={[0, 0, HALF_D]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[ROOM_W, ROOM_H]} />
        <meshBasicMaterial map={southTex} side={THREE.FrontSide} toneMapped={false} />
      </mesh>

      {/* Pared Este (Derecha, x = 8, rotY = -PI/2) -> DERIVADOS & DULCES / COMBOS */}
      <mesh position={[HALF_W, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[ROOM_W, ROOM_H]} />
        <meshBasicMaterial map={eastTex} side={THREE.FrontSide} toneMapped={false} />
      </mesh>

      {/* Techo (y = 4.5, rotX = PI/2) */}
      <mesh position={[0, HALF_H, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[ROOM_W, ROOM_D]} />
        <meshStandardMaterial map={ceilTex} roughness={0.85} side={THREE.FrontSide} />
      </mesh>

      {/* Piso (y = -4.5, rotX = -PI/2) */}
      <mesh position={[0, -HALF_H, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[ROOM_W, ROOM_D]} />
        <meshStandardMaterial map={floorTex} roughness={0.78} side={THREE.FrontSide} />
      </mesh>

      <BoutiqueWoodArchitecture />

      <HotspotsOverlay3D onSelectZone={onSelectZone} />
    </group>
  );
}

/**
 * 4 Hotspots anclados directamente sobre la superficie frontal de cada pared (±7.6).
 */
function HotspotsOverlay3D({
  onSelectZone,
}: {
  onSelectZone: (zone: StationZone) => void;
}) {
  const cameraState = useMarketStore((s) => s.cameraState);
  const flyingToZone = useMarketStore((s) => s.flyingToZone);

  if (cameraState !== 'overview' || flyingToZone) return null;

  return (
    <group>
      {CUBE_HOTSPOTS_3D.map((spot) => (
        <Html key={spot.id} position={spot.position} center zIndexRange={[20, 0]}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectZone(spot.zone);
            }}
            className="group flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#3B1E0E]/94 hover:bg-[#3B1E0E] border border-[#F7B538]/90 pl-1.5 pr-3 py-1 text-white transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7B538]"
          >
            <span className="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full bg-[#F7B538] text-[#3B1E0E]">
              <span
                aria-hidden="true"
                className="animate-hotspot-ring absolute inset-0 rounded-full border-2 border-[#F7B538]"
              />
              <Plus className="relative w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />
            </span>
            <span className="text-[11px] sm:text-xs font-bold tracking-tight whitespace-nowrap">
              {spot.label}
            </span>
          </button>
        </Html>
      ))}
    </group>
  );
}

interface ViewportInfo {
  width: number;
  height: number;
  aspect: number;
  layoutMode: LayoutMode;
}

/**
 * Rig de cámara adaptativo para desktop, tablet (vertical/horizontal) y móvil:
 * en overview mantiene giro libre 360° en [0, 0, 0.1]; al acercarse a una pared
 * ajusta distancia y FOV según proporción de pantalla para mostrar el mostrador completo sin cortes.
 */
function CubicCameraRig({
  controlsRef,
  viewport,
}: {
  controlsRef: React.RefObject<any>;
  viewport: ViewportInfo;
}) {
  const { camera, gl } = useThree();
  const cameraState = useMarketStore((s) => s.cameraState);
  const flyingToZone = useMarketStore((s) => s.flyingToZone);
  const gyroEnabled = useMarketStore((s) => s.gyroEnabled);
  const finishZoneFlight = useMarketStore((s) => s.finishZoneFlight);

  const { aspect, layoutMode } = viewport;
  const overviewBaseFov = THREE.MathUtils.clamp(
    68 + (1.35 - Math.min(1.35, aspect)) * 16,
    64,
    82
  );

  const targetFovRef = useRef(overviewBaseFov);
  const currentTargetRef = useRef(new THREE.Vector3(0, 0, 0));

  const getStationPose = (zone: StationZone) => {
    const cfg = CUBE_WALL_TARGETS[zone];
    const normalOut = new THREE.Vector3(...cfg.lookDir).normalize();
    const rightVec = new THREE.Vector3(...cfg.tangentRight).normalize();

    let backDist = 1.65;
    let fov = 47;
    let uShift = cfg.desktopShiftU;
    let vShift = 0.28;

    if (layoutMode === 'mobile') {
      backDist = 5.4;
      fov = 62;
      uShift = zone === 'yogures' ? 0.55 : 0;
      vShift = -1.35;
    } else if (layoutMode === 'tablet-portrait') {
      backDist = 4.6;
      fov = 55;
      uShift = zone === 'yogures' ? 0.3 : 0;
      vShift = -0.95;
    } else if (layoutMode === 'compact-landscape') {
      backDist = 2.6;
      fov = 52;
      uShift = cfg.desktopShiftU * 0.85;
      vShift = 0.18;
    }

    const endPos = normalOut.clone().multiplyScalar(-backDist);
    const endTarget = normalOut
      .clone()
      .multiplyScalar(HALF_W)
      .addScaledVector(rightVec, uShift)
      .add(new THREE.Vector3(0, vShift, 0));

    return { endPos, endTarget, fov };
  };

  const flightRef = useRef<{
    zone: StationZone | null;
    elapsed: number;
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startLookDir: THREE.Vector3;
    endLookDir: THREE.Vector3;
    startTarget: THREE.Vector3;
    endTarget: THREE.Vector3;
    startFov: number;
    endFov: number;
  }>({
    zone: null,
    elapsed: 0,
    startPos: new THREE.Vector3(0, 0, 0.1),
    endPos: new THREE.Vector3(0, 0, 0.1),
    startLookDir: new THREE.Vector3(0, 0, -1),
    endLookDir: new THREE.Vector3(0, 0, -1),
    startTarget: new THREE.Vector3(0, 0, 0),
    endTarget: new THREE.Vector3(0, 0, 0),
    startFov: 68,
    endFov: 47,
  });

  const returnRef = useRef<{
    active: boolean;
    elapsed: number;
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startTarget: THREE.Vector3;
    startFov: number;
    endFov: number;
  }>({
    active: false,
    elapsed: 0,
    startPos: new THREE.Vector3(0, 0, 0.1),
    endPos: new THREE.Vector3(0, 0, 0.1),
    startTarget: new THREE.Vector3(0, 0, 0),
    startFov: 47,
    endFov: 68,
  });

  // Zoom sutil con rueda en overview 360°
  useEffect(() => {
    const dom = gl.domElement;
    const onWheel = (e: WheelEvent) => {
      if (useMarketStore.getState().cameraState !== 'overview') return;
      if (useMarketStore.getState().flyingToZone) return;
      e.preventDefault();
      targetFovRef.current = THREE.MathUtils.clamp(
        targetFovRef.current + e.deltaY * 0.028,
        46,
        82
      );
    };
    dom.addEventListener('wheel', onWheel, { passive: false });
    return () => dom.removeEventListener('wheel', onWheel);
  }, [gl]);

  // Giroscopio opcional en móvil/tablet portrait
  useEffect(() => {
    if (!gyroEnabled) return;
    let baseAlpha: number | null = null;
    const onOrientation = (ev: DeviceOrientationEvent) => {
      if (
        useMarketStore.getState().cameraState !== 'overview' ||
        useMarketStore.getState().flyingToZone ||
        returnRef.current.active
      ) {
        return;
      }
      if (ev.alpha == null || ev.beta == null) return;
      if (baseAlpha === null) baseAlpha = ev.alpha;

      const yaw = THREE.MathUtils.degToRad(ev.alpha - baseAlpha);
      const pitch = THREE.MathUtils.clamp(
        THREE.MathUtils.degToRad((ev.beta - 70) * 0.55),
        -0.36,
        0.36
      );
      const r = 0.1;
      camera.position.set(
        r * Math.sin(yaw) * Math.cos(pitch),
        -r * Math.sin(pitch),
        r * Math.cos(yaw) * Math.cos(pitch)
      );
      controlsRef.current?.update();
    };
    window.addEventListener('deviceorientation', onOrientation, true);
    return () => window.removeEventListener('deviceorientation', onOrientation, true);
  }, [gyroEnabled, camera, controlsRef]);

  // Vuelo perpendicular o regreso suave al centro [0, 0, 0.1]
  useEffect(() => {
    const persp = camera as THREE.PerspectiveCamera;

    if (flyingToZone) {
      returnRef.current.active = false;
      const { endPos, endTarget, fov } = getStationPose(flyingToZone);
      const curLook = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
      const endLook = endTarget.clone().sub(endPos).normalize();

      flightRef.current = {
        zone: flyingToZone,
        elapsed: 0,
        startPos: camera.position.clone(),
        endPos,
        startLookDir: curLook,
        endLookDir: endLook,
        startTarget: currentTargetRef.current.clone(),
        endTarget,
        startFov: persp.fov,
        endFov: fov,
      };
      return;
    }

    flightRef.current.zone = null;

    if (cameraState === 'overview') {
      targetFovRef.current = overviewBaseFov;
      const distFromOrigin = camera.position.length();
      if (distFromOrigin > 0.25 || currentTargetRef.current.length() > 0.1) {
        const curLook = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion).normalize();
        returnRef.current = {
          active: true,
          elapsed: 0,
          startPos: camera.position.clone(),
          endPos: curLook.multiplyScalar(-0.1),
          startTarget: currentTargetRef.current.clone(),
          startFov: persp.fov,
          endFov: overviewBaseFov,
        };
      }
    } else if (cameraState !== 'checkout') {
      const { fov } = getStationPose(cameraState as StationZone);
      targetFovRef.current = fov;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flyingToZone, cameraState, layoutMode, aspect, overviewBaseFov]);

  useFrame((_, delta) => {
    const persp = camera as THREE.PerspectiveCamera;
    const f = flightRef.current;
    const ret = returnRef.current;
    const ctrl = controlsRef.current;

    if (f.zone) {
      if (ctrl) ctrl.enabled = false;
      f.elapsed += Math.min(delta, 0.05);
      const tRaw = Math.min(1, f.elapsed / 0.62);
      const t = 1 - Math.pow(1 - tRaw, 3);

      camera.position.lerpVectors(f.startPos, f.endPos, t);

      const qStart = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, -1),
        f.startLookDir
      );
      const qEnd = new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 0, -1),
        f.endLookDir
      );
      const lookDir = new THREE.Vector3(0, 0, -1)
        .applyQuaternion(qStart.slerp(qEnd, t))
        .normalize();

      currentTargetRef.current.lerpVectors(f.startTarget, f.endTarget, t);
      const lookPoint = camera.position.clone().addScaledVector(lookDir, 8);
      camera.lookAt(lookPoint);

      persp.fov = THREE.MathUtils.lerp(f.startFov, f.endFov, t);
      persp.updateProjectionMatrix();

      if (tRaw >= 1) {
        const arrivedZone = f.zone;
        f.zone = null;
        currentTargetRef.current.copy(f.endTarget);
        camera.position.copy(f.endPos);
        camera.lookAt(f.endTarget);
        finishZoneFlight(arrivedZone);
      }
      return;
    }

    if (ret.active) {
      if (ctrl) ctrl.enabled = false;
      ret.elapsed += Math.min(delta, 0.05);
      const tRaw = Math.min(1, ret.elapsed / 0.45);
      const t = 1 - Math.pow(1 - tRaw, 3);

      camera.position.lerpVectors(ret.startPos, ret.endPos, t);
      currentTargetRef.current.lerpVectors(ret.startTarget, new THREE.Vector3(0, 0, 0), t);
      camera.lookAt(currentTargetRef.current);

      persp.fov = THREE.MathUtils.lerp(ret.startFov, ret.endFov, t);
      persp.updateProjectionMatrix();

      if (tRaw >= 1) {
        ret.active = false;
        currentTargetRef.current.set(0, 0, 0);
        camera.position.copy(ret.endPos);
        if (ctrl) {
          ctrl.target.set(0, 0, 0);
          ctrl.enabled = true;
          ctrl.update();
        }
      }
      return;
    }

    if (ctrl) {
      ctrl.enabled = cameraState === 'overview' && !flyingToZone;
    }

    // En estación fija, mantener encuadre exacto al rotar o redimensionar el dispositivo
    if (cameraState !== 'overview' && cameraState !== 'checkout') {
      const { endPos, endTarget, fov } = getStationPose(cameraState as StationZone);
      const k = Math.min(1, delta * 7);
      camera.position.lerp(endPos, k);
      currentTargetRef.current.lerp(endTarget, k);
      camera.lookAt(currentTargetRef.current);
      if (Math.abs(persp.fov - fov) > 0.05) {
        persp.fov = THREE.MathUtils.lerp(persp.fov, fov, k);
        persp.updateProjectionMatrix();
      }
      return;
    }

    // En overview ajustar suavemente el FOV
    if (Math.abs(persp.fov - targetFovRef.current) > 0.05) {
      persp.fov = THREE.MathUtils.lerp(
        persp.fov,
        targetFovRef.current,
        Math.min(1, delta * 7.5)
      );
      persp.updateProjectionMatrix();
    }
  });

  return null;
}

export function MarketCubeStage({ viewport }: { viewport: ViewportInfo }) {
  const controlsRef = useRef<any>(null);
  const cameraState = useMarketStore((s) => s.cameraState);
  const flyingToZone = useMarketStore((s) => s.flyingToZone);
  const startZoneFlight = useMarketStore((s) => s.startZoneFlight);

  const controlsEnabled = cameraState === 'overview' && !flyingToZone;

  return (
    <div className="fixed inset-0 z-0 h-[100dvh] w-full bg-[#2B1810]">
      <Canvas
        camera={{ position: [0, 0, 0.1], fov: 68, near: 0.05, far: 60 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={1.15} color="#fff7ea" />
        <pointLight position={[0, 3.6, 0]} intensity={1.25} distance={24} color="#ffedd2" />

        <Suspense fallback={null}>
          <CubicStoreRoom onSelectZone={startZoneFlight} />
        </Suspense>

        <OrbitControls
          ref={controlsRef}
          enabled={controlsEnabled}
          target={[0, 0, 0]}
          enablePan={false}
          enableZoom={false}
          enableDamping={true}
          dampingFactor={0.06}
          rotateSpeed={-0.45}
          minPolarAngle={Math.PI * 0.38}
          maxPolarAngle={Math.PI * 0.62}
        />

        <CubicCameraRig controlsRef={controlsRef} viewport={viewport} />
      </Canvas>
    </div>
  );
}
