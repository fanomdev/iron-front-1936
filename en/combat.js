// Türkçe kaynaktan üretilir: en/yap.mjs
// ---- Saatlik muharebe ve hareket (HOI4 kuralları) ----
// Her saat: saldırı/10 vuruş yapılır; savunma/10 kadar vuruş %10, fazlası %40 isabet eder.
const night=()=>{const m=(G.day%365.25)/30.4,w=Math.cos((m-.2)/12*2*Math.PI),h=G.h;return h<5+1.7*w||h>=20-2.2*w};
const kis=()=>{const m=(G.day%365.25)/30.4;return m<2.7||m>10.6};
const deep=d=>LAT[d.p]>48&&LON[d.p]>29.3+.28*(LAT[d.p]-48)&&G.P[PS[d.p]].o=='SOV'&&!ally(d.o,'SOV');
const fortOf=(p,o)=>{const P=G.P[PS[p]];return P.ft&&(P.c==o||ally(P.c,o))?P.ft:0};
let mA=0,mD=0;// son hesaplanan saldırı ve savunma/yarma toplamları
// d birliğinin e bölgesindeki muharebede çarpanları. att: saldıran mı, dirs: saldırı yönü sayısı, out: arayüz için döküm
function modS(d,e,att,dirs,out){const c=G.C[d.o],t=PT[e],T=TER[t],u=UA[d.t][t]||[0,0];let A=0,D=0;const p=(n,a,b)=>{if(!a&&!b)return;A+=a;D+=b;if(out)out.push([n,a,b])};
 const tk=d.t=='tank'||d.t=='mot',m=c.m;const hb=hbias(d,e,att);if(hb)p("Historical course",hb,hb*.6);const J=IDM[c.id];p(`${IDE[c.id]} regime`,J.atk||0,att?0:J.def||0);const Q=(tk?c.q.tank*.75+.25:c.q.inf)-1;p("Weapon quality",Q,Q*(tk?.9:1));p("Research and focuses",(m.atk||0)+(tk?m.tank||0:m.iatk||0),att?(tk?m.tank||0:m.iatk||0):(m.def||0)+(tk?m.tank||0:m.idef||0));skillS(c,e,att,p,T,t);const kS=1-.3*lvl(c,'kis'),iS=1-.2*lvl(c,'ikm'),nS=1-.2*lvl(c,'neh');
 if(att){p(T[0],T[1],T[1]);if(u[0])p(`${DT[d.t].n} terrain fit`,u[0],u[0]);p("Planning",d.pl||0,0);
  if(!AD[d.p].includes(e)){const k=seaK(d.p,e);p(k?"Strait crossing":"Naval landing",(k?-.35:-.5)*nS,(k?-.35:-.5)*nS)}else{const z=RVM.get(d.p*NP+e);if(z)p(z==2?"Major river crossing":"River crossing",(z==2?-.6:-.3)*nS,(z==2?-.6:-.3)*nS)}
  const O=at[e].find(x=>atWar(x.o,d.o)),f=O?fortOf(e,O.o):0;if(f){const l=Math.max(1,f-(dirs-1));p(`Fortification ${l}`,-.15*l,0)}
  if(!d.sp)p("Out of supply",-.25*iS,-.65*iS);if(LAT[e]>48&&LON[e]>25.2+.18*(LAT[e]-48)&&d.o!='SOV'&&d.o!='FIN'){if(kis())p("Russian winter",-.45*kS,-.25*kS);if(LON[e]>33+.38*(LAT[e]-48)&&G.P[PS[e]].o=='SOV')p("Overstretched supply line",-.35*iS,-.25*iS)}
 if(d.o=='JAP'&&d.o!=G.me&&LAT[e]>20&&LON[e]>95&&LON[e]<111+(LAT[e]>36?-2:0)&&LAT[e]<43)p("Overstretched supply line",-.4*iS,-.25*iS)
 }else{if(u[1])p(`${DT[d.t].n} terrain fit`,0,u[1]);if(d.dg>=1)p(`Dug in ${Math.floor(d.dg)}`,.02*Math.floor(d.dg),.02*Math.floor(d.dg));if(!d.sp)p("Out of supply",-.35*iS,-.15*iS);let h=0;for(const q of AD[e])if(!hostile(d.o,q)){h=1;break}if(!h&&AD[e].length>1)p("Encirclement",0,-.3)}
 if(c.az&&c.war){const z=SZN[PS[e]],s=c.az[z];if(s)p("Air superiority",s*.16,s*.13);if(c.gz[z]>.02)p("Close air support",c.gz[z]*.12,c.gz[z]*.07);if(c.lz[z]>.02)p("Air attacks on supply",-.07*c.lz[z],-.07*c.lz[z]);if(c.sbz&&PSZ[e]>=0&&c.sbz[PSZ[e]]>.01)p("Naval gunfire",c.sbz[PSZ[e]],c.sbz[PSZ[e]]*.6)}
 if(c.tA||c.tD){const O=at[e].find(x=>atWar(x.o,d.o)),me_=d.o==G.me,k=me_?0:(O?O.o:pc(e))==G.me?.5:1;if(k)p("Course of the war",(c.tA||0)*k,(c.tD||0)*k)}
 if(night())p("Night",-.5*(1-.17*lvl(c,'gec')),0);mA=A;mD=D;return 1}
const modQ=(d,e,att,dirs)=>{const t=G.day*24+G.h;if(d._ce==e&&d._ca==att&&d._cd==dirs&&t-d._ct<4&&t>=d._ct){mA=d._mA;mD=d._mD;return}modS(d,e,att,dirs);d._ce=e;d._ca=att;d._cd=dirs;d._ct=t;d._mA=mA;d._mD=mD};
const strS=d=>Math.ceil(d.s*10)/10,dirsOf=A=>{const s=[];for(const d of A)if(!s.includes(d.p))s.push(d.p);return s.length};
const antiT=c=>c.tk.tns2?1:0;
// bir tarafın diğerine saatlik beklenen isabeti
function side(U,V,e,att,dirs,ta,td,over){// U vurur, V korunur
 let S=0,arm=0;for(const d of U){modQ(d,e,att,dirs);const v=DT[d.t].sa*strS(d)*Math.max(.1,1+mA+(att?ta[1]+td[1]:td[2]))*over;d._a=v;S+=v;if(d.t=='tank'&&!antiT(G.C[V[0].o]))arm+=v}
 let lo=V[0];for(const d of V)if(d.g<lo.g)lo=d;const n=V.length,die=2.5+(S?arm/S:0);for(const d of V){modQ(d,e,!att,dirs);const D=(att?DT[d.t].df:DT[d.t].br)*strS(d)*Math.max(.1,1+mD)/10,a=(S*.65/n+(d==lo?S*.35:0))/10;let h=Math.min(a,D)*.1+Math.max(0,a-D)*.4;if(d.t=='tank'&&!antiT(G.C[U[0].o]))h*=.55;d._o=h*die*.053;d._h=h*1.5*.06}return S}
const NT=['',0,0];
// muharebe tahmini: savunanın dayanma süresi / saldıranın dayanma süresi (1 üstü saldıran lehine)
function odds(A,e){const V=at[e].filter(x=>atWar(x.o,A[0].o));if(!V.length)return 9;const n=dirsOf(A),T=TER[PT[e]],W=T[3]+T[4]*(n-1);const fill=L=>{let w=0;const r=[];for(const d of L){if(w>=W)break;r.push(d);w+=DT[d.t].w}return r};const a=fill(A),v=fill(V);side(a,v,e,1,n,NT,NT,1);let ol=0,og=0;for(const d of v)ol+=d._o;for(const d of V)og+=Math.max(1,d.g);side(v,a,e,0,n,NT,NT,1);let al=0,ag=0;for(const d of a)al+=d._o;for(const d of A)ag+=Math.max(1,d.g);return(ag/(al+.001))/(og/(ol+.001))}
let BT={};const pickT=k=>{const L=TAC[k];return L[Math.floor(rnd()*L.length)]};
const credit=(t,x,v)=>{if(!G.wp)G.wp={};const o=G.wp[t]||(G.wp[t]={});o[x]=(o[x]||0)+v};
function combat(){const B=new Map();for(const d of G.D){d.f=0;if(d.path.length){const e=d.path[0];if(hostile(d.o,e)&&at[e].length&&at[e].some(x=>atWar(d.o,x.o))){if(d.tir){d.path=[];d.r=0;continue}const l=B.get(e);l?l.push(d):B.set(e,[d])}}}
 for(const e in BT)if(!B.has(+e))delete BT[e];
 for(const[e,A0]of B){const own=pc(e),A=A0.filter(d=>d.g>0),V=at[e].filter(x=>x.g>0&&A0.some(a=>atWar(a.o,x.o)));if(!A.length)continue;let b=BT[e];const nw=!b;if(nw)b=BT[e]={h0:G.day*24+G.h,la:[],ld:[],tn:0,r:1};b.a=A[0].o;b.d=(V[0]||{o:own}).o;
  const n=dirsOf(A),T=TER[PT[e]],W=T[3]+T[4]*(n-1);b.W=W;b.n=n;b.A=A;b.V=V;
  const fill=(L,U)=>{L=L.filter(d=>U.includes(d));let w=0;for(const d of L)w+=DT[d.t].w;for(const d of U){if(w>=W)break;if(L.includes(d))continue;const x=DT[d.t].w;if(w+x>W*1.33&&w)continue;if(!nw&&w>W*.4&&rnd()>.035)continue;L.push(d);w+=x}return[L,w]};
  let wa,wd;[b.la,wa]=fill(b.la,A);[b.ld,wd]=fill(b.ld,V);b.wa=wa;b.wd=wd;for(const d of A){d.f=1;d.dg=0}for(const d of V)d.f=1;
  if(!b.ld.length){for(const d of at[e].filter(x=>A0.some(a=>atWar(a.o,x.o))))retreat(d,b.a);continue}if(!b.la.length)continue;
  if(b.tn--<=0){b.tn=12;b.ta=pickT('a');b.td=pickT('d')}
  const oa=1-Math.min(.33,Math.max(0,(wa-W)/W)),od=1-Math.min(.33,Math.max(0,(wd-W)/W));const k=.7+rnd()*.6,k2=.7+rnd()*.6;
  const Sa=side(b.la,b.ld,e,1,n,b.ta,b.td,oa);let ol=0;const hd=[];for(const d of b.ld){ol+=d._o;hd.push([d._o,d._h])}const wt=b.la.map(d=>d._a/(Sa||1));
  side(b.ld,b.la,e,0,n,b.ta,b.td,od);let al=0,og=0,ag=0,inf=0,suf=0;for(const d of b.la){al+=d._o;d.g-=d._o*k2;suf+=hurt(d,d._h*k2/DT[d.t].hp);if(d.pl)d.pl=Math.max(0,d.pl-.0025)}b.ld.forEach((d,i)=>{d.g-=hd[i][0]*k;inf+=hurt(d,hd[i][1]*k/DT[d.t].hp)});
  for(const d of A)ag+=Math.max(0,d.g);for(const d of V)og+=Math.max(0,d.g);const q=(ag/(al+.001))/((og||.1)/(ol+.001));b.r=nw?q:b.r*.8+q*.2;
  // savaşa katkı
  b.la.forEach((d,i)=>credit(d.o,b.d,inf*wt[i]+suf*.3/b.la.length));for(const d of b.ld)credit(d.o,b.a,(suf+inf*.3)/b.ld.length);
  for(const d of b.la)if(d.g<=.5){d.g=Math.max(0,d.g);d.path=[];d.r=0;d.tir=1}
  for(const d of b.ld)if(d.g<=0||d.s<.12)retreat(d,b.a)}
 if(G.D.some(d=>d.x)){G.D=G.D.filter(d=>!d.x);reidx()}}
function hurt(d,x){x=Math.min(x,d.s);d.s-=x;const c=G.C[d.o],m=DT[d.t].mp*x*.7;c.lost+=m;c.cas=(c.cas||0)+m;return m}
function retreat(d,by){d.g=Math.max(d.g,1);const en=q=>{let k=0;for(const v of AD[q])if(hostile(d.o,v))k++;return k};const free=q=>friendly(d.o,q)&&!at[q].some(x=>atWar(x.o,d.o));const c=AD[d.p].filter(free);if(!c.length&&d.s>.3)SE[d.p].forEach((q,i)=>{if(free(q)&&seaOK(G.C[d.o],q,SB[d.p][i],SZ[d.p][i]))c.push(q)});
 // ikmali olan birlik gedikten sıyrılabilir
 if(!c.length&&d.sp&&d.s>.4){let q=[d.p],s=new Set(q);for(let k=0;k<5&&!c.length;k++){const n=[];for(const u of q)for(const v of AD[u])if(!s.has(v)){s.add(v);n.push(v);if(free(v))c.push(v)}q=n}if(c.length)d.s-=.2}
 at[d.p]=at[d.p].filter(x=>x!=d);if(!c.length||d.s<.12){d.x=1;G.C[d.o].used-=DT[d.t].mp;G.C[d.o].lost+=DT[d.t].mp*d.s*.8;credit(by,d.o,DT[d.t].mp*d.s);if(d.o==G.me)log(`${DT[d.t].n} division was destroyed at ${pn(d.p)}`,2,d.p);return}
 c.sort((a,b)=>en(a)-en(b));let q=c[0];if(en(q)){const c2=AD[q].filter(v=>v!=d.p&&free(v)).sort((a,b)=>en(a)-en(b));if(c2.length&&en(c2[0])<en(q))q=c2[0]}d.p=q;at[q].push(d);d.path=[];d.r=0;d.dg=0;d.pl=0;d.g=3;d.s=Math.max(.1,d.s-.02);d.man=0;d.tir=1}
// hız: km/sa, arazi, nehir, org ve sevk durumuna göre
function kmh(d,e){const c=G.C[d.o],D=DT[d.t],T=TER[PT[e]],foe=hostile(d.o,e),sea=isSea(d.p,e),rail=d.path.length>6&&!foe&&!sea&&friendly(d.o,d.p);let v=D.v*(1+(c.m.spd||0))*(.2+.8*Math.min(1,d.g/D.o*2.2));if(rail)return v*(D.v>3?2:4);const z=RVM.get(d.p*NP+e);v/=d.t=='mtn'?1+(T[2]-1)*.5:T[2];if(z)v*=z==2?.5:.75;if(sea)v*=.8;if(foe)v*=.85;if(c.az&&c.war){const s=c.az[SZN[PS[e]]];if(s<0)v*=1+s*.25}return v}
let MOd=-1,MOg=null;const MO={};
function moves(){let ch=0;if(MOd!=G.day||MOg!=G||!G.h){MOd=G.day;MOg=G;for(const t of TL){const c=G.C[t],o=MO[t]=MO[t]||{};for(const k in DT)o[k]=maxOrg(c,k)}}const h4=G.h&3;for(const d of G.D){if(d.f)continue;const id=!d.path.length;if(id&&(d.i&3)!=h4)continue;const lz=!id&&d.path.length>2&&(d.i&1)!=(G.h&1);if(lz&&REL[TI[d.o]*RS+G.ct[d.path[0]]]==1)continue;const x2=!id&&d.path.length>2&&REL[TI[d.o]*RS+G.ct[d.path[0]]]==1?2:1;const mo=MO[d.o][d.t];if(!d.path.length&&d.dg>=10&&(d.t!='mtn'||TER[PT[d.p]][7]==1)&&!d.tir&&d.g>=mo*TER[PT[d.p]][7]&&d.g<=mo*(d.t=='mtn'?1:TER[PT[d.p]][7])+.01){d.r=0;continue}const c=G.C[d.o],T=TER[PT[d.p]],D=DT[d.t],hard=d.t=='mtn'?.4:1;
  // dağ, bataklık ve çölde organizasyon tavanı düşer
  const cap=mo*(1-(1-T[7])*hard);const rec=(c.lz&&c.war?1-.2*c.lz[SZN[PS[d.p]]]:1)*D.rec*(d.sp?(deep(d)?.4:1):0)*(d.g<mo*.25?1.4:d.g>mo*.8?.6:1)*(id?4:1);
  if(!d.path.length){d.r=0;if(d.dg<10+(c.m.dig||0))d.dg+=.18;if(d.g<cap)d.g=Math.min(cap,d.g+rec);else if(d.g>cap)d.g=Math.max(cap,d.g-.48)}
  else{const e=d.path[0];if(!canGo(d.o,e)){d.path=[];d.r=0;continue}const foe=hostile(d.o,e);if(foe&&at[e].length&&at[e].some(x=>atWar(d.o,x.o)))continue;const sea=isSea(d.p,e);if(sea&&!seaOK(c,e,seaK(d.p,e),SZ[d.p][SE[d.p].indexOf(e)])){d.path=[];continue}
   d.dg=0;const rail=d.path.length>6&&!foe&&!sea;d.r+=x2*kmh(d,e)/dist(d.p,e);
   if(rail){if(d.g<cap)d.g=Math.min(cap,d.g+x2*rec*.5)}else{const E=TER[PT[e]];d.g=clamp(d.g+x2*(rec*.6-.2*(1+((T[6]+E[6])/2-1)*hard)),Math.min(d.g,2),mo);const a=(T[5]+E[5])/2*hard;if(a)d.s-=x2*a*.0003}
   while(d.r>=1&&d.path.length){const e=d.path[0];if(!canGo(d.o,e)||(hostile(d.o,e)&&at[e].some(x=>atWar(d.o,x.o)))){d.r=0;break}const foe=hostile(d.o,e);at[d.p].splice(at[d.p].indexOf(d),1);d.p=e;at[e].push(d);d.path.shift();d.r=foe||d.path.length<5?0:d.r-1;if(foe){take(e,d.o);ch=1}}}
  if(d.tir&&d.g>mo*.3)d.tir=0}
 if(ch)hook.map&&hook.map()}
// günlük: takviye, planlama, açlık
function daily(){let x=0;for(const d of G.D){const c=G.C[d.o];if(d.sp){if(d.s<1&&!d.f){const D=DT[d.t],k=Math.min(.012,1-d.s);let ok=mpFree(c)>1;for(const q in D.need)if(c.st[q]<D.need[q]*k)ok=0;if(ok){for(const q in D.need)c.st[q]-=D.need[q]*k*.7;d.s+=k}}}else{d.s-=.004;d.g=Math.max(0,d.g-2);if(d.s<.15){d.x=x=1;c.used-=DT[d.t].mp;c.lost+=2}}
  if(c.war&&!d.path.length&&!d.f&&(d.pl||0)<.3&&AD[d.p].some(q=>hostile(d.o,q)))d.pl=Math.min(.3,(d.pl||0)+.02);if(d.s<.05){d.x=x=1;c.used-=DT[d.t].mp}}
 if(x){G.D=G.D.filter(d=>!d.x);reidx()}}
// varış tahmini (saat)
function eta(d){let h=0,a=d.p;const D=DT[d.t],rail=d.path.length>6;d.path.forEach((e,i)=>{const T=TER[PT[e]],z=RVM.get(a*NP+e);let v=D.v;if(rail&&d.path.length-i>6)v*=D.v>3?2:4;else{v/=d.t=='mtn'?1+(T[2]-1)*.5:T[2];if(z)v*=z==2?.5:.75}h+=dist(a,e)/v;a=e});return h}
