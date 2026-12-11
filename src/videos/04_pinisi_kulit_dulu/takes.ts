// 04_pinisi_kulit_dulu camera. Signature of THIS video (differs from 02 and 03): ORBITS around the growing hull (arc), a crane-style wide of the sea launch,
// a dark POV from INSIDE the hull, macro inserts on pegs/labels. Every key pushes or orbits; none is static.
// v4 (restage pantai): the 3 beach shots that stayed flat in v3 are now CLOSE character framings — the builders/pullers are the
// subject (50-85% of frame height), the hull fills the background behind them, sky/sea bands are cut by low el + narrow fov.
// hook1 = two builders PUSHING the shell (narration: "membangun kulitnya dulu"); kenapa = master POINTING at the shell
// ("kulitnya yang menentukan bentuk"); tarik = villagers PULLING the rope ("seluruh kampung menariknya").
// All prop subjects keep the 'prop:' prefix (v2 fix) — never drop it or the camera goes NaN again.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {
  hullAll: [[0, 1.2, -3], [3.4, 1.2, 1.5]], ribsP: [[0, 1.1, -3], [2.7, 0.9, 0.8]], plankL: [[0, 1.1, -1.7], [2.8, 0.7, 0.2]], keelP: [[0, 0.5, -3], [3.0, 0.2, 0.3]],
  ritualP: [[-1.7, 0.3, -1.7], 0.5], pegsP: [[-0.5, 1.0, -1.6], [0.9, 0.35, 0.15]], inside: [[0, 1.0, -3], [1.3, 1.0, 0.9]],
  thoughtP: [[-1.1, 2.3, -0.9], 0.9], nameP: [[1.6, 1.15, -0.7], [0.4, 0.22, 0.05]], tagKulitP: [[0, 2.7, -1.7], [0.75, 0.3, 0.05]],
  crowdP: [[-6.8, 0.8, -2.2], [2.8, 0.8, 1.0]], seaWide: [[-1.5, 0.8, -4.5], [6, 1.5, 3]], stampP: [[0.4, 1.5, -0.9], [0.65, 0.3, 0.05]], boardP: [[0.2, 1.5, -0.9], [0.65, 0.48, 0.05]],
  modernBoat: [[6.4, 0.9, -10], [1.8, 1.0, 0.8]], sailShip: [[-6.2, 1.4, -12], [2.0, 1.8, 0.8]],
};
export const TAKES: Take[] = [
  {name: 'hook1', why: 'v4: two builders PUSH the shell-first hull (narration: "membangun kulitnya dulu") — big foreground pushers, ribs behind them, cut to the ribs on "rangkanya"', keys: [
    K(R.hook1, ['tukang', 'sawi'], 'MS', -12, 3, 30, {arc: 26, push: 1.16}),
    K(T('hook1', 'rangkanya'), 'prop:ribsP', 'MCU', 10, 6, 36, {push: 1.12})]},
  {name: 'hook2', why: 'the Sulawesi master, then the planks on "pinisi"', keys: [
    K(R.hook2, ['panrita', 'prop:hullAll'], 'MS', 16, 12, 36, {push: 1.1}),
    K(T('hook2', 'pinisi'), 'prop:plankL', 'CU', 6, 8, 34, {arc: 16, push: 1.12})]},
  {name: 'hook3', why: 'the shell grows up from the keel; big orbit, label KULIT DULU, then the master on "Rangkanya"', keys: [
    K(R.hook3, 'prop:hullAll', 'FS', 0, 22, 38, {arc: -44, push: 1.12}),
    K(T('hook3', 'Rangkanya'), 'panrita', 'MCU', -14, 3, 38, {push: 1.1})]},
  {name: 'nama', why: 'naming the master', keys: [K(R.nama, 'panrita', 'MCU', -12, 3, 40, {push: 1.08})]},
  {name: 'lunas', why: 'keel-laying: master pours water, then the keel on "lunas", the ritual bowl on "upacara"', keys: [
    K(R.lunas, ['panrita', 'prop:ritualP'], 'MS', 14, 12, 34, {push: 1.1}),
    K(T('lunas', 'lunas'), 'prop:keelP', 'CU', -10, 12, 32, {arc: 18, push: 1.12})]},
  {name: 'pasak', why: 'planks go up; orbit, then ECU on the pegs on "pasak", builder flexing on "tradisional"', keys: [
    K(R.pasak, 'prop:hullAll', 'FS', 30, 16, 38, {arc: -40, push: 1.12}),
    K(T('pasak', 'pasak'), 'prop:pegsP', 'ECU', 0, 6, 30, {ecu: true, push: 1.1}),
    K(T('pasak', 'tradisional'), 'tukang', 'MCU', 14, 3, 38, {push: 1.1})]},
  {name: 'kenapa', why: 'v4: the master POINTS at the finished shell ("kulitnya yang menentukan bentuk kapal, bukan rangkanya") — big MCU on panrita, hull behind him, punch-in CU on "bukan"', keys: [
    K(R.kenapa, 'panrita', 'MCU', -8, 2, 32, {arc: 42, push: 1.16}),
    K(T('kenapa', 'bukan'), 'panrita', 'CU', -10, 2, 30, {push: 1.12})]},
  {name: 'rangka', why: 'ribs go up on "rangka" with the builders in front of the shell (lantern-lit, mood 0.3 not dark), close on the ribs on "penguat"', keys: [
    K(R.rangka, 'prop:inside', 'FS', 0, 12, 40, {arc: 24, push: 1.1, occOK: true}),
    K(T('rangka', 'kulitnya'), 'prop:ribsP', 'CU', 0, 20, 36, {push: 1.14, occOK: true})]},
  {name: 'mitos', why: 'the doubter two-shot, CU on "tanpa"', keys: [
    K(R.mitos, ['sambalu', 'anak'], 'MS', 12, 5, 36, {push: 1.1}),
    K(T('mitos', 'tanpa'), 'sambalu', 'CU', 8, 3, 34, {push: 1.12})]},
  {name: 'liebner', why: 'the expert on the yard, name plate pops on "Horst"', keys: [
    K(R.liebner, 'pejabat', 'MCU', -14, 3, 40, {push: 1.06}),
    K(T('liebner', 'Horst'), 'prop:nameP', 'CU', 0, 6, 30, {push: 1.1})]},
  {name: 'pola', why: 'thought bubble with the hull sketch over the master, then the last peg on "pasak"', keys: [
    K(R.pola, ['panrita', 'prop:thoughtP'], 'MS', -10, 8, 36, {push: 1.1}),
    K(T('pola', 'pasak'), 'prop:pegsP', 'ECU', 0, 6, 30, {ecu: true, push: 1.1})]},
  {name: 'tarik', why: 'v4: launch — two lead haulers lean into the rope ("seluruh kampung menariknya ke laut"): big front MCU on tukang then on sambalu (side profile was tried and failed — the hull occludes the body), hull sliding to sea behind them', keys: [
    K(R.tarik, 'tukang', 'MCU', -30, 3, 32, {arc: 18, push: 1.14}),
    K(T('tarik', 'menariknya'), 'sambalu', 'MCU', -30, 3, 32, {arc: -14, push: 1.14})]},
  {name: 'unesco', why: 'the hull afloat; official + master two-shot, stamp CU on "UNESCO", cheer on "warisan"', keys: [
    K(R.unesco, ['pejabat', 'panrita'], 'MS', 0, 8, 36, {push: 1.1}),
    K(T('unesco', 'UNESCO'), 'prop:stampP', 'CU', 0, 3, 36, {push: 1.06}),
    K(T('unesco', 'warisan'), ['sambalu', 'panrita'], 'MS', -10, 4, 36, {push: 1.1})]},
  {name: 'catatan', why: 'the official hedges: "one caveat"', keys: [K(R.catatan, 'pejabat', 'CU', 10, 3, 36, {push: 1.1})]},
  {name: 'layar', why: 'master points at the sail board, ship under sail far out on "tiangnya"', keys: [
    K(R.layar, ['panrita', 'prop:boardP'], 'MS', -12, 8, 36, {push: 1.1}),
    K(T('layar', 'merujuk'), 'prop:sailShip', 'FS', 10, 6, 38, {arc: 22, push: 1.1})]},
  {name: 'mesin', why: 'v3: the modern motorboat with its decorative mast; builder shrugs on "aksesoris" (boat key alone — grouping the builders with the boat clipped faces, reverted)', keys: [
    K(R.mesin, 'prop:modernBoat', 'MS', -22, 6, 44, {arc: 20, push: 1.04}),
    K(T('mesin', 'aksesoris'), 'tukang', 'MCU', -10, 6, 36, {push: 1.1})]},
  {name: 'akhir1', why: 'golden hour: the master looks at us', keys: [K(R.akhir1, 'panrita', 'MCU', 0, 3, 38, {push: 1.1})]},
  {name: 'akhir2', why: 'master and child, hull behind; final slow push', keys: [
    K(R.akhir2, ['panrita', 'anak'], 'MS', 0, 3, 34, {push: 1.14})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
