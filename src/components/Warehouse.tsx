import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { EdgesGeometry, Group, MathUtils, OrthographicCamera, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { CrateState, Owner, Rack } from '../hooks/useTransferDemo';

const INK = '#15272b';
const CRATE_COLOURS: Record<Owner, string> = { none: '#d99a62', first: '#eeb02f', second: '#2b8a88' };
const RACK_X: Record<Rack, number> = { A: -2.75, B: 2.75 };
const POSTS = [-1.72, 1.72].flatMap((x) => [-0.62, 0.62].map((z) => [x, z] as const));

const slotPosition = (rack: Rack, slot: number) =>
  new Vector3(RACK_X[rack] + ((slot % 3) - 1) * 1.08, 0.62 + Math.floor(slot / 3) * 1.2, 0);

function Crate({ crate, still }: { crate: CrateState; still: boolean }) {
  const group = useRef<Group>(null);
  const body = useMemo(() => new RoundedBoxGeometry(0.92, 0.86, 0.96, 2, 0.05), []);
  const target = useMemo(() => slotPosition(crate.rack, crate.slot), [crate.rack, crate.slot]);
  const trip = useRef({ from: target.clone(), to: target, t: 1 });

  if (trip.current.to !== target) {
    trip.current = { from: group.current?.position.clone() ?? target.clone(), to: target, t: 0 };
  }

  useFrame((_, delta) => {
    const g = group.current;
    if (!g) return;
    const { from, to } = trip.current;
    trip.current.t = still ? 1 : Math.min(1, trip.current.t + Math.min(delta, 0.05) / 0.85);
    const t = MathUtils.smootherstep(trip.current.t, 0, 1);
    g.position.lerpVectors(from, to, t);
    const lift = Math.sin(Math.PI * t) * Math.min(1, from.distanceTo(to) / 3);
    g.position.z += lift * 1.9;
    g.position.y += lift * 0.9;
    g.rotation.y = lift * 0.35;
  });

  return (
    <group ref={group} position={target}>
      <mesh geometry={body} castShadow receiveShadow>
        <meshStandardMaterial
          color={CRATE_COLOURS[crate.owner]}
          emissive={CRATE_COLOURS[crate.owner]}
          emissiveIntensity={0.18}
          roughness={0.75}
        />
      </mesh>
      <mesh position={[0, 0, 0.485]}>
        <planeGeometry args={[0.14, 0.86]} />
        <meshStandardMaterial color={INK} transparent opacity={0.22} />
      </mesh>
      <mesh position={[0.26, -0.2, 0.487]}>
        <planeGeometry args={[0.24, 0.2]} />
        <meshStandardMaterial color={INK} />
      </mesh>
    </group>
  );
}

function RackFrame({ x, holder }: { x: number; holder: Owner }) {
  const cage = useMemo(() => new EdgesGeometry(new RoundedBoxGeometry(3.85, 4.05, 1.75, 1, 0.01)), []);
  return (
    <group position={[x, 0, 0]}>
      {POSTS.map(([px, pz]) => (
        <mesh key={`${px}${pz}`} position={[px, 1.9, pz]} castShadow>
          <boxGeometry args={[0.12, 3.8, 0.12]} />
          <meshStandardMaterial color={INK} roughness={0.6} />
        </mesh>
      ))}
      {[0.11, 1.31, 2.51].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.56, 0.12, 1.3]} />
          <meshStandardMaterial color="#3f5960" roughness={0.7} />
        </mesh>
      ))}
      {holder !== 'none' && (
        <group position={[0, 1.95, 0]}>
          <mesh>
            <boxGeometry args={[3.85, 4.05, 1.75]} />
            <meshBasicMaterial color={CRATE_COLOURS[holder]} transparent opacity={0.26} depthWrite={false} />
          </mesh>
          <lineSegments geometry={cage}>
            <lineBasicMaterial color={CRATE_COLOURS[holder]} />
          </lineSegments>
        </group>
      )}
    </group>
  );
}

function Rig({ still }: { still: boolean }) {
  const { camera, size } = useThree();
  const eye = useRef(new Vector3(3.2, 5.4, 10));
  useFrame(({ pointer }) => {
    const cam = camera as OrthographicCamera;
    const x = still ? 3.2 : 3.2 + pointer.x * 2.4;
    const y = still ? 5.4 : 5.4 + pointer.y * 1.1;
    eye.current.lerp({ x, y, z: 10 }, 0.06);
    cam.position.copy(eye.current);
    cam.lookAt(0, 1.75, 0);
    cam.zoom = Math.min(size.width / 10, size.height / 5.8);
    cam.updateProjectionMatrix();
  });
  return null;
}

interface Props { crates: CrateState[]; holder: Owner; still: boolean; visible: boolean }

export default function Warehouse({ crates, holder, still, visible }: Props) {
  return (
    <Canvas
      orthographic
      shadows
      dpr={[1, 1.75]}
      frameloop={visible ? 'always' : 'never'}
      camera={{ position: [3.2, 5.4, 10], near: 0.1, far: 60 }}
      gl={{ alpha: true, antialias: true }}
      aria-hidden="true"
    >
      <Rig still={still} />
      <hemisphereLight args={['#ffffff', '#b9cbc4', 1.7]} />
      <directionalLight
        position={[-5, 9, 7]}
        intensity={2.3}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0005}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <shadowMaterial color={INK} opacity={0.18} />
      </mesh>
      <RackFrame x={RACK_X.A} holder={holder} />
      <RackFrame x={RACK_X.B} holder={holder} />
      {crates.map((crate, i) => <Crate key={i} crate={crate} still={still} />)}
    </Canvas>
  );
}
