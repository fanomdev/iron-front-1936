// Türkçe kaynaktan üretilir: en/yap.mjs
// ---- Veri: ülkeler, teknolojiler, odaklar, olaylar ----
// ad, renk, ideoloji, blok, sivil fab, askerî fab, tümen, nüfus(mn), donanma, tank tümeni, uçak, başkent, bayrak
const CT={
GER:['Almanya','#454b50','fas','AX',34,22,34,67,28,3,500,'Berlin','h#222,#eee,#c8102e'],
ENG:['Birleşik Krallık','#9a3b48','dem','AL',32,11,20,47,100,1,420,'Londra','uk'],
FRA:['Fransa','#34559c','dem','AL',25,9,36,42,45,2,300,'Paris','v#1f3f94,#eee,#c8102e'],
ITA:['İtalya','#3b7a44','fas','',18,11,28,43,45,1,320,'Roma','v#1b8a4b,#eee,#c8102e'],
SOV:['Sovyetler Birliği','#8f2a1f','kom','CO',38,18,58,160,20,4,500,'Moskova','star#c1121f'],
TUR:['Türkiye','#b8842f','tar','',9,5,22,16,9,0,60,'Ankara','tr'],
POL:['Polonya','#a85a70','tar','',9,6,26,34,4,0,110,'Varşova','h#eee,#c8102e'],
ROM:['Romanya','#a18a24','tar','',8,4,17,19,4,0,60,'Bükreş','v#1f3f94,#f2c230,#c8102e'],
YUG:['Yugoslavya','#4d5a9e','tar','',7,4,18,15,4,0,50,'Belgrad','h#1f3f94,#eee,#c8102e'],
CZE:['Çekoslovakya','#2f7f90','dem','',11,8,18,15,0,1,100,'Prag','h#eee,#c8102e'],
GRE:['Yunanistan','#4684bd','tar','',4,3,12,7,8,0,30,'Atina','h#2a6db5,#eee,#2a6db5,#eee,#2a6db5'],
BUL:['Bulgaristan','#356a58','tar','',4,3,10,6,1,0,25,'Sofya','h#eee,#1b8a4b,#c8102e'],
HUN:['Macaristan','#92522a','fas','',5,3,9,9,0,0,25,'Budapeşte','h#c8102e,#eee,#1b8a4b'],
AUS:['Avusturya','#8f897e','tar','',5,2,7,7,0,0,10,'Viyana','h#c8102e,#eee,#c8102e'],
SPA:['İspanya','#b88a22','dem','',10,4,18,25,9,0,60,'Madrid','h#c8102e,#f2c230,#c8102e'],
POR:['Portekiz','#2a6b4c','tar','',4,1,7,7,4,0,10,'Lizbon','v#1b7a43,#c8102e,#c8102e'],
SWE:['İsveç','#2f69a0','dem','',9,4,10,6,10,0,50,'Stockholm','x#1f5fa8,#f2c230'],
NOR:['Norveç','#7a4452','dem','',4,1,6,3,5,0,10,'Oslo','x#c8102e,#eee'],
FIN:['Finlandiya','#8199ad','dem','',4,3,10,4,3,0,25,'Helsinki','x#eee,#1f4f9c'],
DEN:['Danimarka','#964c36','dem','',5,1,4,4,3,0,8,'Kopenhag','x#c8102e,#eee'],
HOL:['Hollanda','#c06a1f','dem','',7,2,9,8,9,0,20,'Amsterdam','h#c8102e,#eee,#1f3f94'],
BEL:['Belçika','#8f7a30','dem','',8,3,12,8,1,0,25,'Brüksel','v#222,#f2c230,#c8102e'],
SWI:['İsviçre','#8c2f2f','dem','',5,3,10,4,0,0,20,'Bern','x#c8102e,#eee'],
IRL:['İrlanda','#4a8a48','dem','',3,1,3,3,1,0,4,'Dublin','v#1b8a4b,#eee,#e8833a'],
EST:['Estonya','#3a678c','tar','',1,1,2,1,1,0,4,'Tallinn','h#2a6db5,#222,#eee'],
LAT:['Letonya','#6a3b48','tar','',2,1,3,2,1,0,4,'Riga','h#8a1f33,#eee,#8a1f33'],
LIT:['Litvanya','#74802e','tar','',2,1,3,3,0,0,4,'Kaunas','h#f2c230,#1b8a4b,#c8102e'],
ALB:['Arnavutluk','#6c3239','tar','',1,1,2,1,0,0,0,'Tiran','h#b5121f,#222,#b5121f'],
IRN:['İran','#4f7850','tar','',4,2,9,15,1,0,10,'Tahran','h#1b8a4b,#eee,#c8102e'],
IRQ:['Irak','#776845','tar','',2,1,4,4,0,0,5,'Bağdat','h#222,#eee,#1b8a4b'],
SAU:['Suudi Arabistan','#525f34','tar','',1,1,4,4,0,0,0,'Riyad','h#1b7a43,#1b7a43'],
USA:['Amerika Birleşik Devletleri','#3f5e8c','dem','',84,14,24,128,92,1,380,'Washington','us'],
JAP:['Japon İmparatorluğu','#b9a57a','fas','JP',26,19,42,70,78,1,430,'Tokyo','jp'],
CHI:['Çin Cumhuriyeti','#5d7f4a','tar','',14,6,58,270,2,0,70,'Nankin','cn'],
MAN:['Mançukuo','#a86a2c','tar','JP',5,2,10,34,0,0,20,'Hsinking','k#e0b030,#c8102e'],
MEN:['Mengkukuo','#7d5a3a','tar','JP',0,0,4,4,0,0,0,'Kalgan','h#2a5fa5,#e0b030,#c8102e'],
SHX:['Şansi','#6f7f39','tar','',2,1,12,14,0,0,0,'Tayyuan','cn'],
XSM:['Kuzeybatı Birliği','#4a6d55','tar','',1,1,12,12,0,0,0,'Sining','cn'],
YUN:['Yünnan','#8a7a3f','tar','',1,1,10,14,0,0,5,'Kunming','cn'],
GXC:['Guangşi Kliği','#3f7a70','tar','',2,1,16,20,0,0,15,'Nanning','cn'],
PRC:['Çin Komünistleri','#a03a30','kom','',0,1,8,6,0,0,0,'Yenan','h#c8102e'],
SIK:['Sincan','#7a5f84','tar','',1,1,6,5,0,0,0,'Urumçi','cn'],
TIB:['Tibet','#8c4a55','tar','',0,0,2,2,0,0,0,'Lhasa','h#c8102e,#2a4fa0,#e0b030'],
MON:['Moğolistan','#7a6a50','kom','CO',1,0,5,1,0,0,5,'Ulan Batur','v#c8102e,#2a5fa5,#c8102e'],
TAN:['Tannu Tuva','#55707c','kom','CO',0,0,1,.1,0,0,0,'Kızıl','h#c8102e'],
SIA:['Siyam','#8f6fa0','tar','',4,2,12,15,5,0,40,'Bangkok','h#c8102e,#eee,#2a2f6b,#2a2f6b,#eee,#c8102e'],
INS:['Hollanda Doğu Hint Adaları','#b9793a','dem','',7,1,6,65,4,0,30,'Batavya','h#c8102e,#eee,#1f3f94'],
PHI:['Filipinler','#4f86a0','dem','',3,1,6,15,1,0,10,'Manila','h#1f3f94,#c8102e'],
RAJ:['Britanya Hindistanı','#a0566a','dem','AL',14,3,20,340,3,0,25,'Delhi','uk'],
AST:['Avustralya','#5b8f5a','dem','AL',13,3,7,7,11,0,40,'Sidney','uka'],
NZL:['Yeni Zelanda','#6f9a8a','dem','AL',4,1,3,2,3,0,10,'Wellington','uka'],
CAN:['Kanada','#8c4a3a','dem','AL',16,4,6,11,5,0,40,'Ottawa','ukr'],
SAF:['Güney Afrika Birliği','#7f8a4a','dem','AL',7,2,4,10,1,0,20,'Pretoria','h#e8833a,#eee,#1f3f94'],
AFG:['Afganistan','#6a7050','tar','',1,1,8,8,0,0,5,'Kâbil','v#222,#c8102e,#1b8a4b'],
NEP:['Nepal','#8a3f5a','tar','',1,0,4,6,0,0,0,'Katmandu','h#c8102e,#1f3f94'],
BHU:['Bhutan','#b08a3a','tar','',0,0,1,.3,0,0,0,'Thimphu','h#e0b030,#e8833a'],
YEM:['Yemen','#7f4a3a','tar','',0,0,3,4,0,0,0,'San\'a','h#c8102e'],
OMA:['Umman','#8f8250','tar','',0,0,2,.6,0,0,0,'Maskat','h#c8102e'],
ETH:['Etiyopya','#5f7f3a','tar','',1,1,15,13,0,0,2,'Addis Ababa','h#1b8a4b,#f2c230,#c8102e'],
LIB:['Liberya','#6a5f8a','dem','',0,0,1,1.5,0,0,0,'Monrovia','h#c8102e,#eee,#c8102e,#eee,#c8102e'],
MEX:['Meksika','#4f7a4a','dem','',9,3,12,18,2,0,30,'Meksiko','v#1b7a43,#eee,#c8102e'],
GUA:['Guatemala','#5f94a8','tar','',1,0,3,2.3,0,0,2,'Guatemala','v#5fa8d8,#eee,#5fa8d8'],
HON:['Honduras','#7a8fae','tar','',1,0,2,1.1,0,0,2,'Tegucigalpa','h#2a6db5,#eee,#2a6db5'],
ELS:['El Salvador','#4a6590','tar','',1,0,2,1.6,0,0,2,'San Salvador','h#1f4f9c,#eee,#1f4f9c'],
NIC:['Nikaragua','#6a86b8','tar','',1,0,2,.9,0,0,2,'Managua','h#2a5fa5,#eee,#2a5fa5'],
COS:['Kosta Rika','#8a5a6a','dem','',1,0,1,.6,0,0,0,'San José','h#1f3f94,#eee,#c8102e,#eee,#1f3f94'],
PAN:['Panama','#a05a4a','dem','',1,0,1,.6,0,0,0,'Panama','v#eee,#c8102e'],
CUB:['Küba','#3f7088','tar','',3,1,3,4.2,1,0,8,'Havana','h#1f3f94,#eee,#1f3f94,#eee,#1f3f94'],
HAI:['Haiti','#7a3a4a','tar','',1,0,1,2.5,0,0,0,'Port-au-Prince','h#1f3f94,#c8102e'],
DOM:['Dominik Cumhuriyeti','#4a5a8a','tar','',1,0,2,1.6,0,0,2,'Ciudad Trujillo','x#1f3f94,#eee'],
COL:['Kolombiya','#b0923a','dem','',5,1,7,8.6,1,0,12,'Bogotá','h#f2c230,#f2c230,#1f3f94,#c8102e'],
VEN:['Venezuela','#8a6a30','tar','',4,1,4,3.5,1,0,8,'Caracas','h#f2c230,#1f3f94,#c8102e'],
ECU:['Ekvador','#a8a050','tar','',2,0,4,2.5,0,0,4,'Quito','h#f2c230,#f2c230,#1f3f94,#c8102e'],
PRU:['Peru','#9a4f45','tar','',5,2,8,6.5,4,0,25,'Lima','v#c8102e,#eee,#c8102e'],
BRA:['Brezilya','#3f7a52','tar','',14,4,18,38,10,0,50,'Rio de Janeiro','h#1b8a4b,#f2c230,#1b8a4b'],
BOL:['Bolivya','#6f7a35','tar','',2,1,7,2.6,0,0,15,'La Paz','h#c8102e,#f2c230,#1b8a4b'],
PAR:['Paraguay','#8a4550','tar','',1,1,6,1,0,0,8,'Asunción','h#c8102e,#eee,#1f3f94'],
CHL:['Şili','#7a5050','dem','',6,2,7,4.8,9,0,20,'Santiago','h#eee,#c8102e'],
ARG:['Arjantin','#6d9ab0','tar','',12,3,11,13,14,0,50,'Buenos Aires','h#7ab8e0,#eee,#7ab8e0'],
URG:['Uruguay','#5f86a0','dem','',3,0,3,2,1,0,8,'Montevideo','h#eee,#2a6db5,#eee,#2a6db5,#eee'],
ISY:["Government loyalists",'#38343f','tar','',0,0,0,1,0,0,0,'','h#222,#555,#222'],
NAS:["Nationalist Spain",'#6f3f2c','fas','',0,0,0,1,0,0,0,'','h#c8102e,#f2c230,#c8102e'],
};
const MAJ=['GER','ENG','FRA','ITA','SOV','USA','JAP'];
const IDE={fas:"Fascist",dem:"Democratic",kom:"Communist",tar:"Non-aligned"};
const FACN={AX:"the Axis",AL:"the Allies",CO:"the Comintern",JP:"the Greater East Asia Sphere",CN:"the Chinese United Front"};
// arazi: ad, saldırana ceza, hareket bedeli, cephe genişliği, ek yön genişliği, yıpranma, yürürken org kaybı çarpanı, org tavanı
const TER={p:["Plains",0,1,70,35,0,1,1],h:["Hills",-.25,1.5,70,35,.05,1.6,.95],m:["Mountains",-.5,2,50,25,.3,2.6,.8],f:["Forest",-.15,1.5,60,30,.03,1.4,.97],s:["Marsh",-.4,2,50,25,.35,2.4,.85],u:["City",-.3,1.2,80,40,0,1,1],d:["Desert",0,1.05,70,35,.15,1.5,.9],j:["Jungle",-.4,2,50,25,.35,2.4,.85]};
// birlik türünün arazi uyumu: [saldırı, savunma]
const UA={inf:{f:[.05,.05],u:[.05,.1]},mtn:{m:[.35,.25],h:[.2,.15],f:[.08,.05],j:[.15,.1]},mot:{f:[-.1,-.05],j:[-.25,-.15],m:[-.15,-.1],s:[-.2,-.1],u:[-.05,0]},tank:{p:[.05,0],f:[-.2,-.1],j:[-.35,-.2],h:[-.05,-.05],m:[-.3,-.2],s:[-.3,-.2],u:[-.3,-.1]}};
// muharebe taktikleri: [ad, saldıran çarpanı, savunan çarpanı]
const TAC={a:[["Attack",.05,0],["Envelopment",.2,0],["Raid",.25,0],["Fire superiority",.12,0],["Probing attack",0,0]],d:[["Line defence",0,.05],["Counterattack",0,.25],["Ambush",0,.2],["Delaying action",-.15,-.05],["Elastic defence",-.08,.1]]};
const EQ={inf:["Rifles",.8],art:["Artillery",6.5],tank:["Armour",19],air:["Fighter",36],cas:["Attacker",40],bmb:["Bomber",60],navy:["Ship",1500]};
// tümen: ad, saldırı, savunma, yarma, dayanıklılık, genişlik, org, saatlik org toparlama, etkin hız km/sa, ihtiyaç, insan(bin), eğitim günü
const DT={
inf:{n:"Infantry",sa:72,df:215,br:42,hp:230,w:18,o:55,rec:.27,v:2,need:{inf:900,art:36},mp:10,days:70},
mtn:{n:"Mountain",sa:66,df:215,br:46,hp:220,w:18,o:58,rec:.29,v:2,need:{inf:900,art:24},mp:9,days:95},
mot:{n:"Motorised",sa:84,df:205,br:62,hp:230,w:18,o:54,rec:.3,v:4.6,need:{inf:900,art:36,tank:25},mp:10,days:95},
tank:{n:"Tank",sa:165,df:135,br:330,hp:165,w:30,o:38,rec:.31,v:4,need:{inf:500,art:30,tank:140},mp:9,days:130},
};
const LAWE=[["Civilian economy",.32,0,0],["Partial mobilisation",.24,.05,10],["War economy",.15,.15,30],["Total mobilisation",.08,.25,60]];
const LAWM=[["Volunteer army",1.5,0],["Limited conscription",2.6,0],["Extensive conscription",5,25],["General mobilisation",9,60]];
const ADV={
san:["Industrialist","Construction speed +12%",{con:.12}],sil:["Weapons designer","Military production +10%",{prod:.1}],
bil:["Science council","Research speed +12%",{res:.12}],teo:["War college lecturer","Attack +6%",{atk:.06}],
sav:["Fortification general","Defence +8%",{def:.08}],hal:["Popular orator","Stability +10%",{},{stab:.1}],
};
// ---- Tarihî olaylar (yapay zekâ ülkeleri için; oyuncuya soru olarak gelir) ----
const EV=[
{id:'hun',c:'HUN',on:'1940-09',q:"Germany invites Hungary to join the Axis.",ok:()=>alive('GER')&&facOf('GER')=='AX'&&!alive('FRA'),yes:c=>joinFac('HUN','AX')},
{id:'rom',c:'ROM',on:'1940-11',q:"Germany invites Romania to join the Axis.",ok:()=>alive('GER')&&!alive('FRA'),yes:c=>joinFac('ROM','AX')},
{id:'bul',c:'BUL',on:'1941-03',q:"Germany invites Bulgaria to join the Axis.",ok:()=>alive('GER')&&!alive('FRA'),yes:c=>joinFac('BUL','AX')},
{id:'fin',c:'FIN',on:'1941-06',q:"Germany has attacked the Soviets. Should Finland enter the war to regain its lost lands?",ok:()=>atWar('GER','SOV'),yes:c=>joinFac('FIN','AX')},
{id:'tur1',c:'TUR',me:1,on:'1939-10',q:"Britain and France propose a triple alliance in Ankara. If we accept, we join the Allies.",ok:()=>G.C.ENG.war&&!facOf('TUR'),yes:c=>joinFac('TUR','AL')},
{id:'tur2',c:'TUR',me:1,on:'1941-06',q:"Germany offers a non-aggression pact. If we accept, we receive weapons in return for chromium.",ok:()=>alive('GER')&&!atWar('GER','TUR')&&facOf('TUR')!='AL',yes:c=>{add(G.C.TUR.st,{art:150,tank:60});G.C.TUR.pp+=80;G.pact['GER|TUR']=G.day+900}},
{id:'tur3',c:'TUR',me:1,on:'1943-12',q:"Cairo Conference: the Allies want Turkey to enter the war. If we accept, large amounts of weapons will arrive.",ok:()=>alive('ENG')&&!facOf('TUR'),yes:c=>{add(G.C.TUR.st,{inf:6000,art:300,tank:300,air:250});joinFac('TUR','AL')}},
];
// haritada görünen yaygın adlar
const DNM={'Oltinko‘l':'Urgenç','Myadzyel':'Miadziol','Bourbon-Lancy':'Nevers','Medzilaborce':'Prešov','Laives':'Bolzano','Klosters Serneus':'Davos','Cherbourg-Octeville':'Cherbourg','Rivoli':'Torino','Sala Consilina':'Salerno','San Severo':'Foggia','Monte Argentario':'Grosseto','Törökszentmiklós':'Szolnok','Targovishte':'Şumnu','Harmanli':'Hasköy','Friville-Escarbotin':'Abbeville','Albeşti':'Sighişoara','Ad Dīwānīyah':'Divaniye','Ḩadīthah':'Hadise','Ar Ruţbah':'Rutba','‘Alī al Gharbī':'Kut','Oujda-Angad':'Ucda','Tébessa':'Tebessa','Arāk':'Erak','Villanueva del Arzobispo':'Jaén','Elorz':'Pamplona','Vieira de Leiria':'Leiria','Níjar':'Almería','Vinaròs':'Castellón','Alahärmä':'Vaasa','Mäntyharju':'Mikkeli','Verviers':'Liège','Ystad':'Malmö','Arvika':'Karlstad'};
