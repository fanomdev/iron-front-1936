// Türkçe kaynaktan üretilir: en/yap.mjs
// ---- Teslim, sürgün hükümeti ve barış konferansı ----
// Teslim olan ülke toprağının sahibi kalır, işgalci yalnızca denetler. Blokun bütün büyükleri teslim olunca konferans toplanır.
const bloc=t=>{const c=G.C[t];return c.cp?(c.xf||t):(c.fac||t)};
function capCheck(t){if(G.cw&&(t=='ISY'||t==G.cw.t)||inScw(t))return;if(t!=G.me&&foes(t).length==1&&foes(t)[0]!=G.me&&inMw(t,foes(t)[0]))return;const c=G.C[t],l=lossOf(t),lim=capLim(t);c.ls=l/lim;if(l<lim&&!(G.hist!=1&&t!=G.me&&l>.6&&husk(t))||G.day<(c.gr||0)||(G.hist==1&&t!=G.me&&HCAP[t]&&G.day<hday(HCAP[t])))return;const w=topOcc(t);if(w)capitulate(t,w)}
// elinde neredeyse hiç toprak kalmayan ülke direnemez
function husk(t){let a=0,b=0;for(const i of CORE[t]){const v=G.P[i].v;b+=v;if(pc(i)==t)a+=v}return b&&a/b<.07&&provOf(t).length<4}
function topOcc(t){const occ={};for(const i of CORE[t]){const x=G.P[i].c;if(x!=t&&atWar(t,x))occ[x]=(occ[x]||0)+G.P[i].v}return Object.keys(occ).sort((a,b)=>occ[b]-occ[a])[0]}
function capitulate(t,w){const c=G.C[t];if(G.hist==2&&t=='FRA'&&!c.nm&&ai('FRA','GER')&&sideOf(w)=='X'&&atWar('GER','FRA')&&rnd()<.75){log("France signed an armistice: the north is occupied, a Vichy government rules the south",2,c.cap);return vichy()}
 log(`${thn(nm(t),1)} has surrendered!`,2,c.cap);const f=c.fac,heir=f&&['ENG','GER','SOV',...TL].find(x=>x!=t&&alive(x)&&G.C[x].fac==f);
 const mrs=G.mr&&t=='POL'&&w=='GER'&&alive('SOV')?cellS(...DOGU):[];
 for(let i=0;i<N;i++){const P=G.P[i];if(mrs.includes(i)&&P.o==t){flip(i,'SOV');continue}
  for(const p of SP[i])if(pc(p)==t)setC(p,P.o==t?((M[i][5]&2)&&heir?heir:w):alive(P.o)?P.o:w)}
 const W=G.C[w];W.pop+=c.pop*.12;add(W.st,{inf:c.st.inf*.4,art:c.st.art*.4,tank:c.st.tank*.4,air:c.st.air*.2});if(heir)G.C[heir].navy+=c.navy*.35;
 Object.assign(c,{dead:1,cp:1,xf:f,fac:'',war:0,foc:null,tq:[],bq:[],just:null,used:0,navy:c.navy*.3});G.D=G.D.filter(d=>d.o!=t);reidx();warFlags();fixDivs();hook.map&&hook.map();
 if(t==G.me)hook.over&&hook.over(true);confCheck(t)}
// kurtarılan ülke savaşa geri döner
function freeUp(t,by){const c=G.C[t];Object.assign(c,{dead:0,cp:0,ls:0,lost:0,gr:G.day+90});if(c.xf&&TL.some(x=>x!=t&&alive(x)&&facOf(x)==c.xf))c.fac=c.xf;for(let p=0;p<NP;p++)if(G.P[PS[p]].o==t&&alive(pc(p))&&ally(pc(p),t))setC(p,t);if(pc(c.cap)!=t)newCap(t);warFlags();c.st.inf+=4000;c.st.art+=150;if(pc(c.cap)==t)for(let i=0;i<4;i++)at[c.cap].push(mkDiv(t,'inf',c.cap,.8));log(`${thn(nm(t),1)} was liberated and rejoined the war`,2,c.cap);hook.map&&hook.map()}
function newCap(t){const l=provOf(t).sort((a,b)=>G.P[b].v-G.P[a].v);if(l.length)G.C[t].cap=l[0]}
function confCheck(x){const k=bloc(x),mem=TL.filter(t=>(alive(t)||G.C[t].cp)&&bloc(t)==k),maj=mem.filter(t=>MAJ.includes(t));if(!(maj.length?maj:mem).every(t=>G.C[t].cp))return;const W=TL.filter(t=>alive(t)&&!mem.includes(t)&&mem.some(m=>atWar(t,m)));if(W.length)startConf(mem.filter(t=>G.C[t].cp||W.some(w=>atWar(w,t))),W)}
// --- konferans ---
const CSC=1.35,ACTN={take:"Annex",pup:"Make a puppet",lib:"Liberate",gov:"Change regime"};
const CID={fas:{take:.9,lib:1.3,pup:.95,gov:1},kom:{take:1,lib:1.3,pup:.9,gov:1},dem:{take:1.3,lib:.9,pup:1.2,gov:.9},tar:{take:1,lib:1,pup:1,gov:1}};
const UNC=[1,1.15,1.5,2.17,3.47,5.55,8.88,15];
const sval=i=>{const P=G.P[i],co=M[i][5]&2;return Math.round(10+(co?0:Math.min(48,4+P.v*5))+P.f*5+P.m*8+P.ft+Math.min(30,M[i][6]/100))};
function startConf(L,W){const v={},S=[];for(let i=0;i<N;i++)if(L.includes(G.P[i].o)){S.push(i);v[i]=sval(i)}const sum=S.reduce((a,i)=>a+v[i],0)*CSC;const p={};let ps=0;for(const t of W){p[t]=L.reduce((a,x)=>a+((G.wp[t]||{})[x]||0),0);ps+=p[t]}W=W.filter(t=>p[t]>0||W.length==1||t==G.me);if(!ps){W.forEach(t=>p[t]=1);ps=W.length}
 const c=G.pc={L,W,S,v,turn:1,tot:{},left:{},rem:{},part:{},cl:{},ct:{},bid:{},act:'take',log:[],nd:{},me:W.includes(G.me)&&alive(G.me)?1:0};for(const t of W){c.part[t]=p[t]/ps;c.tot[t]=Math.round(sum*c.part[t]);c.left[t]=0;c.rem[t]=c.tot[t];const own=provOf(t);c.nd[t]={};for(const i of S){let d=1e9;for(const j of own)if(!L.includes(G.P[j].o)&&j!=i)d=Math.min(d,dist(i,j));c.nd[t][i]=d}}
 issue();log(`The peace conference has convened: ${L.map(nm).join(', ')}`,2);if(c.me)hook.conf&&hook.conf();else{let k=0;while(k++<14&&(confTurn()||c.turn<=6));confEnd()}}
function issue(){const c=G.pc,mn=Object.values(c.tot).reduce((a,b)=>a+b,0)*.2*.05;for(const t of c.W){const x=c.W.length==1?c.rem[t]:Math.min(c.rem[t],Math.max(mn,c.tot[t]*.2));c.left[t]+=x;c.rem[t]-=x}}
// özgürleştirilecek asıl sahip
const libT=i=>{const y=M[i][1];return y!=G.P[i].o&&!alive(y)&&!G.pc.L.includes(y)&&!(M[i][5]&2)?y:null};
function canAct(i,t,a){const c=G.pc,x=G.P[i].o;if(a=='lib')return libT(i)?'':"No country to liberate here";if(a=='gov'&&G.C[t].id==G.C[x].id)return"The regimes are already the same";if(a=='pup'){for(const j in c.cl)if(c.cl[j].a=='pup'&&c.cl[j].t!=t&&G.P[j].o==x)return `${thn(nm(c.cl[j].t),1)} is making this country a puppet`}return''}
function price(i,t,a){const c=G.pc,P=G.P[i],x=P.o,id=G.C[t].id;let m=CID[id][a];const core=M[i][1]==t;if(core&&a=='take')m=.25;if(M[i][1]!=x)m*=.95;if(P.c==t)m*=.95;if(MAJ.includes(x))m*=id=='dem'?.7:.8;if(MAJ.includes(M[i][1])&&M[i][1]!=t&&M[i][1]!=x&&(alive(M[i][1])||G.C[M[i][1]].cp)&&!c.L.includes(M[i][1])&&a!='lib')m*=3;
 m*=clamp(.8+.4*(c.nd[t][i]/1100*.7+dist(i,G.C[t].cap)/3000*.3),.8,1.2);m*=Math.pow(1.2,Math.min(6,c.ct[i]||0));const k=c.cl[i];if(k&&k.t!=t)m*=UNC[Math.min(7,k.age+1)];return Math.max(1,Math.round(c.v[i]*m))}
function aiBids(t){const c=G.pc,id=G.C[t].id;let b=c.left[t];const r=[];const L=c.S.filter(i=>!(c.cl[i]&&(c.cl[i].t==t||rnd()>(M[i][1]==t?.6:G.P[i].c==t?.12:.02)))&&!((c.ct[i]||0)>1&&rnd()<.55)).map(i=>{const near=c.nd[t][i],core=M[i][1]==t;let a='take';if(!core){if(id=='dem')a=libT(i)?'lib':canAct(i,t,'gov')?'take':'gov';else if(id=='kom')a=near<260?'take':canAct(i,t,'pup')?'take':'pup';else if(near>900&&!canAct(i,t,'pup'))a='pup'}return{i,a,d:(core?-2000:0)+near-(G.P[i].c==t?500:0)+rnd()*160}}).sort((x,y)=>x.d-y.d);
 for(const x of L){const p=price(x.i,t,x.a);if(p<=b){b-=p;r.push({i:x.i,a:x.a,p});c.nd[t]&&0}else if(b<8)break}return r}
// tur sonu: herkes aynı anda ister; tek isteyen alır, çakışan pahalanır
function confTurn(){const c=G.pc,B={};let any=0;c.log=[];for(const t of c.W){const l=t==G.me&&c.me?Object.keys(c.bid).map(i=>({i:+i,a:c.bid[i],p:price(+i,t,c.bid[i])})):aiBids(t);for(const x of l){(B[x.i]=B[x.i]||[]).push({t,...x});any=1}}c.bid={};
 for(const i in c.cl)c.cl[i].age++;
 for(const k in B){const i=+k,l=B[k],o=c.cl[i];if(l.length==1&&!o){const x=l[0];if(x.p>c.left[x.t]+.5||canAct(i,x.t,x.a))continue;c.left[x.t]-=x.p;c.cl[i]={t:x.t,a:x.a,c:x.p,age:0};continue}
  const n=c.ct[i]=(c.ct[i]||0)+1;if(o){c.left[o.t]+=o.c*Math.max(.7,1-.1*(n-1));delete c.cl[i]}const T=[...new Set([...(o?[o.t]:[]),...l.map(x=>x.t)])];c.log.push({i,T});}
 issue();c.turn++;return any}
function confEnd(){const c=G.pc,L=c.L,sm={};G.pc=null;const pv={},lib={},stay={};for(const i of c.S){const k=c.cl[i],x=G.P[i].o;if(!k){(stay[x]=stay[x]||[]).push(i);continue}(sm[k.t]=sm[k.t]||{take:0,pup:0,lib:0,gov:0})[k.a]++;if(k.a=='take'){flip(i,k.t);continue}if(k.a=='lib'){const y=M[i][1];(lib[y]=lib[y]||{by:k.t,l:[]}).l.push(i);continue}(stay[x]=stay[x]||[]).push(i);(pv[x]=pv[x]||{})[k.a+k.t]=(pv[x][k.a+k.t]||0)+k.c}
 const out=TL.filter(y=>G.C[y].cp&&!L.includes(y)&&L.some(x=>atWar(x,y)));
 for(const w of TL)for(const x of L)delete G.W[wk(w,x)];
 for(const x of L){const X=G.C[x];X.fac='';if(x!=G.me)for(const f of FT[x])if(f.e.war)X.fd[f.id]=1;if(!stay[x]){if(alive(x)||X.cp){X.cp=0;X.dead=1;G.D=G.D.filter(d=>d.o!=x);for(const k in G.W)if(k.split('|').includes(x))delete G.W[k]}continue}
  const was=X.cp;Object.assign(X,{dead:0,cp:0,ls:0,ov:null,wg:{},lost:0,cas:0});for(const i of stay[x])flip(i,x);if(!stay[x].includes(X.cap))newCap(x);for(const w of c.W)G.pact[wk(w,x)]=G.day+1100}
 for(const y in lib){const Y=G.C[y];Object.assign(Y,{dead:0,cp:0,fac:'',war:0,ls:0,lost:0,used:0,wg:{},ov:null,id:G.C[lib[y].by].id=='dem'?'dem':Y.id});lib[y].l.forEach(i=>flip(i,y));if(!lib[y].l.includes(Y.cap))newCap(y);Y.new=1}
 for(const y of out){Object.assign(G.C[y],{dead:0,cp:0,ls:0,lost:0,used:0});for(let i=0;i<N;i++)if(G.P[i].o==y)for(const p of SP[i]){const z=pc(p);if(!alive(z)||!atWar(z,y))setC(p,y)}if(G.C[y].xf&&TL.some(t=>alive(t)&&t!=y&&facOf(t)==G.C[y].xf))G.C[y].fac=G.C[y].xf;if(pc(G.C[y].cap)!=y)newCap(y);G.C[y].new=1}
 reidx();warFlags();fixDivs();
 for(const x in pv)if(alive(x)){const b=Object.keys(pv[x]).sort((a,q)=>pv[x][q]-pv[x][a])[0],a=b.slice(0,3),t=b.slice(3),X=G.C[x];X.id=G.C[t].id;X.opi[t]=60;G.C[t].opi[x]=60;if(a=='pup'){X.ov=t;if(!G.C[t].fac){G.facn['P_'+t]=`${nm(t)} Pact`;joinFac(t,'P_'+t)}joinFac(x,G.C[t].fac)}}
 for(const t of TL){const T=G.C[t];if(T.new){T.new=0;if(alive(t)&&pc(T.cap)==t){T.st.inf=Math.max(T.st.inf,1500);for(let i=0;i<2;i++)at[T.cap].push(mkDiv(t,'inf',T.cap,.8))}}}
 for(const t in G.wp)for(const x of L)delete G.wp[t][x];G.ten=Math.max(0,G.ten-20);warFlags();
 const say=t=>nm(t)+': '+['take','pup','lib','gov'].filter(a=>sm[t][a]).map(a=>`${plr(sm[t][a],'state','states')} ${{take:"annexed",pup:"puppeted",lib:"freed",gov:"regime changed"}[a]}`).join(', ');
 log(`Peace signed. ${Object.keys(sm).map(say).join('; ')}`,1);hook.map&&hook.map();hook.peace&&hook.peace(L,sm,stay,lib,out,say);if(L.includes(G.me)&&!alive(G.me))hook.over&&hook.over(false)}
