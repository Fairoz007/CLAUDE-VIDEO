// Plan format: the only per-video input. Written by tools/plan.py, never by hand-coded components.
export type LonLat = [number, number];
export type Light = 'day' | 'golden' | 'night' | 'smoke' | 'dawn';
export type SetName = 'map' | 'city' | 'desert' | 'room' | 'council' | 'sea' | 'title' | 'palace';
export type CamMove = 'push' | 'pull' | 'orbit' | 'pan' | 'crane' | 'track' | 'aerial';
export type Role = 'man' | 'man_red' | 'woman' | 'kid' | 'soldier' | 'officer' | 'diplomat' | 'worker' | 'elder' | 'nurse';
export type Act = 'stand' | 'talk' | 'walk' | 'cheer' | 'point' | 'worried' | 'sit' | 'wave' | 'run';
export type Face = 'neutral' | 'happy' | 'worried' | 'surprised' | 'stern' | 'sad';

export interface CastMember {
  role: Role;
  act?: Act;
  face?: Face;
  x?: number; // metres, set-relative, -6..6 typical
  z?: number;
  flag?: 'kuwait' | 'oman' | 'saudi' | 'uae' | 'qatar' | 'bahrain' | 'plain';
}

export interface Arrow { from: LonLat; to: LonLat; color?: string; t0?: number; t1?: number } // t in 0..1 of the shot
export interface Pin { at: LonLat; label?: string; color?: string; t0?: number }

export interface MapSpec {
  focus: LonLat;
  span?: number; // degrees of longitude visible, default 14
  highlight?: string[]; // ISO3 codes
  dim?: string[];
  red?: string[]; // occupied / conflict tint
  arrows?: Arrow[];
  pins?: Pin[];
  labels?: boolean; // country names in Arabic (default true)
}

export interface Shot {
  from: number; // seconds
  to: number;
  set: SetName;
  light?: Light;
  cam?: CamMove;
  cast?: CastMember[];
  crowd?: number; // extra background people
  fx?: string[]; // tanks, convoy, helis, jets, fires, smoke, flags, ships, oilslick, rain_of_paper, barbed, sandstorm
  props?: string[]; // towers, mosque, palms, sign_border, table_map, documents, radio, flag_kuwait, ...
  map?: MapSpec;
  card?: { title?: string; sub?: string; date?: string; pos?: 'top' | 'center' | 'bottom' };
  seed?: number;
}

export interface Plan {
  id: string;
  fps: number;
  duration: number; // seconds
  audio?: string; // file in public/
  scenes?: { from: number; to: number; title: string }[];
  shots: Shot[];
}
