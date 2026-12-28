// Türkçe kaynaktan üretilir: en/yap.mjs
// ---- Tarihî akış ----
// Eyaletlerin tarihte hangi tarafta olduğu: X Mihver, A Müttefikler ya da Sovyetler. "gün" = o tarihte el değiştirdi.
const HTX={// Mihver aldı, sonra kaybetti
Proskurov:'410708 440325',Minsk:'410628 440703',Pskov:'410709 440723',Polotsk:'410716 440704',Ovruch:'410822 431117',Uman:'410801 440310',Mogilev:'410726 440628',Kiev:'410919 431106','Velikiye Luki':'410825 430117',Odessa:'411016 440410',Gomel:'410819 431126',Novgorod:'410819 440120',Smolensk:'410716 430925','Çerkassi':'410822 431214',Herson:'410819 440313',"Dolyns'ka":'410814 440108','Novhorod-Sivers’kyy':'410826 430916',Sivastopol:'420704 440509',Bryansk:'411006 430917',Sumy:'411010 430902',Dnepropetrovsk:'410825 431025',Melitopol:'411006 431023',Kalinin:'411014 411216',Kursk:'411102 430208',Harkov:'411024 430823',Kaluga:'411012 411230','Taman’':'420901 431009',Stalino:'411020 430908',Dolzhanskaya:'420809 430205','Starobil’s’k':'420711 430123',Krasnodar:'420809 430212',Voronej:'420707 430125','Rossosh’':'420707 430116',Rostov:'420723 430214',Millerovo:'420716 430117','Sal’sk':'420731 430122',Stavropol:'420803 430121','Nal’chik':'421028 430104',Elista:'420812 430101',Stalingrad:'420914 430202',
Lvov:'410630 440727',Rovno:'410628 440202',Grodno:'410623 440716','Brest-Litovsk':'410624 440728',Pinsk:'410704 440714',Vilna:'410624 440713','Šiauliai':'410626 440727',Kaunas:'410624 440801','Białystok':'410627 440727','Suwałki':'390917 441020',Katowice:'390904 450127','Myadzyel':'410630 440704','Bourbon-Lancy':'400618 440908','Anykščiai':'410627 440725',Riga:'410701 441013',Daugavpils:'410626 440727','Liepāja':'410629 450508',Ventspils:'410701 450508',Valmiera:'410704 440925',Balvi:'410703 440801',Tallinn:'410828 440922',Tartu:'410725 440825',Narva:'410817 440726','Pärnu':'410708 440923',Kuressaare:'411005 441124','Kişinev':'410716 440824',Soroca:'410708 440320','İzmail':'410722 440826','Çernovitz':'410705 440329',
Danzig:'390919 450330','Toruń':'390908 450201','Poznań':'390910 450222',Lodz:'390908 450119',Krakov:'390906 450119','Łomża':'390911 440913','Varşova':'390928 450117',Lublin:'390918 440724','Rzeszów':'390909 440802',
Oslo:'400409 450508',Kristiansand:'400409 450508',Stavanger:'400409 450508',Bergen:'400409 450508',Trondheim:'400410 450508','Ålesund':'400502 450508','Mo i Rana':'400514 450508',Narvik:'400608 450508','Tromsø':'400610 450508',Hammerfest:'400610 450508',Kopenhag:'400409 450505',Aarhus:'400409 450505',Odense:'400409 450505',Esbjerg:'400409 450505','Hjørring':'400409 450505',
Amsterdam:'400514 450505',Eindhoven:'400513 440918',Groningen:'400512 450416',Middelburg:'400517 441108',Enschede:'400511 450402','Lüksemburg':'400510 440910',Verviers:'400512 440909','Brüksel':'400517 440903',
Lille:'400531 440903','Friville-Escarbotin':'400521 440902',Reims:'400611 440830','Le Havre':'400613 440912',Paris:'400614 440825',Joigny:'400615 440824',Dijon:'400617 440911','Le Mans':'400618 440808',Belfort:'400618 441122',Toul:'400618 440903',Strazburg:'400619 441123','Cherbourg-Octeville':'400619 440627','Saint-Brieuc':'400618 440806',Brest:'400619 440918',Nantes:'400619 440812',Bourges:'400619 440906','Châtellerault':'400623 440905','La Rochelle':'400623 440912',Bordeaux:'400627 440828',Pau:'400627 440824',
Limoges:'421111 440821',Tuluz:'421111 440819',Rodez:'421111 440822',Montpellier:'421111 440829',Perpignan:'421111 440819',Marsilya:'421111 440828',Nice:'421111 440828',Gap:'421111 440820',Lyon:'421111 440903','Clermont-Ferrand':'421111 440827',Korsika:'421111 431004',Tunus:'421109 430507',Sfax:'421115 430410',Gafsa:'421120 430317',Tataouine:'421120 430329',
Selanik:'410409 441018',Kavala:'410410 441018','Dedeağaç':'410410 441018','Yenişehir':'410419 441018',Yanya:'410420 441018',Patras:'410426 441004',Atina:'410427 441012',Kalamata:'410429 441004',Girit:'410601 450508',Midilli:'410504 441010','Náxos':'410508 441015','Mýrina':'410425 441016',
'Mersa Matruh':'420628 421108'};
const HTA={// baştan Mihver tarafında, sonra kaybedildi
Tobruk:'410122 420621 421113',Bingazi:'410206 410404 411224 420129 421120',Sirte:'421225',Trablus:'430123','Ghadāmis':'430201','Siraküza':'430710',Palermo:'430722',Messina:'430817',Catanzaro:'430903',Bari:'430911',Lecce:'430911','San Severo':'430927','Sala Consilina':'430920',Napoli:'431001',Cagliari:'430918',Sassari:'430918',Pescara:'440610',Roma:'440604',Perugia:'440620','Monte Argentario':'440615',Livorno:'440719',Bologna:'450421',Cenova:'450427',Milano:'450428',Venedik:'450429',Rivoli:'450430',Laives:'450504',
Allenstein:'450122','Königsberg':'450409','Köslin':'450304',Stettin:'450426',Breslau:'450506',Glogau:'450401','Görlitz':'450507',Berlin:'450502',Rostock:'450501','Klaipėda':'450128','Saarbrücken':'450321',Essen:'450410',Frankfurt:'450329',Kassel:'450404',Hannover:'450410',Stuttgart:'450421',Ravensburg:'450430','Nürnberg':'450420',Suhl:'450408',Leipzig:'450419',Salzwedel:'450412','Münih':'450430',Straubing:'450428',Oldenburg:'450503',Hamburg:'450503',Flensburg:'450505',
Viyana:'450413',Graz:'450508',Innsbruck:'450504',Salzburg:'450504',Linz:'450505',Villach:'450507',Prag:'450508',Brno:'450426',Ostrava:'450430','Košice':'450119',Nitra:'450330',Martin:'450410','Lučenec':'450114',Ujhorod:'441027','České Budějovice':'450507','Hradec Králové':'450508','Karlovy Vary':'450506',Oppeln:'450315','Nové Zámky':'450329',Opava:'450422',Liberec:'450509','Český Krumlov':'450508',Klatovy:'450506',Bratislava:'450404',Poprad:'450128',Medzilaborce:'441125',Pula:'450501',
'Nyírbátor':'441031','Törökszentmiklós':'441108',Szeged:'441011',Miskolc:'441203','Budapeşte':'450213','Pécs':'441129','Győr':'450328',Zalaegerszeg:'450329',
Belgrad:'441020','Niš':'441014','Üsküp':'441113',Delcevo:'441110','Manastır':'441105',Podgorica:'441219',Pljevlja:'441201',Split:'441026',Zadar:'441031',Saraybosna:'450406',Trebinje:'441005',Bijeljina:'450403','Slavonski Brod':'450420','Banja Luka':'450422','Bihać':'450325',Zagreb:'450508',Ljubljana:'450508',Fiume:'450503',Tiran:'441117','Vlorë':'441015',Kukes:'441120',Rodos:'450508','Kálymnos':'450508'};
const YUGC='410417';// Yugoslavya'nın tamamı
const _hd=s=>Math.round((Date.UTC(1900+ +s.slice(0,2),+s.slice(2,4)-1,+s.slice(4))-T0)/864e5),HD=[];
for(const[T,b]of[[HTX,'A'],[HTA,'X']])for(const n in T){const i=PN[n];if(i==null){console.warn('tarih: eyalet yok',n);continue}let s=b;HD[i]=[[-1e9,b]];if(b=='X'&&M[i][1]=='YUG'||n=='Tiran'&&0){HD[i]=[[-1e9,'A'],[_hd(YUGC)-6,'X']];s='X'}T[n].split(' ').forEach(d=>{s=s=='A'?'X':'A';HD[i].push([_hd(d),s])})}
const AXH=['GER','ITA','HUN','ROM','BUL','AUS','CZE'];
// g gününde s eyaletinin tarihteki tarafı
function holder(s,g){const l=HD[s];if(!l)return AXH.includes(M[s][1])?'X':M[s][1]=='JAP'||M[s][1]=='MAN'||M[s][1]=='MEN'?'J':'A';let r=l[0][1];for(const e of l)if(g>=e[0])r=e[1];return r}
const sideOf=t=>{const f=G.C[t].fac;return f=='AX'?'X':f=='AL'||f=='CO'||f=='CN'?'A':f=='JP'?'J':t=='GER'?'X':null};
// muharebeye tarihî eğilim: saldıranı ya da savunanı destekler. Oyuncunun muharebelerine karışmaz.
// kip 1: tarihe yakın, 2: esnek (yalnızca hafif eğilim), 0: serbest
const HK=()=>G.hist==1?1:G.hist==2?.3:0;
function hbias(d,e,att){return HK()&&hb0(d,e,att)*HK()}
function hb0(d,e,att){if(d.o==G.me)return 0;const c=pc(e);if(c==G.me)return 0;const s=PS[e];if(!att){for(const x of at[e])if(x.o==G.me)return 0}
 const a=att?d.o:null;if(d.o=='FIN'&&atWar('FIN','SOV')&&G.day<_hd('400201'))return .8;const me=sideOf(d.o);if(!me)return d.o=='GRE'||d.o=='POL'?.1:0;const h=holder(s,G.day+(att?16:6));if(att){const own=holder(s,G.day);return h==me?.75:own==me?.3:-.95}return h==me?.8:-.4}
// yapay zekâ, tarihte henüz el değiştirmeyecek eyalete saldırmaz
function hallow(t,e){if(G.hist!=1&&(jstop(t,e)||G.gl&&t!=G.me&&M[PS[e]][1]=='GER'&&pc(e)!=G.me&&sideOf(t)=='A'))return false;if(G.hist!=1||t==G.me)return true;const c=pc(e);if(c==G.me)return true;const a=sideOf(t),s=PS[e];if(!a||!sideOf(c))return true;return holder(s,G.day+(e<N?5:22))==a||holder(s,G.day)==a}
const ai=(...t)=>t.every(x=>x!=G.me),al=(...t)=>t.every(alive);
// teslim takvimi (yalnızca yapay zekâ ülkeleri)
const HCAP={POL:'391006',ALB:'390412',DEN:'400410',NOR:'400610',HOL:'400515',BEL:'400528',FRA:'999999',YUG:'410417',GRE:'410601',GER:'450508',HUN:'450404',FIN:'999999',SOV:'999999',ENG:'999999',ITA:'999999',ROM:'999999',BUL:'999999'};
const hday=s=>s=='999999'?1e9:_hd(s);
// odakların tarihî günü
const HF={d1:'360307',d6:'380312',d7:'381001',d8:'390315',d9:'390823',d10:'390901',d11:'400409',d12:'400510',d13:'410406',d14:'410622',i4:'390407',i5:'400610',i6:'401028',s4:'391130',s5:'400616',s6:'400628',e4:'390331',e9:'410311',e10:'421108',t6:'390723'};
const DOGU=['UA@POL','BY@POL','LT@POL','PL.B'];// 1939'da Sovyetlere geçen Doğu Polonya
const S_=(...n)=>n.map(x=>PN[x]);
const give=(l,to)=>{l.forEach(s=>s!=null&&flip(s,to))};
const grab=(l,t)=>{l.forEach(s=>SP[s].forEach(p=>setC(p,t)))};
const cut=(t,n)=>{const D=G.D.filter(d=>d.o==t);D.slice(n).forEach(d=>{d.x=1;G.C[t].used-=DT[d.t].mp});G.D=G.D.filter(d=>!d.x);reidx()};
const raise=(t,city,o)=>{const p=PN[city];if(pc(p)!=t&&!friendly(t,p))return;for(const k in o)for(let i=0;i<o[k];i++)at[p].push(mkDiv(t,k,p,1))};
function landing(t,city,o){const e=PN[city];if(!hostile(t,e))return raise(t,city,o);const z=new Set([e]);for(let k=0;k<3;k++)for(const p of[...z])for(const q of AD[p])if(PK[q]=='1'||k<2)z.add(q);for(const p of z){for(const d of[...at[p]])if(atWar(d.o,t))retreat(d,t);if(hostile(t,p))own1(p,t)}G.D=G.D.filter(d=>!d.x);reidx();for(const k in o)for(let i=0;i<o[k];i++){const d=mkDiv(t,k,e,1);d.pl=.3;at[e].push(d)}hook.map&&hook.map()}
const HOME=t=>{const r=[];for(let i=0;i<N;i++)if(M[i][1]==t&&!(M[i][5]&2))r.push(i);return r};
const unwar=(A,B)=>{A.forEach(a=>B.forEach(b=>delete G.W[wk(a,b)]))};
const mem=f=>TL.filter(t=>alive(t)&&facOf(t)==f);
const HIST=[
['381102','HUN CZE',"First Vienna Award",()=>cede('HUN','CZE',cellS('SK.H'))],
['390316','HUN GER',"Hungary took Carpathian Ruthenia",()=>{give(cellS('UA@CZE').filter(i=>['GER','CZE'].includes(G.P[i].o)),'HUN')}],
['390323','GER LIT','',()=>cede('GER','LIT',cellS('LT.M'))],
['390917','SOV POL',"The Soviet Union entered eastern Poland",()=>{if(!G.mr)return;G.mr=0;give(cellS(...DOGU),'SOV');G.ten+=4}],
['391010','SOV LIT',"The Soviets handed Vilnius to Lithuania",()=>{const l=cellS('LT@POL').filter(i=>G.P[i].o=='SOV');give(l,'LIT')}],
['400313','SOV FIN',"Moscow Peace: Finland gave up Karelia",()=>{if(!atWar('SOV','FIN'))return;unwar(['SOV'],['FIN']);for(const i of HOME('FIN'))flip(i,'FIN');give(cellS('FI.K','FI.S'),'SOV');G.pact['FIN|SOV']=G.day+400}],
['400622','GER FRA',"France signed an armistice: the north is occupied, a Vichy government rules the south",vichy],
['400830','HUN ROM',"Second Vienna Award",()=>cede('HUN','ROM',cellS('RO.T'))],
['400907','BUL ROM',"Treaty of Craiova",()=>cede('BUL','ROM',cellS('RO.D'))],
['401120','HUN GER','',()=>joinFac('HUN','AX')],['401123','ROM GER','',()=>joinFac('ROM','AX')],['410301','BUL GER','',()=>joinFac('BUL','AX')],
['410625','FIN GER SOV',"Finland entered the war to regain its lost lands",()=>{if(atWar('GER','SOV'))joinFac('FIN','AX')}],
['411207','ENG','',()=>{}],
['421108','ENG FRA GER',"Operation Torch: the Allies landed in North Africa, Germany occupied the Vichy zone",torch],
['430218','GER',"Germany declared total war",()=>{const c=G.C.GER;c.m.mp=(c.m.mp||0)+5;add(c.st,{inf:120000,art:4000,tank:4000,air:800,cas:400,bmb:250});c.lm=3;c.le=3}],
['430710','ENG ITA',"The Allies landed in Sicily",()=>{if(sideOf('ITA')=='X')landing('ENG','Siraküza',{inf:9,mot:4,tank:2})}],
['430908','ITA ENG GER',"Italy signed an armistice and changed sides, Germany occupied the north",badoglio],
['430909','ENG',"The Allies landed at Salerno",()=>landing('ENG','Sala Consilina',{inf:9,mot:3,tank:2})],
['440606','ENG GER',"The Normandy landings",()=>{landing('ENG','Cherbourg-Octeville',{inf:20,mot:8,tank:9});if(alive('FRA')&&ai('FRA')&&facOf('FRA')=='AL')raise('FRA','Cherbourg-Octeville',{inf:3,tank:1})}],
['440815','ENG GER',"The Allies landed in southern France",()=>{landing('ENG','Marsilya',{inf:7,mot:2,tank:2});if(alive('FRA')&&ai('FRA')&&facOf('FRA')=='AL')raise('FRA','Marsilya',{inf:8,tank:1})}],
['440823','ROM SOV GER',"Romania changed sides",()=>turn('ROM')],['440909','BUL SOV GER',"Bulgaria changed sides",()=>turn('BUL')],
['440919','FIN SOV',"Finland signed an armistice with the Soviets",()=>{unwar(['FIN'],TL);G.C.FIN.fac='';for(const i of HOME('FIN'))flip(i,'FIN');give(cellS('FI.K','FI.S','FI.P'),'SOV')}],
['441018','GER ENG',"Germany withdrew from Greece",()=>{const g=G.C.GRE;if(G.me=='GRE'&&!g.cp||alive('GRE'))return;if(!g.cp)return;for(const i of HOME('GRE'))if(M[i][0]!='Girit')flip(i,'GRE');g.xf='AL';g.cap=PN.Atina;freeUp('GRE','ENG');g.gr=1e9}],
['450223','TUR GER',"Turkey declared war on Germany",()=>{if(!facOf('TUR'))joinFac('TUR','AL')}],
];
// Fransa: kuzey ve Atlantik kıyısı Alman işgalinde, güney ve sömürgeler tarafsız Vichy yönetiminde
function vichy(){const c=G.C.FRA;if(!atWar('GER','FRA'))return;c.fac='';unwar(['FRA'],TL);c.nm="Vichy France";for(const i of HOME('FRA')){if(M[i][8]=='FR.V'){grab([i],'FRA')}else{grab([i],'GER');G.P[i].oc='GER'}}for(let i=0;i<N;i++)if(M[i][1]=='FRA'&&(M[i][5]&2)&&G.P[i].o=='FRA')grab([i],'FRA');c.cap=PN['Clermont-Ferrand'];c.id='tar';c.gr=1e9;cut('FRA',10);c.mode='def';for(const x of TL)G.pact[wk('FRA',x)]=G.day+860;G.C.GER.pop+=5}
function torch(){const c=G.C.FRA;if(facOf('FRA')||c.nm!="Vichy France")return;cut('FRA',0);for(const i of HOME('FRA')){grab([i],'GER');G.P[i].oc='GER'}c.nm="Free France";c.id='dem';c.cap=PN.Cezayir;for(const x of TL)delete G.pact[wk('FRA',x)];joinFac('FRA','AL');grab(S_('Tunus','Sfax','Gafsa','Tataouine'),'GER');fixDivs();c.st.inf+=9000;c.st.art+=300;raise('FRA','Cezayir',{inf:7});raise('ENG','Cezayir',{inf:7,mot:4,tank:3});raise('GER','Tunus',{inf:4,tank:2})}
function badoglio(){const c=G.C.ITA;if(sideOf('ITA')!='X')return;c.fac='';unwar(['ITA'],TL);cut('ITA',0);for(let p=0;p<NP;p++)if(pc(p)=='ITA'){const s=PS[p];if(M[s][1]!='ITA'||holder(s,G.day+4)=='X')setC(p,'GER')}for(const i of HOME('ITA'))if(holder(i,G.day+4)=='A')for(const p of SP[i])if(pc(p)=='GER')setC(p,'ITA');for(let i=0;i<N;i++)if(G.P[i].o=='ITA'&&M[i][1]!='ITA')G.P[i].o='GER';for(let i=0;i<N;i++)if(G.P[i].o=='ITA'&&(M[i][5]&2)&&pc(i)=='ENG')G.P[i].o='ENG';c.cap=PN.Bari;grab([c.cap],'ITA');c.id='dem';c.gr=1e9;joinFac('ITA','AL');fixDivs();raise('ITA','Bari',{inf:4});raise('GER','Roma',{inf:9,tank:2,mtn:3});raise('GER','Bologna',{inf:5})}
function turn(t){const c=G.C[t];if(facOf(t)!='AX')return;c.fac='';unwar([t],TL);for(let p=0;p<NP;p++)if(G.P[PS[p]].o==t&&alive(pc(p)))setC(p,t);c.gr=1e9;c.id='kom';if(!facOf('SOV'))return;joinFac(t,'CO');fixDivs()}
// Avrupa'da savaşın sonu ve 1945 sınırları
function potsdam(){const E=n=>G.C[n];const L=TL.filter(t=>alive(t)&&facOf(t)=='AX'||E(t).cp&&E(t).xf=='AX');for(const a of TL)for(const b of TL)if(!ISJ(a)&&!ISJ(b))delete G.W[wk(a,b)];
 const SV=['UA@POL','BY@POL','LT@POL','UA@CZE','RU@GER','FI.K','FI.S','FI.P','MD@ROM','UA@ROM','EE@EST','LV@LAT','LT@LIT','LT.M'],PO=['PL@GER','PL.O','PL.Z'];
 const nw={};for(let i=0;i<N;i++){const n=M[i][0],m=M[i][1];if(G.P[i].o==G.me&&m!=G.me)continue;if(i>=NE&&(!(G.P[i].o=='ITA'||G.P[i].oc)||m=='ETH'))continue;let o=m;const k=M[i][8];if(SV.includes(k)&&alive('SOV'))o='SOV';else if(PO.includes(k))o='POL';else if(k=='IT.J')o='YUG';else if(k=='GR.D')o='GRE';else if(k=='RO.D')o='BUL';else if(k=='TR.H')o='TUR';else if(m=='ITA'&&(M[i][5]&2))o='ENG';nw[i]=o}
 for(const t of new Set(Object.values(nw))){const c=E(t);if(c.dead){Object.assign(c,{dead:0,cp:0,used:0,lost:0,ls:0,fac:'',ov:null,wg:{},tq:[],bq:[]});c.new=1}}
 for(const i in nw){delete G.P[i].oc;flip(+i,nw[i])}for(const t of TL)if(alive(t)&&pc(E(t).cap)!=t)E(t).cap=CT[t]&&pc(PN[CT[t][11]])==t?PN[CT[t][11]]:(newCap(t),E(t).cap);
 delete E('FRA').nm;for(const t of L)if(t!=G.me)E(t).fac='';relate();reidx();cut('GER',G.me=='GER'?999:6);
 const east=['POL','ROM','HUN','BUL','CZE'].filter(t=>t!=G.me&&alive(t)),west=['FRA','BEL','HOL','NOR','DEN','ITA','GRE'].filter(t=>t!=G.me&&alive(t));if(alive('SOV'))for(const t of east){E(t).fac='CO';E(t).id='kom';E(t).ov='SOV'}for(const t of west){E(t).fac='AL';E(t).id='dem'}if(G.me!='YUG')E('YUG').id='kom';if(G.me!='ALB')E('ALB').id='kom';
 for(const t of TL){const c=E(t);c.gr=0;if(c.new){c.new=0;c.st.inf=Math.max(c.st.inf,1500);for(let i=0;i<4;i++)at[c.cap].push(mkDiv(t,'inf',c.cap,.9))}for(const u of TL)if(t<u&&!ISJ(t)&&!ISJ(u))G.pact[wk(t,u)]=G.day+700}
 for(const t of TL)if(t!=G.me&&!ISJ(t)){E(t).wg={};for(const f of FT[t]||[])if(HF[f.id])E(t).fd[f.id]=1}G.ten=30;G.wp={};warFlags();fixDivs();log("8 May 1945: the war in Europe is over",2);hook.map&&hook.map();hook.end&&hook.end()}
function histDay(){if(!G.hist)return;const H=G.hd||(G.hd={});
 if(G.hist==2)return flexDay(H);
 for(const c of TL){const C=G.C[c];if(c==G.me||C.dead)continue;for(const f of FT[c]||[]){const g=HF[f.id];if(!g||C.fd[f.id]||G.day<_hd(g))continue;C.fd[f.id]=1;if(G.day-_hd(g)>40)continue;eff(C,f.e)}}
 HIST.forEach(([d,w,m,f],k)=>{if(H[k]||G.day<_hd(d))return;H[k]=1;const T=w.split(' ');if(G.day-_hd(d)>25||!ai(...T)||!al(...T))return;if(m)log(m,1);f();warFlags();hook.map&&hook.map()});
 // takvimi gelen teslimler
 for(const t in HCAP){if(t==G.me||!alive(t)||!G.C[t].war||G.day<hday(HCAP[t])||(t!='GER'&&G.day>hday(HCAP[t])+45))continue;if(t=='GER'){if(lossOf('GER')<.4&&foes('GER').includes(G.me))continue;if(ai('SOV','ENG')&&!foes('GER').includes(G.me)&&G.me!='GER')potsdam();else if(lossOf('GER')>.4)capitulate('GER',topOcc('GER')||foes('GER')[0]);continue}const w=topOcc(t)||foes(t).find(x=>MAJ.includes(x));if(w&&w!=G.me&&(sideOf(w)=='X'||t=='ALB'||t=='HUN'))capitulate(t,w)}
 // cephe tarihin bir ay gerisinde kaldıysa hat düzeltilir
 if(G.day%4==0){let ch=0;for(let s=0;s<N;s++){if(!HD[s]||PCF.has(s)&&!M[s][7].length)continue;const c=pc(s),a=sideOf(c);if(!a||c==G.me||!G.C[c].war)continue;const h=holder(s,G.day-24);if(h==a||holder(s,G.day)!=h||holder(s,G.day+10)!=h)continue;const nb={};for(const q of M[s][7]){const x=G.P[q].c;if(x!=G.me&&atWar(x,c)&&sideOf(x)==h)nb[x]=(nb[x]||0)+1}const w=Object.keys(nb).sort((x,y)=>nb[y]-nb[x])[0];if(!w||SP[s].some(p=>at[p].some(d=>d.o==G.me)))continue;for(const p of SP[s]){for(const d of[...at[p]])if(atWar(d.o,w))retreat(d,w);if(hostile(w,p))own1(p,w)}ch=1}if(ch){G.D=G.D.filter(d=>!d.x);reidx();hook.map&&hook.map()}}
}
// ---- Esnek tarih: olaylar takvime değil duruma bağlıdır, gecikebilir ya da hiç yaşanmaz ----
const ctl=(s,x)=>PN[s]!=null&&sideOf(pc(PN[s]))==x;
const FXC={// tarih anahtarı: koşul
'381102':()=>alive('CZE')&&G.P[PN.Karlovy_Vary||PN['Karlovy Vary']].o=='GER','390316':()=>!alive('CZE'),'390917':()=>atWar('GER','POL')&&lossOf('POL')>.25||!alive('POL')&&G.mr,'400313':()=>atWar('SOV','FIN')&&(lossOf('FIN')>.12||G.day>_hd('400401')),
'400622':()=>false,'400830':()=>!alive('FRA')||G.C.FRA.nm||lossOf('FRA')>.2,'400907':()=>alive('GER')&&(G.C.FRA.cp||G.C.FRA.nm),'401120':()=>axOK(),'401123':()=>axOK(),'410301':()=>axOK(),'410625':()=>atWar('GER','SOV')&&axOK(),
'411207':()=>G.C.ENG.war&&atWar('ENG','GER'),'421108':()=>G.C.FRA.nm=="Vichy France"&&G.C.ENG.nr>1,'430218':()=>atWar('GER','SOV'),'430710':()=>atWar('ENG','ITA')&&G.C.ENG.nr>1.1&&ctl('Bingazi','A'),'430908':()=>alive('ITA')&&sideOf('ITA')=='X'&&ctl('Siraküza','A'),'430909':()=>atWar('ENG','GER')&&ctl('Siraküza','A')&&G.C.ENG.nr>1.1,
'440606':()=>atWar('ENG','GER')&&G.C.ENG.nr>1.15&&ctl('Paris','X'),'440815':()=>atWar('ENG','GER')&&G.C.ENG.nr>1.15&&ctl('Marsilya','X'),'440823':()=>facOf('ROM')=='AX'&&atWar('SOV','ROM')&&(ctl('Kişinev','A')||lossOf('ROM')>.2),'440909':()=>facOf('BUL')=='AX'&&atWar('SOV','BUL')&&facOf('ROM')!='AX','440919':()=>atWar('FIN','SOV')&&(ctl('Viipuri','A')||lossOf('GER')>.15),
'441018':()=>lossOf('GER')>.2,'450223':()=>lossOf('GER')>.35,'390323':()=>G.C.GER.id=='fas','391010':()=>alive('LIT')};
const axOK=()=>alive('GER')&&G.C.GER.id=='fas'&&lossOf('GER')<.05&&(!alive('FRA')||G.C.FRA.nm||lossOf('FRA')>.2);
function flexDay(H){HIST.forEach(([d,w,m,f],k)=>{if(H[k]||G.day<_hd(d)+((G.jt||{})[k]||0))return;const T=w.split(' ');if(G.day-_hd(d)>620||!ai(...T)||!al(...T)&&d!='400622'){H[k]=1;return}if(G.day%3)return;const c=FXC[d];if(c&&!c())return;H[k]=1;if(rnd()>.88)return;if(m)log(m,1);f();warFlags();hook.map&&hook.map()});
 if(G.day%30==7)for(const t of TL)if(t!=G.me&&t!='ISY'&&!inScw(t)&&alive(t))free_(G.C[t])}
// yapay zekânın kendi girişimleri: tehdit altındaki ülke koruma arar, güçlü ve saldırgan rejim zayıf komşuya göz diker, yıpranan ülke barış ister
function free_(c){const t=c.t;if(c.ov||c.nm=="Vichy France")return;const nb=new Set();for(let i=0;i<N;i++)if(G.P[i].c==t)for(const q of M[i][7]){const o=G.P[q].c;if(o!=t&&alive(o))nb.add(o)}const str=x=>G.D.reduce((a,d)=>a+(d.o==x?d.s:0),0);
 if(!c.fac&&!c.war){const thr=[...nb].some(x=>G.C[x].wg[t]&&(c.cap<NE||MAJ.includes(x))||(G.C[x].war&&MAJ.includes(x)&&['fas','kom'].includes(G.C[x].id)&&str(x)>str(t)*2));if(thr&&G.ten>35&&rnd()<.022){const f=[c.id=='fas'?'AX':c.id=='kom'?'CO':'AL'].find(f=>TL.some(x=>alive(x)&&facOf(x)==f&&MAJ.includes(x)&&!nb.has(x)||alive(x)&&facOf(x)==f&&MAJ.includes(x)&&f!='AL'));if(f){log(`Wary of its neighbours, ${thn(nm(t))} took shelter with ${thn(G.facn[f])}`,1);joinFac(t,f)}return}}
 if(['fas','kom'].includes(c.id)&&!c.war&&!c.just&&G.ten>15&&G.day>500&&rnd()<(MAJ.includes(t)?.012:.01)){const s=str(t),v=[...nb].filter(x=>!ally(t,x)&&!canJust(c,x)&&!(x==G.me&&(G.ten<55||rnd()<.6))&&!(G.guar&&(G.guar[x]||[]).length>1&&!MAJ.includes(t))&&TL.filter(y=>alive(y)&&ally(y,x)).reduce((a,y)=>a+str(y),0)<s*.55);if(v.length){const x=v[rnd()*v.length|0];if(MAJ.includes(t)&&G.C[x].id==c.id)return;justify(c,x);log(`${thn(nm(t),1)} lays claim to ${thn(nm(x))}`,1)}}
 if(c.war&&!MAJ.includes(t)&&!c.cp&&G.day-(c.ws||0)>420&&rnd()<.04){const F=foes(t);if(F.length==1&&F[0]!=G.me&&!MAJ.includes(F[0])){log(`${thn(nm(t),1)} and ${thn(nm(F[0]))} made peace out of exhaustion`,1);peace(t,F[0])}}}
