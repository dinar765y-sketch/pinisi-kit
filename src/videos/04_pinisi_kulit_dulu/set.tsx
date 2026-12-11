// 04_pinisi set: South Sulawesi beach shipyard (kits/pinisi). Props come from stage.ts pinisiProps(f).
// v3: extra yard clutter (plank stacks, barrels, rope coils, sawhorse, leaning planks) fills the empty sand at the
// yard edges — all low (<=0.8 m) and outside the hull box, so they read as foreground/side detail, never cover a subject.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {usePinisi, Yard, type Pinisi} from '../../engine/kits/pinisi/pinisi';
import {pinisiProps, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => usePinisi();
type P = {d: Pinisi; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const Bx: React.FC<{m: THREE.Material; p: [number, number, number]; s: [number, number, number]; r?: [number, number, number]}> = ({m, p, s, r = [0, 0, 0]}) => (
  <mesh material={m} position={p} scale={s} rotation={r} castShadow receiveShadow><boxGeometry args={[1, 1, 1]} /></mesh>);
const Cy: React.FC<{m: THREE.Material; p: [number, number, number]; r: number; h: number}> = ({m, p, r, h}) => (
  <mesh material={m} position={p} castShadow receiveShadow><cylinderGeometry args={[r, r, h, 14]} /></mesh>);
/** v3 yard clutter: plank stacks + barrels + rope coils + sawhorse + leaning planks at the yard edges.
 *  v4 adds: builders' tools on the foreground planks, two sailboats + foam on the sea (breaks the flat cyan band). */
const Clutter: React.FC<{m: Pinisi}> = ({m}) => (<group>
  {/* v3 beach: extend the sand toward the camera — the Yard sand plane ends at z=3.4 and wide/low shots showed its edge as an empty blue band at the bottom of the frame */}
  <mesh material={m.sand} position={[0, -0.02, 7]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[40, 14]} /></mesh>
  {/* v4: the west plank stack was moved further west — it sat exactly on the sightline to the rope-pullers in 'tarik' and read as a floating orange box in the middle of the frame */}
  {[0, 1, 2, 3].map((i) => <Bx key={'pl' + i} m={i % 2 ? m.woodB : m.woodA} p={[-6.2, 0.05 + i * 0.1, -0.6]} s={[1.7, 0.08, 0.55]} r={[0, 0.12, 0]} />)}
  {[0, 1, 2].map((i) => <Bx key={'pr' + i} m={i % 2 ? m.woodA : m.woodB} p={[4.9, 0.05 + i * 0.1, -1.2]} s={[1.6, 0.08, 0.5]} r={[0, -0.2, 0]} />)}
  <Cy m={m.keel} p={[-4.3, 0.35, -2.6]} r={0.3} h={0.7} />
  <Cy m={m.woodB} p={[5.3, 0.35, -0.1]} r={0.3} h={0.7} />
  <Cy m={m.keel} p={[4.4, 0.3, 0.9]} r={0.26} h={0.6} />
  <Cy m={m.rope} p={[-3.5, 0.07, 0.7]} r={0.32} h={0.14} />
  <Cy m={m.rope} p={[3.9, 0.07, 1.0]} r={0.3} h={0.14} />
  <Cy m={m.rope} p={[-5.6, 0.07, -1.9]} r={0.28} h={0.12} />
  <Bx m={m.pole} p={[-2.9, 0.42, 0.9]} s={[1.1, 0.07, 0.12]} r={[0, 0.35, 0]} />
  <Bx m={m.pole} p={[-3.25, 0.2, 0.75]} s={[0.07, 0.42, 0.07]} r={[0, 0, 0.3]} />
  <Bx m={m.pole} p={[-2.55, 0.2, 1.05]} s={[0.07, 0.42, 0.07]} r={[0, 0, -0.3]} />
  <Bx m={m.woodA} p={[-1.7, 0.95, -4.55]} s={[0.3, 2.0, 0.06]} r={[0.28, 0, 0.22]} />
  <Bx m={m.woodB} p={[-1.25, 0.9, -4.55]} s={[0.28, 1.9, 0.06]} r={[0.28, 0, 0.18]} />
  <Bx m={m.woodB} p={[4.1, 0.16, 0.7]} s={[0.5, 0.32, 0.4]} />
  <Bx m={m.woodA} p={[-4.0, 0.14, 0.9]} s={[0.45, 0.28, 0.36]} />
  {/* v3 beach: foam line where sea meets sand, so the shoreline is not a flat empty band */}
  {[-7, -5, -3, -1, 1, 3, 5, 7].map((x, i) => <Bx key={'fm' + i} m={m.white} p={[x, 0.03, -5.65]} s={[1.9, 0.04, 0.4]} r={[0, (i % 2 ? 0.06 : -0.06), 0]} />)}
  {/* v3 beach: two small beached boats with masts, left + right edges of the yard */}
  <Bx m={m.woodB} p={[-8.2, 0.3, -3.5]} s={[2.6, 0.5, 0.9]} />
  <Cy m={m.pole} p={[-8.2, 1.4, -3.5]} r={0.05} h={2.2} />
  <Bx m={m.sail} p={[-8.2, 1.5, -3.45]} s={[0.05, 1.1, 0.7]} />
  <Bx m={m.woodA} p={[8.6, 0.3, -4.2]} s={[2.4, 0.5, 0.85]} />
  <Cy m={m.pole} p={[8.6, 1.35, -4.2]} r={0.05} h={2.1} />
  <Bx m={m.sailRed} p={[8.6, 1.45, -4.15]} s={[0.05, 1.0, 0.65]} />
  {/* v3 beach: fishermen's huts at the back of the yard */}
  <Bx m={m.woodB} p={[-8.6, 0.7, -5.1]} s={[2.2, 1.4, 1.6]} />
  <Bx m={m.woodA} p={[-8.6, 1.55, -5.1]} s={[2.5, 0.12, 1.0]} r={[0.5, 0, 0]} />
  <Bx m={m.woodA} p={[-8.6, 1.55, -5.1]} s={[2.5, 0.12, 1.0]} r={[-0.5, 0, 0]} />
  <Bx m={m.woodB} p={[8.9, 0.7, -5.0]} s={[2.0, 1.4, 1.5]} />
  <Bx m={m.woodA} p={[8.9, 1.55, -5.0]} s={[2.3, 0.12, 0.95]} r={[0.5, 0, 0]} />
  <Bx m={m.woodA} p={[8.9, 1.55, -5.0]} s={[2.3, 0.12, 0.95]} r={[-0.5, 0, 0]} />
  {/* v3 beach: one more palm + drying nets + extra wood pile by the scaffold */}
  <Cy m={m.trunk} p={[-9.4, 1.4, -2.2]} r={0.12} h={2.8} />
  {[0, 1, 2, 3].map((i) => <Bx key={'pf' + i} m={m.frond} p={[-9.4 + Math.cos(i * 1.57) * 0.7, 2.8, -2.2 + Math.sin(i * 1.57) * 0.7]} s={[1.5, 0.06, 0.4]} r={[0, -i * 1.57, 0.35]} />)}
  <Bx m={m.teal} p={[-6.2, 0.04, -2.0]} s={[1.8, 0.05, 1.1]} r={[0, 0.2, 0]} />
  <Bx m={m.teal} p={[6.4, 0.04, -2.4]} s={[1.6, 0.05, 1.0]} r={[0, -0.25, 0]} />
  {/* v4 beach: low foreground props at the bottom-centre of the frame so the near sand is not an empty band (all <=0.3 m, below every subject's waist) */}
  {[0, 1, 2].map((i) => <Bx key={'fp' + i} m={i % 2 ? m.woodB : m.woodA} p={[-1.2, 0.05 + i * 0.09, 1.6]} s={[1.4, 0.07, 0.45]} r={[0, 0.25, 0]} />)}
  <Cy m={m.rope} p={[1.4, 0.07, 1.7]} r={0.32} h={0.14} />
  <Bx m={m.woodB} p={[2.8, 0.15, 1.3]} s={[0.5, 0.3, 0.4]} />
  <Bx m={m.woodA} p={[0.2, 0.04, 2.3]} s={[1.8, 0.06, 0.28]} r={[0, 0.1, 0]} />
  {/* v4: a mallet + adze lying on the foreground plank stack (the builders' tools, hook1/kenapa close shots) */}
  <Bx m={m.keel} p={[1.9, 0.14, 0.9]} s={[0.28, 0.16, 0.16]} />
  <Bx m={m.pole} p={[2.15, 0.08, 0.95]} s={[0.5, 0.05, 0.05]} r={[0, 0.5, 0]} />
  {/* v4: two small sailing boats out at sea so the sea band is not flat cyan in wide shots */}
  <Bx m={m.woodB} p={[-4.5, 0.25, -7.5]} s={[2.2, 0.45, 0.8]} />
  <Cy m={m.pole} p={[-4.5, 1.3, -7.5]} r={0.05} h={2.0} />
  <Bx m={m.sail} p={[-4.5, 1.4, -7.45]} s={[0.05, 1.0, 0.65]} />
  <Bx m={m.woodA} p={[5.5, 0.25, -8.5]} s={[2.0, 0.45, 0.75]} />
  <Cy m={m.pole} p={[5.5, 1.25, -8.5]} r={0.05} h={1.9} />
  <Bx m={m.sailRed} p={[5.5, 1.35, -8.45]} s={[0.05, 0.95, 0.6]} />
  {/* v4: foam patches on the sea near the shore */}
  {[-6, -2.5, 1, 4.5].map((x, i) => <Bx key={'fp2' + i} m={m.white} p={[x, 0.02, -6.6 - (i % 2) * 0.7]} s={[1.6, 0.03, 0.35]} r={[0, (i % 2 ? 0.1 : -0.08), 0]} />)}
</group>);
export const SetBefore: React.FC<P> = ({d, f}) => (<><Yard m={d} f={f} p={pinisiProps(f)} /><Clutter m={d} /></>);
export const SetAfter: React.FC<P> = () => null;
