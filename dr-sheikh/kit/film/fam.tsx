// Fadil and Queen Maysa with quiet hands, for scenes with the whole team.
import React from 'react';
import { Fa } from './ironkit';
import { QueS } from './gardenkit';
export const FaM: React.FC<any> = ({ f, x = 0, y = 110, o = {} }) => <Fa f={f} x={x} y={y} hot={0} o={{ lhx: -76, lhy: -200, rhx: 76, rhy: -200, ...o }} />;
export const M: React.FC<any> = ({ f, x, y = 114, o = {}, ...r }) => <QueS f={f} x={x} y={y} staff={false} o={{ turn: 0, eyeX: 0, ...o }} {...r} />;
