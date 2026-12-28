// Türkçe kaynaktan üretilir: en/yap.mjs
// ---- Oyun motoru ----
// M: eyaletler (inşaat, sahiplik, zafer puanı). i. eyaletin şehri i. bölgedir. Hareket ve savaş bölge düzeyindedir.
const NP=MAP.X.length,PX=MAP.X.map(v=>v/2),PY=MAP.Y.map(v=>v/2),PT=MAP.T,PS=MAP.S,PK=MAP.K;
const AD=Array.from({length:NP},()=>[]),SE=Array.from({length:NP},()=>[]),SB=Array.from({length:NP},()=>[]);
MAP.A.forEach((l,a)=>l.forEach(b=>{AD[a].push(b);AD[b].push(a)}));MAP.E.forEach(([a,b,k])=>{SE[a].push(b);SB[a].push(k);SE[b].push(a);SB[b].push(k)});
const SZ=SE.map(()=>[]);// deniz bağlantısının geçtiği deniz bölgesi (hava.js doldurur)
const M=MAP.st.map((s,i)=>[s[0],s[1],PX[i],PY[i],PT[i],s[2],s[3],[],s[4]]),N=M.length,PN={};M.forEach((p,i)=>PN[p[0]]=i);
const cellS=(...k)=>{const r=[];M.forEach((m,i)=>k.includes(m[8])&&r.push(i));return r},tkS=l=>l.flatMap(n=>n[0]=='@'?cellS(n.slice(1)):PN[n]==null?[]:[PN[n]]);// hücre: gerçek tarihî sınırla ayrılmış parça
const SP=M.map(()=>[]);PS.forEach((s,p)=>SP[s].push(p));{const h=M.map(()=>new Set());AD.forEach((l,a)=>l.forEach(b=>PS[a]!=PS[b]&&h[PS[a]].add(PS[b])));h.forEach((x,i)=>M[i][7]=[...x])}
// izdüşüm (Miller) ve küre üstünde uzaklık
const _K=MAP.w/360*180/Math.PI,_m0=1.25*Math.asinh(Math.tan(.8*78*Math.PI/180)),LOx=x=>{const l=x*360/MAP.w-169;return l>180?l-360:l},LAy=y=>Math.atan(Math.sinh((_m0-y/_K)/1.25))/.8*180/Math.PI,MX=lo=>((lo<-169?lo+360:lo)+169)*MAP.w/360,MY=la=>(_m0-1.25*Math.asinh(Math.tan(.8*la*Math.PI/180)))*_K;
const LON=PX.map(LOx),LAT=PY.map(LAy),UX=new Float32Array(NP),UY=new Float32Array(NP),UZ=new Float32Array(NP);for(let i=0;i<NP;i++){const a=LON[i]*Math.PI/180,b=LAT[i]*Math.PI/180;UX[i]=Math.cos(b)*Math.cos(a);UY[i]=Math.cos(b)*Math.sin(a);UZ[i]=Math.sin(b)}
const gc=(x,y,z)=>{const c=Math.sqrt(x*x+y*y+z*z);return 6371*c*(1+c*c*.042+c*c*c*c*.012)},dist=(a,b)=>gc(UX[a]-UX[b],UY[a]-UY[b],UZ[a]-UZ[b]);const NE=564;// ilk 564 eyalet Avrupa sahnesi
const sn=i=>DNM[M[i][0]]||(M[i][0].endsWith(')')?M[i][0].replace(/ \(.+/,''):M[i][0]),pn=p=>p<N?sn(p):`near ${sn(PS[p])}`;
const TL=Object.keys(CT),TI={};TL.forEach((t,i)=>TI[t]=i);const RS=128,REL=new Uint8Array(RS*RS);
let G=null,at=Array.from({length:NP},()=>[]),hook={};const pc=p=>TL[G.ct[p]];
const rnd=Math.random,clamp=(v,a,b)=>v<a?a:v>b?b:v;
const add=(o,x)=>{for(const k in x)o[k]=(o[k]||0)+x[k]};
const T0=Date.UTC(1936,0,1),dstr=d=>new Date(T0+d*864e5).toISOString().slice(0,10);
const AY=["January","February","March","April","May","June","July","August","September","October","November","December"];
const dnice=d=>{const x=new Date(T0+d*864e5);return x.getUTCDate()+' '+AY[x.getUTCMonth()]+' '+x.getUTCFullYear()};
const ymn=s=>AY[+s.slice(5)-1]+' '+s.slice(0,4);
const alive=t=>!!(G.C[t]&&!G.C[t].dead);const facOf=t=>G.C[t].fac;const nm=t=>G&&G.C[t]&&G.C[t].nm||CT[t][0];
const ally=(a,b)=>{if(a==b)return true;const A=G.C[a],B=G.C[b];return!!A.fac&&A.fac==B.fac||A.ov==b||B.ov==a};
const _wk=[];TL.forEach((a,i)=>TL.forEach((b,j)=>_wk[i*RS+j]=a<b?a+'|'+b:b+'|'+a));const wk=(a,b)=>_wk[TI[a]*RS+TI[b]];
const atWar=(a,b)=>!!G.W[wk(a,b)];
const foes=t=>Object.keys(CT).filter(x=>x!=t&&atWar(t,x)&&alive(x));
const log=(m,k,p)=>{G.log.unshift({d:G.day,h:G.h,m,k:k||0,p});if(G.log.length>120)G.log.pop();hook.log&&hook.log(m,k,p)};
const mod=(c,k)=>(c.m[k]||0)+(IDM[c.id][k]||0);

// başkent payı küçük tutulan ülkeler
const SML={GUA:1,HON:1,ELS:1,NIC:1,COS:1,PAN:1,HAI:1,DOM:1,BHU:1,NEP:1,YEM:1,OMA:1,LIB:1,TAN:1,TIB:1,PRC:1,MEN:1,ECU:1,PAR:1,BOL:1,SIK:1,MON:1,SHX:1,XSM:1,YUN:1};
let INI=0;
function initG(me,hist){
 G={v:8,hist:hist==null?1:hist,jt:[],day:0,h:12,wp:{},me,C:{},P:[],D:[],W:{},ten:0,log:[],nid:1,ev:{},pact:{},facn:{...FACN},ask:[],inv:{},start:0};
 for(let i=0;i<N;i++){const m=M[i];G.P.push({o:m[1],c:m[1],h:m[1],f:0,m:0,ft:0,v:(m[5]&2)?.3:1+Math.min(6,m[6]/350)})}
 if(G.hist==2)for(let i=0;i<60;i++)G.jt[i]=Math.round(rnd()*150-40);G.ct=new Uint8Array(NP);for(let p=0;p<NP;p++)G.ct[p]=TI[M[PS[p]][1]];
 for(const t in CT){const x=CT[t];const c=G.C[t]={t,id:x[2],fac:x[3],pp:50,stab:t=='FRA'?.5:.65,le:MAJ.includes(t)&&t!='ENG'&&t!='FRA'?1:0,lm:x[2]!='dem'?1:0,pop:x[7],used:0,lost:0,navy:x[8],m:{},tk:{},rs:[],slots:MAJ.includes(t)?3:2,fd:{},foc:null,
  st:{inf:600+x[6]*60,art:20+x[6]*3,tank:x[9]*40,air:x[10]},pr:{inf:4,art:2,tank:MAJ.includes(t)?2:0,air:2,navy:x[8]>15?1:0},ef:.6,bq:[],tq:[],adv:{},wg:{},just:null,cap:PN[x[11]],war:0,mode:'off',auto:t!=me,idx:Object.keys(G.C).length,opi:{},pt:pt0(t),tb:{},path:'h',tem:rnd(),q:{inf:1,tank:1,air:1},md:{inf:'tuf0',tank:'ort0',air:'avc0'}};
  if(t=='ISY'||t=='NAS'){c.dead=1;c.cap=0;continue}if(G.hist!=1&&t!=me){const k0=G.hist==2?.5:1;const Y=[...new Set(FT[t].map(f=>f.y0).filter(y=>y&&y!='h'))];if(Y.length&&rnd()<(MAJ.includes(t)?.1:.14)*k0){c.path=Y[rnd()*Y.length|0];if(IDM[c.path]&&c.path!='tar')c.pa=c.path}}
  if(PN[x[11]]==null)throw t;
  G.P[c.cap].v+=MAJ.includes(t)?14:t in SML?3:8;
  const ps=core(t).sort((a,b)=>G.P[b].v-G.P[a].v);const put=(k,n)=>{let i=0;while(n-->0){G.P[ps[i%Math.min(ps.length,12)]][k]++;i++}};put('f',x[4]);put('m',x[5]);
  let td=x[9];for(let i=0;i<x[6];i++){const ty=td-->0?'tank':(i%9==5?'mtn':'inf');mkDiv(t,ty,c.cap,1)}
  if(MAJ.includes(t))['mak1','tuf1'].forEach(k=>gain(c,k));
 }
 G.C.GER.m.atk=.12;G.C.GER.m.org=.08;G.C.SOV.m.org=-.08;G.C.SOV.m.prod=-.12;G.C.SOV.m.con=-.12;G.C.FRA.m.org=-.18;G.C.FRA.m.prod=-.25;G.C.FRA.m.def=-.1;G.C.ITA.m.org=-.08;dunyaInit();
 warFlags();reidx();
 INI=1;for(const t in G.C)for(let k=0;k<2;k++)staff(G.C[t],'peace');INI=0;
 for(const d of G.D)if(d.path.length){at[d.p].splice(at[d.p].indexOf(d),1);d.p=d.path[d.path.length-1];d.path=[];at[d.p].push(d)}
 reidx();dunyaInit2();return G}
const core=t=>{const r=[];for(let i=0;i<N;i++)if(M[i][1]==t&&!(M[i][5]&2))r.push(i);return r};
function mkDiv(o,t,p,str){const c=G.C[o];const d={i:G.nid++,o,t,p,s:str||1,g:DT[t].o,path:[],r:0,dg:0,sp:1,pl:0,f:0,man:0,iv:0,tir:0,x:0,_a:0,_o:0,_h:0,_ce:-1,_ca:0,_cd:0,_ct:-99,_mA:0,_mD:0};G.D.push(d);c.used+=DT[t].mp;return d}
let atU=[];function reidx(){for(const a of at)if(a.length)a.length=0;for(const d of G.D)at[d.p].push(d)}
const provOf=t=>{const r=[];for(let i=0;i<N;i++)if(G.P[i].c==t)r.push(i);return r};
let FCd=-1,FCg=null,FCf={},FCm={};
function facAll(){FCd=G.day;FCg=G;FCf={};FCm={};for(const t of TL)FCf[t]=FCm[t]=0;for(let i=0;i<N;i++){const p=G.P[i];if(!p.f&&!p.m)continue;const o=p.c,C=G.C[o],w=(p.h==o?1:.3)*(C.ov?.75:1)*(1-(p.dm||0));FCf[o]+=p.f*w;FCm[o]+=p.m*w;if(C.ov){FCf[C.ov]+=p.f*.25;FCm[C.ov]+=p.m*.25}}}
function fac(c){if(FCd!=G.day||FCg!=G)facAll();c.f=Math.floor(FCf[c.t]);c.mi=Math.floor(FCm[c.t]);return c}
const mpMax=c=>c.pop*10*(LAWM[c.lm][1]+mod(c,'mp'));
const mpFree=c=>Math.max(0,mpMax(c)-c.used-c.lost);
const maxOrg=(c,t)=>DT[t].o*(1+mod(c,'org'))*(.85+c.stab*.25);
// --- deniz ---
const navOf=c=>c.navy*(1+mod(c,'nav'));
function navyR(t){let a=0,b=0;const F=foes(t);if(!F.length)return 9;for(const x in G.C)if(alive(x)){if(x==t||(ally(t,x)&&F.some(f=>atWar(x,f))))a+=navOf(G.C[x]);else if(F.includes(x))b+=navOf(G.C[x])}return b?a/b:9}
const rel=(t,p)=>REL[TI[t]*RS+G.ct[p]],canGo=(t,p)=>rel(t,p)>0,friendly=(t,p)=>rel(t,p)==1,hostile=(t,p)=>rel(t,p)==2;
function relate(){REL.fill(0);for(const a of TL)for(const b of TL){if(G.C[a].dead||G.C[b].dead)continue;REL[TI[a]*RS+TI[b]]=ally(a,b)?1:atWar(a,b)?2:0}}
const setC=(p,t)=>{G.ct[p]=TI[t];if(p<N)G.P[p].c=t};
const zrat=(c,z)=>c.zr&&z!=null?c.zr[z]:c.nr==null?9:c.nr;
const seaOK=(c,b,k,z)=>{if(k)return true;const r=zrat(c,z);return r>=(friendly(c.t,b)?.35:1.2)};
const isSea=(a,b)=>!AD[a].includes(b),seaK=(a,b)=>SB[a][SE[a].indexOf(b)];
const RVM=new Map();MAP.RV.forEach(([a,b,z])=>{RVM.set(a*NP+b,z);RVM.set(b*NP+a,z)});const riv=(a,b)=>RVM.get(a*NP+b)||0;
// --- yol bulma ---
// komşuluklar düz dizilerde: EO başlangıç, EH hedef, EW uzaklık (nehir payıyla), EK 0 kara, 1 boğaz, 2 deniz, EZ deniz bölgesi
const TC_=Float64Array.from({length:NP},(_,p)=>TER[PT[p]][2]);const _g=new Float64Array(NP),_pv=new Int32Array(NP),_s=new Int32Array(NP);let _st=0;
const EO=new Int32Array(NP+1);for(let p=0;p<NP;p++)EO[p+1]=EO[p]+AD[p].length+SE[p].length;const EH=new Int32Array(EO[NP]),EW=new Float32Array(EO[NP]),EK=new Uint8Array(EO[NP]),EZ=new Int16Array(EO[NP]).fill(-1);
for(let p=0;p<NP;p++){let k=EO[p];for(const v of AD[p]){EH[k]=v;EW[k]=dist(p,v)*(RVM.has(p*NP+v)?1.25:1);k++}for(let i=0;i<SE[p].length;i++){const v=SE[p][i];EH[k]=v;EW[k]=dist(p,v)*1.6;EK[k]=SB[p][i]?1:2;k++}}
const edgeZ=()=>{for(let p=0;p<NP;p++){let k=EO[p]+AD[p].length;for(let i=0;i<SE[p].length;i++)EZ[k++]=SZ[p][i]==null?-1:SZ[p][i]}};
let _hk=new Float64Array(8192),_hn=new Int32Array(8192),_hg=new Float64Array(8192),_hl=0;
function hpush(k,n,g){if(_hl==_hk.length){const a=new Float64Array(_hl*2),b=new Int32Array(_hl*2),c=new Float64Array(_hl*2);a.set(_hk);b.set(_hn);c.set(_hg);_hk=a;_hn=b;_hg=c}let i=_hl++;while(i){const q=(i-1)>>1;if(_hk[q]<=k)break;_hk[i]=_hk[q];_hn[i]=_hn[q];_hg[i]=_hg[q];i=q}_hk[i]=k;_hn[i]=n;_hg[i]=g}
function hpop(){const l=--_hl,k=_hk[l],n=_hn[l],g=_hg[l];let i=0;for(;;){let x=2*i+1;if(x>=l)break;if(x+1<l&&_hk[x+1]<_hk[x])x++;if(_hk[x]>=k)break;_hk[i]=_hk[x];_hn[i]=_hn[x];_hg[i]=_hg[x];i=x}_hk[i]=k;_hn[i]=n;_hg[i]=g}
function path(c,a,b){if(a==b)return[];if(!canGo(c.t,b))return null;_st++;const row=TI[c.t]*RS,ct=G.ct,zr=c.zr,nr=c.nr==null?9:c.nr,bx=UX[b],by=UY[b],bz=UZ[b];const hd=v=>{const x=UX[v]-bx,y=UY[v]-by,z=UZ[v]-bz;return 9556*Math.sqrt(x*x+y*y+z*z)};_g[a]=0;_s[a]=_st;_pv[a]=-1;_hl=0;hpush(hd(a),a,0);let ok=0;
 while(_hl){const u=_hn[0],g=_hg[0];hpop();if(u==b){ok=1;break}if(g>_g[u])continue;
  for(let k=EO[u],e=EO[u+1];k<e;k++){const v=EH[k],R=REL[row+ct[v]];if(!R)continue;if(EK[k]==2){const z=EZ[k];if((zr&&z>=0?zr[z]:nr)<(R==1?.35:1.2))continue}let w=EW[k]*TC_[v];if(R==2)w*=4;const n=g+w;if(_s[v]!=_st||n<_g[v]){_s[v]=_st;_g[v]=n;_pv[v]=u;hpush(n+hd(v),v,n)}}}
 if(!ok)return null;const r=[];for(let x=b;x!=a;x=_pv[x])r.push(x);return r.reverse()}
function order(d,to){const c=G.C[d.o];const r=path(c,d.p,to);if(!r)return false;if(d.path[0]!=r[0])d.r=0;d.path=r;return true}
// --- ekonomi ---
const cons=c=>LAWE[c.le][1]*(c.war?.8:1);
const freeCiv=c=>Math.max(1,Math.round(c.f*(1-cons(c))));
const conSpd=c=>5*(1+mod(c,'con'))*(.7+c.stab*.5);
const COST={civ:7000,mil:5600,fort:2000,air:1800,port:2600};
const prodSpd=c=>4.6*(1+mod(c,'prod')+LAWE[c.le][2])*c.ef*(.75+c.stab*.4)*(1-.4*(c.cv||0));// c.cv: denizde kaybedilen ticaret
function lines(c){const s=Object.values(c.pr).reduce((a,b)=>a+b,0)||1;const r={};let left=c.mi;const ks=Object.keys(c.pr).sort((a,b)=>c.pr[b]-c.pr[a]);ks.forEach(k=>{r[k]=Math.floor(c.mi*c.pr[k]/s);left-=r[k]});for(const k of ks)if(left>0&&c.pr[k]){r[k]++;left--}return r}
function econ(c){
 fac(c);c.ef=Math.min(1,c.ef+.0012);
 polDay(c);c.pp+=ppDay(c);if(0)c.pp+=(c.stab-.5)*1.5+(MAJ.includes(c.t)?.4:0);if(c.pp>999)c.pp=999;
 const base=(c.war?.55:.65)+(c.pt[c.id]-.6)*.15;c.stab=clamp(c.stab+((base+(c.sb||0))-c.stab)*.004,0,1);
 let fr=freeCiv(c);for(const b of c.bq){if(fr<=0)break;const u=Math.min(15,fr);fr-=u;b.u=u;b.w+=u*conSpd(c);if(b.w>=COST[b.k]){const P=G.P[b.p];b.done=1;if(P.c==c.t){if(b.k=='civ')P.f++;else if(b.k=='mil')P.m++;else if(b.k=='air')P.ab=Math.min(10,(P.ab||0)+1);else if(b.k=='port')P.nb=Math.min(10,(P.nb||0)+1);else P.ft=Math.min(5,P.ft+1);if(c.t==G.me)log(`${sn(b.p)}: ${({civ:"civilian factory",mil:"military factory",fort:"fortification",air:"airfield",port:"port"})[b.k]} completed`,0,b.p)}}}
 c.bq=c.bq.filter(b=>!b.done);
 const L=lines(c),s=prodSpd(c);for(const k in L){const q=L[k]*s/EQ[k][1]/(c.md[k]?mdl(c.t,c.md[k])[1]:1);if(k=='navy')c.navy+=q;else{c.st[k]+=q;if(c.md[k])qual(c,k,q)}}
 for(const q of c.tq){if(--q.l<=0){q.done=1;let p=c.cap;if(pc(p)!=c.t){const o=provOf(c.t).sort((a,b)=>G.P[b].v-G.P[a].v);if(!o.length)continue;p=o[0]}const d=mkDiv(c.t,q.t,p,1);c.used-=DT[q.t].mp;at[p].push(d);if(c.t==G.me)log(`New ${DT[q.t].n.toLowerCase()} division ready for duty`,0,p)}}
 c.tq=c.tq.filter(q=>!q.done);
}
function train(c,t){const D=DT[t];for(const k in D.need)if(c.st[k]<D.need[k])return `Not enough: ${EQ[k][0]}`;if(mpFree(c)<D.mp)return"Not enough manpower";for(const k in D.need)c.st[k]-=D.need[k];c.used+=D.mp;c.tq.push({t,l:Math.round(D.days*(c.war?(c.ls>.1?.42:.7):1))});return''}
function build(c,k,p){if(G.P[p].c!=c.t)return"You do not hold this province";if(k=='port'&&COAST[p]==null)return"This state has no coast";if(k=='air'||k=='port'){if((G.P[p][k=='air'?'ab':'nb']||0)+c.bq.filter(b=>b.p==p&&b.k==k).length>=10)return"Already at the highest level";c.bq.push({k,p,w:0});return''}if(k!='fort'&&G.P[p].f+G.P[p].m+c.bq.filter(b=>b.p==p&&(b.k=='civ'||b.k=='mil')).length>=slotsOf(p))return"No free sites here";if(k=='fort'&&G.P[p].ft+c.bq.filter(b=>b.p==p&&b.k=='fort').length>=5)return"Fortifications are at the highest level";c.bq.push({k,p,w:0});return''}
const slotsOf=p=>Math.round(3+G.P[p].v*1.3);
function bestSite(c,k){let b=-1,s=-1e9;for(const p of provOf(c.t)){if(G.P[p].h!=c.t)continue;const room=slotsOf(p)-G.P[p].f-G.P[p].m-c.bq.filter(q=>q.p==p&&(q.k=='civ'||q.k=='mil')).length;if(room<=0)continue;const x=room+G.P[p].v*.3;if(x>s){s=x;b=p}}return b}
// --- araştırma ---
const year=()=>1936+G.day/365.25;
// --- odak ---
const upr=t=>alive(t)&&G.C[t].nm!="Vichy France";// ülke hâlâ ayakta mı
const fnm=(c,x)=>FI[c.t][x].n;
function canFoc(c,f){if(c.fd[f.id])return"Completed";if(f.ex.some(x=>c.fd[x]))return"Another path was chosen";for(const g of f.pre)if(!g.some(x=>c.fd[x]))return`First: ${g.map(x=>fnm(c,x)).join(" or ")}`;if(f.from&&dstr(G.day-(c.t!=G.me&&G.hist!=1?(c.idx*37+(G.jt[c.idx]||0))%90:0))<f.from)return `After ${ymn(f.from)}`;if(f.gone&&upr(f.gone))return `${thn(nm(f.gone),1)} must have fallen`;if(f.ide&&!f.ide.includes(c.id))return`The regime must be ${f.ide.map(x=>IDE[x].toLowerCase()).join(" or ")}`;if(f.war&&!c.war)return"We must be at war";if(f.peace&&c.war)return"We must be at peace";
 const e=f.e;if(e.cw&&(alive('ISY')||G.cw))return"Another civil war is under way";if((e.join||e.mk)&&c.ov)return"A puppet cannot choose a bloc";if(e.join&&(c.fac||!TL.some(t=>alive(t)&&facOf(t)==e.join)))return c.fac?"You are already in a bloc":"This bloc does not exist yet";if(e.join&&facBad(c.id,e.join))return `${IDE[c.id]} regimes are not admitted to this bloc`;if(e.mk&&c.fac)return"You are already in a bloc";return''}
// demokrasi, faşizm ve komünizm yalnızca kendi bloğuna girer; bağlantısızlar hepsine
const facBad=(id,f)=>FACI[id]&&Object.values(FACI).includes(f)&&FACI[id]!=f;
function startFoc(c,f){if(c.foc||canFoc(c,f))return false;c.foc={id:f.id,l:f.d,d:f.d};return true}
function eff(c,e){const t=c.t;
 if(e.civ||e.mil){const ps=core(t).filter(p=>G.P[p].c==t).sort((a,b)=>G.P[b].v-G.P[a].v);if(ps.length)for(const[k,n]of[['f',e.civ|0],['m',e.mil|0]])for(let i=0;i<n;i++)G.P[ps[(i*3+(k=='m'?1:0))%Math.min(ps.length,10)]][k]++}
 if(e.pp)c.pp+=e.pp;if(e.stab){c.stab=clamp(c.stab+e.stab,0,1);c.sb=(c.sb||0)+e.stab*.6}if(e.stock)add(c.st,e.stock);if(e.navy)c.navy+=e.navy;if(e.slot)c.slots++;if(e.mod)add(c.m,e.mod);if(e.ten)G.ten+=e.ten;
 if(e.fort)e.fort.forEach(([n,l])=>{const p=PN[n];if(p!=null&&G.P[p].c==t)G.P[p].ft=Math.min(5,G.P[p].ft+l)});
 if(e.fortb)provOf(t).filter(p=>M[p][7].some(q=>!ally(G.P[q].c,t))).sort((a,b)=>G.P[b].v-G.P[a].v).slice(0,5).forEach(p=>G.P[p].ft=Math.min(5,G.P[p].ft+e.fortb));
 if(e.divs)for(const k in e.divs)for(let i=0;i<e.divs[k];i++){const p=G.P[c.cap].c==t?c.cap:provOf(t)[0];if(p!=null){at[p].push(mkDiv(t,k,p,1))}}
 if(e.opi)e.opi.forEach(x=>{c.opi[x]=(c.opi[x]||0)+60});
 if(e.am&&t!=G.me)add(c.m,e.am);if(e.tb){const k=TBM[e.tb]||e.tb;c.tb[k]=(c.tb[k]||0)+1};if(e.pop)e.pop.forEach(([k,v])=>shiftP(c,k,v));if(e.nm&&!e.cw&&!e.reg)rename(c,e.nm);if(e.reg)regime(c,e.reg,e.nm);if(e.cw){if(t==G.me)civil(c,e.cw,e.nm);else setReg(c,e.cw,e.nm)}
 if(e.flag=='mr'){G.mr=1;G.pact['GER|SOV']=G.day+660}
 if(e.guar){G.guar=G.guar||{};e.guar.forEach(x=>{if(alive(x))(G.guar[x]=G.guar[x]||[]).push(t)});log(`${thn(nm(t),1)} has guaranteed the independence of many countries`,1)}
 if(e.mk){G.facn['P_'+t]=e.mk;joinFac(t,'P_'+t);e.inv.forEach(x=>{if(alive(x)&&!facOf(x)&&!atWar(t,x))joinFac(x,'P_'+t)})}
 if(e.join)joinFac(t,e.join);
 if(e.wg)e.wg.forEach(x=>{if(alive(x)&&x!=t)c.wg[x]=1});
 if(e.take)demand(t,e.take.f,()=>cede(t,e.take.f,tkS(e.take.p)),`${thn(nm(t),1)} demands territory: ${tkS(e.take.p).map(sn).join(', ')}`);
 if(e.annex)demand(t,e.annex,()=>annex(t,e.annex),`${thn(nm(t),1)} is demanding our annexation.`);
 if(e.annex2)e.annex2.forEach(x=>demand(t,x,()=>annex(t,x),`${thn(nm(t),1)} is demanding our annexation.`));
 if(e.war&&t!=G.me)e.war.forEach(x=>{if(alive(x)&&!ally(t,x)){/* yeni bir büyük devleti savaşa çekecekse çoğu kez vazgeçer */if(G.hist!=1&&facOf(x)&&!MAJ.includes(x)&&MAJ.some(m=>alive(m)&&facOf(m)==facOf(x)&&!atWar(m,t))&&foes(t).length&&rnd()<.75){log(`${thn(nm(t),1)} abandoned its operation against ${thn(nm(x))}`,1);return}delete G.pact[wk(t,x)];declare(t,x)}});
}
function demand(a,b,yes,q){if(!alive(b)||ally(a,b)||atWar(a,b))return;if(b==G.me){hook.ask&&hook.ask(q,[["Accept",yes],["Refuse: war",()=>declare(a,b)]])}
 else if(a==G.me&&facOf(b)&&b!='FRA'&&rnd()<.5){log(`${thn(nm(b),1)} rejected the demand`,2);G.C[a].wg[b]=1}else yes()}
function flip(s,a){Object.assign(G.P[s],{o:a,h:a});for(const p of SP[s])setC(p,a)}
function cede(a,b,ps){let n=0;ps.forEach(s=>{if(s!=null&&G.P[s].c==b&&G.P[s].o==b){flip(s,a);n++}});if(n){log(`${thn(nm(b),1)} ceded territory to ${thn(nm(a))}: ${sn(ps[0])}${n>1?" and surroundings":''}`,1,ps[0]);fixDivs();hook.map&&hook.map()}}
function annex(a,b){if(!alive(b))return;const A=G.C[a],B=G.C[b];for(const P of G.P)if(P.o==b)P.o=a;for(let p=0;p<NP;p++)if(G.ct[p]==TI[b])setC(p,a);A.pop+=B.pop*.35;add(A.st,{inf:B.st.inf*.6,art:B.st.art*.6,tank:B.st.tank*.6,air:B.st.air*.5});kill(b);log(`${thn(nm(a),1)} annexed ${thn(nm(b))}`,2,B.cap);fixDivs();hook.map&&hook.map()}
// sahibiyle savaşta olmayan işgalciler bölgeyi sahibine bırakır
function settle(){for(let p=0;p<NP;p++){const S=G.P[PS[p]],o=S.o,c=pc(p);if(c!=o&&!(S.oc&&alive(S.oc))&&alive(o)&&(!alive(c)||!atWar(c,o)))setC(p,o)}}
function kill(b){const B=G.C[b];B.dead=1;B.cp=0;B.fac='';G.D=G.D.filter(d=>d.o!=b);reidx();for(const k in G.W)if(k.split('|').includes(b))delete G.W[k];warFlags();if(b==G.me)hook.over&&hook.over(false)}
function warFlags(){for(const t in G.C){const c=G.C[t];const w=foes(t).length>0&&!c.dead?1:0;if(!w)c.ls=0;if(w&&!c.war)c.ws=G.day;c.war=w;c.nr=w?navyR(t):9}relate()}
function fixDivs(){settle();for(const d of G.D){if(friendly(d.o,d.p))continue;const s=new Uint8Array(NP);let q=[d.p],f=-1;s[d.p]=1;while(q.length&&f<0){const n=[];for(const u of q){for(const v of AD[u].concat(SE[u]))if(!s[v]){s[v]=1;if(friendly(d.o,v)){f=v;break}n.push(v)}if(f>=0)break}q=n}if(f>=0){d.p=f;d.path=[];d.r=0}else d.x=1}
 for(const d of G.D)if(d.x)G.C[d.o].used-=DT[d.t].mp;G.D=G.D.filter(d=>!d.x);reidx()}
// --- diplomasi ---
function setWar(a,b){if(a==b||ally(a,b)||!alive(a)||!alive(b)||atWar(a,b))return;G.W[wk(a,b)]=G.day+1;[a,b].forEach(x=>{const o=x==a?b:a;delete G.C[x].wg[o]})}
function declare(a,b){if(!alive(a)||!alive(b)||ally(a,b)||atWar(a,b))return;log(`${thn(nm(a),1)} declared war on ${thn(nm(b))}!`,2,G.C[b].cap);
 const side=x=>Object.keys(CT).filter(t=>alive(t)&&ally(t,x));const A=side(a),B=side(b);
 ((G.guar||{})[b]||[]).forEach(g=>{if(alive(g)&&!A.includes(g))side(g).forEach(t=>B.includes(t)||A.includes(t)||B.push(t))});
 A.forEach(x=>B.forEach(y=>setWar(x,y)));G.ten=Math.min(100,G.ten+(MAJ.includes(a)?6:3)+(MAJ.includes(b)?6:0));
 const L=side(b);if(!G.C[b].fac&&B.length>L.length){const g=B.find(x=>!L.includes(x)&&G.C[x].fac);if(g&&b!=G.me)G.C[b].fac=G.C[g].fac}
 warFlags();hook.map&&hook.map();if(A.includes(G.me)||B.includes(G.me))hook.war&&hook.war(a,b)}
function joinFac(t,f){const c=G.C[t];if(c.dead||c.fac||inScw(t))return;const mem=Object.keys(CT).filter(x=>x!=t&&alive(x)&&G.C[x].fac==f);if(mem.some(x=>atWar(t,x)))return;c.fac=f;log(`${thn(nm(t),1)} joined ${thn(G.facn[f])}`,1,c.cap);
 for(const x of mem)for(const e of foes(x))if(!mem.includes(e))setWar(t,e);for(const e of foes(t))for(const x of mem)setWar(x,e);warFlags();for(const x of TL)if(G.C[x].ov==t&&!G.C[x].fac&&alive(x))joinFac(x,f);hook.map&&hook.map()}
const justCost=c=>c.id=='fas'?40:60;
function canJust(c,x){if(inScw(x)||inScw(c.t))return"Not during a civil war";if(c.ov)return"A puppet cannot prepare a war goal";if(!alive(x)||ally(c.t,x))return"You are in the same bloc";if(atWar(c.t,x))return"You are already at war";if(c.wg[x])return"War goal ready";if(c.just)return"Another war goal is being prepared";if((G.pact[wk(c.t,x)]||0)>G.day)return"There is a non-aggression pact";if(c.id=='dem'&&G.ten<35)return"Democracies need world tension of at least 35%";if(c.pp<justCost(c))return`Not enough political power (${justCost(c)})`;return''}
function justify(c,x){if(canJust(c,x))return;c.pp-=justCost(c);const d=Math.round(clamp(110-G.ten*.8,35,110));c.just={x,l:d,d};G.ten+=2;if(x==G.me)log(`${thn(nm(c.t),1)} is preparing a war goal against us!`,2)}
function peaceOK(a,b){if(a=='ISY'||b=='ISY'||inScw(a)||inScw(b))return false;const B=G.C[b];const y=(G.day-Math.max(G.C[a].ws||0,B.ws||0))/365;const l=lossOf(b),m=lossOf(a);return l>.25+m||(y>1.5&&m<.1&&l>.02)||(y>2.5&&m<.3)}
function peace(a,b){const A=Object.keys(CT).filter(t=>alive(t)&&(t==a)),B=Object.keys(CT).filter(t=>alive(t)&&ally(t,b));A.forEach(x=>B.forEach(y=>delete G.W[wk(x,y)]));if(G.C[a].fac)G.C[a].fac='';for(const P of G.P){if(A.includes(P.c)&&B.includes(P.o)||B.includes(P.c)&&A.includes(P.o)){P.o=P.c}}B.forEach(y=>G.pact[wk(a,y)]=G.day+365);warFlags();fixDivs();log(`${thn(nm(a),1)} and ${thn(nm(b))} signed a peace`,1);hook.map&&hook.map()}
// --- teslim ---
function lossOf(t){let a=0,b=0;for(const i of CORE[t]){const v=G.P[i].v;a+=v;if(!friendly(t,i))b+=v}return a?b/a:0}
const CORE={};for(const t in CT)CORE[t]=core(t);
const CAPL={JAP:.55,USA:.75,CHI:.8,CAN:.7,AST:.7,ETH:.75,SOV:.88,FRA:.36,ENG:.7,GER:.75,TUR:.7};
// --- hava ---
function airB(t){const F=foes(t);let a=0,b=0;const p=c=>aTot(c,'air')*(c.q?c.q.air:1)*(1+mod(c,'air'));for(const x in G.C)if(alive(x)){if(x==t||(ally(x,t)&&G.C[x].war))a+=p(G.C[x])*(x==t?1:.6);else if(F.includes(x))b+=p(G.C[x])*.6}return a+b<10?0:clamp((a-b)/(a+b),-1,1)}
// Bölgeyi kim denetler (HOI4 sırası): eyaletin sahibi, asıl sahibi, hak iddia eden, en çok komşu bölgeyi tutan müttefik; kukla aldığını efendisine bırakır
const leadOf=t=>{const f=G.C[t].fac;return f=='AX'?'GER':f=='AL'?'ENG':f=='CO'?'SOV':f=='JP'?'JAP':f=='CN'?'CHI':null};
function heir1(e,by,old){const S=G.P[PS[e]],ok=t=>t&&alive(t)&&(t==by||(ally(t,by)&&atWar(t,old)));if(ok(S.o))return S.o;const core=M[PS[e]][1];if(ok(core))return core;if(ok(S.h))return S.h;const n={};for(const q of AD[e]){const t=pc(q);if(t!=old&&ok(t))n[t]=(n[t]||0)+(t==leadOf(by)?1.6:1)}let b=null;for(const t in n)if(!b||n[t]>n[b]||(n[t]==n[b]&&(t==by||(b!=by&&(G.C[t].f||0)>(G.C[b].f||0)))))b=t;b=b||by;const o=G.C[b].ov;return o&&ok(o)&&b!=G.me?o:b}
// eyaletin son düşman bölgesi de düşünce bütün eyalet tek denetime geçer
function merge(s,by){let c=null;const n={};for(const p of SP[s]){if(hostile(by,p))return;const t=pc(p);if(!friendly(by,p))return;n[t]=(n[t]||0)+1}const L=Object.keys(n);if(L.length<2)return;const S=G.P[s];if(n[S.o])c=S.o;else{const w=t=>(M[s][7].some(q=>G.P[q].c==t)?1000:0)+n[t]*3+(G.C[t].f||0)*.5+(t==leadOf(by)?60:0);c=L.sort((a,b)=>w(b)-w(a))[0]}for(const p of SP[s])if(pc(p)!=c)setC(p,c)}
function own1(e,by){const P=G.P[PS[e]],old=pc(e);credit(by,old,e<N?2+P.v*3:.2);const X=G.C[P.o];if(e<N&&X&&X.cp&&X.cap==e&&X.xf&&G.C[by].fac==X.xf){setC(e,by);freeUp(P.o,by);return}const n=heir1(e,by,old);setC(e,n);if(P.oc&&(n==P.o||ally(n,P.o)))delete P.oc;merge(PS[e],by);if(e<N){P.ft=Math.max(0,P.ft-1);if(G.C[old])G.C[old].bq=G.C[old].bq.filter(b=>b.p!=e);
 if(P.v>=4&&(old==G.me||by==G.me||P.v>=6.4))log(`${thn(nm(by),1)} captured the city of ${sn(e)}`,old==G.me?2:1,e)}}
// denetim alanı: giren tümen, savunulmayan komşu kırsal bölgeleri de alır
function take(e,by){own1(e,by);for(const q of AD[e]){if(q<N||!hostile(by,q)||at[q].length)continue;let g=0,o=0;for(const v of AD[q]){if(hostile(by,v))o++;else o-=.8;for(const x of at[v])if(atWar(by,x.o)){g=1;break}}if(o<=0&&!g||o<-2)own1(q,by)}}
function supply(){const by={};for(const d of G.D)(by[d.o]=by[d.o]||[]).push(d);const memo={};for(const t in by){const c=G.C[t];if(!c.war){for(const d of by[t])d.sp=1;continue}const key=c.fac?c.fac+foes(t).length:t;let s=memo[key];if(!s){s=memo[key]=new Uint8Array(NP);const q=[];for(const x of TL){const X=G.C[x];if(X.dead||!ally(x,t))continue;let k=X.cap;if(!friendly(t,k))k=provOf(x).sort((a,b)=>G.P[b].v-G.P[a].v)[0];if(k!=null&&!s[k]){s[k]=1;q.push(k)}}while(q.length){const u=q.pop();for(const v of AD[u])if(!s[v]&&friendly(t,v)){s[v]=1;q.push(v)}for(let i=0;i<SE[u].length;i++){const v=SE[u][i];if(!s[v]&&friendly(t,v)&&seaOK(c,v,SB[u][i],SZ[u][i])){s[v]=1;q.push(v)}}}}for(const d of by[t])d.sp=s[d.p]}}
// --- kurmay (yapay zekâ komutası) ---
const _c=new Int32Array(NP),_ord=[];
// dost toprakta ulaşılabilir parçalar
const _qz=new Int32Array(NP);
function zones(c){_c.fill(0);let n=0;const row=TI[c.t]*RS,ct=G.ct,zr=c.zr,nr=c.nr==null?9:c.nr;for(let i=0;i<NP;i++){if(_c[i]||REL[row+ct[i]]!=1)continue;_c[i]=++n;let q=0;_qz[q++]=i;while(q){const u=_qz[--q];for(let k=EO[u],e=EO[u+1];k<e;k++){const v=EH[k];if(_c[v]||REL[row+ct[v]]!=1)continue;if(EK[k]==2){const z=EZ[k];if((zr&&z>=0?zr[z]:nr)<.35)continue}_c[v]=n;_qz[q++]=v}}}}
// günde bir kez: düşmana komşu bölgeler
const FRP=new Uint8Array(NP);let FRd_=-1,FRg_=null;function frontP(){if(FRd_==G.day&&FRg_==G)return;FRd_=G.day;FRg_=G;const ct=G.ct;for(let i=0;i<NP;i++){const row=ct[i]*RS;let f=0;for(const q of AD[i])if(REL[row+ct[q]]==2){f=1;break}FRP[i]=f}}
function staff(c,mode){const t=c.t,ti=TI[t],my=G.D.filter(d=>d.o==t&&!d.man&&!d.iv);if(!my.length)return;
 const want=new Map(),war=c.war&&mode!='peace';let sum=0;if(war)frontP();
 for(let i=0;i<NP;i++){const R=REL[ti*RS+G.ct[i]];if(R!=1||war&&G.ct[i]!=ti&&!FRP[i]&&G.C[TL[G.ct[i]]].ov!=t)continue;const own=G.ct[i]==ti||G.C[TL[G.ct[i]]].ov==t;let w=0;const S=G.P[PS[i]];
  if(war){let hn=0;for(const q of AD[i])if(REL[ti*RS+G.ct[q]]==2){hn++;w+=.5;for(const x of at[q])if(atWar(t,x.o))w+=.5}
   if(w){w=1.2+w*.55+(i<N?Math.min(3,S.v*.3):0);if(!own)w*=.4;if(hn>AD[i].length*.58&&i>=N&&hn>2)w*=.2}
   else if(own&&PK[i]=='1'&&!(M[PS[i]][5]&2)){let k=0;for(let j=0;j<SE[i].length;j++)if(REL[ti*RS+G.ct[SE[i][j]]]==2&&(SB[i][j]||c.nr<1.4))k=1;if(k||(c.nr<1.3&&i<N&&S.v>5))if(LAT[i]<66)w=(.2+(i<N?S.v*.06:0))*(t=='ENG'?(alive('FRA')?2:5):1)}}
  else if(own){for(const q of AD[i]){const oi=G.ct[q];if(REL[ti*RS+oi]!=1){const o=TL[oi];let k=.25;for(const x of at[q])if(x.o==o)k+=.1;if(c.prep&&c.prep.x==o)k*=14;else if(c.wg[o]||G.C[o].wg[t]||c.thrBy==o&&c.thr>1)k*=5;if(CT[o][2]=='fas'||CT[o][2]=='kom')k*=1.8;if(t=='GER'&&(o=='POL'||o=='FRA'))k*=2;if((G.pact[wk(t,o)]||0)>G.day)k*=.35;w+=k}}}
  if(w&&(!own||PS[i]>=NE||c.th))w*=thw(c,i,own,war);else if(w&&!war&&(M[PS[i]][5]&2))w*=.3;if(own&&i==c.cap)w+=war?1.2:2;if(w){want.set(i,w);sum+=w}}
 c.fr=0;if(war)for(const i of want.keys())if(G.ct[i]==ti&&i!=c.cap){c.fr=1;break}
 if(!sum)return;const n=my.length;
 // cepheden az tümen varsa seyrek ama eşit dağıt
 const have=new Map(),dest=d=>d.path.length?d.path[d.path.length-1]:d.p,inc=(p,k)=>have.set(p,(have.get(p)||0)+k);const f=n/sum;const lack=p=>{let h=have.get(p)||0,nb=0,w=want.get(p)*f;for(const q of AD[p]){nb+=have.get(q)||0;w+=.5*(want.get(q)||0)*f}return w-h-.5*nb};
 const pool=[];for(const d of my){if(war&&!d.sp){if(!d.path.length&&friendly(t,c.cap)&&d.g>10)order(d,c.cap);inc(d.p,.5);continue}if(war&&!d.f&&d.g<maxOrg(c,d.t)*.45&&(!d.path.length||(d.path.length<3&&friendly(t,d.path[0])))){d.path=[];d.r=0;inc(d.p,.7);continue}if((d.f&&!d.path.length)||(d.path.length&&hostile(t,d.path[0]))){inc(d.p,1);continue}const e=dest(d);if(want.has(e)&&lack(e)>-.6)inc(e,1);else if(d.path.length>7&&friendly(t,e)&&(war||want.has(e)))inc(e,1);else pool.push(d)}
 if(pool.length){zones(c);const keys=[...want.keys()];let lim=mode=='peace'?400:110;
  // en acil yere en yakın tümen
  const def=keys.map(p=>[lack(p),p]).sort((a,b)=>b[0]-a[0]).slice(0,Math.max(120,pool.length*2));
  while(pool.length&&def.length&&lim-->0){let bi=-1,bv=.12;for(let i=0;i<def.length;i++){if(def[i][0]>bv){const l=lack(def[i][1]);def[i][0]=l;if(l>bv){bv=l;bi=i}}}if(bi<0)break;const p=def[bi][1];let b=-1,bd=1e18;for(let i=0;i<pool.length;i++){const d=pool[i];if(_c[d.p]!=_c[p])continue;const q=dist(d.p,p);if(q<bd){bd=q;b=i}}if(b<0){def.splice(bi,1);continue}const d=pool.splice(b,1)[0];if(d.p==p)d.path=[];else if(mode=='peace'&&INI)d.path=[p];else if(dest(d)!=p)order(d,p);inc(p,1)}}
 if(!war||mode!='off')return;
 if(!c._eski)return strike(c,my);
 // taarruz (eski)
 const tg=new Map();for(const d of my){if(d.path.length&&!friendly(t,d.path[0]))continue;const front=AD[d.p].some(q=>hostile(t,q));if(!front&&!SE[d.p].length)continue;if(d.f||d.g<maxOrg(c,d.t)*.6||d.s<.45||!d.sp)continue;const ad=e=>{if(hostile(t,e)&&hallow(t,e)){let l=tg.get(e);if(!l)tg.set(e,l=[]);l.push(d)}};for(const e of AD[d.p])ad(e);for(let i=0;i<SE[d.p].length;i++)if(SB[d.p][i])ad(SE[d.p][i])}
 const L=[...tg].map(([e,u])=>{const D=at[e].some(x=>atWar(t,x.o))?1:0;let v=e<N?G.P[e].v:0;const S=G.P[PS[e]];if(e>=N)v=S.v*Math.max(0,1-dist(e,PS[e])/220)*.7;return{e,r:D?odds(u,e):9,D,v,u}}).sort((x,y)=>(Math.min(y.r,4)+y.v*.12)-(Math.min(x.r,4)+x.v*.12));
 const used=new Set(),hold=new Map();my.forEach(d=>{if(!d.path.length)hold.set(d.p,(hold.get(d.p)||0)+1)});const H=p=>hold.get(p)||0,agg=t=='GER'?1.05:1.2;const thr=(p,x)=>AD[p].some(q=>q!=x&&at[q].some(y=>atWar(t,y.o)));
 for(const x of L){const u=x.u.filter(d=>!used.has(d.i));if(!u.length)continue;if(!x.D){let d=null;for(const y of u)if((H(y.p)>1||!thr(y.p,x.e)||rnd()<.35)&&(!d||DT[y.t].v>DT[d.t].v))d=y;if(!d)continue;d.path=[x.e];d.r=0;used.add(d.i);hold.set(d.p,H(d.p)-1);continue}
  if(x.r<agg)continue;const pick=[];let rr=0;for(const d of u.map(d=>[modS(d,x.e,1,1)&&DT[d.t].sa*(1+mA),d]).sort((a,b)=>b[0]-a[0]).map(q=>q[1])){if(H(d.p)<2&&x.r<1.8&&thr(d.p,x.e))continue;pick.push(d);hold.set(d.p,H(d.p)-1);rr=odds(pick,x.e);if(rr>2.4||pick.length>11)break}
  if(rr>=agg)pick.forEach(d=>{d.path=[x.e];d.r=0;used.add(d.i)});else pick.forEach(d=>hold.set(d.p,H(d.p)+1))}
}
// ---- Kurmay aklı: kuvvet oranına göre cesaret, hedef şehre yönelme, cep kapatma, gediği derinleştirme ----
const DV={inf:1,mtn:1.05,mot:1.35,tank:2.6};
const dpw=d=>d.s*DV[d.t]*(d.t=='tank'||d.t=='mot'?G.C[d.o].q.tank*.6+.4:G.C[d.o].q.inf);
let PWd=-1,PWc={};function pw(t){if(PWd!=G.day){PWd=G.day;PWc={};for(const d of G.D)PWc[d.o]=(PWc[d.o]||0)+dpw(d);for(const x of TL)if(alive(x)){const c=G.C[x];PWc[x]=(PWc[x]||0)*(1+(c.m.atk||0)*.4+(c.m.def||0)*.4)+c.mi*.25+Math.min(8,c.st.inf/4000)}}return PWc[t]||0}
// t'nin düşmanlarına oranı; düşman başka cephede de savaşıyorsa gücünün bir kısmı sayılır
function ratio(t){let e=0;for(const f of foes(t)){const o=foes(f),s=o.reduce((a,x)=>a+pw(x),0)||1;e+=pw(f)*Math.max(.3,pw(t)/s)}return pw(t)/(e||1)}
function strike(c,my){const t=c.t,ti=TI[t]*RS,R=c.rt=ratio(t);let agg=clamp(1.34-.2*(R-1),.98,1.65);if(t=='GER')agg=Math.min(agg,1.05);const big=[];for(let i=0;i<N;i++)if(REL[ti+G.ct[i]]==2&&G.P[i].v>=3)big.push(i);
 const tg=new Map();for(const d of my){if(d.path.length&&!friendly(t,d.path[0]))continue;if(d.f||d.g<maxOrg(c,d.t)*.58||d.s<.42||!d.sp)continue;const ad=e=>{if(REL[ti+G.ct[e]]==2&&hallow(t,e)){let l=tg.get(e);if(!l)tg.set(e,l=[]);l.push(d)}};for(const e of AD[d.p])ad(e);for(let i=0;i<SE[d.p].length;i++)if(SB[d.p][i])ad(SE[d.p][i])}
 const gv=e=>{let v=e<N?G.P[e].v*1.2:0;for(const b of big){const q=dist(e,b);if(q<340)v=Math.max(v,G.P[b].v*(1-q/340)*.9)}return v};
 // cep değeri: e alınınca arkasında kesilecek düşman
 const cutv=e=>{let v=0;for(const q of AD[e]){if(REL[ti+G.ct[q]]!=2)continue;let n=0;for(const x of at[q])if(atWar(t,x.o))n++;if(!n)continue;let ex=0;for(const z of AD[q])if(z!=e&&REL[ti+G.ct[z]]!=1)ex++;if(ex<2)v+=(2-ex)*Math.min(3,n)*.7}return v};
 const L=[];for(const[e,u]of tg){let D=0,cut=0;for(const x of at[e])if(atWar(t,x.o)){D++;if(!x.sp)cut=1}const r=D?odds(u,e):9;if(D&&r<agg*.8)continue;const v=gv(e);L.push({e,r,D,v,u,s:Math.min(r,4)+v*.16+cutv(e)+cut*1.3})}L.sort((x,y)=>y.s-x.s);
 const used=new Set(),hold=new Map();my.forEach(d=>{if(!d.path.length)hold.set(d.p,(hold.get(d.p)||0)+1)});const H=p=>hold.get(p)||0,foeAt=q=>at[q].some(y=>atWar(t,y.o)),thr=(p,x)=>AD[p].some(q=>q!=x&&foeAt(q));
 for(const x of L){const u=x.u.filter(d=>!used.has(d.i));if(!u.length)continue;
  if(!x.D){let d=null;for(const y of u)if((H(y.p)>1||!thr(y.p,x.e)||rnd()<.35)&&(!d||DT[y.t].v>DT[d.t].v))d=y;if(!d)continue;d.path=[x.e];d.r=0;used.add(d.i);hold.set(d.p,H(d.p)-1);
   // gedik: hızlı birlik savunmasız bölgelerden derine sürer
   let p=x.e,k=DT[d.t].v>3?4:1;while(k-->0){let b=-1,bs=-1e9;for(const q of AD[p]){if(REL[ti+G.ct[q]]!=2||foeAt(q)||d.path.includes(q)||!hallow(t,q))continue;let n=0;for(const z of AD[q])if(foeAt(z))n++;const w=gv(q)-n*1.4+rnd();if(w>bs){bs=w;b=q}}if(b<0||bs<-2)break;d.path.push(b);p=b}continue}
  if(x.r<agg)continue;const pick=[];let rr=0;const sc=u.map(d=>{modS(d,x.e,1,1);return[DT[d.t].sa*(1+mA)*(d.pl>.12?1.1:1),d]}).sort((a,b)=>b[0]-a[0]);const need=x.s>5?2.9:2.4;for(const[,d]of sc){if(H(d.p)<2&&x.r<1.8&&thr(d.p,x.e))continue;pick.push(d);hold.set(d.p,H(d.p)-1);rr=odds(pick,x.e);if(rr>need||pick.length>11)break}
  if(rr>=agg)pick.forEach(d=>{d.path=[x.e];d.r=0;used.add(d.i)});else pick.forEach(d=>hold.set(d.p,H(d.p)+1))}
}
// her gün: boş kalan birlik fırsatı değerlendirir, cebe düşmek üzere olan çekilir
function micro(){for(const d of G.D){if(d.path.length||d.f||d.man||d.iv)continue;const c=G.C[d.o];if(!c.war||c._eski||(d.o==G.me&&c.mode=='man')||(inScw(d.o)&&(d.o!=G.me?!scwOff(d.o):G.scw.yr)))continue;const ti=TI[d.o]*RS,p=d.p;let hn=0,fr=0,ex=-1,adv=-1,foe=0,av=-1;for(const q of AD[p]){const r=REL[ti+G.ct[q]];if(r==1){fr++;ex=q}else if(r==2){hn++;let n=0;for(const x of at[q])if(atWar(d.o,x.o))n+=x.s;foe+=n;if(!n&&hallow(d.o,q)){const w=q<N?G.P[q].v+1:rnd();if(w>av){av=w;adv=q}}}}if(!hn)continue;
  if(fr==1&&hn>2&&d.t!='mtn'&&(p>=N||G.P[p].v<6)&&p!=c.cap){let own=0;for(const x of at[p])if(x.o==d.o)own+=x.s;if(foe>own*1.6&&rnd()<.4){d.path=[ex];d.r=0;continue}}
  const off=d.o==G.me?c.mode=='off':(!phoney(c)&&(c.rt||1)>.55);if(adv>=0&&off&&d.sp&&d.g>maxOrg(c,d.t)*.4&&d.s>.35){let n=0;for(const x of at[p])if(x.o==d.o&&!x.path.length)n++;if(foe&&n<2)continue;if(rnd()<.55){d.path=[adv];d.r=0}}}}
function invade(c,sl){const t=c.t,gk=sl?t+sl:t,iv=(sl||0)+1;if(G.hist==1&&t!=G.me&&(t=='GER'||t=='SOV'||(t=='ENG'&&G.day<_hd('430910'))))return;let v=G.inv[gk];if(v){const ds=G.D.filter(d=>d.o==t&&d.iv==iv);const ok=friendly(t,v.f)&&hostile(t,v.e)&&G.day-v.d<90;if(!ok||!ds.length){ds.forEach(d=>d.iv=0);delete G.inv[gk];return}const rd=ds.filter(d=>d.p==v.f&&d.g>DT[d.t].o*.6);if(!v.go&&(rd.length>=Math.min(ds.length,v.n))){v.go=1;v.d=G.day-50;rd.forEach(d=>{d.path=[v.e];d.r=0})}else if(v.go)ds.forEach(d=>{if(!d.path.length&&d.p==v.f&&d.g<10){d.iv=0}});return}
 const pac=t=='JAP'||t=='USA';if(!pac&&c.nr<(G.hist==1?1.2:.5)||G.D.filter(d=>d.o==t).length<8||rnd()<.6)return;let b=null,bs=-1e9;for(const E of MAP.E)for(let s=0;s<2;s++){const i=E[s],e=E[1-s];if(REL[TI[t]*RS+G.ct[e]]!=2)continue;if(!friendly(t,i)||!hostile(t,e)||!seaOK(c,e,E[2],SZ[i][SE[i].indexOf(e)]))continue;if(G.hist==1&&t!=G.me&&sideOf(t)&&holder(PS[e],G.day+12)!=sideOf(t))continue;if(G.hist!=1&&t!=G.me&&G.me!='ENG'&&pc(e)=='ENG'&&M[PS[e]][1]=='ENG'&&!(M[PS[e]][5]&2))continue;if(G.hist!=1&&G.me=='ENG'&&pc(e)=='ENG'&&M[PS[e]][1]=='ENG'&&!(M[PS[e]][5]&2)&&(G.day<_hd('410601')||zrat(c,SZ[i][SE[i].indexOf(e)])<1.6))continue;if(t!=G.me&&G.hist!=1&&facOf(t)=='AL'&&G.day<_hd('430601')&&PS[e]<NE&&sideOf(pc(e))=='X'&&!(M[PS[e]][5]&2))continue;/* yapay zekâ Britanya adasına çıkamaz: savaş 1945'e uzar */const D=at[e].filter(x=>atWar(t,x.o)).length,S=G.P[PS[e]];if(sl&&Object.keys(G.inv).some(k=>G.inv[k].e==e))continue;const x=S.v*.7-D*2.2-dist(i,e)*(pac?.0012:.004)+(pac?pacV(t,i,e):0)+(M[PS[e]][5]&2?-1:1)+rnd()*2;if(x>bs){bs=x;b=[i,e,D]}}
 if(!b||bs<-3)return;const n=pac?clamp(b[2]*3+2,3,9):clamp(b[2]*3+3,4,9),q=G.D.filter(d=>d.o==t&&!d.man&&!d.f&&!d.path.length&&d.g>30&&!AD[d.p].some(q=>hostile(t,q))).sort((x,y)=>dist(x.p,b[0])-dist(y.p,b[0])).slice(0,n);if(q.length<(pac?3:4))return;let k=0;q.forEach(d=>{if(d.p==b[0]||order(d,b[0])){d.iv=iv;k++}});if(k)G.inv[gk]={f:b[0],e:b[1],n:k-1||1,d:G.day}}
// kayıt: bölge denetimi sıkıştırılır
function pack(){const r=[];let a=G.ct[0],n=0;for(const x of G.ct){if(x==a)n++;else{r.push(a,n);a=x;n=1}}r.push(a,n);return JSON.stringify({...G,ct:r},(k,v)=>k[0]=='_'||v instanceof Float32Array?undefined:v)}
const G0=(g,d)=>g.C[d.o].cap;
function mig6(g){const E=window.E6;if((g.v||0)<5||!E)throw'eski';const o=new Uint8Array(NP);let p=0;for(let i=0;i<g.ct.length;i+=2){o.fill(g.ct[i],p,p+g.ct[i+1]);p+=g.ct[i+1]}
 const fix=(t,os,i)=>t==E.oo[os]?M[i][1]:t,main=i=>E.os[E.ns[i]]==i;const P=M.map((m,i)=>{const s=E.ns[i],q=g.P[s];return{...q,o:fix(q.o,s,i),h:fix(q.h,s,i),c:'',f:main(i)?q.f:0,m:main(i)?q.m:0,v:(m[5]&2)?.3:1+Math.min(6,m[6]/350)}});
 g.ct=new Uint8Array(NP);for(let i=0;i<NP;i++){const t=TL[o[E.np[i]]];g.ct[i]=TI[fix(t,E.ns[PS[i]],PS[i])]}g.P=P;for(let i=0;i<N;i++)P[i].c=TL[g.ct[i]];
 for(const t in g.C){const c=g.C[t];c.cap=E.os[c.cap]||0;c.bq=(c.bq||[]).map(b=>({...b,p:E.os[b.p]}));if(t!='ISY'&&t!='NAS')P[c.cap].v+=MAJ.includes(t)?14:8;techOld(c)}
 g.D.forEach(d=>{d.p=E.op[d.p];d.path=[];d.r=0;d.iv=0;d.dg=0});g.inv={};g.pc=null;g.jt=[];if(g.cw)g.cw.own=g.cw.own.map(x=>E.os[x]);if(g.hd){const k=HIST.findIndex(h=>h[0]=='391010'),H={};for(const x in g.hd)H[+x>=k?+x+1:x]=1;if(g.day>_hd('391010'))H[k]=1;g.hd=H}g.log.forEach(l=>delete l.p);const a=[];let A=g.ct[0],n=0;for(const x of g.ct){if(x==A)n++;else{a.push(A,n);A=x;n=1}}a.push(A,n);g.ct=a;g.v=7;return g}
function unpack(g){if((g.v||0)<7)throw'eski';if(g.v==7)g=mig7(g);if(Array.isArray(g.ct)){const u=new Uint8Array(NP);let p=0;for(let i=0;i<g.ct.length;i+=2){u.fill(g.ct[i],p,p+g.ct[i+1]);p+=g.ct[i+1]}g.ct=u}else{g.ct=new Uint8Array(NP);for(let p=0;p<NP;p++)g.ct[p]=TI[g.P[PS[p]].c];g.D.forEach(d=>{d.path=[];d.r=0;d.iv=0});g.inv={}}g.jt=g.jt||[];const v0=g.v;for(const z of['ISY','NAS'])if(!g.C[z])g.C[z]={t:z,id:'tar',fac:'',pp:0,stab:.5,le:1,lm:1,pop:1,used:0,lost:0,navy:0,m:{},tk:{},rs:[],slots:2,fd:{},foc:null,st:{inf:0,art:0,tank:0,air:0},pr:{inf:4,art:2,tank:0,air:1,navy:0},ef:.6,bq:[],tq:[],adv:{},wg:{},just:null,cap:0,war:0,mode:'off',idx:z=='ISY'?31:32,opi:{},dead:1,q:{inf:1,tank:1,air:1},md:{inf:'tuf0',tank:'ort0',air:'avc0'}};for(const t in g.C){const c=g.C[t];c.pt=c.pt||pt0(t);if(!c.tb){c.tb={};c.path='h';if(c.id!=CT[t][2]&&c.pt[c.id]<.55){const q=c.pt[c.id];for(const k in c.pt)c.pt[k]=k==c.id?.55:c.pt[k]*.45/(1-q)}}if(c.foc&&!FI[t][c.foc.id])c.foc=null}if((v0||0)<4){g.h=0;g.wp={};g.D.forEach(d=>{d.g=Math.min(d.g,DT[d.t].o);d.pl=0})}g.D=g.D.map(d=>({i:d.i,o:d.o,t:d.t,p:d.p,s:d.s,g:d.g,path:d.path,r:d.r,dg:d.dg||0,sp:d.sp,pl:d.pl||0,f:0,man:d.man||0,iv:d.iv||0,tir:d.tir||0,x:0,_a:0,_o:0,_h:0,_ce:-1,_ca:0,_cd:0,_ct:-99,_mA:0,_mD:0}));return g}
// yapay zekânın araştırma eğilimi (küçük sayı = öncelik)
const TW_={GER:{ort:.6,agr:.7,har:.6,avc:.7},SOV:{ort:.6,rok:.7,mev:.7,kis:.6},ENG:{avc:.6,rad:.5,sif:.6,sav:.6,dal:.7},USA:{sav:.6,avc:.6,bmb:.6,neh:.6,mak:.7},JAP:{sav:.6,dal:.7,avc:.6,dag:.5,neh:.5,gec:.6},CHI:{mev:.5,tuf:.6,seh:.6},AST:{dag:.6},FRA:{mev:.7,agr:.8},ITA:{sav:.7,avc:.8},FIN:{kis:.4,dag:.5},SWI:{dag:.5},NOR:{dag:.6},YUG:{dag:.6},GRE:{dag:.5}};
// --- yapay zekâ ekonomi / siyaset ---
function aiEco(c){const y=year(),maj=MAJ.includes(c.t);
 {const W=TW_[c.t]||{};while(usedT(c)<c.slots){const L=Object.keys(TK).filter(k=>canTech(c,k)&&(maj||TK[k].b!=4)&&(TK[k].k!='agr'||c.mi>25));if(!L.length)break;const sc=k=>tdays(c,k)*(TK[k].b==7?1.5:1)*(maj?1:TK[k].b==7?1.2:1)*(W[TK[k].k]||1)-(k.startsWith('mak')?40:0)+(TK[k].b==4?50:0)+rnd()*45;const S=L.map(k=>[sc(k),k]).sort((a,b)=>a[0]-b[0]);startTech(c,S[0][1])}if(c.t!=G.me||c.autoE)for(const cl in CLS)c.md[cl]=pickM(c,cl)}
 const war=c.war,thr=c.thr||0,late=y>=1937.7||war||thr>1.3;
 while(c.bq.length<2+c.f/15){if(!war&&thr>1.25&&rnd()<.3){const p=fortSite(c);if(p>=0){c.bq.push({k:'fort',p,w:0});continue}}if(war&&rnd()<.07&&c.fz!=null&&!c.bq.some(b=>b.k=='air')){const q=ZST[c.fz].filter(s=>pc(s)==c.t&&G.P[s].o==c.t).sort((a,b)=>G.P[b].v-G.P[a].v)[0];if(q!=null&&(G.P[q].ab||0)<6){c.bq.push({k:'air',p:q,w:0});continue}}const p=bestSite(c);if(p<0)break;c.bq.push({k:!late?'civ':(rnd()<.2&&!war?'civ':'mil'),p,w:0})}
 const mine=G.D.filter(d=>d.o==c.t),D=mine.length+c.tq.length,s=c.st;
 // eksik neyse fabrika oraya: hedef stok ile eldeki arasındaki açık
 const big=c.mi>8,foe=Math.max(0,...(war?foes(c.t):Object.keys(c.wg).filter(alive)).map(x=>aTot(G.C[x],'air')*(MAJ.includes(x)?.8:1))),T={inf:2200+c.mi*(war?170:75),art:70+c.mi*(war?7:3.5),tank:big?90+c.mi*8:c.mi>4?60:1,air:Math.max(20+c.mi*(war?12:5),foe*1.05),cas:Math.min(1700,big?c.mi*(war?6:2.5):c.mi>4?25:0),bmb:Math.min(1700,big?c.mi*(war?6:2.5):0)};T.air=Math.min(4200,T.air);const B={inf:4,art:2.3,tank:big?3:c.mi>4?1:0,air:c.mi>3?1.5:0,cas:c.mi>4?.7:0,bmb:big?.9:0};
 if(c.t!=G.me||c.autoE){c.pr={};for(const k in B)c.pr[k]=B[k]*((AT[k]&&aTot(c,k)>T[k]?0:.12)+1.1*clamp((T[k]-(AT[k]?aTot(c,k):s[k]))/(T[k]||1),0,1));c.pr.navy=c.navy>12&&c.mi>6?(war&&c.t!='ENG'&&c.t!='JAP'&&c.t!='USA'&&c.nr>.8?0:c.t=='ENG'&&war?1.4:c.t=='USA'||c.t=='JAP'?(c.navy>(c.t=='USA'?420:200)?.15:1):.4):0}
 const lim=war?Math.min(c.t=='CHI'?135:c.t=='RAJ'?60:c.t=='USA'?190:c.t=='JAP'?190:c.t=='ITA'?160:420,maj||c.cap<NE?60+Math.min(130,c.pop)*3.2:Math.min(c.t=='MAN'?55:46,9+c.mi*2+c.pop*(c.t in WARL?1.6:.7))):Math.min(c.t=='CHI'?85:c.t=='RAJ'?30:c.t=='USA'?(G.day<1700?45:110):c.t=='JAP'?80:300,14+c.mi*1.5+Math.min(130,c.pop)*.25)*(maj||c.cap<NE?1:.55)*(thr>1.3||c.prep?1.3:1);
 // tümen karması: sınır dağlıksa dağcı, sanayi büyükse zırhlı
 const n_={};mine.forEach(d=>n_[d.t]=(n_[d.t]||0)+1);c.tq.forEach(q=>n_[q.t]=(n_[q.t]||0)+1);const ms=mShare(c),W={mtn:.06+ms*.3,mot:big?.12:.03,tank:c.mi>20?.17:big?.08:.02};
 for(let i=0;i<(war?(c.ls>.1?16:8):4)&&D+i<lim&&c.tq.length<4+c.mi/(war?(c.ls>.1?1.5:3):6);i++){const res=war?1.35:1.2;if(mpFree(c)<20)break;const ok=t=>Object.keys(DT[t].need).every(k=>s[k]>=DT[t].need[k]*res);let ty=null,bs=-1;for(const t of['tank','mot','mtn'])if(ok(t)){const z=W[t]-(n_[t]||0)/(D+i+1);if(z>0&&z/W[t]>bs){bs=z/W[t];ty=t}}if(!ty)ty=ok('inf')?'inf':ok('mtn')?'mtn':null;if(!ty)break;train(c,ty);n_[ty]=(n_[ty]||0)+1}
}
// sınırdaki dağ ve tepe payı
function mShare(c){if(c.msd>G.day)return c.ms;let a=0,b=0;const ti=TI[c.t];for(let i=0;i<NP;i++)if(G.ct[i]==ti&&AD[i].some(q=>G.ct[q]!=ti)){a++;if('mh'.includes(PT[i]))b+=PT[i]=='m'?1:.4}c.ms=a?b/a:0;c.msd=G.day+120;return c.ms}
// tehdit gelen sınırda en değerli, az tahkimli eyalet
function fortSite(c){let b=-1,bs=0;for(const p of provOf(c.t)){const P=G.P[p];if(P.ft>=3||c.bq.some(q=>q.p==p&&q.k=='fort'))continue;let k=0;for(const q of M[p][7]){const o=G.P[q].c;if(o==c.thrBy)k=1}const v=k*(2+P.v-P.ft*1.5);if(v>bs){bs=v;b=p}}return b}
const AIW={P:.24,I:.36,K:.27,H:.09,D:.04};
function aiPol(c){if(c.t=='ISY'||inScw(c.t))return;if(!c.foc){const wok=f=>f.e.wg&&!f.e.war&&G.hist!=1&&!c.war&&!c.fd[f.id]&&((c.tem==null?1:c.tem)>(MAJ.includes(c.t)?.5:.52)&&(!MAJ.includes(c.t)||G.day>880))&&f.e.wg.some(x=>alive(x)&&!ally(c.t,x)&&!c.wg[x]&&odd2(c.t,x)>=NEED[c.id]*.8);const L=FT[c.t].filter(f=>(f.ai!==0?(!f.e.wg||f.e.war||f.y0==c.path&&c.path!='h'||wok(f)):wok(f)&&(f.b=='P'))&&(!f.y0||f.y0==c.path)&&!(G.hist==1&&HF[f.id])&&!(f.e.reg&&c.pt[f.e.reg]<.5&&c.path!='tar'&&!(f.e.pop&&f.e.pop[0][1]>.4))&&!((f.e.cw||f.e.reg)&&G.day<420+c.idx*11)&&!canFoc(c,f));if(L.length){const d=L.find(f=>f.from&&f.b=='P'),B=[...new Set(L.map(f=>f.b))];let r=rnd()*B.reduce((a,b)=>a+AIW[b],0),b=B[0];for(const q of B){b=q;if((r-=AIW[q])<0)break}const w=L.find(f=>wok(f));startFoc(c,(d&&!d.e.wg?d:null)||(w&&rnd()<.45?w:null)||d||(c.path!='h'&&L.find(f=>f.y0))||L.find(f=>f.b==b))}}
 if(c.pp>150){const next=c.le<3&&G.ten>=LAWE[c.le+1][3]&&(c.war||c.id!='dem'||G.ten>30),nm2=c.lm<3&&G.ten>=LAWM[c.lm+1][2]&&mpFree(c)<120;if(nm2){c.lm++;c.pp-=120}else if(next){c.le++;c.pp-=120}else{const a=Object.keys(ADV).find(k=>!c.adv[k]);if(a){hire(c,a)}}}
 plan(c)}
// ---- Savaş aklı ----
// karşı taraf: hedef, bloğu ve garantörleri. Başka büyük savaşta olanların gücü bölünür
const busy=(x,ex)=>{const F=foes(x).filter(f=>f!=ex);if(!F.length)return 1;const s=F.reduce((a,f)=>a+pw(f),0);return clamp(1-s/(pw(x)+s+1)*.9,.25,1)};
const touch=(a,b)=>{for(let i=0;i<N;i++)if(G.P[i].c==a)for(const q of M[i][7])if(G.P[q].c==b)return 1;return 0};
function odd2(a,b){const S=new Set(TL.filter(t=>alive(t)&&ally(t,b)));for(const g of (G.guar||{})[b]||[])if(alive(g))for(const t of TL)if(alive(t)&&ally(t,g))S.add(t);let e=0;for(const t of S)if(!ally(t,a))e+=pw(t)*busy(t,a)*(t==b?1:touch(t,a)?.8:MAJ.includes(t)?.45:.25);let m=pw(a)*busy(a,b);for(const t of TL)if(t!=a&&alive(t)&&ally(t,a))m+=pw(t)*busy(t,b)*(touch(t,b)?.6:.25);let k=1;if(!touch(a,b)){const n=navOf(G.C[a])/(navOf(G.C[b])+1);k=n>1.4?.55:.1}return m*k/(e||1)}
const NEED={fas:1.2,kom:1.3,tar:1.45,dem:1.8};
// oyuncu dahil herkes hedef olabilir; hazırlık en az bir ay sürer ve duyurulur
const minorWar=()=>(G.mw||(G.mw=[])).filter(w=>atWar(w[0],w[1])).length;
function plan(c){const t=c.t,L=Object.keys(c.wg).filter(x=>alive(x)&&!ally(t,x)&&!atWar(t,x)&&!inScw(x)&&x!='ISY');if(c.war||c.ov||!L.length||G.day<(c.calm||0)){c.prep=null;return}
 if(c.prep){const x=c.prep.x;if(!L.includes(x)||(G.pact[wk(t,x)]||0)>G.day){c.prep=null;return}if(G.day<c.prep.d)return;const o=odd2(t,x);if(o>=NEED[c.id]*.92){c.prep=null;(G.mw=G.mw||[]).push([t,x,G.day]);declare(t,x)}else{c.prep=null;c.calm=G.day+200;if(x==G.me)log(`${thn(nm(t),1)} called off its war preparations`,1)}return}
 const maj=MAJ.includes(t);if(!maj){if(minorWar()>=3)return;const l=(G.mw||[])[(G.mw||[]).length-1];if(l&&G.day-l[2]<90)return}
 let b=null,bo=0;for(const x of L){if((G.pact[wk(t,x)]||0)>G.day||(G.C[x].gr||0)>G.day&&G.C[x].gr<1e8)continue;if(c.id=='dem'&&G.ten<25)continue;if(!maj&&c.fac&&facOf(x)&&MAJ.some(m=>alive(m)&&facOf(m)==facOf(x)&&!atWar(m,t)))continue;const o=odd2(t,x)*(x==G.me?.72:1);if(o>=NEED[c.id]&&o>bo){bo=o;b=x}}
 if(b&&rnd()<(maj?.25:.35)){c.prep={x:b,d:G.day+30+Math.round(rnd()*35)};if(b==G.me)log(`${thn(nm(t),1)} is massing troops on our border, war may be near!`,2,c.cap);else if(maj||MAJ.includes(b))log(`${thn(nm(t),1)} is massing troops on the border with ${thn(nm(b))}`,1)}}
// sınırlı amaçlı savaş: talep edilen toprağı alan ya da yıpranan küçük devlet barışa döner
const inMw=(a,b)=>(G.mw||[]).find(w=>!w[3]&&(w[0]==a&&w[1]==b||w[0]==b&&w[1]==a));
function mwDay(){if(!G.mw)return;for(const w of G.mw){if(w[3]||!alive(w[0])||!alive(w[1])||!atWar(w[0],w[1])){w[3]=1;continue}const[a,b,d]=w,y=G.day-d;if(y<25||foes(a).length>1||foes(b).length>1)continue;const l=lossOf(b),m=lossOf(a);
  if(l>.36&&a!=G.me){if(b!=G.me)terms(a,b,w);else if(!w[4]&&hook.ask){w[4]=1;hook.ask(`${thn(nm(a),1)} sent its peace terms: it will take the border lands it has captured and end the war. If you refuse, the war goes on.`,[["Accept the terms",()=>terms(a,b,w)],["Fight on",()=>{}]])}continue}
  if(m>.36&&b!=G.me&&a!=G.me){terms(b,a,w);continue}
  if(a!=G.me&&b!=G.me&&y>420&&rnd()<.02){w[3]=1;peace(a,b);calm2(a,b)}}}
function calm2(a,b){[a,b].forEach(t=>{G.C[t].calm=G.day+540});delete G.C[a].wg[b];delete G.C[b].wg[a];G.pact[wk(a,b)]=G.day+1000}
// galip, yenilenin toprağının en çok üçte birini alır: sınırdan başlayarak elindeki eyaletler
function terms(a,b,w){w[3]=1;const L=[];let tot=0;for(let i=0;i<N;i++)if(G.P[i].o==b&&!(M[i][5]&2)){tot+=G.P[i].v;if(pc(i)==a&&i!=G.C[b].cap)L.push(i)}const own=provOf(a).filter(i=>G.P[i].o==a);L.sort((x,y)=>(M[x][7].some(q=>G.P[q].o==a)?0:1)-(M[y][7].some(q=>G.P[q].o==a)?0:1)||G.P[y].v-G.P[x].v);const T=[];let v=0;for(const i of L){if(T.length&&v+G.P[i].v>tot*.34)continue;T.push(i);v+=G.P[i].v}
 delete G.W[wk(a,b)];T.forEach(i=>flip(i,a));calm2(a,b);warFlags();for(let p=0;p<NP;p++){const o=G.P[PS[p]].o,c=pc(p);if((o==a||o==b)&&(c==a||c==b)&&c!=o)setC(p,o)}const B=G.C[b];if(pc(B.cap)!=b)newCap(b);B.stab=Math.max(.3,B.stab-.1);fixDivs();log(`${thn(nm(a),1)} and ${thn(nm(b))} made peace${T.length?`: ${T.map(sn).join(', ')} passed to ${thn(nm(a))}`:''}`,1,T[0]);hook.map&&hook.map()}
// güçlü müttefik, silahı biten müttefike gönderir; tehdit ölçülür
function think(c){const t=c.t;let th=0,by=null;for(const x of TL){if(x==t||!alive(x)||ally(x,t)||(G.pact[wk(t,x)]||0)>G.day)continue;const g=G.C[x];if(!(g.wg[t]||(['fas','kom'].includes(g.id)&&!inScw(x))))continue;if(!touch(t,x))continue;const r=pw(x)*busy(x,t)/(pw(t)+.1)*(g.wg[t]?1.6:.7);if(r>th){th=r;by=x}}c.thr=th;c.thrBy=by;
 if(c.fac&&c.st.inf>14000)for(const x of TL){const X=G.C[x];if(x!=t&&alive(x)&&ally(x,t)&&X.war&&X.st.inf<1200&&x!=G.me){const k=.15;for(const q of['inf','art'])if(c.st[q]>0){X.st[q]+=c.st[q]*k;c.st[q]*=1-k}break}}
 // zayıf ve yalnız ülke, sınırdaki saldırgana karşı ötekiyle anlaşır
 if(!c.fac&&!c.war&&th>1.4&&by&&by!=G.me&&!G.C[by].wg[t]&&G.hist!=1&&rnd()<.05){G.pact[wk(t,by)]=G.day+600;log(`${thn(nm(t),1)} and ${thn(nm(by))} signed a non-aggression pact`,1)}}
function hire(c,a){if(c.adv[a]||c.pp<120)return;c.pp-=120;c.adv[a]=1;add(c.m,ADV[a][2]);if(ADV[a][3]){c.stab=Math.min(1,c.stab+ADV[a][3].stab);c.sb=(c.sb||0)+ADV[a][3].stab}}
function events(){const s=dstr(G.day);
 if(!G.ev.sovm&&alive('SOV')&&alive('GER')&&atWar('GER','SOV')&&G.day-(G.W['GER|SOV']||0)>9){G.ev.sovm=1;const c=G.C.SOV;if(G.hist==1){eff(c,{divs:{inf:90,tank:4},mod:{prod:.25,def:.8,org:.35},stock:{inf:110000,art:900,tank:600}});add(G.C.GER.m,{atk:-.48,def:-.15})}else{const r=G.sk=1.3+rnd()*.55;eff(c,{divs:{inf:Math.round(78*r),tank:4},mod:{prod:.2,def:.56*r,org:.26*r},stock:{inf:85000*r,art:800,tank:500}});add(G.C.GER.m,{atk:-.47*r+.04,def:-.12})};log("The Soviet Union declared total mobilisation",1)}
 // kiralama-ödünç verme ve Ural fabrikaları
 if(G.ev.sovm&&G.day%7==0&&alive('SOV')&&alive('GER')&&atWar('GER','SOV')){const k=G.hist==1?1:lossOf('SOV')>.1?.85:.3;add(G.C.SOV.st,{inf:14000*k,art:200*k,tank:180*k,air:42*k,cas:28*k,bmb:10*k})}
 if(G.ev.sovm&&!G.ev.sov2&&s>='1941-09'&&alive('SOV')&&alive('GER')&&atWar('GER','SOV')){G.ev.sov2=1;eff(G.C.SOV,G.hist==1?{divs:{inf:120,mot:14,tank:20},mod:{atk:.2,def:.12,org:.1,prod:.15},stock:{inf:110000,art:1500,tank:1500,air:800,cas:500,bmb:200}}:{divs:{inf:Math.round(85*(G.sk||1)),mot:10,tank:16},mod:{atk:.2,def:.14,org:.08,prod:.15},stock:{inf:75000,art:1000,tank:1000,air:550,cas:330,bmb:120}});log("Soviet industry east of the Urals has reached full capacity",1)}for(const e of EV){if(G.ev[e.id]||s<e.on)continue;if(!alive(e.c)){G.ev[e.id]=1;continue}if(G.hist&&e.c!=G.me||e.me&&e.c!=G.me){G.ev[e.id]=1;continue}if(s>e.on.slice(0,3)+(+e.on[3]+3)){G.ev[e.id]=1;continue}if(!e.ok())continue;G.ev[e.id]=1;if(e.c==G.me)hook.ask&&hook.ask(e.q,[["Accept",e.yes],["Refuse",()=>{}]]);else e.yes()}}
// --- günlük döngü ---
// tuhaf savaş: Polonya düştükten sonra Batı taarruzuna kadar bekleme
// yorgun ordu saldırmaz, toparlanır
// Fransa ve Britanya savaşın ilk yıllarında ancak açık üstünlükte saldırır
const careful=c=>G.hist&&(c.t=='FRA'||c.t=='ENG')&&atWar(c.t,'GER')&&G.day<2340&&(c.rt=ratio(c.t))<1.9;
function tired2(c){let o=0,n=0;for(const d of G.D)if(d.o==c.t){o+=d.g/maxOrg(c,d.t)*d.s;n++}return n>0&&o/n<((c.rt||1)>1.4?.42:.52)}
function tired(c){let o=0,n=0;for(const d of G.D)if(d.o==c.t){o+=d.g/maxOrg(c,d.t)*d.s;n++}return n>0&&o/n<.62}
const phoney=c=>(!G.hist||G.day<_hd('400509'))&&(c.t=='GER'||c.t=='FRA'||c.t=='ENG')&&c.t!=G.me&&alive('FRA')&&alive('GER')&&atWar('GER','FRA')&&!atWar('GER','BEL')&&dstr(G.day)<'1940-05-01'&&(c.t!='GER'||!alive('POL')&&foes('GER').every(x=>x!='NOR'&&x!='DEN'));
// --- ideoloji ---
const ppDay=c=>2.6-(c.foc?1:0)+(c.stab-.5)*1.5+(MAJ.includes(c.t)?.4:0);
function shiftP(c,k,v){const P=c.pt,r=1-P[k];if(r<.001)return;v=clamp(v,-P[k],r*.96);for(const q in P)P[q]=q==k?P[q]+v:P[q]*(r-v)/r}
function polDay(c){if(c.t!=G.me&&c.pt[c.id]<.35)shiftP(c,c.id,.01);if(!c.pa)return;let v=.0012;if(c.cmp>0){c.cmp--;v+=.0012}shiftP(c,c.pa,v)}
function rename(c,n){if(!n||n==CT[c.t][0])delete c.nm;else c.nm=n;hook.map&&hook.map()}
const regName=(t,id,n)=>n||(id==CT[t][2]?'':(RN[t]||{})[id]||(id=='kom'?`People's Republic of ${CT[t][0]}`:''));
function setReg(c,id,n){const t=c.t,o=c.id;c.id=id;if(c.pt[id]<.55)shiftP(c,id,.55-c.pt[id]);if(o!=id)c.stab=clamp(c.stab-.1,.1,1);rename(c,regName(t,id,n));if(c.fac&&facBad(id,c.fac)&&!c.war&&!c.ov){log(`${thn(nm(t),1)} left ${thn(G.facn[c.fac])}`,1);c.fac='';warFlags()}if(c.pa==id)c.pa=null;c.cmp=0;log(`${thn(CT[t][0],1)} changed regime: ${IDE[id]}${c.nm?`, new name ${c.nm}`:''}`,1,c.cap)}
// destek yarıyı geçtiyse barışçıl geçiş, yoksa iç savaş
function regime(c,id,n){if(c.id==id)return rename(c,regName(c.t,id,n));if(c.t!=G.me||c.pt[id]>=.5)return setReg(c,id,n);hook.ask&&hook.ask(`${IDE[id]} support is ${Math.round(c.pt[id]*100)}%. It is still below half, so the old regime is resisting. If you force it now, civil war breaks out; if you hold back, you can raise support on the Politics screen and hold a referendum.`,[["Risk the civil war",()=>civil(c,id,n)],["Build up support",()=>{}]])}
// iç savaş: ülke parti desteğine göre ikiye ayrılır; eski rejim ISY olarak savaşır
function civil(c,id,n){const t=c.t,own=[];for(let i=0;i<N;i++)if(G.P[i].o==t&&G.P[i].c==t&&!(M[i][5]&2))own.push(i);if(own.length<4||c.war||alive('ISY')||G.cw)return setReg(c,id,n);
 const old=c.id,onm=c.nm||'',sh=1-clamp(id==old?.5:c.pt[id]+.08,.38,.62),opt={...c.pt},vv=i=>i==c.cap?6:G.P[i].v,tot=own.reduce((a,i)=>a+vv(i),0);const seed=own.filter(i=>i!=c.cap).sort((a,b)=>dist(b,c.cap)*(1+G.P[b].v*.04)-dist(a,c.cap)*(1+G.P[a].v*.04))[0];let v=0;const S=new Set();for(const i of own.filter(i=>i!=c.cap).sort((a,b)=>dist(a,seed)-dist(b,seed))){if(S.size>=own.length-2||v>=tot*sh)break;S.add(i);v+=vv(i)}
 const k=v/tot;setReg(c,id,n);const R=G.C.ISY,X=[...S];for(const i of X){G.P[i].o=G.P[i].h='ISY';for(const p of SP[i])if(pc(p)==t)setC(p,'ISY')}
 G.cw={t,id,old,onm,opt,own,pop:c.pop,d:G.day,gr:c.gr||0};Object.assign(R,{dead:0,cp:0,ls:0,lost:0,used:0,id:old,fac:'',ov:null,pp:50,stab:.5,le:Math.max(1,c.le),lm:Math.max(1,c.lm),pop:c.pop*k,navy:c.navy*k,m:{...c.m},tk:{...c.tk},rs:[],bq:[],tq:[],fd:{},foc:null,adv:{},wg:{},opi:{},pt:opt,mode:'off',cap:X.sort((a,b)=>G.P[b].v-G.P[a].v)[0],gr:1e9,st:{},pr:{inf:4,art:2,tank:0,air:1,navy:0},ef:c.ef,nm:(id==old?"Loyalist ":IDE[old]+' ')+CT[t][0]});
 for(const q in c.st){R.st[q]=c.st[q]*k;c.st[q]*=1-k}c.pop*=1-k;c.navy*=1-k;c.gr=1e9;const D=G.D.filter(d=>d.o==t).sort(()=>rnd()-.5),m=Math.round(D.length*k),mine=own.filter(i=>!S.has(i));D.forEach((d,i)=>{d.path=[];d.r=0;d.iv=0;if(i<m){d.o='ISY';d.man=0;c.used-=DT[d.t].mp;R.used+=DT[d.t].mp;if(pc(d.p)!='ISY')d.p=X[i%X.length]}else if(pc(d.p)!=t)d.p=mine[i%mine.length]});
 const w=mine.filter(i=>M[i][7].some(q=>S.has(q)));for(let i=0;i<4;i++){const p=(w.length?w:mine)[i%(w.length||mine.length)];mkDiv(t,'inf',p,.8);if(i<3)mkDiv(t,'inf',mine[i*7%mine.length],.8);mkDiv('ISY','inf',X[i%X.length],.7)}
 G.W[wk(t,'ISY')]=G.day;G.ten=Math.min(100,G.ten+3);reidx();warFlags();hook.map&&hook.map();log(`Civil war: ${thn(nm(t),1)} is fighting ${thn(nm('ISY'))}`,2,c.cap);hook.war&&t==G.me&&hook.war('ISY',t)}
function cwDay(){if(G.cw&&cwOne(G.cw,'ISY',600))G.cw=null;scwDay()}
// K: iç savaş kaydı, R: karşı tarafın etiketi. Biri ülkenin neredeyse tamamını alınca ya da süre dolunca biter
function cwOne(K,Z,lim){const c=G.C[K.t];let a=0,b=0;for(const i of K.own){const v=G.P[i].v;if(pc(i)==Z)b+=v;else if(!atWar(pc(i),K.t))a+=v}const s=a+b||1,late=G.day-K.d>lim,f=K.force;/* kuşatılan son kent sonsuza dek dayanamaz */K.az=Math.min(a,b)/s<.29?(K.az||0)+1:0;if(!f&&b/s>.1&&a/s>.12&&!late&&K.az<100&&alive(K.t))return 0;const win=f?f=='a':a>=b&&alive(K.t);const X=G.C[Z];
 for(let p=0;p<NP;p++)if(G.ct[p]==TI[Z])setC(p,K.t);for(const P of G.P){if(P.o==Z)P.o=K.t;if(P.h==Z)P.h=K.t}
 for(const d of G.D)if(!win&&d.o==K.t)d.x=1;else if(d.o==Z){if(win)d.x=1;else d.o=K.t}G.D=G.D.filter(d=>!d.x);c.used=0;for(const d of G.D)if(d.o==K.t)c.used+=DT[d.t].mp;for(const k in c.st)c.st[k]+=(X.st[k]||0)*.7;c.navy+=X.navy;c.pop=K.pop*(K.scw?.95:.98);c.gr=K.gr;kill(Z);if(!win){c.id=K.old;c.pt=K.opt;rename(c,K.onm)}c.stab=win?.55:.45;if(K.t!=G.me)cutTo(K.t,Math.round(8+c.mi*1.5));if(pc(c.cap)!=K.t)newCap(K.t);if(K.scw){if(K.yr)add(c.m,{atk:.3});c.calm=G.day+800;add(c.m,{prod:-.06,atk:SCM,def:-.4});if(G.P[PN.Madrid].o==K.t)c.cap=PN.Madrid;log(`The Spanish Civil War is over: the ${c.id=='fas'?"Nationalists":"Republicans"} won`,2,c.cap)}else log(win?`The civil war is over: ${thn(nm(K.t))} won`:"The civil war is lost, the old regime has returned",2,c.cap);fixDivs();hook.map&&hook.map();hook.cw&&K.t==G.me&&hook.cw(win);return 1}
function cutTo(t,n){const D=G.D.filter(d=>d.o==t);D.slice(n).forEach(d=>{d.x=1;G.C[t].used-=DT[d.t].mp});G.D=G.D.filter(d=>!d.x);reidx()}
// ---- İspanya İç Savaşı ----
const SCM=.6,inScw=t=>!!G.scw&&(t=='SPA'||t=='NAS'),SCD=198;// 17 Temmuz 1936
const MLY=['Sevilla','Córdoba','Granada','Zaragoza','Valladolid','Vigo','A Coruña','Elorz','Ponferrada','Plasencia','Soria','Palma','Tetuan'];
// side: SPA etiketinin (oyuncu ya da Cumhuriyet) tarafı; karşı taraf NAS etiketini alır
function scwStart(side){const c=G.C.SPA,R=G.C.NAS,own=[],col=PN.Tetuan;for(let i=0;i<N;i++)if(G.P[i].o=='SPA'&&G.P[i].c=='SPA')own.push(i);const ml=own.filter(i=>MLY.includes(M[i][0])),rp=own.filter(i=>!ml.includes(i));if(ml.length<3||rp.length<3||c.war)return;
 const N_=side=='N',X=N_?rp:ml,Y=N_?ml:rp,onm=c.nm||'',opt={dem:.3,fas:.5,kom:.08,tar:.12},opr={dem:.55,fas:.08,kom:.3,tar:.07};
 for(const i of X){G.P[i].o=G.P[i].h='NAS';for(const p of SP[i])if(pc(p)=='SPA')setC(p,'NAS')}
 G.scw={scw:1,t:'SPA',n:N_?'SPA':'NAS',old:N_?'dem':'fas',onm:'',opt:N_?opr:opt,own:own.filter(i=>i!=col),pop:c.pop,d:G.day,gr:c.gr||0};
 Object.assign(R,{dead:0,cp:0,ls:0,lost:0,used:0,id:N_?'dem':'fas',fac:'',ov:null,pp:60,stab:.6,le:1,lm:2,pop:c.pop*.5,navy:c.navy*.45,m:{...c.m},tk:{...c.tk},rs:[],bq:[],tq:[],fd:{},foc:null,adv:{},wg:{},opi:{},pt:{...(N_?opr:opt)},mode:'off',cap:N_?PN.Madrid:PN.Valladolid,gr:1e9,st:{},pr:{inf:4,art:2,tank:0,air:1,navy:0},ef:.7,q:{...c.q},md:{...c.md},nm:N_?"Spanish Republic":"Nationalist Spain"});
 for(const q in c.st){R.st[q]=c.st[q]*.5;c.st[q]*=.5}c.pop*=.5;c.navy*=.55;c.gr=1e9;c.id=N_?'fas':'dem';c.pt={...(N_?opt:opr)};c.lm=Math.max(2,c.lm);if(N_)c.cap=PN.Valladolid;rename(c,N_?"Nationalist Spain":"Spanish Republic");
 G.D=G.D.filter(d=>d.o!='SPA');c.used=0;const put=(t,l,n,k)=>{const big=l.slice().sort((a,b)=>G.P[b].v-G.P[a].v);for(let i=0;i<n;i++)mkDiv(t,i%6==5?'mtn':'inf',big[i%Math.min(big.length,9)],k)};
 const nk=G.dgt?.72:1;put(N_?'SPA':'NAS',ml,Math.round(38*nk),.7);put(N_?'NAS':'SPA',rp,50,.75);for(let i=0;i<4;i++)mkDiv(N_?'SPA':'NAS','inf',PN.Sevilla,1);
 const nm_=G.C[G.scw.n],rm=G.C[N_?'NAS':'SPA'];/* milis ordular: taarruz zayıf, siper güçlü; cepheler yavaş oynar */for(const z of[nm_,rm])add(z.m,{atk:-SCM,def:.4});add(nm_.m,{org:.05,atk:.05});add(rm.m,{def:.08});if(G.me=='SPA'){add(R.m,{def:.6,org:.12});add(R.st,{inf:6000,art:200})}add(nm_.st,{inf:3500,art:120});add(rm.st,{inf:4500,art:100,air:60});{/* her oyunda dış destek aynı değil: bazen Cumhuriyet daha dirençli çıkar */const z=G.hist==1?0:rnd();add(rm.m,{def:.05});if(z>.66){G.scw.rs=1;add(rm.m,{org:.1,atk:.16,def:.1});add(rm.st,{inf:7000,art:220,tank:40,air:80});add(nm_.m,{atk:-.06,def:-.05})}}for(const n of['Madrid','Barselona','Valensiya','Bilbao','Zaragoza','Sevilla','Valladolid'])G.P[PN[n]].ft=Math.max(G.P[PN[n]].ft,2);
 G.W[wk('SPA','NAS')]=G.day;G.ten=Math.min(100,G.ten+4);reidx();warFlags();for(const t of['SPA','NAS'])staff(G.C[t],'def');hook.map&&hook.map();log("The Spanish Civil War has begun",2,PN.Madrid);if(G.me=='SPA')hook.war&&hook.war(N_?'SPA':'NAS',N_?'NAS':'SPA');else hook.scw&&hook.scw()}
// taarruz mevsimleri: iki taraf da sürekli saldıramaz
// her taarruz belli bir ilerlemeden sonra tükenir
const scwSh=()=>{let a=0,s=0;for(const i of G.scw.own){const v=G.P[i].v;s+=v;if(pc(i)==scwT('n'))a+=v}return a/(s||1)};
const scwOff=t=>{const K=G.scw,p=Math.floor((G.day-K.d)/60)%6,n=t==scwT('n');if((K.sh-K.s0)*(n?1:-1)>.08)return false;return n!=!!K.rs?p==1||p==3||p==4:p==2||p==5};
const scwT=x=>x=='n'?G.scw.n:G.scw.n=='SPA'?'NAS':'SPA';// n: milliyetçiler, r: cumhuriyetçiler
function scwDay(){if(!G.scw){if(G.day==SCD&&!G.ev.scw&&alive('SPA')&&!G.C.SPA.war&&!(G.hist==0&&rnd()<.15)){G.ev.scw=1;if(G.me=='SPA')hook.ask&&hook.ask("The garrison in Morocco has risen and the revolt is spreading to the peninsula. Spain is splitting in two. Which side will you lead?",[["The Republic",()=>scwStart('R')],["Nationalists",()=>scwStart('N')]]);else scwStart('R')}return}
 const K=G.scw;K.sh=scwSh();if(K.s0==null||(G.day-K.d)%60==0)K.s0=K.sh;if(G.me=='SPA'){/* oyuncunun taarruzu da soluklanmak zorunda */const y=(K.sh-K.s0)*(scwT('n')=='SPA'?1:-1)>.08?1:0;if(y!=(K.yr||0)){K.yr=y;add(G.C.SPA.m,{atk:y?-.3:.3});log(y?`Our offensive is spent: the troops will rest for ${60-(G.day-K.d)%60} days`:"The troops are rested, attacks are possible again",1)}}const n=G.C[scwT('n')],r=G.C[scwT('r')],D=G.day-K.d,ok=(t,...ids)=>alive(t)&&t!=G.me&&ids.includes(G.C[t].id)&&!G.C[t].war;
 if(D%30==10){for(const t of['GER','ITA'])if(ok(t,'fas'))add(n.st,{inf:1700,art:35,tank:t=='ITA'?22:12,air:t=='GER'?35:28});if(ok('SOV','kom'))add(r.st,{inf:2300,art:60,tank:45,air:45});if(ok('FRA','kom'))add(r.st,{inf:2500,art:80,air:50});if(ok('POR','fas','tar'))add(n.st,{inf:400})}
 const vol=(c,k,w)=>{for(const q in k)for(let i=0;i<k[q];i++){const p=pc(c.cap)==c.t?c.cap:provOf(c.t)[0];if(p!=null)at[p].push(mkDiv(c.t,q,p,1))}log(w,1,c.cap)};
 if(D==112&&ok('GER','fas')){add(n.st,{air:110});add(n.m,{atk:.02});log("Germany sent an air unit to the Nationalists",1)}if(D==105&&ok('SOV','kom'))vol(r,{inf:4},"The International Brigades reached Madrid");if(D==170&&ok('ITA','fas'))vol(n,{inf:3,mot:1},"Italian volunteers joined the Nationalists");
 if(G.hist==1&&dstr(G.day)>='1939-03-28'&&G.me!='SPA')K.force=scwT('n')=='SPA'?'a':'b';
 if(cwOne(K,'NAS',1150))G.scw=null}
// oyuncunun yardımı
const scwNo={sil:c=>c.st.inf<1500||c.st.art<30?"Needs 1,500 rifles and 30 artillery":c.pp<10?"Needs 10 political power":'',gon:c=>c.pp<25?"Needs 25 political power":(c.volN||0)>=4?"Four times at most":c.st.inf<1800||c.st.art<72?"Needs 1,800 rifles and 72 artillery":mpFree(c)<20?"Not enough manpower":''};
function scwAid(c,x,k){const Z=G.C[x];if(!G.scw||scwNo[k](c))return;if(k=='sil'){c.pp-=10;c.st.inf-=1500;c.st.art-=30;Z.st.inf+=1500;Z.st.art+=30}else{c.pp-=25;c.st.inf-=1800;c.st.art-=72;c.lost+=20;c.volN=(c.volN||0)+1;if(c.volN<4)add(c.m,{atk:.01,def:.01});const p=pc(Z.cap)==x?Z.cap:provOf(x)[0];for(let i=0;i<2;i++)at[p].push(mkDiv(x,'inf',p,1))}Z.opi[c.t]=Math.min(100,(Z.opi[c.t]||0)+15);c.opi[x]=Math.min(100,(c.opi[x]||0)+15)}
// Siyaset ekranındaki kararlar
const POLC={hire:150,dis:75,cmp:25,disc:50,ref:100};
const polNo={
hire:(c,k)=>c.id==k?"Already in power":c.pa==k?"In office":c.pp<150?"Needs 150 political power":'',
dis:c=>!c.pa?"Ideology adviser first":c.pp<75?"Needs 75 political power":'',
cmp:c=>!c.pa?"Ideology adviser first":!c.dis?"Open the political debate first":c.cmp>0?`${plr(c.cmp,'more day','more days')} to go`:c.pp<25?"Needs 25 political power":'',
disc:c=>!c.pa?"Ideology adviser first":!c.dis?"Open the political debate first":c.stab<.2?"Stability is too low":c.pp<50?"Needs 50 political power":'',
ref:c=>!c.pa?"Ideology adviser first":!c.dis?"Open the political debate first":c.ov?"A puppet cannot choose its regime":c.war?"Not possible in wartime":c.pt[c.pa]<.5?"Support must be at least 50%":c.pp<100?"Needs 100 political power":'',
civ:c=>!c.pa?"Ideology adviser first":!c.dis?"Open the political debate first":c.ov?"A puppet cannot choose its regime":c.war||G.cw?"Not possible in wartime":c.pt[c.pa]<.3?"Support must be at least 30%":''};
const polDo={hire(c,k){c.pp-=150;c.pa=k;c.cmp=0},dis(c){c.pp-=75;c.dis=1},cmp(c){c.pp-=25;c.cmp=60;c.stab=Math.max(.05,c.stab-.04)},disc(c){c.pp-=50;shiftP(c,c.pa,.05);c.stab=Math.max(.05,c.stab-.07)},ref(c){c.pp-=100;setReg(c,c.pa)},civ(c){civil(c,c.pa)}};
// günün işleri saatlere yayılır: ülkeler sırayla, hava, deniz ve ikmal kendi saatinde çalışır
function hourTick(){if(G.pc)return;if(!G.A)hdInit();G.h=(G.h||0)+1;if(G.h>=24){G.h=0;dayTick()}const h=G.h;if(h>0&&h<21)for(let i=h-1;i<TL.length;i+=20)ctyDay(TL[i]);if(h==4)micro();else if(h==9)airDay();else if(h==14)navDay();else if(h==18){if(G.day%3==0)supply()}else if(h==21)daily();combat();moves()}
const dayRun=()=>{for(let i=0;i<24;i++)hourTick()};
function ctyDay(t){const c=G.C[t];if(c.dead)return;econ(c);
  for(const r of c.rs)if((r.l-=EKS[r.n||1])<=0){r.done=1;gain(c,r.k);if(t==G.me)log(`Research completed: ${tname(t,r.k)}`)}c.rs=c.rs.filter(r=>!r.done);
  if(c.foc&&--c.foc.l<=0){const f=FI[t][c.foc.id];c.foc=null;c.fd[f.id]=1;if(t==G.me)log(`Focus completed: ${f.n}`,1);if(!f.gone||!upr(f.gone))eff(c,f.e);const K=IKL[f.id];if(K&&!c.dead){if(t==G.me&&hook.ikl)hook.ikl(f,K);else eff(c,K[1+(rnd()*2|0)][1])}if(c.dead)return}
  if(c.just){if(!alive(c.just.x))c.just=null;else if(--c.just.l<=0){c.wg[c.just.x]=1;if(t==G.me)log(`War goal against ${thn(nm(c.just.x))} is ready`,1);c.just=null}}
  const k=G.day+c.idx;
  if(t!=G.me){if(k%7==0){if(k%28==0||c.thr==null)think(c);aiEco(c);aiPol(c)}}else if(c.autoE&&k%7==0){aiEco(c);if(c.pp>170&&c.lm<3&&mpFree(c)<60&&(c.war||G.ten>=LAWM[c.lm+1][2])){c.lm++;c.pp-=120}}
  if(c.war){if(k%5==0)c.nr=navyR(t)}
  if(t!=G.me||c.mode!='man'){if(c.war?k%(MAJ.includes(t)||t==G.me||t=='CHI'||c.fr?3:7)==0:k%14==0)staff(c,inScw(t)&&t!=G.me?(scwOff(t)?'off':'def'):c.mode=='man'?'off':t==G.me&&inScw(t)&&G.scw.yr?'def':t!=G.me&&(phoney(c)||(c._eski?tired(c):tired2(c)||careful(c)))?'def':c.mode);if(c.war&&k%8==0&&c.navy>14&&(t!=G.me||c.mode=='off')){invade(c);if(t!=G.me&&(t=='JAP'||t=='USA')){invade(c,1);invade(c,2)}}}
 }
function dayTick(){G.day++;events();histDay();cwDay();mwDay();tempo();dunyaDay();
 for(const t of TL)if(G.C[t].war&&!G.C[t].dead)capCheck(t);
 G.ten=Math.min(100,G.ten+.004);
}
