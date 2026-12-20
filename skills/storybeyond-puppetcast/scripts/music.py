# Original score made in code (free to use): Hijaz-mode plucked oud, drone and frame drum. -> music/score.wav
import numpy as np, wave, sys
SR=48000; D=61.5; n=int(D*SR); rng=np.random.default_rng(7)
out=np.zeros((n,2))
def pluck(freq, dur, amp, bright=0.5):
    N=int(SR/freq); buf=rng.uniform(-1,1,N); m=int(dur*SR); y=np.zeros(m)
    for i in range(m):
        y[i]=buf[i%N]; buf[i%N]=0.5*(buf[i%N]+buf[(i+1)%N])*(0.996+0.003*bright)
    return y*amp*np.exp(-np.arange(m)/SR*1.2)
def add(x,t,pan=0.0):
    a=int(t*SR); b=min(n,a+len(x)); out[a:b,0]+=x[:b-a]*(1-pan); out[a:b,1]+=x[:b-a]*(1+pan)
D4=293.66; hijaz=[0,1,4,5,7,8,10,12]  # D Eb F# G A Bb C D
f=lambda st: D4*2**(st/12)
bpm=92; beat=60/bpm
# drone
t=np.arange(n)/SR
sw=0.5+0.5*np.sin(2*np.pi*t/9)
dr=(np.sin(2*np.pi*73.4*t)+0.5*np.sin(2*np.pi*110.0*t)+0.25*np.sin(2*np.pi*146.8*t))*0.08*(0.7+0.3*sw)
mood=np.interp(t,[0,24,26.5,45,48,61.5],[1,1,0.55,0.75,1.15,1])
out[:,0]+=dr*mood; out[:,1]+=dr*mood
# drum: dum-tek pattern (maqsum)
def drum(lo, amp):
    m=int(0.35*SR); tt=np.arange(m)/SR
    if lo: y=np.sin(2*np.pi*(70+60*np.exp(-tt*30))*tt)*np.exp(-tt*9)
    else: y=rng.standard_normal(m)*np.exp(-tt*40)*0.5+np.sin(2*np.pi*420*tt)*np.exp(-tt*30)*0.4
    return y*amp
pat=[(0,1),(1,0),(1.5,0),(2,1),(3,0)]
b=0.0
while b*beat<D-1:
    tb=b*beat
    quiet = 24.0<tb<27.0
    for off,lo in pat:
        if not quiet: add(drum(lo,0.35 if lo else 0.22),tb+off*beat,0.1 if lo else -0.2)
    b+=4
# melody phrases
mel=[0,1,4,5,4,1,0,-2, 7,5,4,5,4,1,0,0, 0,4,5,7,8,7,5,4, 5,4,1,0,1,0,-2,0]
i=0; tb=0.6
while tb<D-2:
    if not (24.2<tb<26.8):
        st=mel[i%len(mel)]; oct=12 if (i//16)%3==2 else 0
        add(pluck(f(st+oct)/2*2, 1.6, 0.28), tb, 0.25)
        if i%4==0: add(pluck(f(st-12), 2.2, 0.18), tb, -0.3)
    tb+= beat*(1 if i%8 not in (3,7) else 2)/1; i+=1
fade=np.ones(n); fade[:SR]=np.linspace(0,1,SR); fade[-int(2.5*SR):]=np.linspace(1,0,int(2.5*SR))
out*=fade[:,None]; out/=np.abs(out).max()*1.12
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((out*32767).astype('<i2').tobytes()); w.close(); print('ok')
