/* Suara: drum, metronom, tangga nada, bel */
const AU=(()=>{
let c,nb,timer=null,stopFn=null;
const ctx=()=>{if(!c){c=new (window.AudioContext||window.webkitAudioContext)();nb=c.createBuffer(1,c.sampleRate,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(c.state!=='running')c.resume();return c};
const env=(t,v,d)=>{const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);g.connect(c.destination);return g};
const osc=(t,f,f2,v,d,ty='sine')=>{const o=c.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.7);o.connect(env(t,v,d));o.start(t);o.stop(t+d+.02)};
const noise=(t,hp,v,d)=>{const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=nb;f.type='highpass';f.frequency.value=hp;s.connect(f);f.connect(env(t,v,d));s.start(t,Math.random()*.4);s.stop(t+d+.02)};
const hit=(k,ch,t)=>{const v=ch==='.'?.22:ch==='X'?1.15:.85;
 if(k==='BD')osc(t,130,42,v,.32);if(k==='SN'){noise(t,1300,.55*v,.17);osc(t,210,140,.4*v,.11,'triangle')}
 if(k==='HH')noise(t,7500,.26*v,ch==='o'?.32:.05);if(k==='CR')noise(t,4200,.42*v,1.1);
 if(k==='T1')osc(t,230,150,.7*v,.26);if(k==='T2')osc(t,175,110,.7*v,.3);if(k==='FT')osc(t,120,72,.85*v,.38)};
function stop(){if(timer)clearInterval(timer);timer=null;const f=stopFn;stopFn=null;if(f)f()}
function loop(n,dur,play,tick,done){ // n langkah, dur() detik per langkah
 stop();ctx();let i=0,t=c.currentTime+.08;stopFn=done;
 timer=setInterval(()=>{while(t<c.currentTime+.14){const k=i%n;play(k,t);const w=t-c.currentTime;setTimeout(()=>timer&&tick&&tick(k),Math.max(0,w*1000));t+=dur();i++}},25)}
const bell=(n=1)=>{ctx();for(let i=0;i<n;i++){const t=c.currentTime+i*.32;osc(t,880,0,.5,.9,'triangle');osc(t,1320,0,.25,.7)}};
const beep=()=>{ctx();osc(c.currentTime,660,0,.35,.12,'square')};
const notes=(base,seq,done)=>{stop();ctx();const t0=c.currentTime+.08,d=.52;seq.forEach((s,i)=>{const f=base*2**(s/12);osc(t0+i*d,f,0,.4,.6,'triangle');osc(t0+i*d,f*2,0,.1,.4)});const x=setTimeout(()=>{stopFn=null;done()},(seq.length*d+.3)*1000);stopFn=()=>{clearTimeout(x);done()}};
return{ctx,loop,stop,hit,bell,beep,notes,click:(t,a)=>osc(t,a?1500:1000,0,.4,.05,'square')};
})();
