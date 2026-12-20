import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { Grid, OrbitControls } from '@react-three/drei';
import { MaximizeIcon } from 'lucide-react';
import { BoxGeometry, Color, InstancedMesh, MeshStandardMaterial, Object3D, Vector3 } from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { IconButton } from '@/components/ui/Button';
import { readColorToken } from '@/lib/theme';
import { cn } from '@/lib/utils';
import type { FocusRequest } from '../focus';
import type { ZoneEntry } from '../model';
import { buildParts, type Part } from './parts';
import { placeZone, type SceneLayout } from './sceneLayout';

interface WarehouseSceneProps {
  zone: ZoneEntry;
  selectedCode: string | null;
  focus: FocusRequest | null;
  onSelect: (code: string) => void;
}

interface Palette {
  upright: string;
  beam: string;
  deck: string;
  floor: string;
  grid: string;
  gridSection: string;
  accent: string;
  background: string;
}

function readPalette(): Palette {
  return {
    upright: readColorToken('scene-upright'),
    beam: readColorToken('scene-beam'),
    deck: readColorToken('scene-deck'),
    floor: readColorToken('scene-floor'),
    grid: readColorToken('scene-grid'),
    gridSection: readColorToken('line-strong'),
    accent: readColorToken('accent'),
    background: readColorToken('paper'),
  };
}

type RackState = 'idle' | 'hover' | 'selected';

const CAMERA_DIRECTION = new Vector3(1, 0.85, 1.35).normalize();
const TWEEN_MS = 700;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const FOV = 35;

function sceneSpan(layout: SceneLayout) {
  return Math.max(layout.width, layout.length, layout.height * 2, 6);
}

function fitDistance(layout: SceneLayout) {
  const radius = Math.hypot(layout.width, layout.length, layout.height) / 2;
  return Math.max(radius / Math.sin((FOV * Math.PI) / 360), 8) * 0.72;
}

export default function WarehouseScene({ zone, selectedCode, focus, onSelect }: WarehouseSceneProps) {
  const layout = useMemo(() => placeZone(zone), [zone]);
  const palette = useMemo(readPalette, []);
  const [resetNonce, setResetNonce] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hoveredRack = hovered === null ? null : (layout.racks[hovered] ?? null);
  const anchors = useMemo(() => {
    const points = layout.rows.map((row) => new Vector3(row.x - 0.9, 0.05, row.z));
    points.push(hoveredRack ? new Vector3(hoveredRack.x, hoveredRack.height + 0.35, hoveredRack.z) : new Vector3());
    return points;
  }, [layout.rows, hoveredRack]);
  const span = sceneSpan(layout);
  const distance = fitDistance(layout);

  return (
    <div className="relative h-full w-full">
      <Canvas
        shadows
        flat
        dpr={[1, 2]}
        camera={{ fov: FOV, near: 0.1, far: distance * 10, position: CAMERA_DIRECTION.clone().multiplyScalar(distance).toArray() }}
        aria-label={`Трёхмерная модель зоны ${zone.zoneNumber}`}
      >
        <color attach="background" args={[palette.background]} />
        <fog attach="fog" args={[palette.background, distance * 1.4, distance * 3]} />
        <hemisphereLight args={['#ffffff', palette.floor, 1.6]} />
        <directionalLight
          castShadow
          position={[span * 0.5, span * 0.9, span * 0.35]}
          intensity={2.2}
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0004}
          shadow-camera-left={-span}
          shadow-camera-right={span}
          shadow-camera-top={span}
          shadow-camera-bottom={-span}
          shadow-camera-far={span * 4}
        />
        <directionalLight position={[-span * 0.6, span * 0.4, -span * 0.5]} intensity={0.5} />

        <mesh rotation-x={-Math.PI / 2} receiveShadow>
          <planeGeometry args={[span * 8, span * 8]} />
          <meshStandardMaterial color={palette.floor} roughness={1} metalness={0} />
        </mesh>
        <Grid
          position={[0, 0.002, 0]}
          infiniteGrid
          cellSize={1}
          cellThickness={0.6}
          cellColor={palette.grid}
          sectionSize={5}
          sectionThickness={1}
          sectionColor={palette.gridSection}
          fadeDistance={span * 2.4}
          fadeStrength={1.5}
        />

        <Racks layout={layout} palette={palette} selectedCode={selectedCode} hovered={hovered} onHover={setHovered} onSelect={onSelect} />
        <LabelProjector anchors={anchors} elements={labelRefs} />
        <CameraRig layout={layout} distance={distance} focus={focus} resetNonce={resetNonce} />
      </Canvas>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {layout.rows.map((row, index) => (
          <span
            key={row.rowNumber}
            ref={(element) => {
              labelRefs.current[index] = element;
            }}
            className="absolute left-0 top-0 whitespace-nowrap rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted"
          >
            Ряд {row.rowNumber}
          </span>
        ))}
        <span
          ref={(element) => {
            labelRefs.current[layout.rows.length] = element;
          }}
          className={cn(
            'absolute left-0 top-0 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 font-mono text-[13px] font-bold text-white shadow-toast',
            !hoveredRack && 'invisible',
          )}
        >
          {hoveredRack?.code}
        </span>
      </div>
      <div className="pointer-events-none absolute bottom-4 left-5 text-[12px] text-subtle">
        Вращение — перетаскивание, масштаб — колесо мыши
      </div>
      <div className="absolute bottom-4 right-4">
        <IconButton label="Показать всю зону" onClick={() => setResetNonce((n) => n + 1)}>
          <MaximizeIcon />
        </IconButton>
      </div>
    </div>
  );
}

function LabelProjector({ anchors, elements }: { anchors: Vector3[]; elements: RefObject<(HTMLSpanElement | null)[]> }) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const projected = useMemo(() => new Vector3(), []);

  useFrame(() => {
    anchors.forEach((anchor, index) => {
      const element = elements.current[index];
      if (!element) return;
      projected.copy(anchor).project(camera);
      const x = ((projected.x + 1) / 2) * size.width;
      const y = ((1 - projected.y) / 2) * size.height;
      element.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      element.style.opacity = projected.z > 1 ? '0' : '1';
    });
  });

  return null;
}

interface RacksProps {
  layout: SceneLayout;
  palette: Palette;
  selectedCode: string | null;
  hovered: number | null;
  onHover: (index: number | null) => void;
  onSelect: (code: string) => void;
}

function Racks({ layout, palette, selectedCode, hovered, onHover, onSelect }: RacksProps) {
  const gl = useThree((state) => state.gl);
  const parts = useMemo(() => buildParts(layout.racks), [layout.racks]);
  const geometry = useMemo(() => new BoxGeometry(1, 1, 1), []);
  const materials = useMemo(
    () => ({
      metal: new MeshStandardMaterial({ roughness: 0.45, metalness: 0.35 }),
      deck: new MeshStandardMaterial({ roughness: 0.85, metalness: 0 }),
      hit: new MeshStandardMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }),
    }),
    [],
  );

  useEffect(
    () => () => {
      geometry.dispose();
      Object.values(materials).forEach((material) => material.dispose());
    },
    [geometry, materials],
  );

  useEffect(() => {
    gl.domElement.style.cursor = hovered === null ? '' : 'pointer';
  }, [gl, hovered]);

  const selectedIndex = layout.racks.findIndex((rack) => rack.code === selectedCode);
  const stateOf = (index: number): RackState =>
    index === selectedIndex ? 'selected' : index === hovered ? 'hover' : 'idle';

  const colors = useMemo(
    () => ({
      post: { idle: new Color(palette.upright), hover: new Color(palette.upright), selected: new Color(palette.upright) },
      beam: { idle: new Color(palette.beam), hover: new Color(palette.accent), selected: new Color(palette.accent) },
      deck: { idle: new Color(palette.deck), hover: new Color(palette.deck), selected: new Color(palette.deck).lerp(new Color(palette.accent), 0.28) },
    }),
    [palette],
  );

  const pick = (event: { instanceId?: number }) => event.instanceId ?? null;

  return (
    <>
      <PartsMesh parts={parts.posts} geometry={geometry} material={materials.metal} colors={colors.post} stateOf={stateOf} shadows />
      <PartsMesh parts={parts.beams} geometry={geometry} material={materials.metal} colors={colors.beam} stateOf={stateOf} shadows />
      <PartsMesh parts={parts.decks} geometry={geometry} material={materials.deck} colors={colors.deck} stateOf={stateOf} shadows />
      <PartsMesh
        parts={parts.hits}
        geometry={geometry}
        material={materials.hit}
        onPointerMove={(event) => {
          event.stopPropagation();
          onHover(pick(event));
        }}
        onPointerOut={() => onHover(null)}
        onClick={(event) => {
          event.stopPropagation();
          if (event.delta > 4) return;
          const index = pick(event);
          if (index !== null) onSelect(layout.racks[index].code);
        }}
      />
    </>
  );
}

interface PartsMeshProps {
  parts: Part[];
  geometry: BoxGeometry;
  material: MeshStandardMaterial;
  colors?: Record<RackState, Color>;
  stateOf?: (rack: number) => RackState;
  shadows?: boolean;
  onPointerMove?: (event: ThreeEvent<PointerEvent>) => void;
  onPointerOut?: (event: ThreeEvent<PointerEvent>) => void;
  onClick?: (event: ThreeEvent<MouseEvent>) => void;
}

function PartsMesh({ parts, geometry, material, colors, stateOf, shadows, ...events }: PartsMeshProps) {
  const ref = useRef<InstancedMesh>(null);
  const count = parts.length;

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new Object3D();
    parts.forEach((part, index) => {
      dummy.position.set(...part.position);
      dummy.scale.set(...part.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    mesh.computeBoundingBox();
  }, [parts]);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh || !colors || !stateOf) return;
    parts.forEach((part, index) => mesh.setColorAt(index, colors[stateOf(part.rack)]));
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  if (count === 0) return null;
  return (
    <instancedMesh
      key={count}
      ref={ref}
      args={[geometry, material, count]}
      castShadow={shadows}
      receiveShadow={shadows}
      frustumCulled={false}
      {...events}
    />
  );
}

interface Tween {
  fromTarget: Vector3;
  toTarget: Vector3;
  fromPosition: Vector3;
  toPosition: Vector3;
  start: number;
}

interface CameraRigProps {
  layout: SceneLayout;
  distance: number;
  focus: FocusRequest | null;
  resetNonce: number;
}

function CameraRig({ layout, distance, focus, resetNonce }: CameraRigProps) {
  const camera = useThree((state) => state.camera);
  const controls = useRef<OrbitControlsImpl>(null);
  const tween = useRef<Tween | null>(null);
  const mountedFocus = useRef(focus?.nonce);
  const home = useMemo(() => new Vector3(0, layout.height / 3, 0), [layout.height]);

  const flyTo = useCallback(
    (target: Vector3, position: Vector3) => {
      const orbit = controls.current;
      if (!orbit) return;
      tween.current = {
        fromTarget: orbit.target.clone(),
        toTarget: target,
        fromPosition: camera.position.clone(),
        toPosition: position,
        start: performance.now(),
      };
    },
    [camera],
  );

  useEffect(() => {
    if (resetNonce === 0) return;
    flyTo(home.clone(), home.clone().add(CAMERA_DIRECTION.clone().multiplyScalar(distance)));
  }, [resetNonce, home, distance, flyTo]);

  useEffect(() => {
    if (!focus || focus.nonce === mountedFocus.current) return;
    const rack = layout.racks.find((r) => r.code === focus.code);
    const orbit = controls.current;
    if (!rack || !orbit) return;
    const target = new Vector3(rack.x, rack.height / 2, rack.z);
    const direction = camera.position.clone().sub(orbit.target).normalize();
    const reach = Math.max(rack.height * 2.6, rack.length * 3, 7);
    flyTo(target, target.clone().add(direction.multiplyScalar(reach)));
  }, [focus, layout.racks, camera, flyTo]);

  useFrame(() => {
    const t = tween.current;
    const orbit = controls.current;
    if (!t || !orbit) return;
    const progress = Math.min((performance.now() - t.start) / TWEEN_MS, 1);
    const k = easeInOutCubic(progress);
    orbit.target.lerpVectors(t.fromTarget, t.toTarget, k);
    camera.position.lerpVectors(t.fromPosition, t.toPosition, k);
    orbit.update();
    if (progress >= 1) tween.current = null;
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      target={home.toArray()}
      enableDamping
      dampingFactor={0.12}
      minDistance={3}
      maxDistance={distance * 2.5}
      maxPolarAngle={Math.PI / 2 - 0.08}
      onStart={() => {
        tween.current = null;
      }}
    />
  );
}
