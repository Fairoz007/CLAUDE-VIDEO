import React from 'react';
import { Composition } from 'remotion';
import { SHEETS, Sheet } from './Sheets';
export const DrSheets = () => <>{SHEETS.map((s, i) => <Composition key={s.id} id={`Sheet-${s.id}`} component={Sheet as any} defaultProps={{ i }} durationInFrames={90} fps={30} width={1920} height={1080} />)}</>;
