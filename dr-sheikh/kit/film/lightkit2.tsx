// Small things people remember: the blue coat with a hole in the elbow (first used in Episode 79).
// @ts-ignore
import * as D from './lhdesign';
export const coatS = () => D.limb([-50, -210], [-96, -130], [-110, -50], 44, 40, 36, '#3f74d8', 0) + D.limb([50, -210], [96, -130], [110, -50], 44, 40, 36, '#3f74d8', 0) + '<ellipse cx="98" cy="-126" rx="13" ry="16" fill="#f0c090" stroke="#1a1020" stroke-width="5"/>' + D.cloth('M-60,-230 Q0,-206 60,-230 L80,30 Q0,50 -80,30 Z', '#3f74d8', 'M0,-212 V38 M-48,-60 H-18 M18,-60 H48') + [0, 1, 2].map((i) => `<circle cx="12" cy="${-170 + i * 60}" r="7" fill="#ffd860" stroke="#1a1020" stroke-width="3"/>`).join('');
