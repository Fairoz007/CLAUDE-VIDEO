// The one composition every long video uses. Input: a Plan (props). No per-video code.
import React, {useEffect, useMemo, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {CamCtx, Cast} from './cast';
import {cameraAt} from './camera';
import {MapSet, setFeatures} from './map';
import {CitySet, CouncilSet, DesertSet, PalaceSet, RoomSet, SeaSet} from './sets';
import {Lights, Sky} from './world';
import type {Plan, Shot} from './types';

const FONT = 'Cairo';

const CamRig: React.FC<{pos: THREE.Vector3; look: THREE.Vector3; fov: number; roll: number}> = ({pos, look, fov, roll}) => {
  const {camera} = useThree();
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.copy(pos);
  cam.up.set(Math.sin(roll), Math.cos(roll), 0);
  cam.lookAt(look);
  if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
  cam.near = 0.3; cam.far = 2500; cam.updateProjectionMatrix();
  return null;
};

const SetFor: React.FC<{shot: Shot}> = ({shot}) => {
  switch (shot.set) {
    case 'map': return <MapSet spec={shot.map ?? {focus: [47.5, 29.3]}} />;
    case 'desert': case 'title': return <DesertSet shot={shot} />;
    case 'room': return <RoomSet shot={shot} />;
    case 'council': return <CouncilSet shot={shot} />;
    case 'palace': return <PalaceSet shot={shot} />;
    case 'sea': return <SeaSet shot={shot} />;
    default: return <CitySet shot={shot} />;
  }
};

const Card: React.FC<{shot: Shot; t: number; dur: number}> = ({shot, t, dur}) => {
  const c = shot.card;
  if (!c) return null;
  if (c.style === 'gold') { // big gold Arabic date/title on the words it belongs to (t0..t1 shot-local), fades in and out
    const t0 = c.t0 ?? 0.2, t1 = c.t1 ?? dur - 0.1;
    const k = interpolate(t, [t0, t0 + 0.4, t1 - 0.4, t1], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
    const sh = '0 0 2px #1a0f0a, 0 4px 0 #1a0f0a, 0 0 22px rgba(0,0,0,.55)';
    return (
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 118, direction: 'rtl', fontFamily: FONT}}>
        <div style={{opacity: k, transform: `translateY(${(1 - k) * 18}px) scale(${0.96 + 0.04 * k})`, textAlign: 'center'}}>
          <div style={{color: '#f2c27a', fontWeight: 900, fontSize: 92, WebkitTextStroke: '7px #1a0f0a', paintOrder: 'stroke fill', textShadow: sh}}>{c.date ?? c.title}</div>
          {c.sub ? <div style={{color: '#fff4e2', fontWeight: 800, fontSize: 46, marginTop: 4, WebkitTextStroke: '5px #1a0f0a', paintOrder: 'stroke fill', textShadow: sh}}>{c.sub}</div> : null}
        </div>
      </AbsoluteFill>
    );
  }
  const a = interpolate(t, [0.2, 0.6, dur - 0.5, dur - 0.1], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const y = interpolate(t, [0.2, 0.7], [24, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pos = c.pos ?? (shot.set === 'title' ? 'center' : 'top');
  const big = pos === 'center';
  return (
    <AbsoluteFill style={{justifyContent: big ? 'center' : pos === 'bottom' ? 'flex-end' : 'flex-start', alignItems: big ? 'center' : 'flex-start', padding: big ? 0 : '64px 80px', direction: 'rtl', fontFamily: FONT}}>
      <div style={{opacity: a, transform: `translateY(${y}px)`, display: 'flex', flexDirection: 'column', alignItems: big ? 'center' : 'flex-start', gap: 14}}>
        {c.date && <div style={{background: '#2a1d2c', color: '#ffe9c4', fontWeight: 800, fontSize: big ? 46 : 38, padding: '6px 26px', borderRadius: 999, border: '4px solid #ffe9c4'}}>{c.date}</div>}
        {c.title && <div style={{background: 'rgba(255,248,234,0.95)', color: '#2a1d2c', fontWeight: 800, fontSize: big ? 96 : 58, lineHeight: 1.25, padding: big ? '18px 48px' : '10px 30px', borderRadius: 22, border: '6px solid #241726', boxShadow: '8px 8px 0 #241726', maxWidth: 1500, textAlign: 'center'}}>{c.title}</div>}
        {c.sub && <div style={{color: '#fff8ea', fontWeight: 700, fontSize: big ? 44 : 34, textShadow: '0 3px 0 #241726, 0 0 18px rgba(0,0,0,0.6)'}}>{c.sub}</div>}
      </div>
    </AbsoluteFill>
  );
};

export const StoryVideo: React.FC<{plan: Plan}> = ({plan}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender('fonts + map'));
  useEffect(() => {
    (async () => {
      const f = new FontFace(FONT, `url(${staticFile('fonts/Cairo.ttf')})`, {weight: '200 1000'});
      document.fonts.add(await f.load());
      if (plan.shots.some((s) => s.set === 'map')) {
        const j = await (await fetch(staticFile('geo/countries.json'))).json();
        setFeatures(j.features);
      }
      setReady(true); continueRender(handle);
    })();
  }, []);
  const time = frame / fps;
  const idx = useMemo(() => {
    let i = plan.shots.findIndex((s) => time >= s.from && time < s.to);
    if (i < 0) i = time < plan.shots[0].from ? 0 : plan.shots.length - 1;
    return i;
  }, [time, plan]);
  const shot = plan.shots[idx];
  const t = time - shot.from, dur = shot.to - shot.from;
  const light = shot.light ?? (shot.set === 'map' ? 'day' : 'day');
  const cam = cameraAt(shot, t, dur);
  const path = useMemo(() => [0, 0.25, 0.5, 0.75, 1].map((k) => cameraAt(shot, k * dur, dur)), [idx]);
  // dip to dark at scene changes
  const sceneEdges = (plan.scenes ?? []).map((s) => s.from).filter((x) => x > 0);
  const dip = Math.max(0, ...sceneEdges.map((e) => 1 - Math.abs(time - e) / 0.35));
  const startFade = interpolate(time, [0, 0.6], [1, 0], {extrapolateRight: 'clamp'});
  const endFade = interpolate(time, [plan.duration - 1.2, plan.duration], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (!ready) return null;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <ThreeCanvas width={width} height={height} gl={{antialias: true, preserveDrawingBuffer: true, toneMapping: THREE.NeutralToneMapping}} camera={{fov: 38, position: [0, 3, 12]}}>
        <CamCtx.Provider value={{pos: cam.pos, t, light, frame, dur, path}}>
          <CamRig {...cam} />
          <Lights light={light} />
          {shot.set !== 'map' && <Sky light={light} />}
          <SetFor shot={shot} />
          {shot.set !== 'map' && <Cast cast={shot.cast} crowd={shot.crowd} seed={shot.seed ?? idx + 1} area={shot.set === 'room' ? [-6, 6, -4, -2.5] : shot.set === 'council' ? [-9, 9, -9, -5] : undefined} />}
        </CamCtx.Provider>
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(20,10,25,0.35) 100%)'}} />
      <Card shot={shot} t={t} dur={dur} />
      <AbsoluteFill style={{background: '#0d0910', opacity: Math.max(dip, startFade, endFade)}} />
      {plan.audio && <Audio src={staticFile(plan.audio)} />}
    </AbsoluteFill>
  );
};
