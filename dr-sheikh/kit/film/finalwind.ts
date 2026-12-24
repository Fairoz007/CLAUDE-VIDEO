/** a little wind going round at x */
export const wind = (f: number, x: number) => [0, 1, 2].map((i) => `<ellipse cx="${x}" cy="${60 - i * 90}" rx="${130 + i * 24}" ry="${26 + i * 5}" fill="none" stroke="#e8fbff" stroke-width="9" stroke-linecap="round" stroke-dasharray="130 90 40 200" stroke-dashoffset="${-f * 26 - i * 60}" opacity=".9"/>`).join('');
