/* (c) 2026 Anang Lesmana, semua hak dilindungi. berkas ini tidak termasuk lisensi MIT, lihat LICENSE-KONTEN.md */
/* kota.js: kota Bekasi digambar pakai garis tinta di canvas, lalu dihidupkan.
   Alurnya: 1) daftar benda disusun sekali, 2) dicetak ke dua lembar (siang dan malam),
   3) tiap frame cuma menempel lembar itu lalu menggambar yang bergerak di atasnya. */
const Kota=(()=>{
const W=2800,H=1720,CX=W/2,CY=H/2-10,TX=44,TY=22;
const P=(x,y,z=0)=>[CX+(x-y)*TX,CY+(x+y)*TY-z];
const acak=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const lerp=(a,b,t)=>a+(b-a)*t,mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
const WARNA={
 siang:{malam:false,kertas:'#f3f1e6',tinta:'#23281f',tipis:'#23281f99',terang:'#fbfaf3',sisi:'#e9e6d6',gelap:'#d8d5c2',genteng:'#cf6a43',genteng2:'#b4532f',seng:'#c9cdbf',air:'#bcd3cc',jalan:'#e4e1d0',sawah:'#e3e8c8',daun:'#a9b98a',tangki:'#e0a03c',kaca:'#8fa39b',aksen:'#c4512d',asap:'#fbfaf3'},
 malam:{malam:true,kertas:'#111a1e',tinta:'#a5b8b2',tipis:'#a5b8b277',terang:'#22302f',sisi:'#1b2728',gelap:'#142022',genteng:'#5a3429',genteng2:'#45281f',seng:'#2b3a3a',air:'#17303a',jalan:'#1a2629',sawah:'#15231f',daun:'#1f3a2f',tangki:'#7a5522',kaca:'#0e1618',aksen:'#ff9a6b',asap:'#22302f'}};
const LAMPU='#ffd98a';

/* pena: satu garis sedikit goyang biar kerasa tangan */
function pena(g,w,r){
  const seg=(a,b,j=.7)=>{g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2+(r()-.5)*2*j,(a[1]+b[1])/2+(r()-.5)*2*j,b[0],b[1])};
  const o={g,w,r,
    garis(ps,t=.9,c=w.tinta){g.beginPath();for(let i=1;i<ps.length;i++)seg(ps[i-1],ps[i]);g.lineWidth=t;g.strokeStyle=c;g.stroke()},
    bidang(ps,f,t=.9,c=w.tinta){g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(f){g.fillStyle=f;g.fill()}if(t){g.beginPath();ps.forEach((p,i)=>seg(p,ps[(i+1)%ps.length]));g.lineWidth=t;g.strokeStyle=c;g.stroke()}},
    /* arsir segi empat a-b-c-d: garis dari sisi ab ke sisi dc */
    arsir(q,n,t=.5,c=w.tipis,pj=1){g.beginPath();for(let i=1;i<n;i++){const k=i/n;const a=mix(q[0],q[1],k),b=mix(q[3],q[2],k);seg(a,mix(a,b,pj*(pj<1?.6+r()*.6:1)),.5)}g.lineWidth=t;g.strokeStyle=c;g.stroke()},
    bulat(x,y,rx,ry,f,t=.9){g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);if(f){g.fillStyle=f;g.fill()}if(t){g.lineWidth=t;g.strokeStyle=w.tinta;g.stroke()}},
    jendela(q,p=.45){const ny=r()<p&&w.malam;o.bidang(q,ny?LAMPU:w.kaca,.6);},
    /* balok: sisi kiri terang, sisi kanan diarsir (cahaya datang dari kiri) */
    balok(x,y,a,b,h,z=0,f={}){
      const A=P(x,y+b,z),B=P(x+a,y+b,z),C=P(x+a,y,z),D=P(x,y,z),u=p=>[p[0],p[1]-h];
      o.bidang([A,B,u(B),u(A)],f.kiri||w.terang);
      o.bidang([B,C,u(C),u(B)],f.kanan||w.sisi);
      if(!f.polos)o.arsir([B,C,u(C),u(B)],Math.max(3,Math.round(b*9)));
      if(!f.buka)o.bidang([u(A),u(B),u(C),u(D)],f.atas||w.terang);
      return{kiri:(s,t)=>u2(A,B,s,t),kanan:(s,t)=>u2(B,C,s,t)}},
    petak(fn,s0,s1,t0,t1){return[fn(s0,t0),fn(s1,t0),fn(s1,t1),fn(s0,t1)]},
    /* atap pelana, bubungan searah x */
    pelana(x,y,a,b,z,t,f=w.genteng,f2=w.genteng2,e=.12){
      const A=P(x-e,y+b+e,z),B=P(x+a+e,y+b+e,z),C=P(x+a+e,y-e,z),D=P(x-e,y-e,z),R=P(x-e,y+b/2,z+t),S=P(x+a+e,y+b/2,z+t);
      o.bidang([D,C,S,R],f2);o.bidang([B,C,S],w.sisi);o.arsir([B,C,S,S],5);
      o.bidang([A,B,S,R],f);o.arsir([A,B,S,R],Math.round(a*7),.5,w.malam?w.tipis:'#5b2412aa');
      o.garis([mix(A,R,.5),mix(B,S,.5)],.4,w.malam?w.tipis:'#5b2412aa')},
  };
  const u2=(a,b,s,t)=>{const p=mix(a,b,s);return[p[0],p[1]-t]};
  return o}

/* ---- benda-benda ---- */
let cerobong=0;const benda=[],isi=new Set(),K=(x,y)=>x+','+y;
let bibit=7;
const taruh=(x,y,a,b,tinggi,gambar)=>{const s=bibit+=13,p=P(x+a/2,y+b/2);benda.push({d:x+y+(a+b)/2,s,x:x+a/2,y:y+b/2,px:p[0],py:p[1],gambar,kx:p[0]-(a+b)*TX/2-40,lx:p[0]+(a+b)*TX/2+40,ky:p[1]-(a+b)*TY/2-tinggi-20,ly:p[1]+(a+b)*TY/2+30})};
const pakai=(x,y,a,b)=>{for(let i=Math.floor(x);i<x+a;i++)for(let j=Math.floor(y);j<y+b;j++)isi.add(K(i,j))};

const rumah=(x,y,a=.8,b=.72,dua=false)=>taruh(x,y,a,b,60,(q,w,r)=>{
  const h=dua?30:15+r()*4,m=q.balok(x,y,a,b,h,0,{buka:1});
  for(let l=0;l<(dua?2:1);l++){const z=l*15;
    q.jendela(q.petak(m.kiri,.14,.34,z+5,z+11));if(l||r()<.5)q.jendela(q.petak(m.kiri,.68,.88,z+5,z+11));
    q.jendela(q.petak(m.kanan,.35,.65,z+5,z+11),.3)}
  q.bidang(q.petak(m.kiri,.42,.6,0,10),w.malam?w.gelap:w.genteng2,.6);
  const c=r();q.pelana(x,y,a,b,h,13+r()*4,c<.72?w.genteng:w.seng,c<.72?w.genteng2:w.gelap)});
const gubuk=(x,y)=>taruh(x,y,.7,.6,30,(q,w,r)=>{const m=q.balok(x,y,.7,.6,10,0,{buka:1,kiri:w.sisi});q.arsir(q.petak(m.kiri,0,1,0,10),8);q.jendela(q.petak(m.kiri,.55,.8,2,8),.5);
  const A=P(x-.1,y+.72,9),B=P(x+.82,y+.72,9),C=P(x+.82,y-.1,14),D=P(x-.1,y-.1,14);q.bidang([A,B,C,D],r()<.5?w.seng:w.gelap);q.arsir([A,B,C,D],9)});
const tandon=(q,w,x,y,z)=>{const p=P(x,y,z);q.garis([[p[0]-4,p[1]],[p[0]-4,p[1]-7]]);q.garis([[p[0]+4,p[1]],[p[0]+4,p[1]-7]]);
  q.g.beginPath();q.g.rect(p[0]-5,p[1]-17,10,10);q.g.fillStyle=w.tangki;q.g.fill();q.g.lineWidth=.8;q.g.strokeStyle=w.tinta;q.g.stroke();q.bulat(p[0],p[1]-17,5,2,w.tangki,.8)};
const ruko=(x,y,a,b,lt)=>taruh(x,y,a,b,lt*18+30,(q,w,r)=>{const h=lt*17,m=q.balok(x,y,a,b,h),n=Math.round(a*2.4);
  for(let l=0;l<lt;l++)for(let i=0;i<n;i++){const s=(i+.2)/n,e=(i+.8)/n;
    if(l)q.jendela(q.petak(m.kiri,s,e,l*17+4,l*17+12),.5);else{const k=q.petak(m.kiri,s-.03,e+.03,0,11);q.bidang(k,w.malam&&r()<.4?LAMPU:w.gelap,.6);q.arsir([k[1],k[2],k[3],k[0]],5)}}
  q.bidang(q.petak(m.kiri,0,1,12,16),r()<.4?w.genteng:w.sisi,.6);
  for(let l=1;l<lt;l++)q.jendela(q.petak(m.kanan,.3,.6,l*17+4,l*17+12),.3);
  tandon(q,w,x+a*.7,y+b*.35,h);if(r()<.5){const p=P(x+a*.25,y+b*.4,h);q.garis([p,[p[0],p[1]-14]]);q.garis([[p[0]-6,p[1]-12],[p[0]+6,p[1]-14]]);q.garis([[p[0]-4,p[1]-9],[p[0]+4,p[1]-10]])}});
const pohon=(x,y,k=1)=>taruh(x,y,.3,.3,40,(q,w,r)=>{const p=P(x+.15,y+.15),t=9*k;q.garis([p,[p[0],p[1]-t-3]],1.4);
  q.g.beginPath();const n=7,R=8*k;for(let i=0;i<n;i++){const a=i/n*6.283,cx=p[0]+Math.cos(a)*R*.72,cy=p[1]-t-R*.7+Math.sin(a)*R*.55;q.g.moveTo(cx+R*.46,cy);q.g.arc(cx,cy,R*.46,0,7)}q.g.lineWidth=1.7;q.g.strokeStyle=w.tinta;q.g.stroke();q.g.fillStyle=w.daun;q.g.fill();q.bulat(p[0],p[1]-t-R*.7,R*.75,R*.6,w.daun,0);
  q.g.beginPath();for(let i=0;i<6;i++){const u=p[0]+R*(.1+r()*.7),v=p[1]-t-R*(.1+r()*1);q.g.moveTo(u,v);q.g.lineTo(u+3*k,v-3*k)}q.g.lineWidth=.5;q.g.stroke()});
const kelapa=(x,y)=>taruh(x,y,.2,.2,70,(q,w,r)=>{const p=P(x,y),h=30+r()*14,l=(r()-.5)*12,t=[p[0]+l,p[1]-h];q.g.beginPath();q.g.moveTo(...p);q.g.quadraticCurveTo(p[0]+l*.1,p[1]-h*.6,...t);q.g.lineWidth=1.6;q.g.strokeStyle=w.tinta;q.g.stroke();
  for(let i=0;i<7;i++){const a=-3.5+i*.63,e=[t[0]+Math.cos(a)*15,t[1]+Math.sin(a)*8+6],c=[t[0]+Math.cos(a)*10,t[1]+Math.sin(a)*9-5];q.g.beginPath();q.g.moveTo(...t);q.g.quadraticCurveTo(...c,...e);q.g.quadraticCurveTo(c[0],c[1]+4,...t);q.g.fillStyle=w.daun;q.g.fill();q.g.lineWidth=.7;q.g.stroke()}});
const sutet=(x,y)=>taruh(x,y,.6,.6,120,(q,w)=>{const p=P(x,y),t=[p[0],p[1]-98];for(const s of[-1,1]){q.garis([[p[0]+s*13,p[1]],[p[0]+s*4,p[1]-60],t],1.1)}
  for(let i=0;i<6;i++){const a=13-i*1.6,b=13-(i+1)*1.6,y0=p[1]-i*11,y1=y0-11;q.garis([[p[0]-a,y0],[p[0]+b,y1]],.6);q.garis([[p[0]+a,y0],[p[0]-b,y1]],.6)}
  for(const k of[62,76,90])q.garis([[p[0]-19,p[1]-k],[p[0]+19,p[1]-k]],1)});

/* tempat-tempat yang punya tulisan. fokus dipakai kamera, tanda dipakai pin */
const tempat={};
const tandai=(id,x,y,z,skala)=>{const p=P(x,y,z);tempat[id]={x:p[0],y:p[1],k:skala}};

function gudang(){const x=5,y=6;pakai(x-1,y-1,9,8);
  taruh(x,y,5,3,110,(q,w)=>{const m=q.balok(x,y,5,3,40,0,{buka:1,kanan:w.sisi});
    q.arsir(q.petak(m.kiri,0,1,24,40),46);
    for(let i=0;i<4;i++){const s=.06+i*.235,k=q.petak(m.kiri,s,s+.17,0,22);q.bidang(k,w.malam?(i<2?LAMPU:w.kaca):w.gelap);q.arsir([k[1],k[2],k[3],k[0]],7);q.bidang(q.petak(m.kiri,s-.01,s+.18,22,25),w.genteng,.7)}
    q.pelana(x,y,5,3,40,34,w.seng,w.gelap);
    for(let i=0;i<4;i++){const p=P(x+.7+i*1.2,y+1.5,74);q.bulat(p[0],p[1]-3,5,3,w.terang,.8);q.bulat(p[0],p[1]-6,6,2.4,w.seng,.8)}});
  const tumpuk=(a,b,n)=>taruh(a,b,.5,.5,50,(q,w)=>{for(let i=0;i<n;i++){const m=q.balok(a,b,.42,.42,11,i*11,{kiri:i%2?w.tangki:w.terang,atas:w.terang});q.garis([m.kiri(.5,0),m.kiri(.5,11)],.6)}});
  [[10.6,6.2,3],[11.2,6.2,2],[11.8,6.3,3],[10.6,7,2],[11.3,7,1],[12,7.1,2],[10.7,7.9,3],[11.5,8,1]].forEach(t=>tumpuk(...t));
  const truk=(a,b,c)=>taruh(a,b,.7,1.7,40,(q,w)=>{q.balok(a,b,.62,1.2,21,4,{kiri:w[c],atas:w.terang});q.balok(a+.04,b+1.25,.54,.42,14,3,{kiri:w.genteng});for(const j of[.25,.95,1.5]){const p=P(a+.62,b+j,3);q.bulat(p[0],p[1],3.2,3.6,w.tinta,0)}});
  truk(5.5,9.4,'terang');truk(6.75,9.5,'tangki');truk(9.1,9.45,'terang');
  tandai('gudang',7.5,7.5,74,1.5)}
function pabrik(){const x=7,y=-10;pakai(x-1,y-1,8,7);
  cerobong=benda.length;taruh(x,y,2,2.4,190,(q,w)=>{for(const[i,j,t]of[[.3,.3,150],[1.2,.3,132],[.75,1.3,168]]){const p=P(x+i,y+j);q.bidang([[p[0]-9,p[1]],[p[0]+9,p[1]],[p[0]+6,p[1]-t],[p[0]-6,p[1]-t]],w.genteng);
    q.arsir([[p[0]+1,p[1]],[p[0]+9,p[1]],[p[0]+6,p[1]-t],[p[0]+1,p[1]-t]],6,.6,w.tinta);for(const b of[.86,.93])q.bidang([[p[0]-6.8,p[1]-t*b],[p[0]+6.8,p[1]-t*b],[p[0]+6.6,p[1]-t*b-6],[p[0]-6.6,p[1]-t*b-6]],w.terang,.6);q.bulat(p[0],p[1]-t,6,2.4,w.tinta,.8);asapi.push([p[0],p[1]-t,1.25])}});
  taruh(x+1.6,y+1.4,4.6,2.8,80,(q,w)=>{const a=x+1.6,b=y+1.4,m=q.balok(a,b,4.6,2.8,34);
    for(let i=0;i<9;i++){q.jendela(q.petak(m.kiri,.04+i*.106,.115+i*.106,16,28),.75);}
    q.bidang(q.petak(m.kiri,.4,.58,0,13),w.gelap);
    for(let i=0;i<4;i++){const u=a+i*1.15,A=P(u,b+2.8,34),B=P(u+1.15,b+2.8,34),C=P(u+1.15,b,34),D=P(u,b,34),E=[B[0],B[1]-20],F=[C[0],C[1]-20];q.bidang([A,B,E],w.terang);q.bidang([A,E,F,D],w.genteng);q.arsir([A,E,F,D],4,.5,w.tipis);q.bidang([B,C,F,E],w.kaca);q.arsir([B,C,F,E],9)}});
  /* papan loker di gerbang */
  taruh(x+4.2,y+5,1,.3,70,(q,w)=>{const p=P(x+4.3,y+5.1);q.garis([[p[0]-15,p[1]],[p[0]-15,p[1]-40]],1.5);q.garis([[p[0]+15,p[1]],[p[0]+15,p[1]-40]],1.5);q.bidang([[p[0]-25,p[1]-54],[p[0]+25,p[1]-54],[p[0]+25,p[1]-24],[p[0]-25,p[1]-24]],w.malam?LAMPU:w.terang,1.2);
    q.g.fillStyle=w.malam?'#23281f':w.aksen;q.g.font='700 10px "Plus Jakarta Sans",sans-serif';q.g.textAlign='center';q.g.fillText('LOKER',p[0],p[1]-42);q.g.fillStyle='#23281f';q.g.font='600 6.5px "Plus Jakarta Sans",sans-serif';q.g.fillText('maks. 25 tahun',p[0],p[1]-31)});
  tandai('pabrik',x+4.3,y+5.1,56,1.55)}
function masjid(){const x=-4,y=-10;pakai(x-1,y-1,6,6);
  taruh(x,y,3,3,150,(q,w)=>{const m=q.balok(x,y,3,3,34);for(const f of['kiri','kanan'])for(let i=0;i<4;i++){const s=.06+i*.235,a=m[f](s,0),b=m[f](s+.17,0),c=m[f](s+.085,29);q.g.beginPath();q.g.moveTo(a[0],a[1]);q.g.lineTo(a[0],a[1]-14);q.g.quadraticCurveTo(a[0],a[1]-23,c[0],c[1]);q.g.quadraticCurveTo(b[0],b[1]-23,b[0],b[1]-14);q.g.lineTo(b[0],b[1]);q.g.closePath();q.g.fillStyle=w.malam?LAMPU:w.kaca;q.g.fill();q.g.lineWidth=.8;q.g.strokeStyle=w.tinta;q.g.stroke()}
    q.balok(x+.7,y+.7,1.6,1.6,12,34);const p=P(x+1.5,y+1.5,46),R=33;q.g.beginPath();q.g.moveTo(p[0]-R,p[1]);q.g.bezierCurveTo(p[0]-R*1.25,p[1]-R*.9,p[0]-R*.35,p[1]-R*1.2,p[0],p[1]-R*1.65);q.g.bezierCurveTo(p[0]+R*.35,p[1]-R*1.2,p[0]+R*1.25,p[1]-R*.9,p[0]+R,p[1]);q.g.ellipse(p[0],p[1],R,9,0,0,3.1416);q.g.fillStyle=w.air;q.g.fill();q.g.lineWidth=1;q.g.stroke();
    for(let i=1;i<9;i++){const k=i/9,u=p[0]+R*(.1+k*.95);q.garis([[u,p[1]+6-k*8],[lerp(u,p[0],.35),p[1]-R*(1.15-k*.35)]],.5,w.tipis)}q.garis([[p[0],p[1]-R*1.65],[p[0],p[1]-R*1.65-12]],1.2);q.bulat(p[0],p[1]-R*1.65-14,2.6,2.6,w.tangki,.7)});
  taruh(x+3.4,y+3,.5,.5,150,(q,w)=>{q.balok(x+3.4,y+3,.46,.46,86);q.balok(x+3.3,y+2.9,.66,.66,5,86);q.balok(x+3.45,y+3.05,.36,.36,16,91,{kiri:w.malam?LAMPU:w.kaca});const p=P(x+3.63,y+3.23,107);q.bidang([[p[0]-11,p[1]+3],[p[0]+11,p[1]+3],[p[0],p[1]-24]],w.air);q.garis([[p[0],p[1]-24],[p[0],p[1]-32]])});
  tandai('masjid',x+1.5,y+1.5,112,1.5)}
function sekolah(){const x=-15,y=-11;pakai(x-1,y-1,8,6);
  taruh(x,y,5,1.4,80,(q,w)=>{const m=q.balok(x,y,5,1.4,32,0,{buka:1});for(let l=0;l<2;l++)for(let i=0;i<9;i++)q.jendela(q.petak(m.kiri,.03+i*.108,.1+i*.108,l*16+4,l*16+13),.25);q.garis([m.kiri(0,16),m.kiri(1,16)]);q.pelana(x,y,5,1.4,32,20)});
  taruh(x+1.4,y+2.5,2.4,1,50,(q,w)=>{const a=x+1.4,b=y+2.6,m=q.balok(a,b,2.2,.8,6,0,{kiri:w.genteng});for(const[i,j]of[[0,0],[2.2,0]]){const p=P(a+i,b+j,6);q.garis([p,[p[0],p[1]-26]],1.2)}const A=P(a,b,32),B=P(a+2.2,b,32);q.bidang([A,B,[B[0],B[1]+10],[A[0],A[1]+10]],w.tangki);
    for(let i=0;i<7;i++){const p=P(a+.25+i*.28,b+.45,6);q.garis([p,[p[0],p[1]-8]],2);q.bulat(p[0],p[1]-10,2,2,w.terang,.7);q.bidang([[p[0]-4,p[1]-12],[p[0],p[1]-14],[p[0]+4,p[1]-12],[p[0],p[1]-10.5]],w.tinta,0)}});
  taruh(x+5.4,y+2.6,.2,.2,80,(q,w)=>{const p=P(x+5.4,y+2.6);q.garis([p,[p[0],p[1]-58]],1.4);bendera.push([p[0],p[1]-58])});
  tandai('sekolah',x+2.5,y+.7,52,1.6)}
function rumahIbu(){const x=-6,y=9;pakai(x-1,y-1,5,5);
  taruh(x,y,2.6,1.9,80,(q,w)=>{const m=q.balok(x,y,2.6,1.9,24,0,{buka:1});q.bidang(q.petak(m.kiri,.42,.56,0,17),w.genteng2);
    const j=q.petak(m.kiri,.08,.34,6,17);q.bidang(j,w.malam?LAMPU:w.kaca,.8);q.garis([mix(j[0],j[1],.5),mix(j[3],j[2],.5)],.8);const k=q.petak(m.kiri,.66,.9,6,17);q.bidang(k,w.malam?LAMPU:w.kaca,.8);q.garis([mix(k[0],k[1],.5),mix(k[3],k[2],.5)],.8);q.jendela(q.petak(m.kanan,.3,.6,7,17),1);
    q.pelana(x,y,2.6,1.9,24,28,undefined,undefined,.22);const p=P(x+2,y+.6,42);q.bidang([[p[0]-4,p[1]],[p[0]+4,p[1]+2],[p[0]+4,p[1]-14],[p[0]-4,p[1]-14]],w.sisi);asapi.push([p[0],p[1]-15,.55])});
  /* jemuran dan pagar */
  taruh(x-.2,y+2.9,2.8,.2,40,(q,w,r)=>{const a=P(x,y+2.9),b=P(x+2.6,y+2.9);q.garis([a,[a[0],a[1]-20]],1.2);q.garis([b,[b[0],b[1]-20]],1.2);q.garis([[a[0],a[1]-19],[b[0],b[1]-19]],.7);['genteng','terang','air','tangki','terang'].forEach((c,i)=>{const s=.1+i*.17,u=mix([a[0],a[1]-19],[b[0],b[1]-19],s),v=mix([a[0],a[1]-19],[b[0],b[1]-19],s+.12);q.bidang([u,v,[v[0],v[1]+10+r()*3],[u[0],u[1]+11]],w[c],.7)})});
  Object.assign(tempat,{pinggir:{x:P(-11,3.5)[0],y:P(-11,3.5)[1],k:1.7},kos:{x:1073,y:860,k:1.9},warnet:{x:1467,y:1000,k:1.9},jembatan:{x:861,y:620,k:1.7},sawah:{x:2260,y:315,k:1.7}});
  tandai('rumah',x+1.3,y+.95,52,1.75)}
/* museum: gedung tua berpilar, patung gajah di halaman, antrean di depan pintu.
   digambar paling akhir dan cuma ngegusur bangunan di petaknya, biar rumah lain gak ikut pindah */
function museum(){const x=1.1,y=-8.9;
  for(let i=benda.length-1;i>=0;i--){const b=benda[i];if(b.x>1&&b.x<6&&b.y>-9&&b.y<-5)benda.splice(i,1)}
  taruh(x,y,4.4,1.7,100,(q,w)=>{const m=q.balok(x,y,4.4,1.7,34,0,{buka:1});
    for(const s of[.04,.15,.26,.68,.79,.9])q.jendela(q.petak(m.kiri,s,s+.06,7,25),.8);
    for(const s of[.18,.62])q.jendela(q.petak(m.kanan,s,s+.2,7,25),.6);
    q.garis([m.kiri(0,30),m.kiri(1,30)],.7);q.pelana(x,y,4.4,1.7,34,24)});
  /* serambi: undakan, enam pilar, segitiga di atasnya */
  taruh(x+1.45,y+1.7,1.5,.75,80,(q,w)=>{const a=x+1.45,b=y+1.7;
    q.balok(a-.12,b,1.74,.92,2.5,0,{polos:1});q.balok(a-.04,b,1.58,.78,2.5,2.5,{polos:1});
    q.bidang([P(a,b+.05,5),P(a+1.5,b+.05,5),P(a+1.5,b+.05,33),P(a,b+.05,33)],w.malam?LAMPU:w.gelap,.6);
    for(let i=0;i<6;i++){const p=P(a+.08+i*.268,b+.66,5);q.bidang([[p[0]-2,p[1]],[p[0]+2,p[1]],[p[0]+1.6,p[1]-28],[p[0]-1.6,p[1]-28]],w.terang,.8)}
    const m=q.balok(a-.04,b,1.58,.74,5,33,{polos:1}),A=m.kiri(0,5),B=m.kiri(1,5),C=P(a+1.54,b,38),D=P(a-.04,b,38),t=mix(A,B,.5),u=mix(D,C,.5);t[1]-=17;u[1]-=17;
    q.bidang([t,B,C,u],w.genteng);q.arsir([t,B,C,u],5);q.bidang([A,B,t],w.terang);const o=mix(mix(A,B,.5),t,.38);q.bulat(o[0],o[1],2.6,2.6,w.genteng,.7)});
  /* gajah di atas alas batu */
  taruh(x+.35,y+2.75,.7,.5,40,(q,w)=>{q.balok(x+.35,y+2.75,.62,.42,8);const p=P(x+.66,y+2.96,8),X=p[0],Y=p[1],f=w.seng;
    for(const k of[-6,-2.5,3,6])q.bidang([[X+k-1.4,Y],[X+k+1.4,Y],[X+k+1.4,Y-8],[X+k-1.4,Y-8]],f,.7);
    q.bulat(X,Y-11,9,5.6,f,.9);q.bulat(X-9,Y-14,4.6,4.6,f,.9);q.bulat(X-6.6,Y-14,2.5,3.6,w.sisi,.7);
    q.g.beginPath();q.g.moveTo(X-13,Y-14);q.g.quadraticCurveTo(X-16,Y-8,X-13.5,Y-3);q.g.lineWidth=2.4;q.g.strokeStyle=w.tinta;q.g.stroke()});
  /* yang ngantre */
  taruh(x+2.1,y+2.8,2.3,.5,24,(q,w)=>{['genteng','tangki','air','terang','genteng','seng','tangki'].forEach((c,i)=>{const p=P(x+2.2+i*.3,y+2.9+(i%2)*.1);
    q.bidang([[p[0]-2.4,p[1]],[p[0]+2.4,p[1]],[p[0]+1.8,p[1]-8],[p[0]-1.8,p[1]-8]],w[c],.7);q.bulat(p[0],p[1]-10,2,2,w.terang,.7)})});
  tandai('museum',x+2.2,y+2.1,56,1.75)}
/* kios fotokopi, sebelahan sama gerobak gorengan. sama kayak museum: digambar belakangan,
   yang digusur cuma petaknya. antrean dan mesinnya gerak di gerak() */
function fotokopi(){const x=15.6,y=4.5;
  for(let i=benda.length-1;i>=0;i--){const b=benda[i];if(b.x>15&&b.x<18.1&&b.y>4&&b.y<8.9)benda.splice(i,1)}
  taruh(x,y,1.7,.9,80,(q,w)=>{const m=q.balok(x,y,1.7,.9,27);
    q.bidang(q.petak(m.kiri,.07,.93,2,20),w.malam?LAMPU:w.gelap,.8);
    /* tumpukan kertas di rak, lalu mesinnya */
    for(let i=0;i<3;i++)q.bidang(q.petak(m.kiri,.13+i*.1,.21+i*.1,11,14+i%2*2),w.terang,.5);
    q.bidang(q.petak(m.kiri,.55,.86,2,12),w.terang,.8);q.bidang(q.petak(m.kiri,.53,.88,12,14),w.seng,.7);
    q.bidang(q.petak(m.kiri,.07,.5,2,8),w.tangki,.7);
    /* terpal */
    const A=m.kiri(0,24),B=m.kiri(1,24),C=[B[0]-5,B[1]+1],D=[A[0]-5,A[1]+1];for(let i=0;i<8;i++)q.bidang([mix(A,B,i/8),mix(A,B,(i+1)/8),mix(D,C,(i+1)/8),mix(D,C,i/8)],i%2?w.terang:w.genteng,.6);
    /* papan nama */
    const p=P(x+.85,y+.45,27);for(const k of[-22,22])q.garis([[p[0]+k,p[1]],[p[0]+k,p[1]-10]],1.3);
    q.bidang([[p[0]-32,p[1]-31],[p[0]+32,p[1]-31],[p[0]+32,p[1]-8],[p[0]-32,p[1]-8]],w.malam?LAMPU:w.terang,1.2);
    q.g.textAlign='center';q.g.fillStyle=w.malam?'#23281f':w.aksen;q.g.font='700 10px "Plus Jakarta Sans",sans-serif';q.g.fillText('FOTOKOPI',p[0],p[1]-20);
    q.g.fillStyle='#23281f';q.g.font='600 6.5px "Plus Jakarta Sans",sans-serif';q.g.fillText('KTP, KK, ijazah',p[0],p[1]-11.5)});
  /* gerobak gorengan */
  taruh(x+.1,y+1.9,.8,.5,50,(q,w)=>{const a=x+.1,b=y+1.9;for(const j of[.15,.65]){const p=P(a+j,b+.5,3);q.bulat(p[0],p[1],3.4,3.8,w.gelap,1)}
    const m=q.balok(a,b,.8,.5,11,4,{kiri:w.tangki});q.bidang(q.petak(m.kiri,.1,.9,3,8),w.terang,.5);
    for(let i=0;i<5;i++){const p=P(a+.14+i*.13,b+.25,15);q.bulat(p[0],p[1]-1,2.6,1.9,w.genteng,.6)}
    for(const[i,j]of[[0,0],[.8,0],[0,.5],[.8,.5]]){const p=P(a+i,b+j,15);q.garis([p,[p[0],p[1]-23]],.9)}
    q.bidang([P(a-.05,b+.5,38),P(a+.85,b+.5,38),P(a+.85,b,38),P(a-.05,b,38)],w.genteng);const p=P(a+.7,b+.2,39);asapi.push([p[0],p[1],.3])});
  tandai('fotokopi',x+.85,y+.45,62,1.9)}
/* truk sound horeg di gang belakang. digambar belakangan juga, yang digusur cuma petaknya.
   HOREG = pojok truknya, dipakai lagi di gerak() buat corong yang denyut dan yang joget */
const HOREG=[2,15.15],muka=(s,z)=>P(HOREG[0]+.08+1.84*s,HOREG[1]+.64,11+z);
const corong=(s,z,k)=>Array.from({length:14},(_,i)=>muka(s+Math.cos(i*.449)*.1*k,z+Math.sin(i*.449)*8.6*k));
function horeg(){const[x,y]=HOREG;
  for(let i=benda.length-1;i>=0;i--){const b=benda[i];if(b.x>.9&&b.x<6&&b.y>14.9&&b.y<17.6)benda.splice(i,1)}
  taruh(x,y,2.7,.7,125,(q,w)=>{q.balok(x,y,2,.7,6,5,{kiri:w.genteng,polos:1});
    for(const j of[.28,.6,1.7,2.4]){const p=P(x+j,y+.7,4);q.bulat(p[0],p[1],3.6,4.2,w.malam?w.sisi:w.tinta,.8)}
    /* tumpukan speaker, 4 x 3 */
    q.balok(x+.08,y+.06,1.84,.58,63,11,{kiri:w.gelap});
    for(let b=0;b<3;b++)for(let k=0;k<4;k++){const s=(k+.5)/4,z=b*21+10.5;q.bidang([muka(k/4,b*21),muka((k+1)/4,b*21),muka((k+1)/4,b*21+21),muka(k/4,b*21+21)],0,.8);
      q.bidang(corong(s,z,1),w.malam?LAMPU:w.kaca,.8);q.bidang(corong(s,z,.45),w.malam?w.gelap:w.tinta,.6)}
    /* kepala truk */
    const m=q.balok(x+2.05,y+.04,.62,.62,20,4,{kiri:w.tangki});q.bidang(q.petak(m.kiri,.2,.8,10,17),w.malam?LAMPU:w.kaca,.6);q.bidang(q.petak(m.kanan,.12,.88,10,17),w.malam?LAMPU:w.kaca,.6);
    /* papan nama */
    const p=P(x+1,y+.35,74);for(const k of[-20,20])q.garis([[p[0]+k,p[1]],[p[0]+k,p[1]-10]],1.3);
    q.bidang([[p[0]-30,p[1]-31],[p[0]+30,p[1]-31],[p[0]+30,p[1]-8],[p[0]-30,p[1]-8]],w.malam?LAMPU:w.terang,1.2);
    q.g.textAlign='center';q.g.fillStyle=w.malam?'#23281f':w.aksen;q.g.font='700 11px "Plus Jakarta Sans",sans-serif';q.g.fillText('HOREG',p[0],p[1]-20);
    q.g.fillStyle='#23281f';q.g.font='600 6.5px "Plus Jakarta Sans",sans-serif';q.g.fillText('cek sound, cek',p[0],p[1]-11.5)});
  tandai('horeg',x+1,y+.35,106,1.75)}
/* lapangan kampung malam tahun baru. digambar belakangan juga, yang digusur cuma petaknya.
   LAPANG = pojok lapangannya, kembang api dan yang nonton ada di gerak() */
const LAPANG=[15,-8],LETUS=[['#cf6a43','#ff9d6b',.35,150,48,0],['#d99a2b','#ffd98a',1.5,185,60,.27],['#3f8f83','#8fe0cd',2.6,140,44,.52],['#d99a2b','#ffd98a',.9,95,32,.74]];
function lapangan(){const[x,y]=LAPANG;
  for(let i=benda.length-1;i>=0;i--){const b=benda[i];if(b.x>x-.3&&b.x<x+3.3&&b.y>y-.3&&b.y<y+3.3)benda.splice(i,1)}
  taruh(x,y,3,3,20,(q,w)=>{const S=(a,b)=>P(x+a,y+b);q.bidang([S(0,0),S(3,0),S(3,3),S(0,3)],w.sisi,1);q.bidang([S(.2,.2),S(2.8,.2),S(2.8,2.8),S(.2,2.8)],0,.6);q.garis([S(1.5,.2),S(1.5,2.8)],.6);
    /* gawang bambu */
    for(const b of[.2,2.8]){const c=S(1.05,b),d=S(1.95,b);q.garis([c,[c[0],c[1]-13],[d[0],d[1]-13],d],1.3)}
    /* selongsong yang ditinggal gitu aja */
    for(const[a,b]of[[.6,2.2],[2.3,1.9],[1.9,.7],[.8,1],[2.5,2.5]]){const c=S(a,b);q.garis([c,[c[0]+5,c[1]-2]],2.2,w.genteng)}});
  tandai('kembangapi',x+1.5,y+1.5,24,1.6)}
const asapi=[],bendera=[];

function susun(){
  const r=acak(41);
  /* jalur yang gak boleh ditimpa: tol, jalan, kali, rel */
  for(let x=-45;x<46;x++){for(let y=-4;y<=2;y++)isi.add(K(x,y));for(let y=-15;y<=-13;y++)isi.add(K(x,y))}
  gudang();pabrik();masjid();sekolah();rumahIbu();
  tandai('kali',-1,.6,0,1.35);
  const lihat=(x,y,m=60)=>{const p=P(x,y);return p[0]>-m&&p[0]<W+m&&p[1]>-m&&p[1]<H+m+60};
  /* tol layang di atas pinggir kali */
  for(let x=-34;x<36;x+=3)if(lihat(x,-3))taruh(x,-3.6,3,1.5,90,(q,w)=>{const p=P(x+1.5,-2.8);q.bidang([[p[0]-6,p[1]],[p[0]+6,p[1]],[p[0]+6,p[1]-60],[p[0]-6,p[1]-60]],w.sisi);q.arsir([[p[0],p[1]],[p[0]+6,p[1]],[p[0]+6,p[1]-60],[p[0],p[1]-60]],4);
    q.balok(x,-3.6,3.01,1.4,6,60,{atas:w.jalan,polos:1});const g=(u)=>P(x+u,-2.9,66);for(const u of[.3,1.3,2.3])q.garis([g(u),g(u+.5)],1,w.tipis);const a=P(x,-2.2,66),b=P(x+3,-2.2,66);q.garis([[a[0],a[1]-5],[b[0],b[1]-5]],1);for(let i=0;i<7;i++){const c=mix(a,b,i/7);q.garis([c,[c[0],c[1]-5]],.6)}});
  for(let x=-33;x<34;x+=2.4)for(const[u,v]of[[x,3],[x+1.1,-.2]])if(lihat(u,v))taruh(u,v,.05,.05,40,(q,w)=>{const p=P(u,v);q.garis([p,[p[0],p[1]-25],[p[0]-(v>1?-1:1)*7,p[1]-28]],1.1)});
  sutet(-19,12);sutet(-9,17);sutet(1,22);sutet(17,-17);sutet(14,5.5);sutet(24,-9);
  for(let x=-40;x<=40;x++)for(let y=-40;y<=40;y++){
    if(!lihat(x,y)||isi.has(K(x,y)))continue;
    const jauh=Math.hypot(x*.85+1,y*1.05),tepi=jauh+Math.sin(x*.5)*2+Math.cos(y*.6)*2;
    if(y===3){if(x<-5&&x>-19)gubuk(x+.05,y+.36);continue}
    if(y===-12)continue;
    const rendah=y===4;
    const gang=(x%6===0)||(y%5===0&&y!==0);
    if(tepi>19){if(r()<.05)kelapa(x+r(),y+r());else if(r()<.03)rumah(x+.1,y+.1);continue}
    if(gang){if(r()<.12)pohon(x+.4,y+.4,.8);continue}
    const c=r();
    if(!rendah&&jauh<11&&c<.13&&!isi.has(K(x+1,y))&&(x+1)%6){isi.add(K(x+1,y));ruko(x+.08,y+.1,1.75,.75,2+Math.floor(r()*(y<8&&y>0?1.9:2.4)))}
    else if(c<.68)rumah(x+.08,y+.1,.8,.72,!rendah&&r()<.22);
    else if(c<.86){pohon(x+.2,y+.3);if(r()<.6)pohon(x+.6,y+.55,.8)}
    else if(c<.9)kelapa(x+.5,y+.5);
  }
  cerobong=benda[cerobong];museum();fotokopi();horeg();lapangan();benda.sort((a,b)=>a.d-b.d)}

/* tanah: sawah, gang, kali, rel. digambar dulu sebelum semua benda */
const hijau=new Map();
function tanah(g,w,buka){
  const r=acak(5),q=pena(g,w,r);g.fillStyle=w.kertas;g.fillRect(0,0,W,H);
  for(let x=-42;x<42;x+=3)for(let y=-42;y<42;y+=3){const p=P(x+1.5,y+1.5);if(p[0]<-150||p[0]>W+150||p[1]<-80||p[1]>H+80)continue;
    const t=Math.hypot(x*.85+1,y*1.05);if(t<17)continue;const Q=[P(x+.06,y+.06),P(x+2.94,y+.06),P(x+2.94,y+2.94),P(x+.06,y+2.94)];const v=r();if(v<.6)hijau.set(K(x,y),[x,y]);
    q.bidang(Q,v<.6?w.sawah:w.kertas,.7,w.tipis);if(v<.45)q.arsir(Q,11,.55);else if(v<.8)q.arsir([Q[1],Q[2],Q[3],Q[0]],11,.55);}
  const pita=(x0,y0,x1,y1,f,t=.8)=>q.bidang([P(x0,y0),P(x1,y0),P(x1,y1),P(x0,y1)],f,t);
  for(let i=-18;i<=18;i+=6)pita(i+.15,-18,i+.85,18,w.jalan,.4);
  for(let i=-15;i<=15;i+=5)if(i)pita(-20,i+.15,20,i+.85,w.jalan,.4);
  pita(-46,-2.1,46,-.15,w.jalan);pita(-46,-3.5,46,-2,w.gelap,0);pita(-46,0,46,1.9,w.air,1.1);pita(-46,2.05,46,2.95,w.jalan);
  g.beginPath();for(let i=0;i<330;i++){const x=-34+r()*68,y=.12+r()*1.6,l=.25+r()*.9,a=P(x,y),b=P(x+l,y);g.moveTo(...a);g.lineTo(...b)}g.lineWidth=.6;g.strokeStyle=w.tipis;g.stroke();
  g.beginPath();for(let x=-36;x<36;x+=.18){const a=P(x,1.9),b=P(x,1.9,-5);g.moveTo(...a);g.lineTo(...b)}g.lineWidth=.6;g.stroke();
  pita(-46,-14.9,46,-13.2,w.sisi,.6);for(const y of[-14.35,-13.75])q.garis([P(-40,y),P(40,y)],1.3);g.beginPath();for(let x=-38;x<38;x+=.3){g.moveTo(...P(x,-14.55));g.lineTo(...P(x,-13.55))}g.lineWidth=.8;g.stroke();
  for(const x of[-12,0,12]){pita(x+.05,-.3,x+.95,2.3,w.terang,1);q.garis([P(x+.05,-.3,7),P(x+.05,2.2,7)],1);q.garis([P(x+.95,-.3,7),P(x+.95,2.2,7)],1);for(let j=0;j<6;j++)for(const u of[.05,.95])q.garis([P(x+u,-.3+j*.5),P(x+u,-.3+j*.5,7)],.7)}}
function kabel(g,w){g.lineWidth=.7;g.strokeStyle=w.tipis;const s=[[-19,12],[-9,17],[1,22]],s2=[[17,-17],[24,-9]];for(const l of[s,s2])for(let i=1;i<l.length;i++)for(const k of[62,76,90])for(const d of[-19,19]){const a=P(...l[i-1]),b=P(...l[i]);g.beginPath();g.moveTo(a[0]+d,a[1]-k);g.quadraticCurveTo((a[0]+b[0])/2+d,(a[1]+b[1])/2-k+34,b[0]+d,b[1]-k);g.stroke()}}
function cetak(g,w,dari=0,sampai=benda.length,batas){
  if(!dari)tanah(g,w);
  for(let i=dari;i<sampai;i++){const b=benda[i];if(!b)break;if(batas&&(b.lx<batas[0]||b.kx>batas[2]||b.ly<batas[1]||b.ky>batas[3]))continue;const r=acak(b.s);b.gambar(pena(g,w,r),w,r)}
  if(sampai>=benda.length)kabel(g,w)}

susun();
/* asap & bendera didaftarkan saat pencetakan pertama, jadi dicatat sekali saja */
{const c=document.createElement('canvas');c.width=c.height=1;cetak(c.getContext('2d'),WARNA.siang);const u=(a)=>{const s=new Set();return a.filter(p=>!s.has(p+'')&&s.add(p+''))};const a=u(asapi),b=u(bendera);asapi.length=bendera.length=0;asapi.push(...a);bendera.push(...b);asapi.push=bendera.push=()=>0}

/* ---- yang bergerak ---- */
/* rumpun padi di petak hijau. yang ketutup rumah atau pohon dibuang, soalnya padi digambar paling atas */
const rumpun=[];{const r=acak(77);for(const[x,y]of hijau.values())for(let i=0;i<7;i++)for(let j=0;j<7;j++){const p=P(x+.35+i*.38+r()*.12,y+.35+j*.38+r()*.12);
  if(p[0]>0&&p[0]<W&&p[1]>0&&p[1]<H&&!benda.some(b=>p[0]>b.kx+22&&p[0]<b.lx-22&&p[1]>b.ky+25&&p[1]<b.ly-22))rumpun.push(p)}}
/* petani bercaping. kerja: 'cangkul', 'pikul', atau 'layangan' */
function petani(g,w,x,y,baju,t,kerja){
  const garis=(ps,l,c=w.tinta)=>{g.beginPath();ps.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.lineWidth=l;g.strokeStyle=c;g.stroke()};
  const ayun=kerja==='cangkul'?(Math.sin(t*2.4+x)+1)/2:0,l=kerja==='pikul'?Math.sin(t*6)*2:1.8,n=kerja==='cangkul'?4.5-ayun*3.5:0,kx=x+n,ky=y-12.5+n*.35;
  garis([[x-l,y],[x,y-6],[x+l,y]],1.5);garis([[x,y-5.5],[kx,ky]],5.4);garis([[x,y-5.5],[kx,ky]],3.8,w[baju]);
  if(kerja==='cangkul'){const a=.75-ayun*1.9,h=[kx+2,ky+2.5],u=[h[0]+Math.cos(a)*10,h[1]+Math.sin(a)*10];garis([[kx,ky+1],h,u],1.1);garis([u,[u[0]-Math.sin(a)*-3.4,u[1]+Math.cos(a)*3.4]],2.2)}
  if(kerja==='pikul'){garis([[x-9,ky+1.5],[x,ky],[x+9,ky+1.5]],1.2);for(const s of[-9,9]){const b=x+s+Math.sin(t*3)*.8;garis([[x+s,ky+1.5],[b,y-5]],.6);g.beginPath();g.ellipse(b,y-4,3.2,2.4,0,0,7);g.fillStyle=w.daun;g.fill();g.lineWidth=.8;g.strokeStyle=w.tinta;g.stroke()}}
  if(kerja==='layangan')garis([[kx,ky+1],[kx+4,ky-2]],1.1);
  g.beginPath();g.moveTo(kx-5.5,ky-1);g.lineTo(kx,ky-6);g.lineTo(kx+5.5,ky-1);g.closePath();g.fillStyle=w.tangki;g.fill();g.lineWidth=.9;g.strokeStyle=w.tinta;g.stroke()}
function kotakKecil(g,w,x,y,a,b,h,z,f){const A=P(x,y+b,z),B=P(x+a,y+b,z),C=P(x+a,y,z),D=P(x,y,z),u=p=>[p[0],p[1]-h],F=(q,c)=>{g.beginPath();q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=c;g.fill();g.stroke()};g.lineWidth=.8;g.strokeStyle=w.tinta;F([A,B,u(B),u(A)],f);F([B,C,u(C),u(B)],w.gelap);F([u(A),u(B),u(C),u(D)],w.terang)}
const r0=acak(99),mobil=[];
for(let i=0;i<62;i++)mobil.push({x:-35+i*1.15+r0()*.3,y:2.14+(i%2)*.42,v:i%2?-.3:-.42,m:i%2?i%8!==1:i%6!==2,c:['genteng','terang','tangki','air'][i%4],z:0});
for(let i=0;i<48;i++)mobil.push({x:-35+i*1.48+r0()*.4,y:-1.25+(i%2)*.55,v:i%2?.5:.36,m:i%2?i%6!==1:i%8!==2,c:['terang','genteng','seng','tangki'][i%4],z:0});
for(let i=0;i<13;i++)mobil.push({x:-34+i*5.2+r0()*2,y:i%2?-3.3:-2.75,v:i%2?2.3:-2.6,m:false,c:['terang','genteng','air'][i%3],z:66});
mobil.sort((a,b)=>a.y-b.y);
function gerak(g,w,t,malam,batas,v={}){
  const dlm=(p,m=60)=>p[0]>batas[0]-m&&p[0]<batas[2]+m&&p[1]>batas[1]-m&&p[1]<batas[3]+m;
  /* KRL */
  {const L=1.55,n=8,s=((t*3.4)%92)-46;for(let i=n-1;i>=0;i--){const x=s-i*(L+.07);if(!dlm(P(x,-14.2)))continue;kotakKecil(g,w,x,-14.4,L,.75,17,3,w.terang);const a=P(x,-13.65,3),b=P(x+L,-13.65,3);g.fillStyle=w.genteng;g.beginPath();g.moveTo(a[0],a[1]-2);g.lineTo(b[0],b[1]-2);g.lineTo(b[0],b[1]-5);g.lineTo(a[0],a[1]-5);g.fill();g.fillStyle=w.malam?LAMPU:w.kaca;for(let j=0;j<5;j++){const c=mix(a,b,.08+j*.18),d=mix(a,b,.2+j*.18);g.beginPath();g.moveTo(c[0],c[1]-8);g.lineTo(d[0],d[1]-8);g.lineTo(d[0],d[1]-13);g.lineTo(c[0],c[1]-13);g.fill()}}}
  /* cerobong pabrik berdiri di depan rel, jadi digambar lagi di atas kereta */
  {const b=cerobong;if(b.lx>batas[0]&&b.kx<batas[2]&&b.ky<batas[3]&&b.ly>batas[1]){const r=acak(b.s);b.gambar(pena(g,w,r),w,r)}}
  /* sawah: angin lewat di padi, yang nyangkul, dan yang mikul di pematang. dari jauh padinya gak kelihatan, jadi dilewat */
  if(batas[2]-batas[0]<1500){g.beginPath();for(const[x,y]of rumpun){if(!dlm([x,y],8))continue;const o=(Math.sin(t*1.7-x*.018-y*.03)+Math.sin(t*.9-x*.007)*.6)*2.4;for(const s of[-1.8,0,1.8]){g.moveTo(x+s*.4,y);g.quadraticCurveTo(x+s*.6,y-4,x+s+o,y-7.5+Math.abs(s)*.6)}}g.lineWidth=.9;g.strokeStyle=w.malam?'#4d7a5e':'#7f9a58';g.stroke()}
  for(const[x,y,c]of[[2288,318,'genteng'],[2392,282,'air'],[2120,200,'terang'],[2350,425,'genteng']])if(dlm([x,y]))petani(g,w,x,y,c,t,'cangkul');
  {const k=(Math.sin(t*.09)+1)/2,p=mix([2200,193],[2580,383],k);if(dlm(p))petani(g,w,...p,'seng',t,'pikul')}
  if(dlm([2331,377]))petani(g,w,2331,377,'air',t,'layangan');
  /* fotokopian: lampu mesinnya nyapu, kertasnya keluar, yang ngantre pegang berkas */
  if(dlm([tempat.fotokopi.x,tempat.fotokopi.y])){const L=(a,h)=>P(15.6+1.7*a,5.4,h),f=t*.45%1,s=Math.min(1,f/.45),k=.55+.31*s;
    if(f<.45){const a=L(k-.03,12.4),b=L(k+.03,12.4);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(b[0],b[1]-5);g.lineTo(a[0],a[1]-5);g.closePath();g.fillStyle=w.malam?'#fff':'#ffd54a';g.fill()}
    else{const u=Math.min(1,(f-.45)/.3),a=L(.62,6),b=L(.78,6);g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(b[0]-6*u,b[1]+4*u);g.lineTo(a[0]-6*u,a[1]+4*u);g.closePath();g.fillStyle='#fbfaf3';g.fill();g.lineWidth=.7;g.strokeStyle=w.tinta;g.stroke()}
    ['air','genteng','seng','tangki'].forEach((c,i)=>{const p=P(16.95+i*.08,5.85+i*.36),x=p[0],y=p[1],o=Math.sin(t*1.6+i*1.9)*.8;
      g.lineWidth=.8;g.strokeStyle=w.tinta;g.beginPath();g.moveTo(x-2.6,y);g.lineTo(x+2.6,y);g.lineTo(x+1.9+o*.5,y-9);g.lineTo(x-1.9+o*.5,y-9);g.closePath();g.fillStyle=w[c];g.fill();g.stroke();
      g.beginPath();g.arc(x+o*.7,y-11.4,2.3,0,7);g.fillStyle=w.terang;g.fill();g.stroke();
      const h=y-7.5+Math.sin(t*2.2+i*2.4)*1.2;g.beginPath();g.rect(x+2,h,3.6,4.6);g.fillStyle='#fbfaf3';g.fill();g.stroke()})}
  /* sound horeg: corong denyut, gelombangnya nyebar, yang nonton loncat-loncat */
  if(!v.lentur&&dlm([tempat.horeg.x,tempat.horeg.y],120)){const d=Math.max(0,Math.sin(t*7))**3;
    for(let b=0;b<3;b++)for(let k=0;k<4;k++){g.beginPath();corong((k+.5)/4,b*21+10.5,.45+d*.28).forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle=w.malam?w.gelap:w.tinta;g.fill()}
    const c=muka(.35,30);for(let i=0;i<3;i++){const f=(t*.7+i/3)%1;g.globalAlpha=(1-f)*.8;g.beginPath();g.arc(c[0],c[1],52+f*46,2.2,3.5);g.lineWidth=1.8;g.strokeStyle=w.aksen;g.stroke()}g.globalAlpha=1;
    ['air','genteng','seng','tangki','terang','genteng','air'].forEach((c,i)=>{const p=P(HOREG[0]+.1+i*.36,HOREG[1]+1.25+(i%2)*.4),x=p[0],y=p[1]-Math.abs(Math.sin(t*3.5+i*.7))*3.5;
      g.lineWidth=.8;g.strokeStyle=w.tinta;g.beginPath();g.moveTo(x-1.8,y-7);g.lineTo(x-4.6,y-13);g.moveTo(x+1.8,y-7);g.lineTo(x+4.6,y-13);g.stroke();
      g.beginPath();g.moveTo(x-2.6,y);g.lineTo(x+2.6,y);g.lineTo(x+1.9,y-9);g.lineTo(x-1.9,y-9);g.closePath();g.fillStyle=w[c];g.fill();g.stroke();
      g.beginPath();g.arc(x,y-11.4,2.3,0,7);g.fillStyle=w.terang;g.fill();g.stroke()})}
  /* kembang api: naik, mekar, luruh. yang nonton nunjuk ke atas, burungnya kabur */
  if(!v.lentur&&dlm([tempat.kembangapi.x,tempat.kembangapi.y],260)){const[X,Y]=LAPANG;
    ['air','genteng','seng','tangki','terang','air'].forEach((c,i)=>{const p=P(X+.35+i*.44,Y+2.5+(i%2)*.3),x=p[0],y=p[1],o=Math.sin(t*2+i*1.7);
      g.lineWidth=.8;g.strokeStyle=w.tinta;g.beginPath();g.moveTo(x+1.8,y-7);g.lineTo(x+4.6,y-13+o);g.stroke();
      g.beginPath();g.moveTo(x-2.6,y);g.lineTo(x+2.6,y);g.lineTo(x+1.9,y-9);g.lineTo(x-1.9,y-9);g.closePath();g.fillStyle=w[c];g.fill();g.stroke();
      g.beginPath();g.arc(x,y-11.4,2.3,0,7);g.fillStyle=w.terang;g.fill();g.stroke()});
    LETUS.forEach(([siang,mlm,a,z,R,o],n)=>{const f=(t*.26+o+.12)%1,p=P(X+a,Y+1.2),x=p[0]+(n-1.5)*26,y=p[1]-z;g.strokeStyle=w.malam?mlm:siang;
      if(f<.25){const u=f/.25,e=1-(1-u)**2,h=k=>[lerp(p[0],x,k),lerp(p[1],y,k)];g.lineWidth=1.8;g.beginPath();g.moveTo(...h(Math.max(0,e-.16)));g.lineTo(...h(e));g.stroke();return}
      const u=(f-.25)/.75,e=1-(1-u)**3,r1=R*e,r0=R*Math.max(0,e*1.15-.55),jatuh=u*u*24;g.globalAlpha=Math.min(1,(1-u)*2);
      if(malam>.5)sinar(g,x,y,R*1.5,malam*(1-u)*.6);g.globalAlpha=Math.min(1,(1-u)*2);
      for(let l=0;l<2;l++){const s=l?.55:1,m=l?9:16;g.lineWidth=l?1.4:2;g.beginPath();for(let i=0;i<m;i++){const q=i/m*6.283+n+l*.2,cx=Math.cos(q)*s,sy=Math.sin(q)*s;g.moveTo(x+cx*r0,y+sy*r0+jatuh*.4);g.lineTo(x+cx*r1,y+sy*r1+jatuh)}g.stroke()}
      g.globalAlpha=1});
    g.beginPath();for(let i=0;i<9;i++){const f=(t*.13+i*.037)%1,p=P(X-.8,Y+1),x=p[0]-20-f*210-(i*37%50),y=p[1]-30-f*130-(i*23%44),s=3+Math.sin(t*13+i)*2.8;g.moveTo(x-6,y-s);g.quadraticCurveTo(x-2,y-1,x,y);g.quadraticCurveTo(x+2,y-1,x+6,y-s)}g.lineWidth=1.3;g.strokeStyle=w.tinta;g.stroke()}
  /* riak kali */
  g.beginPath();for(let i=0;i<46;i++){const x=((i*7.31+t*.55)%70)-35,y=.25+(i*.37%1.4),a=P(x,y);if(dlm(a)){const b=P(x+.5+.3*Math.sin(t+i),y);g.moveTo(...a);g.lineTo(...b)}}g.lineWidth=1.1;g.strokeStyle=w.terang;g.stroke();
  for(const m of mobil){const x=((m.x+t*m.v+36)%72+72)%72-36,p=P(x,m.y,m.z);if(!dlm(p))continue;const maju=m.v>0?1:-1;
    if(m.m){const q=P(x+.26,m.y,m.z);g.fillStyle=w.tinta;g.beginPath();g.arc(p[0],p[1]-2,2.3,0,7);g.arc(q[0],q[1]-2,2.3,0,7);g.fill();g.lineWidth=2.6;g.strokeStyle=w[m.c];g.beginPath();g.moveTo(p[0],p[1]-5);g.lineTo(q[0],q[1]-5);g.stroke();const c=mix(p,q,.5);g.lineWidth=3;g.strokeStyle=w.tinta;g.beginPath();g.moveTo(c[0],c[1]-6);g.lineTo(c[0]+maju,c[1]-11);g.stroke();g.fillStyle=w[m.c];g.beginPath();g.arc(c[0]+maju,c[1]-13.5,2.6,0,7);g.fill();g.lineWidth=.8;g.stroke()}
    else{kotakKecil(g,w,x,m.y,.62,.28,6,m.z+2,w[m.c]);kotakKecil(g,w,x+.14,m.y+.03,.34,.22,5,m.z+8,w.kaca)}
    if(malam>.5){const d=P(x+(maju>0?.65:-.03),m.y+.14,m.z+4);sinar(g,d[0]+maju*5,d[1]+maju*2.5,13,malam*.8)}}
  /* forklift mondar-mandir */
  if(!v.tanpaForklift){const s=(Math.sin(t*.6)+1)/2,x=5.4+s*4.6,p=P(x,8.95+.35);if(dlm(p)){kotakKecil(g,w,x,9.1,.34,.26,8,2,w.tangki);const maju=Math.cos(t*.6)>0,a=x+(maju?.4:-.34);kotakKecil(g,w,a,9.1,.28,.26,8,3+(1+Math.sin(t*1.2))*2,w.terang)}}
  /* asap: gumpalan bergaris, makin naik makin pudar */
  for(const[ax,ay,k]of asapi){if(!dlm([ax,ay],260))continue;for(let i=6;i>=0;i--){const f=((t*.11+i/7)%1),x=ax+f*f*95*k+Math.sin(f*6+i)*5*k,y=ay-f*105*k,R=(5+f*20)*k;g.globalAlpha=Math.min(1,f*8)*(1-f)*.95;g.beginPath();for(let j=0;j<4;j++){const a=j*1.57+i;g.moveTo(x+Math.cos(a)*R*.5+R*.62,y+Math.sin(a)*R*.4);g.arc(x+Math.cos(a)*R*.5,y+Math.sin(a)*R*.4,R*.62,0,7)}g.lineWidth=1.6;g.strokeStyle=w.tinta;g.stroke();g.fillStyle=w.asap;g.fill()}g.globalAlpha=1}
  /* bendera */
  for(const[x,y]of bendera){if(!dlm([x,y]))continue;for(let b=0;b<2;b++){g.beginPath();const f=i=>y+b*7+Math.sin(t*4-i*.5)*i*.13;g.moveTo(x,f(0));for(let i=0;i<=22;i+=2)g.lineTo(x+i,f(i));for(let i=22;i>=0;i-=2)g.lineTo(x+i,f(i)+7);g.closePath();g.fillStyle=b?w.terang:'#c8352b';g.fill();g.lineWidth=.8;g.strokeStyle=w.tinta;g.stroke()}}
  /* layangan di atas kampung */
  [[-13,9,150,0],[-3,15,190,2],[-17,-1,140,4],[-.45,-21.7,120,1]].forEach(([x,y,z,o])=>{const a=P(x,y),k=[a[0]+70+Math.sin(t*.5+o)*34,a[1]-z+Math.sin(t*.83+o)*16];if(!dlm(k,200))return;g.beginPath();g.moveTo(...a);g.quadraticCurveTo(a[0]+44,a[1]-z*.35,...k);g.lineWidth=.6;g.strokeStyle=w.tipis;g.stroke();g.save();g.translate(...k);g.rotate(Math.sin(t*.9+o)*.3+.3);g.beginPath();g.moveTo(0,-13);g.lineTo(9,0);g.lineTo(0,12);g.lineTo(-9,0);g.closePath();g.fillStyle=o?w.tangki:w.genteng;g.fill();g.lineWidth=1;g.strokeStyle=w.tinta;g.stroke();g.beginPath();g.moveTo(0,-13);g.lineTo(0,12);g.moveTo(-9,0);g.lineTo(9,0);g.moveTo(0,12);for(let i=1;i<9;i++)g.lineTo(Math.sin(t*3+i)*4,12+i*4);g.stroke();g.restore()});
  /* burung, siang saja */
  if(malam<.5){g.beginPath();for(let i=0;i<11;i++){const x=((t*26+i*17+Math.sin(i*9)*40)%(W+500))-250,y=300+Math.sin(t*.3+i*.2)*60+(i*37%70)+x*.12,s=3+Math.sin(t*7+i)*2.4;g.moveTo(x-6,y-s);g.quadraticCurveTo(x-2,y-1,x,y);g.quadraticCurveTo(x+2,y-1,x+6,y-s)}g.lineWidth=1.2;g.strokeStyle=w.tinta;g.stroke()}
}
let cap;function sinar(g,x,y,R,a){if(!cap){cap=document.createElement('canvas');cap.width=cap.height=64;const c=cap.getContext('2d'),q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#ffdf9ecc');q.addColorStop(.35,'#ffcf7a55');q.addColorStop(1,'#ffcf7a00');c.fillStyle=q;c.fillRect(0,0,64,64)}g.globalAlpha=a;g.drawImage(cap,x-R,y-R,R*2,R*2);g.globalAlpha=1}
const tiang=[];for(let x=-33;x<34;x+=2.4)tiang.push([P(x,3)[0]+7,P(x,3)[1]-24],[P(x+1.1,-.2)[0]-7,P(x+1.1,-.2)[1]-24]);for(const[x,y,z,R]of[[-5.3,11,8,40],[-2.5,-6.9,8,60],[6,9.05,8,55],[-12.6,-7.6,18,60],[11.3,-4.9,38,60]])tiang.push([...P(x,y,z),R]);

/* ---- lembar cetakan ---- */
const RES=Math.min(innerWidth,innerHeight)<600?1:1.3,lembar={};
function siapkan(n){if(lembar[n])return lembar[n];const c=document.createElement('canvas');c.width=W*RES;c.height=H*RES;const g=c.getContext('2d');g.scale(RES,RES);g.lineCap=g.lineJoin='round';return lembar[n]={c,g,n:0}}
function lengkapi(n,jml=1e9){const l=siapkan(n);if(l.n>=benda.length)return true;const s=Math.min(benda.length,l.n+jml);cetak(l.g,WARNA[n],l.n,s);l.n=s;return s>=benda.length}

/* ---- potongan: tiap benda dicetak sekali di kanvas kecilnya sendiri, biar bisa digerakin satu-satu ----
   lentur(b) ngasih tinggi benda: 1 normal, 0 rata tanah, 1.2 lagi melar */
const kasar=document.createElement('canvas'),kg=kasar.getContext('2d',{willReadFrequently:true}),potongan={siang:[],malam:[]},alas={};
let rak=null;
function potong(n,i){const ada=potongan[n][i];if(ada)return ada;
  const b=benda[i],x0=Math.floor(b.kx*RES),y0=Math.floor(b.ky*RES),lb=Math.ceil(b.lx*RES)-x0,tg=Math.ceil(b.ly*RES)-y0;
  kasar.width=lb;kasar.height=tg;kg.setTransform(RES,0,0,RES,-x0,-y0);kg.lineCap=kg.lineJoin='round';
  const r=acak(b.s);b.gambar(pena(kg,WARNA[n],r),WARNA[n],r);
  /* buang pinggir kosongnya, kalau nggak memorinya boros */
  const px=new Uint32Array(kg.getImageData(0,0,lb,tg).data.buffer);let ka=lb,ki=0,at=tg,ba=0;
  for(let y=0,j=0;y<tg;y++)for(let x=0;x<lb;x++,j++)if(px[j]){if(x<ka)ka=x;if(x>ki)ki=x;if(y<at)at=y;ba=y}
  const l=Math.max(1,ki-ka+1),t=Math.max(1,ba-at+1);
  if(rak&&rak.x+l>2048){rak.y+=rak.t+1;rak.x=0;rak.t=0}
  if(!rak||rak.y+t>1024){const c=document.createElement('canvas');c.width=2048;c.height=1024;rak={c,g:c.getContext('2d'),x:0,y:0,t:0}}
  rak.g.drawImage(kasar,ka,at,l,t,rak.x,rak.y,l,t);
  const o={c:rak.c,sx:rak.x,sy:rak.y,l,t,x:(x0+ka)/RES,y:(y0+at)/RES};rak.x+=l+1;rak.t=Math.max(rak.t,t);
  return potongan[n][i]=o}
/* nyicil potongan dikit-dikit biar gak nyendat. true kalau sudah lengkap */
const cicil={siang:0,malam:0};
function siapkanPotongan(n,ms=5){const s=performance.now();while(cicil[n]<benda.length&&performance.now()-s<ms)potong(n,cicil[n]++);return cicil[n]>=benda.length}
function tanahnya(n){if(!alas[n]){const c=alas[n]=document.createElement('canvas');c.width=W*RES;c.height=H*RES;const g=c.getContext('2d');g.scale(RES,RES);g.lineCap=g.lineJoin='round';tanah(g,WARNA[n])}return alas[n]}
const luar=(b,k)=>b.lx<k[0]||b.kx>k[2]||b.ly<k[1]||b.ky-40>k[3];
function tempelBenda(g,n,b,i,s){if(s<.02)return;const o=potong(n,i);g.drawImage(o.c,o.sx,o.sy,o.l,o.t,o.x,b.py+(o.y-b.py)*s,o.l/RES,o.t/RES*s)}
function lukisLentur(g,n,batas,lentur){g.drawImage(tanahnya(n),0,0,W,H);for(let i=0;i<benda.length;i++){const b=benda[i];if(!luar(b,batas))tempelBenda(g,n,b,i,lentur(b))}}
/* versi tajam buat pas lenturannya lagi diam: digambar ulang seukuran layar */
function cetakLentur(g,n,batas,lentur){const w=WARNA[n];tanah(g,w);for(const b of benda){if(luar(b,batas))continue;const s=lentur(b);if(s<.02)continue;const r=acak(b.s);g.save();g.translate(0,b.py*(1-s));g.scale(1,s);b.gambar(pena(g,w,r),w,r);g.restore()}kabel(g,w)}

/* satu jendela pandang ke kota. kam = titik tengah & skala; malam 0..1 */
function pandang(cv){
  const g=cv.getContext('2d');let w=0,h=0,d=1,tajam={};
  /* lentur: gerakan per benda, kunciLentur: isi kalau lenturannya lagi diam.
     tanpaForklift: forkliftnya ngumpet, atas(): gambar tambahan paling atas */
  const self={kam:null,malam:0,lentur:null,kunciLentur:null,tanpaForklift:false,atas:null,ukur(){const b=cv.getBoundingClientRect();d=Math.min(devicePixelRatio||1,2);w=b.width;h=b.height;if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d);tajam={}}return w>0},
    get w(){return w},get h(){return h},
    layar(p){const k=self.kam;return[(p.x-k.x)*k.k+k.fx*w,(p.y-k.y)*k.k+k.fy*h]},
    lukis(t,diam){const k=self.kam,m=self.malam,ox=k.fx*w-k.x*k.k,oy=k.fy*h-k.y*k.k,batas=[-ox/k.k,-oy/k.k,(w-ox)/k.k,(h-oy)/k.k];
      const T=()=>g.setTransform(d*k.k,0,0,d*k.k,d*ox,d*oy);
      const tempel=n=>{const kunci=[k.x,k.y,k.k,w,h].map(v=>v.toFixed(1)).join()+(self.lentur?self.kunciLentur:''),boleh=!self.lentur||self.kunciLentur!=null;
        /* kalau kamera diam, cetak ulang bagian yang kelihatan biar garisnya setajam layar */
        if(diam&&boleh&&lembar[n]&&lembar[n].n>=benda.length&&d*k.k>RES*1.1){if(!tajam[n]||tajam[n].kunci!==kunci){const c=tajam[n]?.c||document.createElement('canvas');c.width=cv.width;c.height=cv.height;const q=c.getContext('2d');q.lineCap=q.lineJoin='round';q.setTransform(d*k.k,0,0,d*k.k,d*ox,d*oy);if(self.lentur)cetakLentur(q,n,batas,self.lentur);else cetak(q,WARNA[n],0,benda.length,batas);tajam[n]={c,kunci}}
          g.setTransform(1,0,0,1,0,0);g.drawImage(tajam[n].c,0,0);T()}
        else if(self.lentur){T();lukisLentur(g,n,batas,self.lentur);kabel(g,WARNA[n])}
        else{T();if(lembar[n])g.drawImage(lembar[n].c,0,0,W,H)}};
      g.lineCap=g.lineJoin='round';g.setTransform(1,0,0,1,0,0);g.fillStyle=WARNA[m>.5?'malam':'siang'].kertas;g.fillRect(0,0,cv.width,cv.height);
      if(m<1)tempel('siang');
      if(m>=1)tempel('malam');else if(m>0){/* senja: gelap merambat dari timur (kanan) ke barat */
        const L=cv.width,lebar=L*.55,ujung=L-(L+lebar)*m,c=self.senja||=document.createElement('canvas');if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
        const q=c.getContext('2d');q.globalCompositeOperation='source-over';q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,c.width,c.height);q.setTransform(d*k.k,0,0,d*k.k,d*ox,d*oy);if(self.lentur)lukisLentur(q,'malam',batas,self.lentur);else q.drawImage(lembar.malam.c,0,0,W,H);
        const s=q.createLinearGradient(ujung,0,ujung+lebar,0);s.addColorStop(0,'#0000');s.addColorStop(1,'#000');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';q.fillStyle=s;q.fillRect(0,0,c.width,c.height);
        g.setTransform(1,0,0,1,0,0);g.drawImage(c,0,0);T()}
      T();gerak(g,WARNA[m>.5?'malam':'siang'],t,m,batas,self);
      if(m>.35)for(let i=0;i<tiang.length;i++){const[x,y,R=17]=tiang[i],a=Math.min(1,Math.max(0,(m-.35)*4-(1-x/W)*1.6));if(a>0)sinar(g,x,y,R*(1+.05*Math.sin(t*3+i*5)),a*.75)}
      if(self.atas)self.atas(g,{t,m,k,d,T,batas,n:m>.5?'malam':'siang'})
    }};
  return self}
return{W,H,P,tempat,WARNA,pandang,siapkanPotongan,lengkapi,siap:n=>lembar[n]?.n>=benda.length,jumlah:benda.length}
})();
