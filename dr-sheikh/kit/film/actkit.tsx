// Shared actors for every episode: Layan, Dr. Sheikh, the captain, townspeople, and small helpers.
import React from 'react';
import { EMO } from '../engine/acting';
import { L } from '../engine/stage';
import { Fig, Glow, Room } from './epkit';
import { Home, Street } from './marketkit';
export type Box2 = [any, any];
/** box on x,y that pushes in from width w to w2 */
export const at = (x: number, y: number) => (w: number, w2?: number): Box2 => [[x, y, w], [x, y - 6, w2 || w * 0.82]];
export const talkAt = (f: number, T: any, ns: number[]) => ns.reduce((m, n) => (f >= T(n) - 4 ? n : m), ns[0]);
export const La: React.FC<any> = ({ f, x = 0, y = 70, o = {}, g = 0.25, s = 1.06, ...r }) => <>{g > 0.05 && <Glow x={x + 20} y={y - 16} r={110} color="#FFC83C" o={0.5 * g} />}<Fig who="layan" x={x} y={y} s={s} frame={f} pose={{ ...EMO.neutral, open: 0, glow: g, ...o }} {...r} /></>;
export const Sh: React.FC<any> = ({ f, x = 0, y = 70, o = {}, ...r }) => <Fig who="sheikh" x={x} y={y} s={1.05} frame={f} pose={{ ...EMO.neutral, eyeY: 0.2, ...o }} {...r} />;
export const Cap: React.FC<any> = ({ f, o = {}, x = 0, y = 60, shield = true, s = 1, ...r }) => <Fig who="salim" x={x} y={y} s={s} frame={f} hold={shield ? 'shield' : undefined} pose={{ ...EMO.determined, open: 0, rhx: 60, rhy: -280, lhx: -70, lhy: -210, ...o }} {...r} />;
export const Tn: React.FC<any> = ({ f, n, x = 0, y = 60, o = {}, s = 1, ...r }) => <Fig who={n} x={x} y={y} s={s} frame={f + (typeof n === 'number' ? n : 3) * 13} pose={{ ...EMO.neutral, open: 0, ...o }} {...r} />;
type K = { children?: React.ReactNode };
export const HomeW: React.FC<K & { f: number; night?: number }> = ({ children, ...p }) => <><Home {...p} /><L>{children}</L></>;
export const RoomW: React.FC<K & { f: number; c?: string }> = ({ children, ...p }) => <><Room {...p} /><L>{children}</L></>;
export const StreetW: React.FC<K & { f: number; x?: number; crowd?: number; mood?: any }> = ({ children, ...p }) => <><Street {...p} /><L>{children}</L></>;
