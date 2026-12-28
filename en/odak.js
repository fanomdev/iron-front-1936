// Türkçe kaynaktan üretilir: en/yap.mjs
// ---- Ulusal odak ağaçları ve ideolojiler ----
// Satır: kimlik|ad|x,y|kodlar|açıklama. Kodlar aşağıdaki çözücüde anlatılır.
const BRN={P:"Politics",I:"Industry",K:"Land",H:"Air",D:"Navy"};
const FT={},FI={};
// <a önce a; <a/b biri yeter; !a kapatır; >1938-03 tarih; d35 gün; J blok; W gerekçe; X gerekçe+savaş(yz); A ilhak; T toprak; G garanti; O ilişki; M yeni blok; K destek; R rejim; CW iç savaş; N ad; tb araştırma hamlesi; Y yol; am yalnız yz çarpanı
function odk(s){const e={},f={d:70,pre:[],ex:[],e};const obj=(k,a)=>{const o=e[k]=e[k]||{};a.split(',').forEach(x=>{const[q,v]=x.split('=');o[q]=+v})};
 for(const w of s.split(' ')){if(!w)continue;let m;if(w[0]=='<')f.pre.push(w.slice(1).split('/'));else if(w[0]=='!')f.ex.push(...w.slice(1).split(','));else if(w[0]=='>')f.from=w.slice(1);else if(m=w.match(/^d(\d+)$/))f.d=+m[1];else if(w=='ai0')f.ai=0;else if(w=='baris')f.peace=1;else if(w=='savas')f.war=1;
 else if(m=w.match(/^(civ|mil|pp|navy|ten)(-?\d+)$/))e[m[1]]=+m[2];else if(w=='slot')e.slot=1;else if(m=w.match(/^stab(-?\.\d+)$/))e.stab=+m[1];else if(m=w.match(/^(atk|def|prod|con|res|air|tank|org|mp|spd|nav|iatk|idef|dig)(-?[\d.]+)$/))(e.mod=e.mod||{})[m[1]]=+m[2];
 else if(m=w.match(/^S(inf|art|tank|air|cas|bmb)(\d+)$/))(e.stock=e.stock||{})[m[1]]=+m[2];else if(m=w.match(/^D(inf|mtn|mot|tank)(\d+)$/))(e.divs=e.divs||{})[m[1]]=+m[2];else if(m=w.match(/^sinir(\d)$/))e.fortb=+m[1];
 else if(m=w.match(/^([A-Za-z]+):(.+)$/)){const[,k,v]=m,L=v.split(',');if(k=='F')e.fort=v.split(',').map(x=>{const[a,b]=x.split('=');return[a.replace(/_/g,' '),+b]});else if(k=='J')e.join=v;else if(k=='W')e.wg=L;else if(k=='X'){e.war=L;e.wg=[...new Set([...(e.wg||[]),...L])]}else if(k=='A'){e.annex=L[0];if(L[1])e.annex2=L.slice(1)}else if(k=='T'){const i=v.indexOf('=');e.take={f:v.slice(0,i),p:v.slice(i+1).split(',').map(x=>x.replace(/_/g,' '))}}else if(k=='G')e.guar=L;else if(k=='O')e.opi=L;else if(k=='M'){const[a,b]=v.split('=');e.mk=a.replace(/_/g,' ');e.inv=b.split(',')}else if(k=='K')e.pop=L.map(x=>{const i=x.indexOf('.');return[x.slice(0,3),+x.slice(i)]});else if(k=='R')e.reg=v;else if(k=='CW')e.cw=v;else if(k=='N')e.nm=v.replace(/_/g,' ');else if(k=='tb')e.tb=v;else if(k=='Y')f.y0=v;else if(k=='I')f.ide=v.split('/');else if(k=='yok')f.gone=v;else if(k=='flag')e.flag=v;else if(k=='am'){e.am=e.am||{};L.forEach(x=>{const q=x.match(/^([a-z]+)(-?[\d.]+)$/);e.am[q[1]]=+q[2]})}else throw'kod '+w}else throw'kod? '+w}
 return f}
// dal şablonları: [x,y,kodlar]; # aynı daldaki sıra numarası
const SAB={
 B:{I:['1,0,civ2','0,1,<0 civ1 con.05','2,1,<0 mil2','0,2,<1 civ2','2,2,<2 mil2 prod.03','1,3,<3/4 slot','0,3,<3 civ2 con.03','2,3,<4 mil2','1,4,<5 res.04 civ1','2,4,<7 mil2 prod.04'],
  K:['1,0,org.03 Sinf2000','0,1,<0 !2 atk.04 tb:yld','2,1,<0 !1 def.04 tb:drn','1,2,<1/2 tb:pyd iatk.03','0,2,<1 Dtank1 tank.04 tb:zrh','2,2,<2 sinir1 def.02','1,3,<3 tb:top Sart150','0,4,<6 Dmot2 spd.03','2,4,<6 Dmtn2 dig3','1,5,<7/8 mp.5 org.03'],
  H:['0,0,Sair80','0,1,<0 !2 air.06 tb:hav','1,1,<0 !1 Sair150 atk.02','0,2,<1/2 mil1 Sair60','0,3,<3 air.04 tb:hav'],D:['0,0,navy4','0,1,<0 !2 navy6','1,1,<0 !1 navy3 nav.06','0,2,<1/2 nav.05 tb:dnz']},
 S:{I:['0,0,civ1','0,1,<0 civ1 con.05','1,1,<0 mil1','0,2,<1 civ1','1,2,<2 mil2','0,3,<3 slot','1,3,<4 prod.04 mil1'],
  K:['1,0,org.03 Sinf1000','0,1,<0 !2 atk.03 tb:yld','2,1,<0 !1 def.04 tb:drn','1,2,<1/2 tb:pyd Sinf1500 Sart60','0,3,<3 Dmot1 spd.02','1,3,<3 mp.5 Dinf2','2,3,<3 sinir2'],
  H:['0,0,Sair40','0,1,<0 air.06 tb:hav','0,2,<1 mil1 Sair40'],D:['0,0,navy2','0,1,<0 navy3 nav.05']}};
// ülke: siyaset satırları + dal adları ("kimlik=Ad:kodlar", kod verilmezse şablondaki geçerli)
function AGAC(t,sz,pol,dal){const L=[];let ox=0;const put=(b,l)=>{let mx=0;l.forEach(f=>{f.b=b;mx=Math.max(mx,f.x);f.x+=ox;L.push(f)});ox+=mx+1.35};
 put('P',pol.trim().split('\n').filter(r=>r).map(r=>{const[id,n,xy,k,tx]=r.split('|');const f=odk(k||'');const[x,y]=xy.split(',');return Object.assign(f,{id,n,x:+x,y:+y,t:tx})}));
 for(const b in dal){const S=SAB[sz][b],N_=dal[b].split(';').map(x=>{const m=x.trim().match(/^(?:(\w+)=)?([^:]+?)(?::\s*(.*))?$/);return{id:m[1],n:m[2],k:m[3]}});const id=i=>N_[i]&&N_[i].id||t+b+i;
  put(b,S.slice(0,N_.length).map((s,i)=>{const[x,y]=s.split(',',2),k=s.split(',').slice(2).join(','),K=k.split(' ');const own=K.filter(q=>q[0]=='<'||q[0]=='!').map(q=>q[0]+q.slice(1).split('/').map(v=>v.split(',').map(z=>id(+z)).join(',')).join('/')).join(' '),ef=N_[i].k!=null&&N_[i].k!==''?N_[i].k:K.filter(q=>q[0]!='<'&&q[0]!='!').join(' ');return Object.assign(odk(own+' '+ef),{id:id(i),n:N_[i].n,x:+x,y:+y})}))}
 const M_={};for(const f of L){if(M_[f.id])throw t+' çift kimlik '+f.id;M_[f.id]=f}for(const f of L)for(const x of f.ex)if(M_[x]&&!M_[x].ex.includes(f.id))M_[x].ex.push(f.id);for(const f of L){f.pre.flat().concat(f.ex).forEach(x=>{if(!M_[x])throw t+' yok '+x+' ('+f.id+')'})}
 FT[t]=L;FI[t]=M_}
// küçük ülkelerin ideoloji yolu: 5 adım. ad listesi; son adımın kodu
const FACI={dem:'AL',fas:'AX',kom:'CO'};
const YOL=(t,id,x,y,ad,son,ek)=>{const A=ad.split(';').map(s=>s.trim()),q=n=>t+id+n;return[`${q(1)}|${A[0]}|${x},${y}|${ek||''} d35 K:${id}.17 stab-.03 Y:${id}`,`${q(2)}|${A[1]}|${x},${y+1}|<${q(1)} d35 K:${id}.17 pp20 Y:${id}`,`${q(3)}|${A[2]}|${x},${y+2}|<${q(2)} d35 baris R:${id} Y:${id}`,`${q(4)}|${A[3]}|${x},${y+3}|<${q(3)} I:${id} d35 J:${FACI[id]} Y:${id}`,`${q(5)}|${A[4]}|${x+1},${y+3}|<${q(3)} I:${id} ${son} Y:${id}`].join('\n')};

AGAC('TUR','B',`
t5|Montrö Sözleşmesi|4,0|d35 stab.05 pp50 F:İstanbul=1,Çanakkale=2|Boğazların denetimi tamamen Türkiye'ye geçer.
t6|Hatay meselesi|3,1|<t5 >1937-06 d35 T:FRA=Hatay stab.04|Fransa'dan Hatay talep edilir.
tp1|Altı Ok|5,1|<t5 d35 stab.05 pp30|Kurucu ilkeler anayasaya girer.
t7|Sadabat Paktı|2,2|<t6 d35 O:IRQ,IRN pp40 stab.02|Irak ve İran ile ilişkiler güçlenir.
tp2|İnönü dönemi|5,2|<tp1 >1938-11 d35 stab.05 pp40|Atatürk'ün ardından devletin sürekliliği sağlanır.
t8|Balkan masası|2,3|<t7 !t13,t14,t15 ai0 M:Balkan_Antantı=GRE,YUG,ROM|Yunanistan, Yugoslavya ve Romanya kendi bloğuna davet edilir.
tb1|Balkanlarda ortak savunma|2,4|<t8 def.03 org.03 pp40
t13|Aktif tarafsızlık|3,3|<tp2 <t6 !t14,t15,k1,o1 stab.06 civ1 Y:h|Savaşın dışında kalıp gücünü biriktir.
ta2|Krom diplomasisi|3,4|<t13 >1940-01 d35 Sart80 Stank40 pp40|İki taraf da kromu istiyor, karşılığında silah alırız.
ta3|Silahlı tarafsızlık|3,5|<ta2 def.03 Dinf3
b1|Çok partili hayat|4,3|<tp1 !f1,k1,o1 d35 K:dem.2 stab-.03 Y:dem
b2|Serbest seçimler|4,4|<b1 d35 baris K:dem.15 Y:dem
b3|Demokratik anayasa|4,5|<b2 d35 baris R:dem stab.03 Y:dem
b4|Ödünç verme anlaşması|5,6|<b3 I:dem >1941-01 Stank120 Sair100 Sart100 Y:dem
b5|Serbest girişim|4,6|<b3 I:dem civ2 res.03 Y:dem
t14|Müttefiklerle ittifak|5,4|<tp2 !t13,t15,t8 >1939-04 ai0 J:AL Stank60 Sair60
f1|Turancı dernekler|6,3|<tp1 !b1,k1,o1 d35 K:fas.2 stab-.04 Y:fas
f2|Tek parti, tek millet|6,4|<f1 d35 K:fas.17 pp20 Y:fas
f3|Yeni rejim|6,5|<f2 d35 baris R:fas Y:fas
t15|Mihver ile pakt|7,5|<f1 !t13,t14,t8 >1939-06 J:AX Stank60 Sart100 Y:fas
t18|Kafkas geçitleri|6,6|<f3 I:fas W:SOV atk.03 Y:fas|Sovyetler Birliği'ne karşı savaş gerekçesi.
f5|Hazar kıyısına|7,6|<f3 I:fas W:IRN Dmtn2 mp.4 Y:fas
k1|Sovyet dostluğu|8,3|<tp1 !b1,f1,o1 d35 K:kom.2 O:SOV Y:kom
k2|Toprak reformu|8,4|<k1 d35 K:kom.17 civ1 stab-.04 Y:kom
k3|Halk cumhuriyeti|8,5|<k2 d35 baris R:kom Y:kom
k4|Komintern'e katıl|8,6|<k3 I:kom d35 J:CO Stank80 Y:kom
k5|Kolektif tarım|9,6|<k3 I:kom civ1 con.05 mp.4 stab-.03 Y:kom
k6|Devrimi yay|8,7|<k3 I:kom W:GRE,BUL,IRN ai0
o1|Saltanat yanlıları|0,3|<t5 >1937-01 d35 K:tar.1 stab-.06 Y:tar|Hanedan yanlılarının ülkeye dönmesine izin verilir.
o2|Hanedanın dönüşü|0,4|<o1 d35 baris stab-.05 N:Osmanlı mp.4 Y:tar|Cumhuriyet yerini meşrutiyete bırakır. Ülkenin adı değişir.
t17|Eski sancakların peşinde|0,5|<o2 W:IRQ,BUL,GRE pp30 Y:tar|Irak, Bulgaristan ve Yunanistan'a karşı savaş gerekçesi.
o4|Rumeli seferi|0,6|<t17 W:YUG,ALB,ROM atk.02 ai0
o5|Hicaz demiryolu|1,6|<t17 W:SAU con.05 ai0`,
{I:`t1=Beş Yıllık Sanayi Planı;Demiryolu seferberliği;t3=Kırıkkale silah tesisleri;t2=Karabük Demir Çelik:civ2 mil1;Elmadağ barut fabrikası;t9=Üniversite reformu;Etibank madenleri;Mamak fabrikaları;t10=Köy Enstitüleri:res.05 mp.3 stab.03;Millî Korunma Kanunu`,
K:`t11=Ordunun modernleşmesi:org.03 Sinf2000 Sart80;Süvari kolorduları;Mevzi savunması;Piyade tüfeği yenilemesi;t16=Zırhlı tugaylar;t12=Çakmak Hattı:F:Edirne=4,İstanbul=1,Kars=2 def.03;Sahra topçusu;Motorlu birlikler;Dağ alayları;Genel seferberlik`,
H:`Türk Hava Kurumu;Avcı alayları;Bombardıman alayları;t4=Kayseri uçak fabrikası:mil2 Sair60;Türkkuşu okulu`,D:`Gölcük tersanesi;Denizaltı filosu;Yavuz'un yenilenmesi;Boğaz mayın hatları:nav.05 F:Çanakkale=2`});

AGAC('GER','B',`
d1|Köln köprüleri|3,0|!x1,y1 d35 pp60 stab.04 ten3 Y:h|Ren'in batısı yeniden askerleştirilir.
dq1|Halk radyosu|2,1|<d1 d35 K:fas.1 stab.03
dq2|Berlin Olimpiyatları|4,1|<d1 >1936-07 d35 pp40 stab.02
d6|Viyana yürüyüşü|3,2|<d1 >1938-02 d35 A:AUS ten6|Avusturya'nın ilhakı.
d7|Münih pazarlığı|3,3|<d6 >1938-08 d42 T:CZE=@CZ.S ten8|Çekoslovakya'dan Südet bölgesi istenir.
d8|Prag'a giriş|3,4|<d7 >1939-02 d28 A:CZE ten10 mil2
d9|Moskova gecesi|4,4|<d6 >1939-07 d28 flag:mr pp60|Doğu Avrupa Sovyetlerle paylaşılır.
d10|Koridor bunalımı|3,5|<d8 >1939-08 d21 X:POL ten12
d11|Fiyortlara sıçrama|2,6|<d10 >1940-03 d21 X:DEN,NOR
d12|Orman yolu planı|3,6|<d10 >1940-04 d21 X:HOL,BEL atk.04 am:atk.28
d13|Güney kanadı|4,7|<d12 >1941-03 d21 yok:FRA W:YUG,GRE X:YUG
d14|Steplere yürüyüş|3,7|<d12 >1941-05 d35 yok:FRA X:SOV ten15
dq3|Üçlü Pakt|2,7|<d12 >1940-09 d35 pp60 O:ROM,HUN,BUL
dq4|Kıyı surları|2,8|<d14 F:Brest=2,Le_Havre=3,Lille=2,Reims=1 def.02
dq5|Sportpalast konuşması|3,8|<d14 savas >1942-06 mp1 prod.05 stab-.05|Toplumun tamamı savaş için seferber edilir.
x1|Generaller fısıldaşıyor|7,0|!d1,y1 d35 K:tar.25 stab-.08 Y:tar|Ordu üst kademesi diktatöre karşı örgütlenir.
x2|Berlin garnizonu|7,1|<x1 baris d35 CW:tar Y:tar|Ordu ile rejim arasında iç savaş çıkar.
x9|Yaraları sar|7,2|<x2 I:tar civ2 stab.06 Y:tar
x3|Hohenzollern tacı|6,3|<x9 !x6 d35 N:Alman_İmparatorluğu stab.06 pp30 Y:tar
x4|Versay defteri|6,4|<x3 W:FRA,POL atk.03
x5|Doğu kalkanı|7,4|<x3/x6 W:SOV def.03 ai0
x6|İkinci Weimar|8,3|<x9 !x3 d35 K:dem.5 R:dem
x7|Müttefiklere katıl|8,5|<x6 I:dem d35 J:AL O:FRA,ENG,POL
x8|Tuna-Ren Birliği|7,5|<x5 M:Tuna-Ren_Birliği=AUS,HUN,CZE pp30
y1|Yeraltı işçi hareketi|10,0|!d1,x1 d35 K:kom.25 stab-.08 Y:kom
y2|Kızıl Cephe ayaklanması|10,1|<y1 baris d35 CW:kom Y:kom|İşçi milisleri rejime karşı silaha sarılır.
y3|Konsey yönetimi|10,2|<y2 I:kom stab.08 civ1 Y:kom
y4|Komintern'e katıl|9,3|<y3 I:kom d35 J:CO Y:kom
y5|Planlı ekonomi|10,3|<y3 I:kom civ2 mil2 con.04 Y:kom
y6|Ruhr kıvılcımı|10,4|<y5 I:kom W:POL,FRA mp.5`,
{I:`d2=İthalata son:civ2 mil2;d3=Beton yollar:civ2 con.08;Ruhr silah tröstleri;Sentetik yakıt tesisleri;d16=Savaş sanayii:mil5;Kaiser Wilhelm Enstitüsü;Wolfsburg bandı;Krupp genişlemesi:mil3;Peenemünde deney sahası;d17=Silah bakanlığı:mil4 prod.08`,
K:`Yeni ordu kuralları:org.04 Sinf4000;d4=Panzer kuvvetleri:Dtank3 tank.08 atk.03 tb:yld;Esnek savunma öğretisi;MG 34 programı;Ağır zırhlı alaylar:Dtank2 tank.05 tb:zrh;d15=Siegfried hattı:F:Saarbrücken=4,Stuttgart=2,Frankfurt=1,Essen=2;88'lik toplar;Motorlu piyade;Dağ avcıları;Genel askerlik:mp.8 org.03`,
H:`d5=Hava filoları:Sair300 air.08;Avcı üstünlüğü;Yakın destek filoları;Uçak tröstleri:mil2 Sair100;Tepkili motor`,D:`Kiel tersaneleri:navy5;d18=Denizaltı programı:navy12;Büyük filo hesabı:navy9 nav.04;Kurt sürüsü taktiği`});

AGAC('SOV','B',`
sz1|Yeni anayasa|4,0|!sl1,sr1,sw1 d35 stab.05 pp40 Y:h
sz2|Ordu davaları|4,1|<sz1 >1936-08 K:kom.1 stab.06 org-.04|Rejim sağlamlaşır ama ordu deneyimli komutanlarını yitirir.
sz3|Cenevre kürsüsü|3,1|<sz1 d35 O:FRA,CZE,YUG pp40
s4|Leningrad'ın güvenliği|4,2|<sz1 >1939-10 d35 X:FIN ten5
s5|Üs anlaşmaları|4,3|<s4 >1940-05 d35 A:EST,LAT,LIT ten5
s6|Prut kıyısı|4,4|<s5 >1940-06 d28 T:ROM=@MD@ROM,@UA@ROM
s12|Boğaz notası|4,5|<s6 ai0 W:TUR ten6
s10|Her ev bir siper|3,2|<sz2 >1941-01 def.06 mp1.5 prod.08 mil3 am:def.06,prod.07
sz5|227 numaralı emir|3,3|<s10 savas def.04 dig3 stab-.03
sz6|Partizan hareketi|3,4|<sz5 savas mp.6 Dinf4
sl1|Sürgündeki devrimciler|1,0|!sz1,sr1,sw1 d35 stab-.08 pp20 Y:sol|Sürgündeki devrimciler geri çağrılır.
sl2|Meksika'dan gelen çağrı|1,1|<sl1 baris d35 CW:kom Y:sol|Parti ikiye bölünür ve iç savaş çıkar.
sl3|Kızıl Ordu'nun kurucuları|0,2|<sl2 org.05 atk.03 Y:sol
sl4|Sınır tanımayan devrim|1,2|<sl2 W:POL,ROM,FIN mp.5 Y:sol
sl5|İşçi denetimi|1,3|<sl4 civ2 stab.06 Y:sol
sr1|Köylü dostu kanat|6,0|!sz1,sl1,sw1 d35 K:dem.2 stab-.05 Y:dem
sr2|Serbest köy pazarı|6,1|<sr1 civ2 con.05 K:dem.1 Y:dem
sr3|Parti dışı seçimler|6,2|<sr2 d35 baris K:dem.18 Y:dem
sr4|Federal cumhuriyet|6,3|<sr3 d35 baris R:dem Y:dem
sr5|Batı ile yakınlaşma|6,4|<sr4 I:dem d35 J:AL O:ENG,FRA Y:dem
sw1|Paris'teki Beyazlar|8,0|!sz1,sl1,sr1 d35 K:tar.25 stab-.08 Y:tar
sw2|Çarlık yanlısı ayaklanma|8,1|<sw1 baris d35 CW:tar N:Rusya_Çarlığı Y:tar
sw3|Kutsal Rusya|8,2|<sw2 I:tar stab.08 mp.4 Y:tar
sw4|İmparatorluk sınırları|7,3|<sw3 W:POL,FIN,EST,LAT,LIT atk.03 Y:tar
sw5|Kara eldivenler|8,3|<sw3 d35 K:fas.4 R:fas ai0
sw6|Mihver'e yaklaş|8,4|<sw5 I:fas d35 J:AX ai0`,
{I:`s1=Plan rakamları:civ3;Magnitogorsk;s2=Ağır sanayi:mil4;Volga hidroelektriği;Çelyabinsk traktör fabrikası:mil3;s11=Bilimler Akademisi;s3=Fabrikalar doğuya:civ3 mil2;Leningrad silah fabrikaları;Kapalı enstitüler;Kadınlar fabrikada:mil3 prod.05`,
K:`s7=Kızıl Ordu reformu:org.06 def.03;Derin harekât;Savunma derinliği;Mosin yenilemesi;s8=Orta tank programı:Dtank2 tank.08;s9=Sınır savunma hattı:F:Minsk=2,Proskurov=1,Pskov=2,Kiev=2,Leningrad=3,Moskova=2;Topçu tümenleri:tb:top Sart300;Mekanize kolordular;Sibirya tümenleri:Dinf5 dig3;Topyekûn seferberlik:mp1 org.03`,
H:`Osoaviahim kulüpleri:Sair150;Avcı alayları;Hücum uçakları;Kuybışev uçak fabrikaları:mil2 Sair100;Muhafız filoları`,D:`Baltık tersaneleri;Büyük filo programı;Denizaltı tugayları;Kuzey Filosu`});

AGAC('ENG','B',`
eu1|Zaman kazanmak|3,0|!ef1,ek1,et1 d35 stab.05 pp40 Y:h
eu2|Savunma raporu|2,1|<eu1 d35 mil2 ten1
e4|Verilen söz|3,1|<eu1 >1939-02 d28 G:POL,ROM,GRE,TUR,BEL,HOL,NOR,DEN pp50
eu3|Savaş kabinesi|3,2|<e4 savas d35 stab.06 pp50|Bütün partiler tek hükümette toplanır.
eu4|Sahillerde direniş|2,3|<eu3 savas def.04 mp.5
e9|Atlantik yardımı|3,3|<eu3 >1941-02 Sinf9000 Sart500 Stank500 Sair400 mil4
e10|İkinci cephe hazırlığı|3,4|<e9 >1942-09 Dinf9 Dmot4 Dtank4 mil7 Sair900 Sinf9000 navy20|Adada çıkarma ordusu toplanır.
eu5|Placentia Koyu|4,4|<e9 >1941-08 d35 O:TUR,SWE,SPA,POR pp60 stab.03
ef1|Olympia mitingi|6,0|!eu1,ek1,et1 d35 K:fas.22 stab-.06 Y:fas
ef2|Meydan mitingleri|6,1|<ef1 d35 K:fas.18 Y:fas
ef3|Olağanüstü yetkiler|6,2|<ef2 d35 baris R:fas Y:fas
ef4|Mihver'le anlaşma|6,3|<ef3 I:fas d35 J:AX Y:fas
ef5|Süveyş hattı|7,3|<ef3 I:fas mil2 W:IRQ,IRN Y:fas
et1|Edward'ın kararı|1,0|!eu1,ef1,ek1 d35 K:tar.25 stab-.05 Y:tar
et2|Taçlı yönetim|1,1|<et1 d35 baris K:tar.2 Y:tar
et3|Kral yönetimi üstleniyor|1,2|<et2 d35 baris R:tar stab.03 Y:tar
et4|İmparatorluk federasyonu|0,3|<et3 I:tar civ2 mp.5 Y:tar
et5|Kıtadan uzak dur|1,3|<et3 I:tar navy8 def.03 Y:tar
ek1|İşçi hareketi|9,0|!eu1,ef1,et1 d35 K:kom.22 stab-.06 Y:kom
ek2|Genel grev|9,1|<ek1 d35 K:kom.18 stab-.03 Y:kom
ek3|Britanya konseyleri|9,2|<ek2 d35 baris R:kom Y:kom
ek4|Komintern'e katıl|9,3|<ek3 I:kom d35 J:CO Y:kom
ek5|Millîleştirme|8,3|<ek3 I:kom civ3 con.04 Y:kom`,
{I:`e1=Yedek üretim hatları:civ2 mil2;Karayolu yatırımları;e6=Yeniden silahlanma:mil4;Coventry motor sanayisi;Glasgow tersane işliği;e7=Bletchley Park:slot res.03;Kadın iş gücü;İkmal bakanlığı:mil3;Üniversite laboratuvarları;Savaş üretimi kurulu:mil3 prod.05`,
K:`e5=Zorunlu askerlik:mp1 Dinf3 Sinf2000;e8=Çöl ordusu:Dmot3 Dtank1 atk.03 tb:yld;Hazırlıklı savunma;Bren programı;Zırhlı tümenler;Kıyı istihkâmları:F:Dover=3,Londra=2,Plymouth=1;25'lik toplar;Motorlu piyade;Komandolar:Dmtn2 dig3;Yurt savunma birlikleri:mp.7 Dinf3`,
H:`e2=Hava savunması:Sair220 air.08;Radar zinciri:air.08 tb:ele;Bombardıman komutanlığı;Uçak üretim bakanlığı:mil2 Sair120;Merlin motoru`,D:`e3=Scapa Flow tersaneleri:navy12;Uçak gemisi grupları;Konvoy koruması;Denizaltı avı`});

AGAC('FRA','B',`
f2|Matignon uzlaşması|3,0|!ff1,fk1,fm1 civ2 stab.06 d35 Y:h
fu1|Prag ve Bükreş dostluğu|2,1|<f2 d35 O:CZE,ROM,YUG pp40
fu2|Çalışma haftası uzatması|3,1|<f2 >1938-04 d35 prod.05 stab-.03
fu3|Ulusal birlik hükümeti|3,2|<fu2 d35 stab.08 pp40
fu4|Doğu ittifakı|2,2|<fu1 G:POL,CZE ai0 pp20
f9|Millî seferberlik|3,3|<fu3 >1939-01 Dinf5 mp1
fu5|Savaşa devam|3,4|<f9 savas def.05 org.04 Sinf3000
ff1|Ateş Haçı birlikleri|5,0|!f2,fk1,fm1 d35 K:fas.2 stab-.05 Y:fas
ff2|Otoriter devlet|5,1|<ff1 d35 K:fas.18 Y:fas
ff3|Vatan ve düzen|5,2|<ff2 d35 baris R:fas Y:fas
ff4|Mihver'e katıl|5,3|<ff3 !ff5 I:fas d35 J:AX Y:fas
ff5|Akdeniz Latinleri|6,3|<ff3 !ff4 I:fas M:Akdeniz_Latinleri=SPA,POR,ITA ai0
ff6|Ren sınırı|6,4|<ff3 I:fas W:BEL,SWI atk.03 ai0
fk1|Halk Cephesi sola|8,0|!f2,ff1,fm1 d35 K:kom.2 stab-.04 Y:kom
fk2|Fabrika işgalleri|8,1|<fk1 d35 K:kom.18 stab-.03 Y:kom
fk3|Komün yeniden|8,2|<fk2 d35 baris R:kom Y:kom
fk4|Komintern'e katıl|8,3|<fk3 I:kom d35 J:CO Y:kom
fk5|Halk ordusu|9,3|<fk3 I:kom mp.8 Dinf4 Y:kom
fk6|Devrimi taşı|8,4|<fk3 I:kom W:SPA,ITA,GER ai0
fm1|Kralcı birlikler|1,0|!f2,ff1,fk1 d35 K:tar.22 stab-.05 Y:tar
fm2|Naiplik meclisi|1,1|<fm1 d35 K:tar.2 Y:tar
fm3|Tahtın dönüşü|1,2|<fm2 d35 baris R:tar N:Fransa_Krallığı Y:tar
fm4|Ren kıyısı hakkı|0,3|<fm3 I:tar W:GER,BEL atk.03 ai0
fm5|Kraliyet muhafızları|1,3|<fm3 I:tar Dinf3 org.04 Y:tar`,
{I:`Ekonomik toparlanma:civ2;Demiryolları millîleşiyor;f4=Silah siparişleri:mil3;Lorraine çeliği;f7=Savaş ekonomisi:mil4;f8=Araştırma merkezi;Rhône barajları;Saint-Étienne silahhanesi;Curie Enstitüsü;Amerikan siparişleri:Sair200 mil2`,
K:`Ordu reformu:org.05 Sinf2500;Hareketli harp okulu;f1=Maginot Hattı:F:Strazburg=5,Toul=4,Belfort=3 def.03 tb:drn;MAS tüfekleri;f6=Tank tümenleri:Dtank2 tank.05;f3=Ardenler tahkimatı:F:Lille=3,Reims=3;75'likten 105'liğe;Hafif mekanize tümenler;Alp avcıları;Yedek ordular:mp.8 org.03`,
H:`f5=Hava ordusu:Sair130 air.06;Avcı grupları;Bombardıman grupları;Toulouse uçak fabrikaları;Hava kurmayı`,D:`Brest tersaneleri;Richelieu sınıfı;Akdeniz filosu;Denizaltı uçak gemisi`});

AGAC('ITA','B',`
iu1|Forum'dan geçit|3,0|!ir1,ik1 d35 stab.05 pp40 Y:h
iu2|Asmara yolu|2,1|<iu1 d35 mp.4 pp30
i4|Draç çıkarması|3,1|<iu1 >1939-03 d28 X:ALB ten4
i5|Berlin imzası|3,2|<iu1 >1940-05 d28 J:AX !ir4
i6|Epir kumarı|3,3|<i5 >1940-09 d28 X:GRE
iu3|Akdeniz ülküsü|2,2|<iu2 nav.05 navy4
iu4|Adriyatik iddiaları|2,3|<iu3 W:YUG ai0 atk.02
iu5|Afrika'yı birleştir|4,3|<i5 savas atk.03 Dmot1
ir1|Saray ile ordu anlaşıyor|6,0|!iu1,ik1 d35 K:tar.25 stab-.05 Y:tar
ir2|Uzun gece oylaması|6,1|<ir1 d35 K:tar.2 Y:tar
ir3|Kral hükümeti|6,2|<ir2 d35 baris R:tar stab.03 Y:tar
ir4|Stresa ruhu|5,3|<ir3 d35 J:AL O:ENG,FRA,AUS Y:tar
ir5|Seçimli cumhuriyet|6,3|<ir3 d35 baris K:dem.45 R:dem ai0
ir6|Bütün partiler mecliste|6,4|<ir5 I:dem stab.06 civ2 ai0
ir7|Akdeniz Antantı|7,3|<ir3 !ir4 M:Akdeniz_Antantı=GRE,TUR,SPA,YUG ai0
ik1|Garibaldi tugayları|9,0|!iu1,ir1 d35 K:kom.25 stab-.07 Y:kom
ik2|Kızıl kuzey|9,1|<ik1 baris d35 CW:kom Y:kom|Kuzeydeki sanayi kentleri ayaklanır, iç savaş çıkar.
ik3|İşçi kooperatifleri|9,2|<ik2 I:kom civ2 stab.06 Y:kom
ik4|Komintern'e katıl|9,3|<ik3 I:kom d35 J:CO Y:kom
ik5|Balkanlara devrim|8,3|<ik3 I:kom W:YUG,ALB,GRE ai0`,
{I:`i1=Kendine yeterlik:civ2;Bataklık kurutma;i2=Kuzey sanayisi:mil3;Alp hidroelektriği;Ansaldo tesisleri;i10=Bilim akademisi;Po Ovası karayolları;Torino motor sanayisi;Via Panisperna laboratuvarı;Korporatif savaş ekonomisi`,
K:`Ordu yenileme:org.05 Sinf2500;Hızlı savaş öğretisi;Mevzi öğretisi;Yeni piyade silahları;i9=Zırhlı tümenler:Dtank2 tank.05;Alp Duvarı:F:Milano=2,Rivoli=2,Laives=2;Topçu yenilemesi;i7=Libya yığınağı:F:Tobruk=2,Bingazi=1 Dmot2;i8=Alp birlikleri:Dmtn3 def.02;Kara Gömlek tümenleri:mp.8 Dinf3`,
H:`Balbo'nun mirası;Avcı filoları;Torpido uçakları;Milano uçak fabrikaları;Paraşütçü tümeni:Dmtn1 air.04`,D:`i3=Taranto üssü:navy7;Littorio sınıfı;Hafif saldırı araçları;Konvoy düzeni`});

AGAC('POL','S',`
po1|Nisan Anayasası|3,0|d35 stab.04 pp30
po2|Ulusal Birlik Kampı|3,1|<po1 !POLfas1,POLkom1,POLdem1,pm1 d35 stab.05 pp30 Y:h
po3|Doğu Planı|2,2|<po2 !po4 F:Pinsk=2,Rovno=2,Grodno=2,Lvov=1 def.02
po4|Batı Planı|3,2|<po2 !po3 F:Poznań=2,Toruń=2,Lodz=2,Danzig=1 def.02
po5|İngiliz garantisi|3,3|<po2 >1939-03 d35 J:AL Sair30
po6|Sürgünde ordu|3,4|<po5 savas Dinf2 org.04
pm1|Naiplik Konseyi|1,1|<po1 !po2,POLfas1,POLkom1,POLdem1 d35 stab-.04 K:tar.1 Y:tar
pm2|Polonya Krallığı|1,2|<pm1 d35 baris N:Polonya_Krallığı stab.04 mp.3 Y:tar
pm3|Baltık-Karadeniz Birliği|1,3|<pm2 M:Baltık-Karadeniz_Birliği=ROM,HUN,CZE,LIT ai0
pm4|Eski sınırlar|0,3|<pm2 W:LIT,SOV atk.02 ai0
`+YOL('POL','dem',5,1,'Morges Cephesi;Köylü grevi;Özgür seçimler;Müttefiklere katıl;Merkez sanayi yatırımı','civ2 stab.04','<po1')+'\n'+YOL('POL','fas',7,1,'Ulusal Radikal Kamp;Gençlik birlikleri;Otoriter anayasa;Mihver\'e katıl;Baltık\'a açıl','W:LIT,LAT atk.02','<po1')+'\n'+YOL('POL','kom',9,1,'Köylü ve işçi birliği;Fabrika komiteleri;Halk Polonyası;Komintern\'e katıl;Toprak dağıtımı','civ1 mp.4 stab.03','<po1'),
{I:'Merkez Sanayi Bölgesi:civ2;Gdynia limanı;Stalowa Wola çelikhanesi;Silezya kömürü;Radom tüfek fabrikası;Lvov matematik okulu;Savunma kredisi',K:'Ordu yenileme planı;Süvari akınları;Doğu tahkimatı öğretisi;Tanksavar tüfekleri;7TP taburları:Dtank1 tb:zrh;Millî savunma birlikleri;Sınır istihkâmları',H:'Dęblin kartalları;Avcı tugayı;Bombardıman tugayı:mil1 Sair50',D:'Hel üssü;Denizaltı bölüğü'});
AGAC('ROM','S',`
ro1|Kralın hakemliği|3,0|d35 stab.04 pp30
ro2|Kraliyet yönetimi|3,1|<ro1 !ROMfas1,ROMkom1,ROMdem1 d35 stab.05 Y:h
ro3|Petrol diplomasisi|2,2|<ro2 d35 pp50 civ1 O:GER,ENG
ro4|Balkan Paktı'na bağlılık|3,2|<ro2 d35 O:YUG,GRE,TUR def.02
ro5|Mihver'e yanaş|2,3|<ro3 >1940-07 ai0 J:AX Sart80 Stank40
ro6|Kayıp toprakları geri al|3,3|<ro4 W:HUN,BUL ai0 atk.02
ro7|Doğu sınırı|2,4|<ro3 F:İzmail=2,Galaţi=3,Bacău=1
`+YOL('ROM','fas',5,1,'Demir Muhafızlar;Yeşil gömlekler;Lejyoner devlet;Mihver\'e katıl;Dinyester\'in ötesi','W:SOV Dinf2','<ro1')+'\n'+YOL('ROM','dem',7,1,'Millî Köylü Partisi;Parlamentoya dönüş;1923 Anayasası;Müttefiklere katıl;Çiftçi kredileri','civ2 stab.03','<ro1')+'\n'+YOL('ROM','kom',9,1,'Demiryolu işçileri;Vatan Cephesi;Halk Cumhuriyeti;Komintern\'e katıl;Petrolü millîleştir','civ1 mil2','<ro1'),
{I:'Ploieşti rafinerileri:civ2;Tuna limanları;Malaxa fabrikaları;Karpat madenleri;Cugir silahhanesi;Bükreş Politeknik;Seferberlik sanayisi',K:'Ordu reformu;Süvari tümenleri;Siper öğretisi;Vânătorii piyadesi;Motorlu alaylar;Köylü seferberliği;Kral Karol Hattı',H:'Kraliyet hava kuvveti;IAR avcıları;Braşov uçak fabrikası',D:'Köstence üssü;Karadeniz filosu'});
AGAC('HUN','S',`
hu1|Naibin yönetimi|3,0|d35 stab.04 pp30
hu2|Trianon'a hayır|3,1|<hu1 !HUNkom1,HUNdem1,hh1 d35 pp30 stab.03 Y:h
hu3|Győr Programı|2,2|<hu2 mil2
hu4|Yukarı Macaristan|3,2|<hu2 >1938-10 ai0 W:CZE,ROM pp20
hu5|Mihver'e katıl|3,3|<hu4 >1939-02 ai0 d35 J:AX Stank40
hu6|Ok Haç rejimi|2,3|<hu3 d35 K:fas.15 mp.5 stab-.04 ai0
hu7|Tuna savunma hattı|3,4|<hu5 F:Budapeşte=3,Győr=2,Szeged=1
hh1|Habsburg'ların dönüşü|1,1|<hu1 !hu2,HUNkom1,HUNdem1 d35 baris K:tar.5 R:tar stab-.04 Y:tar
hh2|Avusturya ile birlik|1,2|<hh1 M:Tuna_Monarşisi=AUS,CZE pp30 N:Avusturya-Macaristan ai0
hh3|İmparatorluğun toprakları|1,3|<hh2 W:YUG,ROM,CZE atk.03 ai0
`+YOL('HUN','dem',5,1,'Küçük Çiftçiler;Gizli oy yasası;Cumhuriyetin ilanı;Müttefiklere katıl;Toprak reformu','civ2 stab.03','<hu1')+'\n'+YOL('HUN','kom',7,1,'1919\'un mirası;Budapeşte işçileri;İkinci Konsey Cumhuriyeti;Komintern\'e katıl;Kızıl Ordu','Dinf3 mp.4','<hu1'),
{I:'Csepel fabrikaları;Demiryolu yenileme;Ganz atölyeleri;Boksit madenleri;Danuvia silahhanesi;Budapeşte Teknik;Savaş ekonomisi',K:'Gizli silahlanma;Hızlı kolordu;Karpat savunması;Yeni piyade tüfeği;Toldi tankları:Dtank1 tb:zrh;Honvéd alayları;Szent László mevzileri',H:'Kraliyet hava kuvveti;Avcı filoları;Uçak montaj hattı'});
AGAC('BUL','S',`
bu1|Çarın yönetimi|3,0|d35 stab.04 pp30
bu2|Partisiz hükümet|3,1|<bu1 !BULfas1,BULkom1,BULdem1 d35 stab.05 Y:h
bu3|Selanik Antlaşması|2,2|<bu2 d35 mp.6 O:TUR,GRE,YUG
bu4|Dobruca meselesi|3,2|<bu2 >1940-07 d35 T:ROM=@RO.D stab.04
bu5|San Stefano hayali|3,3|<bu4 ai0 W:GRE,YUG atk.03
bu6|Tarafsız Balkanlar|2,3|<bu3 ai0 def.04 civ1
bu7|Üçlü Pakt|3,4|<bu4 >1940-11 ai0 J:AX Stank40
`+YOL('BUL','fas',5,1,'Ulusal lejyonlar;Zveno subayları;Askerî rejim;Mihver\'e katıl;Ege\'ye iniş','W:GRE Dmtn1','<bu1')+'\n'+YOL('BUL','dem',7,1,'Çiftçi Birliği;Tırnovo Anayasası;Parlamenter monarşi;Müttefiklere katıl;Tütün ihracatı','civ2 stab.03','<bu1')+'\n'+YOL('BUL','kom',9,1,'Vatan Cephesi;Köylü komiteleri;Halk cumhuriyeti;Komintern\'e katıl;Balkan federasyonu','W:YUG,ROM mp.3','<bu1'),
{I:'Tarım kooperatifleri;Sofya-Burgas hattı;Kazanlık silahhanesi;Pernik kömürü;Sopot fabrikaları;Sofya Üniversitesi;Ordu siparişleri',K:'Kısıtlamalar kalkıyor;Hızlı tümen;Dağ savunması;Yeni teçhizat;Motorlu alay;Yaşlı sınıflar;Güney sınırı',H:'Gizli hava kulübü;Avcı alayı;Kazanlık uçak atölyesi',D:'Varna üssü;Tuna filotillası'});
AGAC('YUG','S',`
yu1|Naip Prens|3,0|d35 stab.04 pp30
yu2|Sırp-Hırvat uzlaşması|3,1|<yu1 !YUGfas1,YUGkom1,YUGdem1 >1938-06 d35 stab.1 Y:h
yu3|Küçük Antant|2,2|<yu2 d35 O:CZE,ROM pp30
yu4|Mihver ile denge|3,2|<yu2 d35 pp40 O:GER,ITA civ1
yu5|Balkan Paktı|2,3|<yu3 ai0 M:Balkan_Paktı=GRE,ROM,TUR
yu6|Askerî darbe|3,3|<yu4 >1941-03 ai0 d35 J:AL stab-.05 org.03
yu7|Dinar Dağları direnişi|3,4|<yu6/yu5 Dmtn2 def.03
`+YOL('YUG','dem',5,1,'Birleşik Muhalefet;Federal anayasa taslağı;Federal krallık;Müttefiklere katıl;Bölgesel kalkınma','civ2 stab.05','<yu1')+'\n'+YOL('YUG','fas',7,1,'Radikal Birlik;Tek devlet;Otoriter rejim;Mihver\'e katıl;Selanik\'e yürü','W:GRE,ALB','<yu1')+'\n'+YOL('YUG','kom',9,1,'Yeraltı partisi;Kardeşlik ve birlik;Halk Yugoslavyası;Komintern\'e katıl;Partizan ordusu','Dmtn2 Dinf2 stab.04','<yu1'),
{I:'Bor bakır madeni;Adriyatik hattı;Kragujevac silahhanesi;Zenica çelikhanesi;Užice fabrikası;Zagreb Politeknik;Savunma ekonomisi',K:'Ordu birliği;Süvari tümenleri;Dağ savunması;Mauser üretimi;Motorlu tugay;Yedek sınıflar;Rupnik Hattı',H:'Kraliyet hava kuvveti;Avcı alayı;Ikarus uçakları',D:'Split tersanesi;Kotor üssü'});
AGAC('GRE','S',`
gr1|4 Ağustos rejimi|3,0|d35 stab.05 pp30
gr2|Üçüncü Helen Uygarlığı|3,1|<gr1 !GREfas1,GREkom1,GREdem1,gm1 d35 stab.04 Y:h
gr3|Balkan Antantı|2,2|<gr2 d35 O:TUR,YUG,ROM pp30
gr4|Hayır!|3,2|<gr2 savas d35 def.05 stab.08 mp.5|İtalyan ültimatomu reddedilir.
gr5|Britanya bağları|3,3|<gr2 >1939-04 ai0 d35 J:AL Sart60 Sair40
gm1|Büyük ülkü|1,1|<gr1 !gr2,GREfas1,GREkom1,GREdem1 d35 stab-.04 pp30 Y:tar
gm2|Trakya ve İyonya|1,2|<gm1 W:TUR,BUL atk.02 ai0
gm3|Kıbrıs davası|0,2|<gm1 W:ALB nav.05 ai0
gm4|Bizans hayali|1,3|<gm2 N:Bizans mp.6 stab-.05 ai0
`+YOL('GRE','dem',5,1,'Venizelosçular;Kralın sürgünü;İkinci cumhuriyet;Müttefiklere katıl;Göçmen mahalleleri','civ2 stab.04','<gr1')+'\n'+YOL('GRE','fas',7,1,'Millî gençlik örgütü;Sansür yasaları;Tek parti devleti;Mihver\'e katıl;Kuzey Epir','W:ALB Dmtn1','<gr1')+'\n'+YOL('GRE','kom',9,1,'Tütün işçileri;Birleşik cephe;Halk iktidarı;Komintern\'e katıl;Dağ taburları','Dmtn3 mp.3','<gr1'),
{I:'Borç ertelemesi;Selanik hattı;Pire fabrikaları;Boksit ve linyit;Bodosakis barutu;Atina Politeknik;Ordu atölyeleri',K:'Subay kadrosu;Epir akınları;Metaksas öğretisi;Dağ topçusu;Motorlu tabur;Efzonlar;Metaksas Hattı:F:Kavala=4,Selanik=3,Dedeağaç=2',H:'Phaleron okulu;Avcı bölüğü;Uçak montajı',D:'Salamis tersanesi;Ticaret filosu'});
AGAC('FIN','S',`
fi1|İskandinav yönelimi|3,0|d35 O:SWE,NOR,DEN pp30
fi2|Kızıl-Toprak hükümeti|3,1|<fi1 !FINfas1,FINkom1 d35 stab.06 Y:h
fi3|Mannerheim Hattı|2,2|<fi2 F:Viipuri=4,Mäntyharju=2 def.03
fi4|Kuzey Kalkanı|3,2|<fi2 ai0 M:Kuzey_Kalkanı=SWE,NOR,DEN
fi5|Kış Savaşı ruhu|2,3|<fi3 savas def.05 stab.08 mp.6
fi6|Devam Savaşı|3,3|<fi5 >1941-05 ai0 J:AX atk.03 Stank40
fi7|Batı yardımı|4,3|<fi2 >1939-10 ai0 d35 J:AL Sair50 Sart60
`+YOL('FIN','fas',6,1,'Lapua Hareketi;Yurtsever Halk Hareketi;Millî devlet;Mihver\'e katıl;Büyük Finlandiya','W:SOV Dmtn1','<fi1')+'\n'+YOL('FIN','kom',8,1,'1918\'in Kızılları;Liman işçileri;Halk hükümeti;Komintern\'e katıl;Orman kooperatifleri','civ2 stab.03','<fi1'),
{I:'Kereste ihracatı;Helsinki limanı;Tikkakoski silahhanesi;Outokumpu bakırı;Tampere fabrikaları;Helsinki Teknik;Lotta Svärd gönüllüleri',K:'Yedek subay okulları;Motti taktiği;Orman savaşı;Suomi hafif makineli;Kayaklı birlikler:Dmtn2;Sivil muhafızlar;Salpa Hattı:F:Helsinki=2,Mäntyharju=2',H:'Utti hava üssü;Dörtlü kol taktiği;Devlet uçak fabrikası',D:'Kıyı zırhlıları;Denizaltı filosu'});
AGAC('CZE','S',`
cz1|Cumhuriyet ittifakları|3,0|d35 O:FRA,SOV,YUG,ROM pp30
cz2|Südet savunması|3,1|<cz1 !CZEfas1,CZEkom1 F:Karlovy_Vary=4,Liberec=4,Opava=3 stab.03 Y:h
cz3|Genel seferberlik 1938|3,2|<cz2 >1938-05 d35 Dinf4 mp.6
cz4|Fransa'ya güven|2,3|<cz3 ai0 d35 J:AL
cz5|Tek başına diren|3,3|<cz3 ai0 def.05 stab.05 org.03
cz6|Südet Almanlarına özerklik|2,2|<cz2 d35 stab.06 pp20
`+YOL('CZE','fas',5,1,'Ulusal topluluk;Yetki yasası;İkinci cumhuriyet;Mihver\'e katıl;Silah ihracatı','mil3','<cz1')+'\n'+YOL('CZE','kom',7,1,'Kladno madencileri;Sovyet paktı;Halk demokrasisi;Komintern\'e katıl;Škoda işçileri','mil2 stab.03','<cz1'),
{I:'Brno sanayisi;Moravya yolları;Škoda fabrikaları:mil3;Ostrava çeliği;Zbrojovka Brno;Karl Üniversitesi;Silah tröstü',K:'Ordu yenileme;Hızlı tümenler;Kale savunması;Bren\'in atası;LT-38 taburları:Dtank1 tb:zrh;Sokol gönüllüleri;Kuzey istihkâmları',H:'Prag havacılığı;Avia avcıları;Aero fabrikası'});
const NRD=(t,k,r,ad,yol,dal)=>AGAC(t,'S',`
${k}1|${ad[0]}|3,0|d35 stab.04 pp30
${k}2|${ad[1]}|3,1|<${k}1 !${t}fas1,${t}kom1 d35 stab.05 civ1 Y:h
${k}3|${ad[2]}|2,2|<${k}2 !${k}4 def.04 stab.03
${k}4|${ad[3]}|3,2|<${k}2 !${k}3 >1938-06 ai0 d35 J:AL Sair30
${k}5|${ad[4]}|2,3|<${k}3 ${r}
${k}6|${ad[5]}|3,3|<${k}2 savas org.04 Dinf2 mp.4
`+YOL(t,'fas',5,1,yol[0],yol[2],`<${k}1`)+'\n'+YOL(t,'kom',7,1,yol[1],yol[3],`<${k}1`),dal);
NRD('NOR','no','F:Oslo=2,Narvik=2,Bergen=1',['Sosyal uzlaşma','İşçi Partisi hükümeti','Tarafsızlık nöbeti','Britanya ile ittifak','Fiyort bataryaları','Londra\'daki hükümet'],['Ulusal Birlik partisi;Hird birlikleri;Yeni düzen;Mihver\'e katıl;Kuzey denizi yolu','Maden sendikaları;Ortak cephe;Norveç Konseyi;Komintern\'e katıl;Balıkçı kooperatifleri','navy4 civ1','civ2 stab.03'],{I:'Hidroelektrik;Oslo-Bergen hattı;Kongsberg silahhanesi;Rjukan tesisleri;Raufoss fabrikası;Oslo Üniversitesi;Ticaret filosu geliri',K:'Savunma bütçesi;Kayaklı akın;Fiyort savunması;Krag yenilemesi;Motorlu bölükler;Heimevernet;Oscarsborg:F:Oslo=3',H:'Hava kuvveti kuruluşu;Avcı kanadı;Kjeller atölyesi',D:'Kıyı filosu;Muhrip programı'});
NRD('HOL','hl','F:Amsterdam=3,Eindhoven=2,Middelburg=1',['Altın standardından çıkış','Geniş koalisyon','Tarafsızlık siyaseti','Müttefiklere başvuru','Hollanda Kalesi','Londra kabinesi'],['Ulusal Sosyalist Hareket;Siyah birlikler;Liderlik ilkesi;Mihver\'e katıl;Kuzey Denizi pazarı','Amsterdam işçileri;Birleşik sol;Hollanda Konseyi;Komintern\'e katıl;Sömürgeciliğin sonu','W:BEL civ1','stab.05 civ1'],{I:'Zuiderzee çalışmaları;Rotterdam limanı;Hembrug silahhanesi;Philips Eindhoven;Artillerie-Inrichtingen;Delft Politeknik;Sömürge gelirleri',K:'Savunma fonu;Hafif tümen;Su savunma hattı;Yeni tüfekler;Bisikletli alaylar;Uzatılmış askerlik;Grebbe Hattı',H:'Fokker siparişleri;Avcı grubu;Fokker G.I hattı',D:'Den Helder;Doğu Hint filosu'});
NRD('BEL','be','F:Verviers=3,Brüksel=3,Lüksemburg=2',['Frangın değer kaybı','Ulusal birlik kabinesi','Bağımsızlık siyaseti','Fransa ile ortak savunma','Eben-Emael','Özgür Belçika'],['Rex hareketi;Brüksel yürüyüşü;Yeni düzen;Mihver\'e katıl;Kongo madenleri','Borinage madencileri;Halk cephesi;Belçika Konseyi;Komintern\'e katıl;Madenler halkın','mil1 civ1','civ2 stab.03'],{I:'Kongo gelirleri;Albert Kanalı;FN Herstal:mil2;Liège çeliği;Zeebrugge atölyeleri;Leuven Üniversitesi;Altın rezervi',K:'Askerlik süresi;Bisikletli birlikler;Kale savunması;FN silahları;T-13 bölükleri;Yedek tümenler;Dyle Hattı',H:'Evere üssü;Avcı alayı;Fairey montajı',D:'Kıyı koruma;Ostend devriyeleri'});
NRD('DEN','da','F:Kopenhag=2,Esbjerg=2',['Kanslergade Anlaşması','Sosyal reform','Silahsız tarafsızlık','İngiliz pazarına güven','Jutland mevzileri','Danimarka Konseyi'],['Güney Jutland hareketi;Köylü birliği;Otoriter kabine;Mihver\'e katıl;Tarım ihracatı','Tersane işçileri;Ortak liste;Danimarka Konseyi;Komintern\'e katıl;Kooperatif tarım','civ2','civ2 stab.03'],{I:'Tarım kooperatifleri;Storstrøm Köprüsü;Madsen fabrikası;Aarhus limanı;Kopenhag silahhanesi;Niels Bohr Enstitüsü;Ordu siparişleri',K:'Savunma yasası;Hafif birlikler;Mevzi hazırlığı;Madsen makinelileri;Motosikletli bölük;Yurt muhafızı;Sınır tahkimatı',H:'Kløvermarken;Avcı bölüğü;Tersane uçakları',D:'Kopenhag tersanesi;Denizaltılar'});
// savaşa doğrudan katılmayan ülkelerin kendi davaları: x 0-1 sütunlarında, savaş gerekçesi verir
const DAVA={
SPA:['Kaya\'nın anahtarı|W:ENG F:Sevilla=2|Cebelitarık 1704\'ten beri Britanya\'nın elinde.','İber kardeşliği|W:POR|Yarımada tek bayrak altında toplansın.','Fas\'ın bütünü|W:FRA mp.3'],
POR:['Olivenza hakkı|W:SPA|1801\'de yitirilen sınır kasabası geri istenir.','Tagus savunması|F:Lizbon=3 def.04','Eski ittifakın gereği|O:ENG navy3 pp40'],
SWE:['Kuzeyin ağabeyi|W:NOR|1905\'te ayrılan birlik yeniden kurulsun.','Åland oyu|W:FIN','Sund geçişi|W:DEN navy3'],
SWI:['Gotthard kalesi|F:Bern=3,Zürih=2 def.05','Vorarlberg oyu|W:AUS|1919\'da eyaletin çoğu İsviçre\'ye katılmak istemişti.','Saat ustaları silah başına|prod.05 mil1'],
IRL:['Altı kontluk|W:ENG|Ada tek devlet olsun.','Antlaşma limanları|navy3 F:Cork=2','Kendine yeten ada|civ2 stab.04'],
AUS:['Ödenburg oyu|W:HUN|1921\'de Macaristan\'a kalan kent geri istenir.','Güney Tirol|W:ITA Dmtn1','Bohemya mirası|W:CZE'],
EST:['Narva ötesi|W:SOV','Baltık el ele|O:LAT,LIT,FIN pp40 def.02','Valga sınırı|W:LAT'],
LAT:['Valka anlaşmazlığı|W:EST','Kurland ülküsü|W:LIT','Daugava hattı|F:Daugavpils=3,Riga=2 def.03'],
LIT:['Vilna bizimdir|W:POL|Başkent 1920\'den beri Polonya\'nın elinde.','Memel güvencesi|F:Klaipėda=3 def.02','Kurşiu kıyıları|W:LAT'],
ALB:['Kosova davası|W:YUG|Sınırın ötesindeki Arnavutlar için.','Çamerya|W:GRE','Dağ kabileleri birliği|Dmtn2 def.04'],
IRN:['Şattülarap|W:IRQ|Su yolunun denetimi ve petrol limanları.','Kafkas hanlıkları|W:SOV','Trans-İran demiryolu|civ2 con.06'],
IRQ:['Basra kapısı|W:ENG|Kuveyt Basra\'nın parçası sayılır.','Huzistan petrolü|W:IRN','Bereketli Hilal|W:FRA mp.4'],
SAU:['Maan ve Akabe|W:ENG|Hicaz\'ın kuzey kapıları.','Necid otlakları|W:IRQ','Petrol imtiyazı|civ2 pp60']};
AGAC('JAP','B',`
j1|Genç subayların gölgesi|4,0|!jd1,jk1 d35 stab.04 pp40 Y:h|Ordu siyasete ağırlığını koyar.
j2|Ulusal seferberlik yasası|4,1|<j1 >1936-08 d35 K:fas.1 mil2 mp.4
j3|Köprüdeki kıvılcım|4,2|<j2 >1937-07 d28 X:CHI ten8|Çin'le açık savaş başlar.
j4|Doğu Asya'da yeni düzen|3,3|<j3 >1938-11 d35 stab.05 pp50 O:MAN,MEN,SIA
j5|Kuzeye vur|2,4|<j4 !j6 >1939-05 ai0 W:SOV,MON atk.03 Dinf4|Kvantung ordusunun gözü Sibirya'da.
j6|Güneye vur|4,3|<j3 !j5 >1940-06 d35 navy8 nav.04|Donanma, petrolün ve kauçuğun peşine düşer.
j7|Hindiçini üsleri|4,4|<j6 >1940-09 d28 T:FRA=@VN@FRA,@LA@FRA,@KH@FRA ten4|Fransa'dan Hindiçini'nin denetimi istenir.
j8|Ambargoya yanıt|5,5|<j7 >1941-11 d28 X:USA,ENG,HOL ten12 navy6|Okyanusta savaş: Birleşik Devletler, Britanya ve Hollanda.
j9|Büyük Doğu Asya Konferansı|4,6|<j8 >1942-10 d35 stab.06 mp.5 O:SIA
j10|Adalar zinciri|5,6|<j8 >1942-06 def.05 F:Tokyo=1,Okinava=3,İvo_Cima=4,Saypan=3,Truk=2
jd1|Meclisin sesi|7,0|!j1,jk1 d35 K:dem.22 stab-.06 Y:dem
jd2|Zaibatsu ile uzlaşma|7,1|<jd1 d35 K:dem.18 civ1 Y:dem
jd3|Anayasalı monarşi|7,2|<jd2 d35 baris R:dem Y:dem
jd4|Washington'la yeni anlaşma|7,3|<jd3 I:dem d35 O:USA,ENG pp60 civ2 Y:dem
jd5|Batı bloğuna katıl|7,4|<jd4 I:dem >1939-06 d35 J:AL Y:dem
jd6|Kore'ye özerklik|8,3|<jd3 I:dem stab.05 mp.4 Y:dem
jk1|Yeraltı partisi|0,0|!j1,jd1 d35 K:kom.22 stab-.08 Y:kom
jk2|Pirinç isyanları|0,1|<jk1 d35 K:kom.18 stab-.04 Y:kom
jk3|Kızıl güneş|0,2|<jk2 d35 baris R:kom Y:kom
jk4|Komintern'e katıl|0,3|<jk3 I:kom d35 J:CO Y:kom
jk5|Toprak köylünün|1,3|<jk3 I:kom civ1 stab.05 mp.4 Y:kom`,
{I:`Yahata çelikhanesi;Limanlar arası demiryolu;Osaka cephaneliği:mil3;Zaibatsu sözleşmeleri;Mançurya kömürü;İmparatorluk üniversiteleri;Sentetik yakıt yasası;Nagoya fabrikaları:mil3;Ülke içi tasarruf;Topyekûn savaş ekonomisi:mil3 prod.04`,
K:`Kvantung ordusu dersleri;Gece hücumu;Mağara mevzileri;Arisaka yenilemesi;Tip 97 taburları;Kıyı bataryaları;Dağ topçusu;Bisikletli piyade:Dmot1 spd.04;Cangıl eğitimi:tb:dag Dmtn2;Kesin sonuç ordusu:mp.7 org.03`,
H:`Deniz havacılığı:Sair180 air.03;Usta pilotlar;Uzun menzilli bombardıman;Nakajima ve Mitsubishi:mil2 Sair100;Kamikaze birlikleri`,D:`j20=Yamato programı:navy10;Uçak gemisi ağırlığı;Uzun mızrak torpidosu;Ada garnizonları:nav.04 Dmtn2`});

AGAC('USA','B',`
u1|Yeni Düzen|4,0|!uf1,uk1 d35 stab.05 civ2 Y:h|Bayındırlık işleri işsizliği eritir.
u2|Vadi barajları|3,1|<u1 civ2 con.05
u3|Tarafsızlık yasaları|5,1|<u1 d35 stab.04 pp50
u4|İyi komşuluk|6,2|<u3 d35 O:MEX,BRA,CUB,ARG,CHL,COL,PAN pp50
u5|İki okyanus donanması|5,2|<u3 >1938-05 navy14 nav.03
u6|Askerlik kurası|4,2|<u2/u3 >1940-09 mp1 Dinf8 Sinf6000|Barış zamanının ilk zorunlu askerliği.
u7|Ödünç ver, kirala|4,3|<u6 >1941-03 d35 mil6 O:ENG,SOV,CHI pp40
u8|Demokrasinin cephaneliği|4,4|<u7 >1941-07 mil10 prod.08 con.05
u9|Alçaklık günü|4,5|<u8 savas d28 stab.1 mp1.5 mil12 Dinf12 Dmot5 Dtank4 navy12|Bütün ülke savaşa kenetlenir.
u10|Önce Avrupa|3,6|<u9 !u11 savas atk.04 Dinf6 Dtank4 Sair400
u11|Önce Pasifik|5,6|<u9 !u10 savas ai0 nav.06 navy16 Dinf6
u12|Çöldeki laboratuvar|4,7|<u9 savas >1943-04 d120 res.05 atk.04|Fizikçiler New Mexico'da toplanır.
u13|Müttefiklere erken katıl|7,3|<u3 >1939-09 ai0 d35 J:AL stab-.05
uf1|Önce Amerika|9,0|!u1,uk1 d35 K:fas.22 stab-.08 Y:fas
uf2|Gümüş gömlekler|9,1|<uf1 d35 K:fas.18 stab-.03 Y:fas
uf3|Olağanüstü başkanlık|9,2|<uf2 d35 baris R:fas Y:fas
uf4|Mihver'le masa|9,3|<uf3 I:fas d35 J:AX Y:fas
uf5|Kıta kaleleri|10,3|<uf3 I:fas W:MEX,CAN mil3 def.03 Y:fas
uk1|Sendikalar cephesi|1,0|!u1,uf1 d35 K:kom.22 stab-.08 Y:kom
uk2|Otomobil grevi|1,1|<uk1 d35 K:kom.18 stab-.04 Y:kom
uk3|Halkların birliği|1,2|<uk2 d35 baris R:kom Y:kom
uk4|Komintern'e katıl|1,3|<uk3 I:kom d35 J:CO Y:kom
uk5|Fabrikalar işçinin|0,3|<uk3 I:kom civ4 con.05 Y:kom`,
{I:`Pittsburgh çeliği:civ3;Otoyol programı;Detroit dönüşümü:mil4;Columbia barajları;Springfield silahhanesi:mil3;MIT radyasyon laboratuvarı;Teksas petrolü;Willow Run:mil4;Liberty gemileri:nav.03 civ2;Savaş üretim kurulu:mil4 prod.05`,
K:`Fort Benning okulu;Ateş ve hareket;Kıyı savunması;Garand siparişi;Sherman tugayları:Dtank2 tank.05;Panama kanal bölgesi:F:Panama=3,Honolulu=2 def.02;Birleşik topçu atışı;Kamyon seferberliği:Dmot3 spd.04;Deniz piyadeleri:Dmtn3 nav.03;Yüz tümen planı:mp1 org.03`,
H:`Hava kolordusu:Sair220;Avcı grupları;Uçan kaleler;Kaliforniya fabrikaları:mil3 Sair150;Uzun menzilli refakat`,D:`Norfolk tersaneleri:navy10;Görev gücü düzeni;Essex sınıfı:navy12;Denizaltı ablukası`});

AGAC('CHI','B',`
c1|Nankin on yılı|4,0|!ck1 d35 stab.06 civ1 Y:h
c2|Güneyi merkeze bağla|2,1|<c1 >1936-06 ai0 d42 A:GXC|Guangşi kliğine boyun eğdirilir.
c3|Şian'daki pazarlık|4,1|<c1 >1936-12 d35 stab.04 O:PRC,SHX,XSM pp40|Kuzey cephesinde kardeş kavgası durur.
c4|Alman danışmanlar|3,1|<c1 org.05 Sinf3000 Sart60 O:GER
c5|Direniş kararı|4,2|<c3 savas d28 stab.1 def.06 mp.6 Dinf8|Geri çekilmek yok, teslim olmak yok.
c6|Fabrikalar batıya|3,3|<c5 savas civ1 mil3 con.05|Tezgâhlar mavnalarla Yangtze'den yukarı taşınır.
c7|Toprakla zaman kazan|4,3|<c5 savas def.06 org.04 am:def.06
c8|Burma Yolu|5,3|<c5 savas >1938-10 Sinf9000 Sart160 civ1 O:ENG
c9|Uçan Kaplanlar|5,4|<c8 savas >1941-06 Sair200 air.06 O:USA
c10|Kambur üzerinden ikmal|5,5|<c9 savas >1942-05 Sinf15000 Sart300 Stank120 Sair150
c11|Karşı taarruz|4,6|<c7 savas >1944-06 atk.1 Dinf10 Dmot2
c12|Kayıp kuzeydoğu|4,7|<c11 ai0 W:JAP,MAN atk.03
cf1|Mavi gömlekliler|6,1|<c1 !c3 d35 K:fas.2 stab-.04 Y:fas
cf2|Yeni Yaşam hareketi|6,2|<cf1 d35 K:fas.17 Y:fas
cf3|Tek lider|7,3|<cf2 d35 baris R:fas Y:fas
cf4|Savaş ağalarına son|7,4|<cf3 I:fas ai0 W:SHX,XSM,YUN,PRC atk.03 Y:fas
cd1|Anayasa vaadi|0,1|<c1 d35 K:dem.2 stab-.03 Y:dem
cd2|Ulusal meclis|0,2|<cd1 d35 K:dem.17 Y:dem
cd3|Çin cumhuriyet anayasası|0,3|<cd2 d35 baris R:dem stab.04 Y:dem
cd4|Milletler safında|0,4|<cd3 I:dem d35 J:AL Y:dem
ck1|Sol Kuomintang|9,0|!c1 d35 K:kom.22 stab-.08 Y:kom
ck2|Köylü birlikleri|9,1|<ck1 d35 K:kom.18 mp.4 Y:kom
ck3|Kızıl başkent|9,2|<ck2 d35 baris R:kom Y:kom
ck4|Komintern'e katıl|9,3|<ck3 I:kom d35 J:CO Y:kom`,
{I:`Şanghay atölyeleri:civ1;Kanton-Hankov hattı;Hanyang cephaneliği:mil2;Yangtze limanları:civ1;Taiyuan silahhanesi:mil1;Sürgündeki üniversiteler;Tungsten satışı:pp60 Sart80;Çungking tünelleri:mil2;Sanayi kooperatifleri;Savaş fabrikaları:mil2 prod.05`,
K:`Whampoa okulu;Büyük kılıç birlikleri;Nehir savunması;Çan Kay-şek tüfeği:tb:tuf Sinf4000;200. tümen:Dtank1;Çungking kalesi:F:Çungking=3,Vuhan=2,Nankin=1;Sahra topçusu;Kamyon kolları:Dmot1;Yünnan dağ birlikleri:Dmtn3 dig3;Yüz alaylık milis:mp.7 Dinf4`,
H:`Hangço uçuş okulu:Sair50;Gönüllü pilotlar;Sovyet uçakları:Sair120;Kunming üssü;Ortak hava kolu`,D:`Nehir filosu:navy1;Mayın dökücüler:nav.05;Kıyı devriyesi;Yeni donanma`});

// Britanya milletler topluluğu
const DOMN=(t,yer,sefer,dal)=>AGAC(t,'S',`
${t}1|İmparatorluk konferansı|3,0|d35 stab.05 pp40
${t}2|Topluluğa bağlılık|3,1|<${t}1 !${t}fas1,${t}kom1,${t}4 d35 stab.04 civ1 Y:h
${t}3|Yurt savunması|2,2|<${t}2 def.04 ${yer}
${t}4|Kendi yolunda yürü|4,1|<${t}1 !${t}2 ai0 d35 stab-.04 pp60 mp.4 civ1
${t}5|Sefer kuvveti|3,2|<${t}2 savas ${sefer} mp.5|Gönüllüler uzak cephelere yola çıkar.
${t}6|Topyekûn çaba|3,3|<${t}5 savas mil2 prod.05 mp.4
`+YOL(t,'fas',5,1,'Yeni muhafızlar;Tek ulus partisi;Otoriter hükümet;Mihver\'e katıl;Millî seferberlik','mp.6 Dinf2',`<${t}1`)+'\n'+YOL(t,'kom',7,1,'Liman işçileri;Halk cephesi;İşçi cumhuriyeti;Komintern\'e katıl;Planlı ekonomi','civ1 mil1 con.03',`<${t}1`),dal);
DOMN('CAN','F:Halifax=2,Vancouver=1','Dinf4 Dmot1 Dtank1 Sinf3000',{I:'Saint Lawrence limanları;Trans-Kanada hattı;Bren atölyeleri;Sudbury nikeli;Montreal cephaneliği:mil2;Ulusal araştırma konseyi;Askerî kamyonlar:Dmot1 mil1',K:'Daimî ordu;Motorlu keşif;Kış eğitimi:tb:kis def.03;Lee-Enfield siparişi;Ram tankları:Dtank1;Gönüllü kolordusu;Atlantik bataryaları',H:'Ortak pilot okulu:Sair80;Hurricane hattı;Avro atölyesi',D:'Refakat gemileri:navy4;Korvet programı:navy4 nav.05'});
DOMN('AST','F:Darwin=2,Port_Moresby=2,Sidney=1','Dinf4 Dmot1 Sinf2500',{I:'Newcastle çeliği;Trans-Avustralya hattı;Lithgow silahhanesi;Broken Hill;Melbourne fabrikaları;Üniversite araştırmaları;İşgücü kurulu',K:'Milis yasası;Süvari geleneği;Darwin savunması;Owen makinelisi:tb:tuf Sinf2000;Sentinel denemesi;İkinci sefer ordusu;Kokoda yolu:tb:dag Dmtn2',H:'Hava eğitim planı:Sair60;Boomerang avcısı;Beaufort hattı',D:'Sidney tersaneleri;Pasifik kruvazörleri'});
DOMN('NZL','F:Auckland=1,Wellington=1','Dinf2 Dmot1 Sinf1500',{I:'Tarım birliği;Kuzey adası hattı;Hutt atölyeleri;Hidroelektrik;Küçük silahlar;Dominyon laboratuvarı;Savaş ekonomisi',K:'Bölge kuvvetleri;Maori taburu:Dinf1 atk.02;Kıyı gözcüleri;Tüfek yenilemesi;Motorlu tugay;Yurt muhafızı;Ada garnizonları:Dmtn1',H:'Pilot kursları;Kittyhawk filosu;Bakım atölyesi',D:'Kruvazör bölüğü;Mayın tarama'});
DOMN('SAF','F:Kap_Şehri=2,Durban=1','Dinf2 Dmot2 Sinf2000',{I:'Witwatersrand altını:civ1 pp40;Mavi tren hattı;Pretoria darphanesi;Iscor çeliği;Zırhlı araç hattı:mil2;Bilim konseyi;Seferberlik',K:'Birlik savunma gücü;Zırhlı keşif;Kap savunması;Tüfek yenilemesi;Marmon-Herrington:Dmot1;Gönüllü tümenleri;Çöl kolu',H:'Hava kuvvetleri;Avcı filoları;Eğitim üsleri',D:'Simonstown;Balina avcıları'});
DOMN('RAJ','F:Kalküta=1,İmphal=2,Peşaver=1','Dinf6 Dmtn2 Sinf4000',{I:'Tata çeliği;Demiryolu mirası;İşapur silahhanesi;Bombay dokumaları;Kanpur atölyeleri:mil2;Teknik enstitüler;Savaş siparişleri',K:'Hint ordusu;Sınır tugayları;Kuzeybatı kaleleri;Tüfek üretimi;Motorlu tugaylar;Gönüllü ordusu:mp.7 Dinf4;Çinditler:Dmtn2 tb:dag',H:'Hint hava kuvvetleri;Avcı filosu;Bengalur atölyesi',D:'Kraliyet Hint donanması;Bombay tersanesi'});

Object.assign(DAVA,{
MEX:['Petrol millîleştirmesi|civ2 stab.05 pp40|1938\'de yabancı şirketlerin kuyularına el konur.','Kuzeyde kalan topraklar|W:USA mp.4|Teksas ve Kaliforniya 1848\'de yitirildi.','Orta Amerika eşiği|W:GUA'],
GUA:['Belize davası|W:ENG','Orta Amerika birliği|W:HON,ELS|1838\'de dağılan federasyon yeniden kurulsun.','Muz cumhuriyeti değiliz|civ1 stab.04'],
HON:['Mosquitia sınırı|W:NIC','Fonseca körfezi|W:ELS','Dağ birlikleri|Dmtn1 def.04'],ELS:['Kahve geliri|civ1 pp40','Lempa\'nın ötesi|W:HON','Federasyon ülküsü|W:GUA'],
NIC:['Guanacaste|W:COS','Kuzey sınırı|W:HON','İki okyanus kanalı|civ2 pp40'],COS:['Coto bölgesi|W:PAN','Ordusuz güvenlik|stab.06 civ1','Kıyı muhafızı|navy1 def.03'],
PAN:['Kanal gelirleri|civ1 pp60','Chiriquí sınırı|W:COS','Berzah bekçileri|F:Panama=2 def.03'],CUB:['Şeker kotası|civ2','Guantanamo|W:USA|Üssün kira sözleşmesi reddedilir.','Karayip ağabeyi|W:HAI,DOM'],
HAI:['Sınır nehri|W:DOM|1937 kıyımının hesabı sorulur.','Kahve yolu|civ1','Kale Laferrière|F:Port-au-Prince=3'],DOM:['Hispanyola tek ada|W:HAI','Şeker tröstü|civ1 pp30','Donanma hevesi|navy2'],
COL:['Leticia|W:PRU|1932 savaşının açık kalan hesabı.','Ayrılan eyalet|W:PAN|Panama 1903\'te koptu.','Büyük Kolombiya|W:VEN,ECU mp.4'],VEN:['Esequibo\'nun batısı|W:ENG','Guajira yarımadası|W:COL','Maracaibo petrolü|civ2 pp50'],
ECU:['Maynas hakkı|W:PRU|Amazon\'a çıkış yolu.','Quito federasyonu|W:COL','Kakao limanları|civ1 navy1'],PRU:['Amazon sınırı|W:ECU|1941\'de savaşa varan sınır çekişmesi.','Leticia\'yı geri al|W:COL','Tarapacá|W:CHL|Pasifik savaşında yitirilen kıyı.'],
BOL:['Çako\'nun rövanşı|W:PAR|Ateşkes 1935\'te imzalandı, hesap kapanmadı.','Denize çıkış|W:CHL|1884\'te yitirilen kıyı.','Kalay baronları|civ1 mil1'],PAR:['Çako zaferini tamamla|W:BOL','Üçlü ittifakın hesabı|W:BRA,ARG|1870\'in yarası.','Asker çiftçiler|Dinf2 mp.5'],
CHL:['Kuzey nitratı|F:Iquique=2 civ1','Altiplano|W:BOL,PRU','Patagonya|W:ARG'],ARG:['Malvinas|W:ENG|Adalar 1833\'ten beri Britanya\'nın elinde.','Beagle kanalı|W:CHL','La Plata birliği|W:URG,PAR mp.4'],
BRA:['Yeni Devlet|stab.06 civ2','Sisplatina|W:URG|1828\'de ayrılan eyalet.','Amazon ormanlarına yürüyüş|W:BOL,PAR con.05'],URG:['Et ihracatı|civ2','Misiones|W:ARG','Montevideo savunması|F:Montevideo=3 def.04'],
SIA:['Mekong\'un ötesi|W:FRA|1893 ve 1907\'de bırakılan topraklar.','Malay sultanlıkları|W:ENG','Tay ülkesi|N:Tayland mp.5 stab.04'],
AFG:['Durand çizgisi|W:RAJ|Peştun toprakları ikiye bölündü.','Pencdeh|W:SOV','Seistan suları|W:IRN'],NEP:['Sugauli\'den önce|W:RAJ|1816\'da yitirilen tepeler.','Gurka alayları|Dmtn2 atk.03','Tibet geçitleri|W:TIB'],BHU:['Duar ovası|W:RAJ','Ejder manastırları|F:Thimphu=3','Geçit bekçileri|Dmtn1'],
TIB:['Kham|W:SHX,XSM|Doğudaki Tibet toprakları.','Kar aslanları|Dmtn2 def.05','Kutsal şehir|F:Lhasa=3 stab.05'],
YEM:['Aden|W:ENG|Güney Yemen geri istenir.','Asir|W:SAU','Zeydi dağları|F:San\'a=3 def.05'],OMA:['Hürmüz|W:IRN','İç Umman|W:SAU','İnci limanı|civ1 navy1'],
ETH:['Mahzen değil, meydan|def.05 Dinf3|Negus bütün ırkları silah başına çağırır.','Denize kavuşmak|W:ITA mp.5|Eritre ve Benadir kıyıları.','Milletler Cemiyeti kürsüsü|O:ENG,FRA,USA Sinf2500 Sart40'],LIB:['Kauçuk imtiyazı|civ1 pp40','Sierra Leone sınırı|W:ENG','Serbest gemi bayrağı|navy2'],
MON:['İç Moğolistan|W:MEN,MAN|Gobi\'nin güneyindeki kardeşler.','Süvari tugayları|Dmot1 spd.03','Halhin nehri|F:Çoybalsan=3 def.04'],TAN:['Sayan geçitleri|Dmtn1','Altın madeni|civ1','Kardeş cumhuriyet|O:SOV pp40'],
MAN:['Beş ırkın uyumu|stab.05 civ1','Amur boyları|W:SOV','Güney Mançurya sanayisi|mil2 civ1'],MEN:['Moğol atlıları|Dinf2','Bozkırın bütünü|W:SHX,MON','Çahar demiryolu|civ1'],
SHX:['Örnek eyalet|civ1 con.04','Suiyuan savunması|F:Paotou=2,Datung=2 def.04','Sarı Nehir\'in batısı|W:XSM'],XSM:['Ma süvarileri|Dmot1 atk.02','İpek yolu|W:SIK','Yenan\'ı kuşat|W:PRC'],YUN:['Kunming cephaneliği|mil1','Haiphong hattı|civ1 pp30','Güneybatı ittifakı|W:GXC'],
GXC:['Örnek milis|Dinf3 mp.4','Kanton\'a yürüyüş|W:CHI|1936 yazında yarım kalan hesap.','Yünnan yolu|W:YUN'],SIK:['Sovyet uzmanlar|O:SOV Sart40 mil1','Altay altını|civ1','Turfan ordusu|W:XSM'],
PRC:['Uzun Yürüyüş ruhu|org.05 def.04','Köylerden kentlere|W:CHI,SHX|Kurtarılmış bölge büyür.','Yüz alay|Dinf4 mp.6'],
PHI:['MacArthur planı|Dinf3 F:Manila=2','Bağımsızlık takvimi|stab.06 pp50','Bataan mevzileri|F:Baguio=2 def.05'],INS:['Palembang rafinerileri|civ2 F:Palembang=2','KNIL yenilenmesi|Dinf2 Sair30','Java savunması|F:Batavya=2,Surabaya=2 def.04']});
const dava=t=>(DAVA[t]||[]).map((r,i)=>{const[n,k,tx]=r.split('|');return`${t}d${i}|${n}|${i==2?0:i},${i==2?4:3}|<${i==2?t+'d0':t+'3/'+t+'4/'+t+'5'} >1937-0${3+i*2} ${k}${tx?'|'+tx:''}`}).join('\n');
// savaşa doğrudan katılmayan ülkelerin ortak ağacı
const FG0=t=>AGAC(t,'S',`
${t}1|Millî birlik|3,0|d35 stab.05 pp40
${t}2|Mevcut düzeni koru|3,1|<${t}1 !${['dem','fas','kom'].filter(x=>x!=CT[t][2]).map(x=>t+x+'1').join(',')} d35 stab.04 civ1 Y:h
${t}3|Silahlı tarafsızlık|2,2|<${t}2 !${t}4,${t}5 def.05 stab.05
${t}4|Müttefiklere katıl|3,2|<${t}2 !${t}3,${t}5 >1939-01 ai0 d35 J:AL
${t}5|Mihver'e katıl|4,2|<${t}2 !${t}3,${t}4 >1939-01 ai0 d35 J:AX
${dava(t)}
`+['dem','fas','kom'].filter(x=>x!=CT[t][2]).map((x,i)=>YOL(t,x,6+i*2,1,{dem:'Reform hareketi;Seçim yasası;Demokratik anayasa;Müttefiklere katıl;Serbest ticaret',fas:'Milliyetçi birlikler;Tek parti;Otoriter devlet;Mihver\'e katıl;Millî seferberlik',kom:'İşçi hareketi;Halk cephesi;Halk cumhuriyeti;Komintern\'e katıl;Planlı ekonomi'}[x],{dem:'civ2',fas:'mp.6 Dinf2',kom:'civ1 mil1 con.03'}[x],`<${t}1`)).join('\n'),
{I:'Sanayi hamlesi;Demiryolu ağı;Silah atölyeleri;Madencilik;Silah fabrikaları;Teknik okullar;Seferberlik ekonomisi',K:'Ordu reformu;Hareketli birlikler;Siper öğretisi;Yeni teçhizat;Motorlu alay;Millî ordu;Sınır tahkimatı',H:'Hava kuvvetleri;Avcı filosu;Uçak atölyesi',D:'Kıyı filosu;Yeni gemiler'});
for(const t in CT)if(!FT[t])FG0(t);
const focusTree=t=>FT[t];

// ---- İdeolojiler ----
// ideolojinin kalıcı etkisi (küçük tutulur)
const IDM={dem:{res:.04,prod:.02},fas:{atk:.02,mp:.3},kom:{con:.04,mp:.4},tar:{def:.03}};
const IDX={dem:"Research +4%, production +2%",fas:"Attack +2%, more manpower, cheap war goals",kom:"Construction +4%, more manpower",tar:"Defence +3%"};
const IDC={dem:'#4f7fc0',fas:'#7a5a3a',kom:'#b5402f',tar:'#8f958f'};
// 1936 parti desteği: dem, fas, kom, tar
const PT0={GER:[.12,.7,.08,.1],ENG:[.86,.04,.03,.07],FRA:[.64,.1,.16,.1],ITA:[.1,.66,.1,.14],SOV:[.03,.02,.9,.05],TUR:[.12,.05,.05,.78],POL:[.2,.1,.05,.65],ROM:[.22,.18,.03,.57],YUG:[.2,.08,.12,.6],CZE:[.72,.12,.12,.04],GRE:[.27,.1,.08,.55],BUL:[.2,.1,.15,.55],HUN:[.14,.56,.05,.25],FIN:[.78,.1,.08,.04],NOR:[.86,.04,.06,.04],DEN:[.88,.04,.04,.04],HOL:[.84,.08,.04,.04],BEL:[.78,.12,.06,.04],SPA:[.46,.22,.22,.1],EST:[.25,.08,.05,.62],LAT:[.25,.08,.05,.62],LIT:[.2,.08,.05,.67]};
Object.assign(PT0,{JAP:[.2,.55,.05,.2],USA:[.92,.03,.03,.02],CHI:[.18,.12,.15,.55],PRC:[.03,.02,.9,.05],MON:[.03,.02,.85,.1],TAN:[.03,.02,.85,.1],MEX:[.62,.08,.18,.12],BRA:[.25,.22,.08,.45],ARG:[.3,.2,.06,.44],CHL:[.58,.14,.18,.1],CUB:[.3,.05,.15,.5],SIA:[.2,.25,.03,.52]});
const pt0=t=>{const p=PT0[t]||(CT[t][2]=='dem'?[.86,.05,.05,.04]:[.15,.07,.05,.73]);return{dem:p[0],fas:p[1],kom:p[2],tar:p[3]}};
// rejim değişince ülkenin adı
const RN={JAP:{dem:'Japonya',kom:'Japonya Halk Cumhuriyeti',tar:'Japonya'},USA:{kom:'Amerika Halk Cumhuriyetleri',fas:'Amerikan Birliği',tar:'Amerika'},CHI:{kom:'Çin Halk Cumhuriyeti',fas:'Çin Devleti'},PRC:{dem:'Yenan Hükümeti',tar:'Yenan Hükümeti',fas:'Yenan Hükümeti'},CAN:{kom:'Kanada İşçi Cumhuriyeti'},AST:{kom:'Avustralya İşçi Cumhuriyeti'},RAJ:{kom:'Hindistan Halk Cumhuriyeti',fas:'Özgür Hindistan',tar:'Hindistan'},TUR:{kom:'Türkiye Halk Cumhuriyeti'},GER:{dem:'Almanya Cumhuriyeti',kom:'Kızıl Almanya',tar:'Almanya'},SOV:{dem:'Rusya Cumhuriyeti',tar:'Rusya Çarlığı',fas:'Rusya'},ENG:{kom:'Britanya Konseyleri',fas:'Britanya İmparatorluğu',tar:'Britanya Krallığı'},FRA:{kom:'Fransız Komünü',fas:'Fransız Devleti',tar:'Fransa Krallığı'},ITA:{kom:'İtalya Halk Cumhuriyeti',dem:'İtalya Cumhuriyeti',tar:'İtalya Krallığı'}};
const POLA={kom:["Communist revolutionary","Communist support grows every day"],fas:["Fascist demagogue","Fascist support grows every day"],dem:["Democratic reformer","Democratic support grows every day"]};
// ---- İkilemler: bazı odaklar bitince iki seçenekten biri seçilir. Kazançlar denktir, yön farklıdır ----
const IKL={
TURI0:0,j2:["The weight of mobilisation",["Army",'Dinf4 org.02'],["Navy",'navy6 nav.02']],j4:["How should conquered land be governed?",["Harsh occupation",'mil2 stab-.02'],["Local partners",'stab.04 pp40']],j6:["Priority in the south",["Oil and rubber",'civ1 prod.04'],["Air bases",'Sair200 air.03']],
u1:["Who should the New Deal serve?",["Farmers",'stab.05 civ1'],["Industry",'mil2 con.03']],u5:["Backbone of the two-ocean fleet",["Aircraft carriers",'air.05 navy4'],["Battleships",'nav.05 navy4']],u8:["What should the assembly lines make?",["Trucks and tanks",'Dmot2 Stank250'],["Aircraft",'Sair400 Scas150']],
c1:["Where should the treasury spend?",["On railways",'civ1 con.04'],["On the central army",'Dinf2 org.03']],c6:["What should go west first?",["Arsenals",'mil2'],["Universities",'res.06']],
t1:["Where should the plan put its weight?",["On the people's needs",'civ1 stab.03'],["On the army's needs",'mil1 org.02']],
t5:["How should the Straits revenue be used?",["To the treasury",'pp60'],["For coastal batteries",'F:İstanbul=1,Çanakkale=1']],t10:["What should the institutes teach?",["Crafts and farming",'civ1 con.03'],["Science and engineering",'res.04']],
t13:["The price of neutrality",["Trade with both sides",'civ1 pp40'],["Reinforce the borders",'Dinf3 def.02']],
d2:["Where should foreign currency go?",["Oil and rubber",'prod.03 con.03'],["Tank programme",'Stank250 tb:zrh']],d12:["Should the fast columns halt?",["Keep going, to the sea",'spd.03 atk.02'],["Secure the flanks",'def.03 org.02']],d14:["What is the target?",["The capital",'atk.03'],["The oil in the south",'prod.05']],
s1:["Plan figures",["Realistic target",'stab.04 con.03'],["Record target",'mil2 stab-.03']],sz2:["Where should the trials stop?",["Here",'org.03'],["See them through",'stab.05 pp40']],s10:["Should the factories be moved?",["Load them on trains",'mil2 prod.02'],["Produce where they stand",'Sinf9000 Stank250']],
e1:["What should the shadow factories make?",["Aircraft",'Sair120'],["Guns and rifles",'Sinf2500 Sart120']],eu1:["The time gained",["Radar towers",'air.04 tb:ele'],["Expeditionary force",'Dinf2 org.02']],
f2:["The burden of the accords",["Side with the workers",'stab.05'],["Side with production",'mil1 prod.02']],f1:["North of the line",["Extend it to the Ardennes",'F:Reims=2,Lille=2'],["Form a mobile force",'Dmot2']],
i1:["Wheat or steel?",["Wheat",'stab.04 mp.2'],["Steel",'mil1 prod.02']],i5:["Terms of the alliance",["Coal and machinery",'civ1 mil1'],["Joint headquarters",'org.03 atk.01']],
po2:["Where should we defend?",["At the border",'def.02 sinir1'],["Behind the Vistula",'org.03 dig2']],ro2:["Oil income",["To the army",'Stank60 Sart80'],["To the peasants",'stab.05']],hu2:["Secret rearmament",["Officer schools",'org.03'],["Order from Csepel",'Stank80']],
bu2:["Tone with the neighbours",["Conciliation",'stab.03 pp40'],["Build-up",'Dinf2']],yu2:["The new order",["Autonomous regions",'stab.06'],["Joint army",'org.03 mp.3']],gr2:["The regime's investment",["Refugee villages",'civ1'],["Mountain divisions",'Dmtn2']],
fi2:["A tight budget",["Concrete for the line",'F:Viipuri=1,Helsinki=1'],["Skis and machine guns",'iatk.03 Dmtn1']],cz2:["Should the forts be fully manned?",["Full strength",'def.03'],["Tank reserve",'Dtank1']],
};delete IKL.TURI0;for(const k in IKL)IKL[k]=[IKL[k][0],...IKL[k].slice(1).map(([n,s])=>[n,odk(s).e])];
