/* Mesin gambar: figur bersendi. Tangan relatif ke bahu (ha/hb) atau absolut (Ha/Hb); kaki absolut (fa/fb). */
const FIG=(()=>{
const D=Math.PI/180,L={th:42,sh:40,ua:27,fa:27,to:50};
const lerp=(a,b,t)=>a+(b-a)*t;
function ik(a,b,l1,l2,s){
  let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.01,m=l1+l2-.2,k=Math.abs(l1-l2)+.2;
  if(d>m||d<k){const q=(d>m?m:k)/d;b=[a[0]+dx*q,a[1]+dy*q];dx*=q;dy*=q;d=d>m?m:k}
  const x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x));
  return{j:[a[0]+dx/d*x+dy/d*h*s,a[1]+dy/d*x-dx/d*h*s],e:b};
}
function solve(p){
  const f=p.f||1,a=(p.a||0)*D,h=p.h,n=[h[0]+L.to*Math.sin(a),h[1]-L.to*Math.cos(a)];
  const b=a+(p.hd||0)*D,hd=[n[0]+19*Math.sin(b),n[1]-19*Math.cos(b)],fr=p.v==='f';
  const px=[Math.cos(a),Math.sin(a)],sw=fr?14:0,hw=fr?8:0;
  const sA=[n[0]+px[0]*sw,n[1]+px[1]*sw+(fr?5:3)],sB=[n[0]-px[0]*sw,n[1]-px[1]*sw+(fr?5:3)];
  const hA=[h[0]+px[0]*hw,h[1]+px[1]*hw],hB=[h[0]-px[0]*hw,h[1]-px[1]*hw];
  const at=(A,r,s)=>A||[s[0]+r[0],s[1]+r[1]];
  const ea=(p.ea??(fr?1:-1))*(fr?1:f),eb=(p.eb??-1)*(fr?1:f),ka=(p.ka??1)*(fr?1:f),kb=(p.kb??(fr?-1:1))*(fr?1:f);
  const ra=ik(sA,at(p.Ha,p.ha||[2,50],sA),L.ua,L.fa,ea),rb=ik(sB,at(p.Hb,p.hb||p.ha||[2,50],sB),L.ua,L.fa,eb);
  const la=ik(hA,p.fa,L.th,L.sh,ka),lb=ik(hB,p.fb||p.fa,L.th,L.sh,kb);
  const toe=(e,t,s)=>[e[0]+13*Math.cos(t*D)*s,e[1]+13*Math.sin(t*D)];
  return{h,n,hd,sA,sB,hA,hB,eA:ra.j,HA:ra.e,eB:rb.j,HB:rb.e,kA:la.j,FA:la.e,kB:lb.j,FB:lb.e,
    tA:toe(la.e,p.ta??(fr?35:12),fr?.6:f),tB:toe(lb.e,p.tb??p.ta??(fr?35:12),fr?-.6:f),fr,f,p};
}
const P=q=>q.map(v=>v.toFixed(1)).join(' ');
const ln=(a,b,w,c,x='')=>`<path d="M${P(a)}L${P(b)}" stroke="${c}" stroke-width="${w}" ${x}/>`;
const li=(a,b,c,w,col)=>`<path d="M${P(a)}L${P(b)}L${P(c)}" stroke="${col}" stroke-width="${w}"/>`;
const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const off=(a,b,o)=>{const x=b[0]-a[0],y=b[1]-a[1],d=Math.hypot(x,y)||1;return[[a[0]+y/d*o,a[1]-x/d*o],[b[0]+y/d*o,b[1]-x/d*o]]};
function hl(s,m){ // otot sasaran
  const o=[],H='var(--hl)',f=s.f,seg=(a,b,t0,t1,w,ofs=0)=>{const[A,B]=off(mix(a,b,t0),mix(a,b,t1),ofs*f);o.push(ln(A,B,w,H))};
  for(const k of m){
    if(k==='glute')s.fr?[s.hA,s.hB].forEach(q=>o.push(`<circle cx="${q[0]}" cy="${q[1]}" r="8" fill="${H}"/>`)):(()=>{const[A]=off(s.hA,s.n,-6*f);o.push(`<circle cx="${A[0]}" cy="${A[1]}" r="8.5" fill="${H}"/>`)})();
    if(k==='quad'){seg(s.hA,s.kA,.22,.85,6,s.fr?0:3.5);if(s.fr)seg(s.hB,s.kB,.22,.85,6)}
    if(k==='ham')seg(s.hA,s.kA,.25,.9,6,-3.5);
    if(k==='add'){seg(s.hA,s.kA,.15,.7,5,s.fr?-3:0);if(s.fr)seg(s.hB,s.kB,.15,.7,5,3)}
    if(k==='abd'){[s.hA,s.hB].forEach((q,i)=>o.push(`<circle cx="${q[0]+(i?-4:4)}" cy="${q[1]-3}" r="6" fill="${H}"/>`))}
    if(k==='calf')seg(s.kA,s.FA,.12,.6,6,-2);
    if(k==='abs')seg(s.h,s.n,.15,.6,8,s.fr?0:5);
    if(k==='back')s.fr?(o.push(ln(mix(s.sA,s.hA,.15),mix(s.sA,s.hA,.6),7,H)),o.push(ln(mix(s.sB,s.hB,.15),mix(s.sB,s.hB,.6),7,H))):seg(s.h,s.n,.35,.9,8,-5);
    if(k==='chest')s.fr?seg(s.sB,s.sA,.2,.8,8,-6):seg(s.h,s.n,.66,.9,9,5);
    if(k==='delt'){o.push(`<circle cx="${s.sA[0]}" cy="${s.sA[1]}" r="6.5" fill="${H}"/>`);if(s.fr)o.push(`<circle cx="${s.sB[0]}" cy="${s.sB[1]}" r="6.5" fill="${H}"/>`)}
    if(k==='bi')seg(s.sA,s.eA,.25,.85,5,2);
    if(k==='tri')seg(s.sA,s.eA,.25,.85,5,-2);
  }
  return o.join('');
}
function body(s){
  const p=s.p,N=p.o?'var(--op)':'var(--fig)',F=p.o?'var(--op2)':s.fr?N:'var(--fig2)',o=[];
  o.push(li(s.sB,s.eB,s.HB,8.5,F),li(s.hB,s.kB,s.FB,12,F),ln(s.FB,s.tB,8,F));
  if(s.fr)o.push(`<path d="M${P(s.sA)}L${P(s.sB)}L${P(s.hB)}L${P(s.hA)}Z" fill="${N}" stroke="${N}" stroke-width="10"/>`);
  else o.push(ln(s.h,mix(s.h,s.n,.95),17,N),ln(mix(s.h,s.n,.55),mix(s.h,s.n,.93),21,N));
  o.push(ln(s.n,mix(s.n,s.hd,.6),8,N),`<circle cx="${s.hd[0]}" cy="${s.hd[1]}" r="10.5" fill="${N}"/>`);
  if(p.w)o.push(ln(mix(s.n,s.hd,.1),mix(s.n,s.hd,.7),15,'var(--veil)'),`<circle cx="${s.hd[0]}" cy="${s.hd[1]}" r="12" fill="var(--veil)"/>`,s.fr?(p.back?'':`<ellipse cx="${s.hd[0]}" cy="${s.hd[1]+.5}" rx="6.5" ry="8" fill="${N}"/>`):`<path d="M${s.hd[0]} ${s.hd[1]}" /><circle cx="${s.hd[0]+5*Math.cos(((p.a||0)+(p.hd||0))*D)*s.f}" cy="${s.hd[1]+5*Math.sin(((p.a||0)+(p.hd||0))*D)*s.f}" r="7" fill="${N}"/>`);
  if(p.gl){o.push(`<circle cx="${s.HB[0]}" cy="${s.HB[1]}" r="7.5" fill="var(--hl)" opacity=".75"/>`)}
  o.push(li(s.hA,s.kA,s.FA,13,N),ln(s.FA,s.tA,8,N));
  if(p.m)o.push(hl(s,p.m));
  o.push(li(s.sA,s.eA,s.HA,8.5,N));
  if(!s.fr)o.push(`<path d="M${P(s.sA)}L${P(s.eA)}L${P(s.HA)}" stroke="var(--stage)" stroke-width="1.2" opacity=".55" transform="translate(${-4.6*s.f} 0)"/>`);
  if(p.m&&p.m.some(k=>k==='bi'||k==='tri'))o.push(hl(s,p.m.filter(k=>k==='bi'||k==='tri')));
  if(p.gl)o.push(`<circle cx="${s.HA[0]}" cy="${s.HA[1]}" r="8" fill="var(--hl)"/>`);
  return o.join('');
}
const pt=(v,S)=>{if(Array.isArray(v))return v;const[i,k,dx=0,dy=0]=v.split(/[.,]/);return[S[i][k][0]+ +dx,S[i][k][1]+ +dy]};
function prop(g,S){
  const C='var(--prop)',q=g[0];
  if(q==='rect')return`<rect x="${g[1]}" y="${g[2]}" width="${g[3]}" height="${g[4]}" rx="${g[5]??3}" fill="${g[6]||C}"/>`;
  if(q==='plate'){const c=pt(g[1],S),r=g[2]||15;return`<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${C}"/><circle cx="${c[0]}" cy="${c[1]}" r="${r*.62}" fill="none" stroke="var(--stage)" stroke-width="1.5"/><circle cx="${c[0]}" cy="${c[1]}" r="2.5" fill="var(--stage)"/>`}
  if(q==='db'){const c=pt(g[1],S),v=g[2];return`<g transform="translate(${P(c)}) rotate(${v||0})"><rect x="-9" y="-2" width="18" height="4" fill="${C}"/><rect x="-11" y="-6" width="6" height="12" rx="1.5" fill="${C}"/><rect x="5" y="-6" width="6" height="12" rx="1.5" fill="${C}"/></g>`}
  if(q==='bar'){const a=pt(g[1],S),b=pt(g[2],S);const e=g[3]||0;return ln([a[0]+e,a[1]],[b[0]-e,b[1]],4,C)+(e?`<rect x="${a[0]+e-3}" y="${a[1]-13}" width="6" height="26" rx="2" fill="${C}"/><rect x="${b[0]-e-3}" y="${b[1]-13}" width="6" height="26" rx="2" fill="${C}"/>`:'')}
  if(q==='line')return ln(pt(g[1],S),pt(g[2],S),g[3]||2,g[4]||C);
  if(q==='circ'){const c=pt(g[1],S);return`<circle cx="${c[0]}" cy="${c[1]}" r="${g[2]}" fill="${g[3]||C}"/>`}
  if(q==='arr'){const a=pt(g[1],S),b=pt(g[2],S),k=g[3]||0,m=[(a[0]+b[0])/2+(b[1]-a[1])*k,(a[1]+b[1])/2-(b[0]-a[0])*k],t=Math.atan2(b[1]-m[1],b[0]-m[0])/D;return`<path d="M${P(a)}Q${P(m)} ${P(b)}" stroke="var(--ar)" stroke-width="3.2" stroke-dasharray="1 6"/><path d="M-7 -6L1 0L-7 6" transform="translate(${P(b)}) rotate(${t})" stroke="var(--ar)" stroke-width="3.6"/>`}
  if(q==='txt'){const c=pt(g[1],S);return`<text x="${c[0]}" y="${c[1]}" text-anchor="${g[3]||'middle'}" font-size="11" font-weight="700" fill="var(--fig)">${g[2]}</text>`}
  if(q==='gun'){const c=pt(g[1],S),q0=S[0],r=Math.atan2(q0.HA[1]-q0.sA[1],q0.HA[0]-q0.sA[0])/D+7;return`<g transform="translate(${P(c)}) rotate(${r})"><path d="M-3 -7H17V-1H4V7H-3Z" fill="${C}"/></g>`}
  if(q==='rifle'){const c=pt(g[1],S),r=g[2]||0;return`<g transform="translate(${P(c)}) rotate(${r})"><path d="M-4 -4L18 -5H34V-8H46V-5H78V-1H34L20 2L17 11H12L13 2L-4 8Z" fill="${C}"/></g>`}
  if(q==='drone'){const c=pt(g[1],S);return`<g transform="translate(${P(c)})"><path d="M-22 -4H22M-22 -4V-8M22 -4V-8M-32 -9H-12M12 -9H32" stroke="${C}" stroke-width="3"/><rect x="-9" y="-7" width="18" height="10" rx="4" fill="${C}"/><circle cx="0" cy="6" r="3.5" fill="var(--hl)"/></g>`}
  if(q==='clip'){const c=pt(g[1],S);return`<g transform="translate(${P(c)}) rotate(${g[2]||0})"><rect x="-10" y="-4" width="22" height="8" rx="3" fill="${C}"/><rect x="12" y="-5" width="4" height="10" fill="var(--hl)"/></g>`}
  if(q==='ang'){const c=pt(g[1],S);return`<path d="M${c[0]-9} ${c[1]}A9 9 0 1 1 ${c[0]} ${c[1]+9}" stroke="var(--ar)" stroke-width="2.5"/>`}
  return'';
}
function draw(F,fr){ // fr: satu bingkai {p:[aktor]}
  const S=fr.map(solve),z=g=>g.map(x=>prop(x,S)).join('');
  const gy=F.g===0?'':`<rect x="-900" y="178" width="2060" height="22" fill="var(--floor)"/>`;
  return gy+z(F.bg||[])+S.map(body).join('')+z(F.fg||[]);
}
function tween(A,B,t){
  return A.map((a,i)=>{const b=B[i],r={...a};
    for(const k in b){const u=a[k],v=b[k];
      if(typeof v==='number'&&typeof u==='number'&&!['f','ka','kb','ea','eb'].includes(k))r[k]=lerp(u,v,t);
      else if(typeof v==='number'&&u===undefined&&!['f','ka','kb','ea','eb','w','o','back','gl'].includes(k))r[k]=t<.5?undefined:v;
      else if(Array.isArray(v)&&typeof v[0]==='number'&&Array.isArray(u))r[k]=[lerp(u[0],v[0],t),lerp(u[1],v[1],t)];}
    for(const s of['ka','kb','ea','eb'])if(a[s]!==b[s]&&t>.5)r[s]=b[s];
    // tangan absolut <-> relatif
    for(const s of['a','b'])if(!!a['H'+s]!==!!b['H'+s]){const sa=solve(a)['H'+s.toUpperCase()],sb=solve(b)['H'+s.toUpperCase()];r['H'+s]=[lerp(sa[0],sb[0],t),lerp(sa[1],sb[1],t)]}
    return r});
}
// lengkapi bingkai: bingkai berikutnya mewarisi bingkai pertama
function norm(F){if(F._n)return F;F.fr=F.fr.map(x=>({c:x.c,p:Array.isArray(x.p)?x.p:[x.p]}));const b=F.fr[0].p;
  F.fr=F.fr.map(x=>({c:x.c,p:b.map((q,i)=>{const n=x.p[i]||{},r={...q,...n};for(const s of['a','b']){if(n['h'+s]&&!n['H'+s])delete r['H'+s]}return r})}));F._n=1;return F}
const svg=(F,i,cls='')=>`<svg class="fg ${cls}" viewBox="${F.vb||'0 0 260 200'}" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${F.fr[i].c||''}">${draw(F,F.fr[i].p)}</svg>`;
return{norm,svg,draw,tween,solve};
})();
