// Motion test of Dr. Sheikh with mask C: node motion.mjs OUTDIR
import { createRequire } from 'module'; import { readFileSync, mkdirSync } from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright'); const js = readFileSync(new URL('design.js', import.meta.url), 'utf8');
const DEFS = readFileSync(new URL('sheet.mjs', import.meta.url), 'utf8').match(/const DEFS = (`[\s\S]*?`);\nconst b/)[1]; const out = process.argv[2]; mkdirSync(out, { recursive: true });
const N = 210, b = await chromium.launch(); let bad = 0;
const page = async k => { const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => { bad++; console.log('PAGE ERROR', e.message); });
await p.setContent(`<body style="margin:0"><svg id="s" width="1920" height="1080" viewBox="0 0 1920 1080"></svg><script>{${js}
const D=${eval(DEFS).replace(/^/, '`').replace(/$/, '`')};
const ez=(f,a,b)=>{const t=Math.max(0,Math.min(1,(f-a)/(b-a)));return t*t*(3-2*t)}, mx=(a,b,t)=>a+(b-a)*t;
window.fr=f=>{U=0;const s=f/30, w=Math.sin(s*2.1), up=ez(f,48,84)-ez(f,162,196);
 BL=Math.max(...[22,96,150,198].map(q=>Math.max(0,1-Math.abs(f-q)/3))); BL=Math.max(BL,ez(f,100,108)-ez(f,132,138)); LK=ez(f,30,38)*-1+ez(f,82,90)*1+ez(f,138,144)*.9-ez(f,176,184)*.9;
 const R=Math.PI/180,a1=(mx(101,176,up)+Math.sin(s*1.7)*1.5)*R,a2=(mx(93,304,up)+w*1.2)*R,EL=[-92+Math.cos(a1)*128,-548+Math.sin(a1)*128];
 const P={head:Math.sin(s*1.3)*1.1-up*9,elbow:EL,hand:[EL[0]+Math.cos(a2)*126,EL[1]+Math.sin(a2)*126],grip:up*74,horn:mx(112,161,up)+Math.sin(s*1.7+1)*1.6,wrist:mx(0,130,up),sway:Math.sin(s*1.5)*3.2+Math.sin(s*2.7)*1.2};
 const z=mx(1,1.42,ez(f,46,104)*(1-ez(f,166,205)*.8)), cx=mx(960,900,ez(f,46,104)), cy=mx(540,400,ez(f,46,104));
 const dune=(y,c,a,v)=>'<path d="M-400,'+y+' '+[0,1,2,3,4,5].map(i=>'Q'+(-200+i*500-v)+','+(y-a*(i%2?-.4:1))+' '+(50+i*500-v)+','+(y+(i%2?14:-10))).join(' ')+' V1500 H-400 Z" fill="'+c+'"/>';
 const wave=[0,1,2].map(i=>{const t=((f-84+i*-16)/46);return t>0&&t<1&&f<172?'<path d="M'+(610-t*330)+','+(250-t*70)+' Q'+(560-t*400)+','+(330)+' '+(610-t*330)+','+(410+t*70)+'" stroke="#8ff0ff" stroke-width="7" fill="none" stroke-linecap="round" opacity="'+(Math.sin(t*Math.PI)*.8)+'"/>':''}).join('');
 document.getElementById('s').innerHTML=D+'<defs><linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a1950"/><stop offset=".55" stop-color="#b8445e"/><stop offset=".85" stop-color="#f3a259"/></linearGradient></defs><g transform="translate(960,540) scale('+z+') translate('+-cx+','+-cy+')"><rect x="-400" y="-400" width="2800" height="2000" fill="url(#sky)"/><circle cx="1290" cy="560" r="210" fill="#ffd98a" opacity=".25"/><circle cx="1290" cy="560" r="150" fill="#ffe6ae"/>'+dune(800,'#8f3f58',60,f*.25)+dune(880,'#5e2a4c',50,f*.5)+dune(960,'#3a1c3c',26,f*.0)+wave+'<g transform="translate(860,1010) rotate('+(Math.sin(s*1.05)*.5+up*-1.6)+') scale(1.12,'+(1.12*(1+w*.0035))+')">'+sheikh('C',P)+'</g>'+Array.from({length:46},(_,i)=>{const x=((i*397+f*(5+i%5*2.2))%2300)-150,y=240+(i*173)%860+Math.sin(s*2+i)*12;return '<circle cx="'+x+'" cy="'+y+'" r="'+(1.6+i%4)+'" fill="#ffe0a8" opacity="'+(.25+i%3*.18)+'"/>'}).join('')+'</g>'};
}</script></body>`);
for (let f = k; f < N; f += 3) { await p.evaluate(f => window.fr(f), f); await p.screenshot({ path: `${out}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 94 }); } };
await Promise.all([0, 1, 2].map(page)); await b.close(); if (bad) process.exit(1);
