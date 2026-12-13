import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { Plus } from 'lucide-react';
import {
  HOTSPOTS_3D,
  SCENES,
  StationZone,
  ZONE_FLIGHT_TARGETS,
} from '../config/storeConfig';
import { useMarketStore } from '../store/useMarketStore';

function PanoramaSphere() {
  const texture = useTexture(SCENES.panorama360);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.needsUpdate = true;
  }, [texture]);

  // Esfera invertida con scale(-1, 1, 1) y FrontSide para que los carteles se lean al derecho
  const geometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(50, 64, 40);
    geo.scale(-1, 1, 1);
    return geo;
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <group rotation={[0, -Math.PI / 2, 0]}>
      <mesh geometry={geometry}>
        <meshBasicMaterial map={texture} side={THREE.FrontSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Hotspots3DOverlay({ onSelectZone }: { onSelectZone: (zone: StationZone) => void }) {
  const cameraState = useMarketStore((s) => s.cameraState);
  const flyingToZone = useMarketStore((s) => s.flyingToZone);

  if (cameraState !== 'overview' || flyingToZone) return null;

  return (
    <group>
      {HOTSPOTS_3D.map((spot) => (
        <Html
          key={spot.id}
          position={spot.position}
          center
          zIndexRange={[20, 0]}
          distanceFactor={58}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectZone(spot.zone);
            }}
            className="group flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#3B1E0E]/92 hover:bg-[#3B1E0E] border border-[#F7B538]/85 pl-1.5 pr-3 py-1 text-white transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7B538]"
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

function CameraRig({ controlsRef }: { controlsRef: React.RefObject<any> }) {
  const { camera, gl } = useThree();
  const cameraState = useMarketStore((s) => s.cameraState);
  const flyingToZone = useMarketStore((s) => s.flyingToZone);
  const gyroEnabled = useMarketStore((s) => s.gyroEnabled);
  const finishZoneFlight = useMarketStore((s) => s.finishZoneFlight);

  const targetFovRef = useRef(75);
  const flightRef = useRef<{
    zone: StationZone | null;
    elapsed: number;
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startFov: number;
  }>({
    zone: null,
    elapsed: 0,
    startPos: new THREE.Vector3(0, 0, 0.1),
    endPos: new THREE.Vector3(0, 0, 0.1),
    startFov: 75,
  });

  // Rueda del ratón / pellizco para zoom óptico FOV [45°..78°] en vista 360°
  useEffect(() => {
    const dom = gl.domElement;
    const onWheel = (e: WheelEvent) => {
      if (useMarketStore.getState().cameraState !== 'overview') return;
      if (useMarketStore.getState().flyingToZone) return;
      e.preventDefault();
      targetFovRef.current = THREE.MathUtils.clamp(
        targetFovRef.current + e.deltaY * 0.03,
        45,
        78
      );
    };

    dom.addEventListener('wheel', onWheel, { passive: false });
    return () => dom.removeEventListener('wheel', onWheel);
  }, [gl]);

  // Soporte opcional de Giroscopio en móviles
  useEffect(() => {
    if (!gyroEnabled) return;
    let baseAlpha: number | null = null;

    const onOrientation = (ev: DeviceOrientationEvent) => {
      if (
        useMarketStore.getState().cameraState !== 'overview' ||
        useMarketStore.getState().flyingToZone
      ) {
        return;
      }
      if (ev.alpha == null || ev.beta == null) return;
      if (baseAlpha === null) baseAlpha = ev.alpha;

      const yaw = THREE.MathUtils.degToRad(ev.alpha - baseAlpha);
      const pitch = THREE.MathUtils.clamp(
        THREE.MathUtils.degToRad((ev.beta - 70) * 0.6),
        -0.45,
        0.45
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

  // Iniciar vuelo cinemático cuando cambia flyingToZone
  useEffect(() => {
    if (!flyingToZone) {
      flightRef.current.zone = null;
      if (cameraState === 'overview') {
        targetFovRef.current = 75;
      }
      return;
    }

    const [tx, ty, tz] = ZONE_FLIGHT_TARGETS[flyingToZone];
    // Para que la cámara en el centro mire hacia (tx, ty, tz) pasando por el origen (0,0,0),
    // la posición en la órbita de radio 0.1 es el vector opuesto:
    const endPos = new THREE.Vector3(-tx, -ty, -tz).normalize().multiplyScalar(0.1);
    const persp = camera as THREE.PerspectiveCamera;

    flightRef.current = {
      zone: flyingToZone,
      elapsed: 0,
      startPos: camera.position.clone().normalize().multiplyScalar(0.1),
      endPos,
      startFov: persp.fov,
    };
  }, [flyingToZone, cameraState, camera]);

  useFrame((_, delta) => {
    const persp = camera as THREE.PerspectiveCamera;
    const f = flightRef.current;

    if (f.zone) {
      f.elapsed += Math.min(delta, 0.05);
      const tRaw = Math.min(1, f.elapsed / 0.65);
      // Curva suave quintic ease-out para vuelo cinematográfico
      const t = 1 - Math.pow(1 - tRaw, 3);

      camera.position.lerpVectors(f.startPos, f.endPos, t).normalize().multiplyScalar(0.1);
      persp.fov = THREE.MathUtils.lerp(f.startFov, 38, t);
      persp.updateProjectionMatrix();
      controlsRef.current?.update();

      if (tRaw >= 1) {
        const arrivedZone = f.zone;
        f.zone = null;
        finishZoneFlight(arrivedZone);
      }
      return;
    }

    // Regreso suave del FOV a 75° en overview
    if (cameraState === 'overview' && Math.abs(persp.fov - targetFovRef.current) > 0.05) {
      persp.fov = THREE.MathUtils.lerp(persp.fov, targetFovRef.current, Math.min(1, delta * 8));
      persp.updateProjectionMatrix();
    }
  });

  return null;
}

export function Showroom360Canvas() {
  const controlsRef = useRef<any>(null);
  const cameraState = useMarketStore((s) => s.cameraState);
  const flyingToZone = useMarketStore((s) => s.flyingToZone);
  const startZoneFlight = useMarketStore((s) => s.startZoneFlight);

  const controlsEnabled = cameraState === 'overview' && !flyingToZone;

  return (
    <div className="fixed inset-0 z-0 h-[100dvh] w-full bg-[#2B1810]">
      <Canvas
        camera={{ position: [0, 0, 0.1], fov: 75, near: 0.05, far: 100 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <PanoramaSphere />
          <Hotspots3DOverlay onSelectZone={startZoneFlight} />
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
          minPolarAngle={Math.PI * 0.34}
          maxPolarAngle={Math.PI * 0.66}
        />

        <CameraRig controlsRef={controlsRef} />
      </Canvas>
    </div>
  );
}
