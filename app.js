'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const sum=a=>a.reduce((x,y)=>x+(+y||0),0);
const BLN=['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'];
const BL3=['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogo','Sep','Okt','Nov','Dis'];
const fmtD=d=>{if(!d)return'';const[y,m,dd]=d.split('-');return +dd+' '+BL3[+m-1]+' '+y};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let TODAY=new Date();

const TEMA={hadir:'Kehadiran & lewat',tampil:'Penampilan',belajar:'P&P & tugasan',kawasan:'Kawasan & keselamatan',harta:'Harta benda & kebersihan',elektronik:'Telefon & elektronik',jujur:'Tidak jujur',hormat:'Biadab & tidak hormat',buli:'Buli, gaduh & ugutan',bahan:'Rokok, vape, dadah & arak',lucah:'Lucah & seksual',jenayah:'Jenayah & kumpulan haram',lain:'Lain-lain'};
const CADANG={hadir:'Perkukuh Program Anti Lewat (1 dan 15 haribulan) dan hubungi penjaga bagi murid berulang.',tampil:'Pemeriksaan penampilan secara mendidik; Smart Cut jika perlu.',belajar:'Bincang dengan guru mata pelajaran dan pantau kelas yang kerap terlibat.',kawasan:'Tambah rondaan guru bertugas dan pengawas di lokasi panas.',harta:'Kempen jaga harta benda dan kebersihan; ganti rugi ikut peraturan 9.15.',elektronik:'Pemeriksaan berkala dan taklimat larangan telefon bimbit (SPI 1/2006).',jujur:'Kaunseling nilai integriti dan pemantauan semasa ujian.',hormat:'Program adab dan hormat guru; kaunseling kelompok.',buli:'Saringan buli, hebah saluran aduan dan kawal kawasan berisiko (tandas, tangga).',bahan:'Rujuk AADK atau polis ikut prosedur; program pencegahan rokok dan vape.',lucah:'Rujuk Unit Antiseksual dan UBDK; urus kes secara sulit.',jenayah:'Rujuk pentadbir dan polis dengan segera; dokumentasi lengkap.',lain:'Bawa ke mesyuarat Jawatankuasa Disiplin.'};
const OF=[
['R1','R','Menyimpan misai, janggut atau jambang','tampil'],['R2','R','Berambut panjang atau menyerupai kumpulan tertentu','tampil'],['R3','R','Bermain dalam bilik darjah, koridor atau kawasan dilarang','kawasan'],['R4','R','Membawa keluar peralatan bilik darjah tanpa kebenaran','harta'],['R5','R','Keluar bilik darjah tanpa kebenaran','hadir'],['R6','R','Berada di kantin waktu P&P tanpa kebenaran','hadir'],['R7','R','Menyimpan atau guna peralatan permainan sekolah tanpa kebenaran','harta'],['R8','R','Guna alat hiburan atau elektronik sekolah tanpa kebenaran','elektronik'],['R9','R','Masuk makmal, bilik khas atau bengkel tanpa kebenaran','kawasan'],['R10','R','Memakai barang kemas, perhiasan atau alat solek','tampil'],['R11','R','Makan dan minum dalam bilik darjah','harta'],['R12','R','Membazir air atau elektrik','harta'],['R13','R','Pakaian sekolah tidak lengkap atau tidak kemas','tampil'],['R14','R','Kesalahan pembelajaran (tiada buku, kerja rumah, tidak beri perhatian)','belajar'],['R15','R','Lewat ke sekolah','hadir'],['R16','R','Lewat bergerak ke perhimpunan, bengkel atau makmal','hadir'],['R17','R','Bising dalam kelas hingga mengganggu kelas lain','belajar'],['R18','R','Menunggang atau memandu kenderaan dalam kawasan sekolah','kawasan'],['R19','R','Berjalan-jalan dalam kawasan sekolah','kawasan'],['R20','R','Tidak membuat tugasan yang diarahkan','belajar'],['R21','R','Mengganggu kawan','hormat'],['R22','R','Mengganggu guru mengajar','belajar'],['R23','R','Lewat masuk kelas','hadir'],['R24','R','Mengotorkan kelas','harta'],['R25','R','Tidak duduk setempat','belajar'],['R26','R','Berada dalam kawasan larangan','kawasan'],['R27','R','Ke tandas waktu P&P tanpa kebenaran','hadir'],['R28','R','Tidak beratur membeli makanan di kantin','kawasan'],['R29','R','Berada di kawasan tersembunyi','kawasan'],['R30','R','Membuang sampah merata-rata','harta'],['R31','R','Meludah atau membuang barang dari atas bangunan','kawasan'],['R32','R','Guna atau simpan alatan orang lain tanpa kebenaran','jujur'],['R33','R','Berniaga atau menjadi agen tanpa kebenaran','lain'],['R34','R','Memakai cermin mata berfesyen','tampil'],['R35','R','Tidak mendaftar kenderaan yang dibawa ke sekolah','kawasan'],['R36','R','Kesalahan lain yang ditentukan Pengetua','lain'],['R37','R','Membawa telefon bimbit atau MP3','elektronik'],
['S2','S','Salah guna peralatan atau bekalan elektrik sekolah','harta'],['S3','S','Keluar kawasan sekolah tanpa kebenaran','hadir'],['S4','S','Tidak amanah, menipu, berbohong atau meniru dalam ujian','jujur'],['S5','S','Ponteng acara rasmi sekolah','hadir'],['S6','S','Tidak menghormati lagu, bendera atau jata','hormat'],['S7','S','Fesyen rambut keterlaluan (punk, skinhead, berwarna)','tampil'],['S8','S','Menconteng harta benda sekolah','harta'],['S9','S','Barang kemas keterlaluan (tindik, subang berlebihan)','tampil'],['S10','S','Kesalahan lain (Jawatankuasa Disiplin)','lain'],
['B2','B','Dadah: simpan, bawa, edar, hisap atau terbabit','bahan'],['B3','B','Minuman keras atau bahan memabukkan','bahan'],['B4','B','Rokok, vape atau tembakau: bawa, simpan, hisap, edar','bahan'],['B5','B','Menyebabkan atau melakukan pergaduhan / kekerasan','buli'],['B6','B','Mengancam, memukul, mengugut atau mencederakan guru, pengawas, murid','buli'],['B7','B','Biadab terhadap guru, pengawas atau murid','hormat'],['B8','B','Memeras ugut','buli'],['B9','B','Membawa atau guna senjata / alat berbahaya','jenayah'],['B10','B','Buli, penderaan atau paksaan terhadap murid lain','buli'],['B11','B','Mencuri, merompak, pecah masuk, ceroboh kawasan larangan','jenayah'],['B12','B','Perjudian atau pertaruhan','jenayah'],['B13','B','Bahan bercetak atau multimedia terlarang','jenayah'],['B14','B','Terlibat kumpulan haram','jenayah'],['B15','B','Mencabul kehormatan guru atau murid','lucah'],['B16','B','Zina, liwat atau hubungan luar tabii','lucah'],['B17','B','Pelacuran atau kegiatan berkaitan (9.31.3 no. 17)','lucah'],['B18','B','Bersekedudukan atau kegiatan tidak bermoral','lucah'],['B19','B','Mengintai murid','lucah'],['B20','B','Menyiar kenyataan yang mencemarkan (akhbar / media sosial)','lain'],['B21','B','Merosakkan harta benda sekolah, guru atau murid','harta'],['B22','B','Membawa atau guna bahan letupan','jenayah'],['B23','B','Menulis / melukis lucah atau perbuatan lucah','lucah'],['B24','B','Tunjuk perasaan, perhimpunan haram atau rusuhan','jenayah'],['B25','B','Salah guna alat permainan, elektronik atau multimedia','elektronik'],['B26','B','Alat yang mencederakan atau mengganggu P&P / ujian','jenayah'],['B27','B','Acara kebudayaan bertentangan nilai masyarakat','lain'],['B28','B','Acara kebudayaan tanpa kebenaran','lain'],['B29','B','Ponteng berterusan 30 hari atau berkala 60 hari','hadir'],['B30','B','Mengganggu kuasa Pengetua atau guru bertugas','hormat'],['B31','B','Membawa tetamu luar tanpa kebenaran','kawasan'],['B32','B','Edar, miliki, lukis atau pamer bahan lucah','lucah'],['B33','B','Kata-kata lucah dan kesat','lucah'],['B34','B','Hubungan seksual yang dicurigai','lucah'],['B35','B','Kesalahan lain (Jawatankuasa Disiplin)','lain']];
const OFM=Object.fromEntries(OF.map(o=>[o[0],{k:o[1],n:o[2],t:o[3]}]));
const ref=c=>'9.31.'+({R:1,S:2,B:3})[c[0]]+' no. '+c.slice(1);
const KAT={R:'Ringan',S:'Sederhana',B:'Berat'};
const LOKASI=['Bilik darjah','Koridor','Tandas','Tangga','Kantin','Padang / gelanggang','Surau','Makmal / bilik khas','Pintu masuk / pagar','Tempat letak kenderaan','Blok terpencil','Dewan / tapak perhimpunan','Asrama','Luar sekolah / media sosial','Lain-lain'];
const WAKTU=['Sebelum sekolah','Perhimpunan','Waktu P&P','Pertukaran waktu','Waktu rehat','Selepas sekolah','Luar waktu sekolah'];
const TAHAP=['Hijau','Kuning','Oren','Merah'];
const TAHAPD=['Baik','Perlu perhatian','Berisiko','Kritikal'];
const TINDAK=['Pengukuhan positif; layak dicalonkan untuk penghargaan amalan baik.','Teguran dan nasihat guru tingkatan; pantau dua minggu.','Sesi kaunseling, hubungi ibu bapa / penjaga dan sediakan pelan intervensi individu.','Rujuk Lembaga Disiplin dan PK HEM; pertemuan penjaga; tindakan berperingkat ikut SPI dan garis panduan KPM.'];
const MERIT=[['Duta Sahsiah / pemimpin murid cemerlang',10],['Membantu guru atau rakan',5],['Kehadiran penuh sebulan tanpa lewat',5],['Kelas terbaik (kebersihan / disiplin)',5],['Pencapaian kokurikulum mewakili sekolah',10],['Melaporkan salah laku / jujur',5],['Lain-lain',5]];
const TAKWIM=[
['Persediaan dan penyelarasan disiplin','Mesyuarat pengurusan disiplin; kemas kini SOP, peraturan, carta organisasi dan agihan tugas; taklimat kepada guru dan murid; semak rekod kes dan murid berisiko.','Penyelaras Disiplin; semua ketua unit; Guru Tingkatan','Minit mesyuarat; takwim disahkan; senarai murid berisiko dan pelan tindakan.',[]],
['Pengukuhan kepimpinan dan penampilan murid','Watikah pelantikan pengawas / ketua kelas; latihan asas pengawas; pemeriksaan penampilan secara mendidik; Smart Cut jika perlu.','Unit Pengawas; Unit Penampilan Pelajar; Penyelaras Disiplin','Taklimat pemimpin murid; rekod pemeriksaan dan susulan.',['tampil']],
['Keselamatan diri dan pencegahan salah laku','Ceramah pencegahan penderaan, gangguan seksual dan buli bersama agensi; hebahan saluran aduan dan guru dipercayai; saringan awal kes berisiko.','Unit Antiseksual & UBDK; Unit Disiplin; kaunselor; agensi','Sekurang-kurangnya satu program; kehadiran direkod; saluran aduan dipamerkan.',['buli','lucah']],
['Pemantapan pengawas dan budaya sekolah positif','Kem kepimpinan pengawas; pemantauan tugas pengawas; kempen amalan baik dan penghargaan; semakan data disiplin suku pertama.','Unit Pengawas; Unit Amalan Baik; Penyelaras Disiplin','Pengawas dinilai; laporan suku pertama; satu pengiktirafan amalan baik.',[]],
['Intervensi kehadiran dan disiplin pertengahan penggal','Analisis kehadiran dan ponteng; hubungi penjaga kes berulang; ziarah cakna; pantau lokasi panas dan waktu kritikal.','Unit Anti Lewat / Ponteng; Guru Tingkatan; HEM; kaunselor','Senarai kes tindakan; bukti komunikasi; pelan intervensi individu.',['hadir']],
['Pemulihan penampilan dan semakan pertengahan tahun','Pusingan kedua Smart Cut; semakan keberkesanan intervensi; mesyuarat penyelarasan; kemas kini SSDM.','Unit Penampilan Pelajar; Unit Anti Lewat / Ponteng; Penyelaras Disiplin','Laporan pertengahan tahun; perbandingan data Jan–Jun; penambahbaikan.',['tampil']],
['Pencegahan buli dan keselamatan persekitaran','Minggu kesedaran anti buli / anti gangguan; aktiviti kelas hormat dan empati; audit kawasan berisiko (tandas, tangga, kantin, blok terpencil).','Unit Antiseksual & UBDK; Unit Disiplin; Pengawas; Guru Bertugas','Audit kawasan; laporan program; tindakan kawalan direkod.',['buli','kawasan']],
['Pengukuhan sahsiah dan amalan baik','Program Duta Sahsiah; kempen disiplin kendiri; penghargaan murid / kelas; pantau perhimpunan dan waktu rehat.','Unit Amalan Baik; Unit Pengawas; Guru Tingkatan','Duta dilantik; rekod penghargaan; laporan impak.',['hormat']],
['Fokus ponteng, lewat dan intervensi berfokus','Kempen kehadiran; semakan murid ponteng / kerap lewat; pertemuan penjaga; tindakan berperingkat dengan dokumentasi lengkap.','Unit Anti Lewat / Ponteng; Unit Disiplin; Guru Tingkatan; kaunselor','Analisis kehadiran; rekod pertemuan; pelan susulan kes berulang.',['hadir']],
['Penilaian keberkesanan dan pengukuhan pengawas','Penilaian prestasi pengawas; soal selidik iklim disiplin; analisis trend kes ikut kategori, lokasi dan masa; cadangan tahun hadapan.','Unit Pengawas; Penyelaras Disiplin; semua ketua unit','Laporan analisis; senarai calon pemimpin; draf isu keutamaan 2028.',[]],
['Penutup program dan perancangan kepimpinan 2028','Pemilihan pengawas 2028; serahan tugas dan inventori; penghargaan pengawas dan murid beramalan baik; lengkapkan laporan.','Unit Pengawas; Unit Amalan Baik; semua ketua unit','Senarai calon pengawas; laporan tahunan unit; fail evidens dikemas kini.',[]],
['Penilaian tahunan dan persediaan sesi baharu','Mesyuarat post-mortem; rumus KPI, isu dan keberhasilan; kemas kini SOP, borang dan bahan taklimat; pelan tindakan Januari 2028.','Penyelaras Disiplin; semua ketua unit','Laporan akhir tahun; KPI disemak; cadangan takwim 2028.',[]]];
const BERULANG=[['Setiap hari','Guru bertugas, guru disiplin dan pengawas memantau pintu masuk, perhimpunan, rehat, pertukaran waktu dan kawasan berisiko.'],['1 dan 15 haribulan','Program Anti Lewat: semak rekod lewat dan tindakan ikut tahap (lihat tab Kehadiran & lewat).'],['Minggu pertama','Ketua unit serah ringkasan satu halaman kepada Penyelaras Disiplin.'],['Minggu terakhir','Penyelaras semak trend SSDM / kehadiran, status kes dan KPI (lihat tab Laporan).'],['Setiap penggal','Mesyuarat penyelarasan bersama ketua unit: KPI, risiko dan keperluan sokongan.']];
const DEF={mata:{R:5,S:15,B:30},had:[90,70,50]};
const COLS=['murid','kes','merit','hadir','takwim','tetapan'];

const R=Object.fromEntries(COLS.map(c=>[c,[]]));
const QK=['R15','R23','R13','R37','R14','R20','R5','R27','R30','R21','R26','B4','B5','B7'];
const QL={hadir:'Pintu masuk / pagar',tampil:'Dewan / tapak perhimpunan',belajar:'Bilik darjah',elektronik:'Bilik darjah',harta:'Bilik darjah',bahan:'Tandas',buli:'Tandas'};
const qp={m:null,k:null,l:null,w:null,last:null};
let D=null,demo=false,yr=String(TODAY.getFullYear()),editKes=null,openM=null;
const V=()=>demo?D:R;
const guru=()=>demo||['admin','guru'].includes(peranan());
const tet=()=>{const t=V().tetapan.find(x=>x.id==='umum')||{};return{mata:{...DEF.mata,...(t.mata||{})},had:t.had||DEF.had}};
const namaSaya=()=>sambungan()?.saya.nama||'';

function toast(t,ms=2800){const el=$('#toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove('on'),ms)}
function upsert(a,o){const i=a.findIndex(x=>x.id===o.id);if(i<0)a.push(o);else a[i]=o}
function put(col,...L){
  if(demo){L.forEach(o=>upsert(D[col],o));render();toast('Data contoh: perubahan tidak disimpan');return true}
  if(!simpanRekod(col,L)){toast('Storan telefon penuh. Rekod ini tidak disimpan.',6000);return false}
  muatRekod();render();toast('Disimpan');return true;
}
function del(...K){
  if(demo){K.forEach(k=>{const[c,id]=k.split('/');D[c]=D[c].filter(x=>x.id!==id)});render();return}
  padamRekod(K);muatRekod();render();
}
function muatRekod(){COLS.forEach(c=>R[c]=[]);for(const[k,r]of Object.entries(semuaRekod())){const[c,id]=k.split('/');R[c]?.push({...r,id})}}
// Data baharu daripada peranti lain: jangan lukis semula ketika pengguna sedang menaip atau memilih.
let tertunda=false;
function dataBaharu(){
  if(document.activeElement?.matches('main input,main select,main textarea,#profil input,#profil textarea,#profil select')){tertunda=true;return}
  tertunda=false;muatRekod();if(sambungan()){tetapPeranan();route()}else mulaSertai();
}
document.addEventListener('focusout',()=>{if(tertunda)setTimeout(dataBaharu,400)});
let rq=0;function render(){if(rq)return;rq=requestAnimationFrame(()=>{rq=0;draw()})}

/* ---------- pengiraan ---------- */
function derive(extra,skip){
  const v=V(),st=tet(),M=new Map(v.murid.map(m=>[m.id,m]));
  const ks=v.kes.filter(k=>k.id!==skip).concat(extra?[extra]:[]).filter(k=>(k.tarikh||'').startsWith(yr)).slice().sort((a,b)=>{const x=(a.tarikh||'')+(a.masa||'')+(a.dibuat||''),y=(b.tarikh||'')+(b.masa||'')+(b.dibuat||'');return x<y?-1:x>y?1:0});
  const cnt={};
  const kes=ks.map(k=>{const o=OFM[k.kod]||{k:'R',n:k.kod,t:'lain'};const c=cnt[k.murid]||(cnt[k.murid]={r:0,s:0});let kat=o.k,naik='',ke=0;
    if(kat==='R'){c.r++;ke=c.r;if(c.r>3){kat='S';naik='Ringan kali ke-'+c.r+' dikira Sederhana (9.31.2 no. 1)'}}
    if(kat==='S'){c.s++;if(!ke)ke=c.s;if(c.s>=3){kat='B';naik=(naik?naik+'; ':'')+'Sederhana kali ke-'+c.s+' dikira Berat (9.31.3 no. 1)'}}
    const m=M.get(k.murid)||{nama:'(murid dipadam)',kelas:''};
    return{...k,asal:o.k,kat,naik,ke,mata:st.mata[kat],tema:o.t,nk:o.n,nama:m.nama,kelas:m.kelas||''}});
  const kum=L=>{const o=new Map();L.forEach(x=>{const a=o.get(x.murid);a?a.push(x):o.set(x.murid,[x])});return o};
  const gk=kum(kes),gm=kum(v.merit.filter(x=>(x.tarikh||'').startsWith(yr)));
  const murid=v.murid.map(m=>{const mk=gk.get(m.id)||[],mr=gm.get(m.id)||[];
    const dem=sum(mk.map(k=>k.mata)),mer=sum(mr.map(x=>x.mata)),mata=Math.max(0,Math.min(100,100-dem+mer));
    let t=mata>=st.had[0]?0:mata>=st.had[1]?1:mata>=st.had[2]?2:3;
    if(mk.some(k=>k.kat==='B'))t=Math.max(t,mk.some(k=>k.kat==='B'&&k.status!=='Selesai')?3:2);
    return{...m,kes:mk,merit:mr,dem,mer,mata,t,ting:(String(m.kelas).match(/\d/)||['?'])[0],n:{R:mk.filter(k=>k.kat==='R').length,S:mk.filter(k=>k.kat==='S').length,B:mk.filter(k=>k.kat==='B').length}}});
  return{kes,murid,M:new Map(murid.map(m=>[m.id,m])),st};
}
function cadangTindakan(kat,ke,tema){
  if(kat==='B')return'Rujuk Lembaga Disiplin segera, panggil penjaga, siasat dan dokumentasi; tindakan ikut garis panduan KPM'+(['bahan','jenayah','lucah'].includes(tema)?'; rujuk agensi (polis / AADK / UBDK) jika berkaitan':'');
  if(kat==='S')return'Amaran bertulis, hukuman mendidik, maklum penjaga dan rujuk kaunselor';
  return ke>=3?'Amaran akhir: kesalahan ringan seterusnya dikira Sederhana; maklum guru tingkatan':ke===2?'Teguran dan catatan oleh guru tingkatan':'Teguran lisan dan nasihat';
}
function preview(d,muridId,kod,tarikh){
  const m=d.M.get(muridId),o=OFM[kod];if(!m||!o)return null;
  const d2=derive({id:'__pv',murid:muridId,kod,tarikh:tarikh||iso(TODAY),status:'Baru',dibuat:'~'},editKes),k=d2.kes.find(x=>x.id==='__pv'),m2=d2.M.get(muridId);
  if(!k)return{m,o,kat:o.k,naik:'',ke:1,mata:m.mata,t:m.t,tind:cadangTindakan(o.k,1,o.t)};
  return{m,o,kat:k.kat,naik:k.naik,ke:k.ke,mata:m2.mata,t:m2.t,tind:cadangTindakan(k.kat,k.ke,o.t)};
}
const surat=h=>{const BT=[3,10,17,31],TB=[10,20,40,60],N=['Amaran Pertama','Amaran Kedua','Amaran Terakhir','Cadangan buang sekolah'],K=['a1','a2','a3','bs'];
  const s=h.surat||{};let due=null,lvl=-1;for(let i=0;i<4;i++)if((+h.bt||0)>=BT[i]||(+h.tb||0)>=TB[i]){lvl=i;if(!s[K[i]]&&!due)due={i,n:N[i],k:K[i]}}
  return{due,lvl,N,K,s};};

/* ---------- paparan ---------- */
function bars(el,rows,max){el.innerHTML=rows.length?rows.map(([l,v,c])=>`<span>${esc(l)}</span><span class="t"><i style="width:${max?Math.max(3,v/max*100):0}%;${c?'background:'+c:''}"></i></span><span class="v">${v}</span>`).join(''):'<span class="mute" style="grid-column:1/-1">Tiada data</span>'}
function tally(a,f){const o={};a.forEach(x=>{const k=f(x);o[k]=(o[k]||0)+1});return Object.entries(o).sort((a,b)=>b[1]-a[1])}
const chipK=k=>`<span class="chip k-${k}">${KAT[k]}</span>`,chipT=t=>`<span class="chip t-${t}">${TAHAP[t]}</span>`;

function drawPapan(d){
  const years=[...new Set([String(TODAY.getFullYear()),...V().kes.map(k=>(k.tarikh||'').slice(0,4)).filter(Boolean)])].sort().reverse();
  $('#yr').innerHTML=years.map(y=>`<option ${y===yr?'selected':''}>${esc(y)}</option>`).join('');
  const k=d.kes,cm=yr==TODAY.getFullYear()?TODAY.getMonth():11;
  const pm=Array.from({length:12},(_,i)=>k.filter(x=>+x.tarikh.slice(5,7)===i+1));
  const now=pm[cm].length,prev=cm?pm[cm-1].length:null,chg=prev?Math.round((now-prev)/prev*100):null;
  const first3=sum(pm.slice(0,3).map(a=>a.length))/3,last3=cm>=5?sum(pm.slice(cm-2,cm+1).map(a=>a.length))/3:null;
  $('#headline').textContent=!k.length?'Belum ada kes direkod bagi sesi '+yr:`${now} kes pada ${BLN[cm]}`+(chg===null?'':chg<0?`, turun ${-chg}% berbanding ${BLN[cm-1]}`:chg>0?`, naik ${chg}% berbanding ${BLN[cm-1]}`:`, sama seperti ${BLN[cm-1]}`);
  const nm=d.murid.length,terlibat=d.murid.filter(m=>m.kes.length).length,sus=k.filter(x=>x.status!=='Baru').length,ris=d.murid.filter(m=>m.t>=2),ber=d.murid.filter(m=>m.kes.length>=3),pel=ber.filter(m=>(m.pelan||'').trim()).length;
  const kp=[[k.length,'jumlah kes sesi '+yr],[nm?Math.round((nm-terlibat)/nm*100)+'%':'–',`murid bersih daripada kes (${nm-terlibat}/${nm})`],[k.length?Math.round(sus/k.length*100)+'%':'–','kes disusuli (sasaran 100%)'],[ris.length,'murid berisiko (Oren / Merah)'],[ber.length?Math.round(pel/ber.length*100)+'%':'–',`murid berulang ada pelan intervensi (${pel}/${ber.length})`]];
  if(last3!==null&&first3)kp.splice(1,0,[(last3<first3?'−':'+')+Math.abs(Math.round((last3-first3)/first3*100))+'%','purata 3 bulan terkini berbanding Jan–Mac']);
  $('#kpis').innerHTML=kp.map(([b,s])=>`<div class="kpi"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
  const mx=Math.max(1,...pm.map(a=>a.length));
  $('#chart').innerHTML=pm.map(a=>{const c={R:0,S:0,B:0};a.forEach(x=>c[x.kat]++);return`<div class="col">${['R','S','B'].map(z=>`<i class="k-${z}" style="height:${c[z]/mx*92}%"></i>`).join('')}<em style="bottom:${a.length/mx*92}%">${a.length||''}</em></div>`}).join('');
  $('#mlab').innerHTML=BL3.map((b,i)=>`<span class="${i===cm?'cur':''}">${b}</span>`).join('');
  const tt=tally(k,x=>TEMA[x.tema]).slice(0,7);bars($('#b-tema'),tt,tt[0]?.[1]);
  const tl=tally(k,x=>x.lokasi||'Tidak dinyatakan').slice(0,6);bars($('#b-lok'),tl,tl[0]?.[1]);
  const tw=tally(k,x=>x.waktu||'Tidak dinyatakan').slice(0,5);bars($('#b-wkt'),tw,tw[0]?.[1]);
  const tg=tally(k,x=>'Tingkatan '+(d.M.get(x.murid)?.ting||'?')).sort();bars($('#b-ting'),tg,Math.max(0,...tg.map(x=>x[1])));
  const rs=ris.sort((a,b)=>b.t-a.t||a.mata-b.mata).slice(0,8);
  $('#risiko').innerHTML=rs.length?rs.map(m=>`<li><span><a href="#murid" data-m="${esc(m.id)}">${esc(m.nama)}</a><br><span class="mute">${esc(m.kelas)}, ${m.kes.length} kes, ${m.mata} mata${(m.pelan||'').trim()?'':' · <span class="warn">tiada pelan</span>'}</span></span>${chipT(m.t)}</li>`).join(''):'<li class="mute">Tiada murid berisiko. Teruskan pengukuhan positif.</li>';
  const lim=iso(new Date(TODAY.getTime()-3*864e5)),tg2=k.filter(x=>x.status==='Baru').sort((a,b)=>'BSR'.indexOf(a.kat)-'BSR'.indexOf(b.kat)||a.tarikh.localeCompare(b.tarikh)).slice(0,8);
  $('#tertunggak').innerHTML=tg2.length?tg2.map(x=>`<li><span>${esc(x.nama)} <span class="mute">(${esc(x.kelas)})</span><br><span class="mute">${esc(x.nk)}, ${fmtD(x.tarikh)}${x.tarikh<lim?' · <span class="warn">lebih 3 hari</span>':''}</span></span>${chipK(x.kat)}</li>`).join(''):'<li class="ok">Semua kes telah disusuli.</li>';
  const ti=TODAY.getFullYear()>=2027?TODAY.getMonth():0,T=TAKWIM[ti],rel=T[4].length?k.filter(x=>T[4].includes(x.tema)).length:null;
  $('#fokus').innerHTML=`<p class="mute">${TODAY.getFullYear()>=2027?BLN[ti]+' 2027':'Takwim bermula Januari 2027'}</p><p style="font-size:20px;font-weight:800;line-height:1.2;margin:4px 0 8px">${esc(T[0])}</p><p>${esc(T[1])}</p><p class="mute" style="margin-top:8px">Penyelaras: ${esc(T[2])}</p>${rel!==null?`<p style="margin-top:8px"><b>${rel}</b> kes berkaitan fokus ini dalam sesi ${esc(yr)}.</p>`:''}<p style="margin-top:8px"><a href="#takwim">Lihat takwim penuh</a></p>`;
}

function fillSelects(d){
  if(['rekod','kehadiran'].includes(view))$('#dl-murid').innerHTML=d.murid.slice().sort((a,b)=>a.nama.localeCompare(b.nama)).map(m=>`<option value="${esc(m.nama+' — '+m.kelas)}"></option>`).join('');
  if(!$('#k-kod').options.length){
    $('#k-kod').innerHTML='<option value="">Pilih kesalahan</option>'+['R','S','B'].map(c=>`<optgroup label="Kesalahan ${KAT[c]}">${OF.filter(o=>o[1]===c).map(o=>`<option value="${o[0]}">${esc(o[2])}</option>`).join('')}</optgroup>`).join('');
    $('#k-lokasi').innerHTML=LOKASI.map(x=>`<option>${esc(x)}</option>`).join('');
    $('#k-waktu').innerHTML=WAKTU.map(x=>`<option>${esc(x)}</option>`).join('');
    $('#k-tarikh').value=iso(TODAY);$('#k-pelapor').value=namaSaya();
  }
  const kl=[...new Set(d.murid.map(m=>m.kelas))].sort(),cur=$('#f-kelas').value;
  $('#f-kelas').innerHTML='<option value="">Semua kelas</option>'+kl.map(k=>`<option ${k===cur?'selected':''}>${esc(k)}</option>`).join('');
}
const findM=(d,txt)=>{txt=(txt||'').trim();if(!txt)return null;const a=d.murid.find(m=>m.nama+' — '+m.kelas===txt);if(a)return a;const l=txt.toLowerCase();const c=d.murid.filter(m=>m.nama.toLowerCase().includes(l));return c.length===1?c[0]:null};

function drawKesan(d){
  const m=findM(d,$('#k-murid').value),p=m&&preview(d,m.id,$('#k-kod').value,$('#k-tarikh').value);
  if(!p){$('#kesan').innerHTML=`<h3>Kesan rekod ini</h3><p class="mute">Pilih murid dan kesalahan. Sistem akan menunjukkan kategori sebenar selepas mengambil kira kesalahan berulang, mata yang ditolak, tahap baharu murid dan tindakan yang patut diambil.</p>${m?'':($('#k-murid').value?'<p class="warn">Murid tidak dijumpai. Tambah murid di tab Murid &amp; mata.</p>':'')}`;return}
  const auto=cadangTindakan(p.kat,p.ke,p.o.t),ti=$('#k-tindakan');if(!ti.dataset.touched)ti.value=auto;
  $('#kesan').innerHTML=`<h3>Kesan rekod ini</h3><p style="margin-top:8px"><b>${esc(p.m.nama)}</b> <span class="mute">${esc(p.m.kelas)}</span></p>
  <p style="margin:10px 0">${chipK(p.o.k)} ${p.kat!==p.o.k?'→ '+chipK(p.kat):''} <span class="mute">${ref(OFM[$('#k-kod').value]?$('#k-kod').value:'R0')}</span></p>
  ${p.naik?`<p class="naik">${esc(p.naik)}</p>`:p.o.k==='R'?`<p class="mute">Kesalahan ringan ke-${p.ke} sesi ini${p.ke===3?' (kali seterusnya dikira Sederhana)':''}.</p>`:''}
  <div style="display:flex;gap:18px;align-items:end;flex-wrap:wrap;margin-top:12px"><div><span class="mute">Mata sahsiah</span><div class="big">${p.m.mata} → ${p.mata}</div></div><div>${chipT(p.m.t)} ${p.t!==p.m.t?'→ '+chipT(p.t):''}</div></div>
  <div class="meter"><i class="t-${p.t}" style="width:${p.mata}%"></i></div>
  <p style="margin-top:10px"><b>Tindakan cadangan:</b> ${esc(p.tind)}.</p>
  <p class="mute" style="margin-top:6px">Tahap murid: ${esc(TINDAK[p.t])}</p>
  <p class="mute" style="margin-top:6px">Rekod sesi ini: ${p.m.n.R} ringan, ${p.m.n.S} sederhana, ${p.m.n.B} berat.</p>`;
}
function drawKes(d){
  const q=$('#q-kes').value.toLowerCase(),fk=$('#f-kat').value,fs=$('#f-stat').value;
  const r=d.kes.filter(k=>(!fk||k.kat===fk)&&(!fs||k.status===fs)&&(!q||(k.nama+' '+k.kelas+' '+k.nk+' '+(k.lokasi||'')).toLowerCase().includes(q))).reverse();
  $('#t-kes').innerHTML=r.length?r.slice(0,60).map(k=>`<li><div class="atas"><span><b>${esc(k.nama)}</b><br><span class="mute">${esc(k.kelas)} · ${fmtD(k.tarikh)}</span></span>${chipK(k.kat)}</div>
    <div>${esc(k.nk)} <span class="mute">−${k.mata} mata</span>${k.naik?`<br><span class="naik" style="font-size:14px">${esc(k.naik)}</span>`:''}</div>
    <div class="mute">${esc([k.lokasi,k.waktu,k.pelapor].filter(Boolean).join(' · '))}${k.penjaga?' · penjaga dimaklumkan':''}${k.tindakan?`<br>Tindakan: ${esc(k.tindakan)}`:''}</div>
    <div class="bawah"><select data-st="${esc(k.id)}" aria-label="Status kes ${esc(k.nama)}">${['Baru','Dalam tindakan','Selesai'].map(s=>`<option ${s===k.status?'selected':''}>${s}</option>`).join('')}</select><button class="g" data-ed="${esc(k.id)}">Sunting</button></div></li>`).join('')+(r.length>60?`<li class="mute">Menunjukkan 60 kes terkini daripada ${r.length}. Guna carian untuk mencari kes lama.</li>`:''):'<li class="mute">Tiada kes sepadan.</li>';
}
function drawMurid(d){
  const q=$('#q-m').value.toLowerCase(),fk=$('#f-kelas').value,ft=$('#f-tahap').value;
  const r=d.murid.filter(m=>(!fk||m.kelas===fk)&&(ft===''||m.t===+ft)&&(!q||m.nama.toLowerCase().includes(q))).sort((a,b)=>b.t-a.t||a.mata-b.mata||a.nama.localeCompare(b.nama));
  $('#t-murid').innerHTML=r.length?r.slice(0,80).map(m=>`<li><button type="button" class="r" data-m="${esc(m.id)}"><span><b>${esc(m.nama)}</b><br><span class="mute">${esc(m.kelas)} · ${m.kes.length?m.kes.length+' kes':'tiada kes'}${m.mer?` · +${m.mer} merit`:''}</span></span><span><span class="mata">${m.mata}</span>${chipT(m.t)}</span></button></li>`).join('')+(r.length>80?`<li class="mute" style="padding:12px 0">Menunjukkan 80 daripada ${r.length} murid. Pilih kelas atau taip nama.</li>`:''):`<li class="empty">${d.murid.length?'Tiada murid sepadan.':'Belum ada murid. Admin boleh menampal senarai murid di bawah.'}</li>`;
}
function drawProfil(d){
  const m=openM&&d.M.get(openM);if(!m){$('#ov').classList.remove('on');return}
  const h=V().hadir.find(x=>x.id===m.id);
  $('#profil').innerHTML=`<div style="display:flex;justify-content:space-between;gap:12px;align-items:start"><div><h2 id="p-nama">${esc(m.nama)}</h2><p class="mute">${esc(m.kelas)}${m.daftar?' · No. daftar '+esc(m.daftar):''}${m.penjaga?' · Penjaga: '+esc(m.penjaga):''}${m.tel?' ('+esc(m.tel)+')':''}</p></div><button class="g" id="p-tutup">Tutup</button></div>
  <div style="display:flex;gap:22px;flex-wrap:wrap;align-items:end;margin:16px 0 4px"><div><span class="mute">Mata sahsiah ${esc(yr)}</span><div class="big">${m.mata}</div></div><div>${chipT(m.t)} <b>${TAHAPD[m.t]}</b><br><span class="mute">−${m.dem} demerit, +${m.mer} merit</span></div></div>
  <div class="meter"><i class="t-${m.t}" style="width:${m.mata}%"></i></div>
  <p><b>Tindakan pada tahap ini:</b> ${esc(TINDAK[m.t])}</p>
  ${h?`<p class="mute">Kehadiran: ${+h.bt||0} hari berturut-turut, ${+h.tb||0} hari tidak berturut-turut.</p>`:''}
  <h3 style="margin-top:18px">Pelan intervensi individu</h3><textarea id="p-pelan" placeholder="Matlamat, tindakan, guru bertanggungjawab, tarikh semakan">${esc(m.pelan||'')}</textarea><div class="acts"><button class="sm" id="p-spelan">Simpan pelan</button></div>
  <h3 style="margin-top:18px">Rekod kes (${m.kes.length})</h3><ul class="list">${m.kes.length?m.kes.slice().reverse().map(k=>`<li><span>${fmtD(k.tarikh)}: ${esc(k.nk)}<br><span class="mute">${k.tindakan?esc(k.tindakan)+' · ':''}${esc(k.status)}</span>${k.naik?`<br><span class="naik" style="font-size:13px">${esc(k.naik)}</span>`:''}</span>${chipK(k.kat)}</li>`).join(''):'<li class="mute">Tiada kes.</li>'}</ul>
  <h3 style="margin-top:18px">Merit / amalan baik</h3><ul class="list">${m.merit.map(x=>`<li><span>${fmtD(x.tarikh)}: ${esc(x.jenis)}${x.catatan?' <span class="mute">('+esc(x.catatan)+')</span>':''}</span><b class="ok">+${+x.mata||0}</b></li>`).join('')||'<li class="mute">Tiada merit.</li>'}</ul>
  <form class="f" id="fmerit" style="margin-top:10px"><div><label for="mr-j">Amalan baik</label><select id="mr-j">${MERIT.map((x,i)=>`<option value="${i}">${esc(x[0])}</option>`).join('')}</select></div><div><label for="mr-m">Mata</label><input id="mr-m" type="number" min="1" max="30" value="${MERIT[0][1]}"></div><div class="w"><label for="mr-c">Catatan</label><input id="mr-c"></div><div class="w"><button type="submit" class="sm">Tambah merit</button></div></form>
  <details style="margin-top:16px"><summary>Sunting atau padam murid</summary><form class="f" id="fedm" style="margin-top:10px"><div class="w"><label for="e-nama">Nama</label><input id="e-nama" value="${esc(m.nama)}"></div><div><label for="e-kelas">Kelas</label><input id="e-kelas" value="${esc(m.kelas)}"></div><div><label for="e-daftar">No. daftar</label><input id="e-daftar" value="${esc(m.daftar||'')}"></div><div><label for="e-penjaga">Penjaga</label><input id="e-penjaga" value="${esc(m.penjaga||'')}"></div><div><label for="e-tel">Telefon</label><input id="e-tel" value="${esc(m.tel||'')}"></div><div class="w acts"><button type="submit" class="sm">Simpan</button><button type="button" class="d sm admin" id="e-del">Padam murid</button></div></form></details>`;
  $('#ov').classList.add('on');
}
function drawHadir(d){
  const rows=V().hadir.map(h=>({h,m:d.M.get(h.id),s:surat(h)})).filter(x=>x.m).sort((a,b)=>(b.s.due?1:0)-(a.s.due?1:0)||b.s.lvl-a.s.lvl);
  $('#t-hadir').innerHTML=`<thead><tr><th>Murid</th><th class="n">Berturut</th><th class="n">Tidak berturut</th><th>Surat dihantar</th><th>Perlu dibuat</th></tr></thead><tbody>${rows.length?rows.map(({h,m,s})=>`<tr><td><b>${esc(m.nama)}</b><br><span class="mute">${esc(m.kelas)}</span></td><td class="n">${+h.bt||0}</td><td class="n">${+h.tb||0}</td><td>${s.K.map((k,i)=>s.s[k]?`<div>${s.N[i]}: ${fmtD(s.s[k])}</div>`:'').join('')||'<span class="mute">Tiada</span>'}</td><td>${s.due?`<span class="warn">${s.due.n}</span><br><button class="sm" data-sur="${esc(h.id)}" data-k="${s.due.k}">Tanda dihantar hari ini</button>`:s.lvl>=0?'<span class="ok">Terkini</span>':'<span class="mute">Belum mencapai had</span>'}</td></tr>`).join(''):'<tr><td colspan="5"><div class="empty">Belum ada rekod ketidakhadiran.</div></td></tr>'}</tbody>`;
  const dd=TODAY.getDate(),last=new Date(TODAY.getFullYear(),TODAY.getMonth(),dd>=15?15:1),prev=dd>=15?new Date(TODAY.getFullYear(),TODAY.getMonth(),1):new Date(TODAY.getFullYear(),TODAY.getMonth()-1,15),next=dd>=15?new Date(TODAY.getFullYear(),TODAY.getMonth()+1,1):new Date(TODAY.getFullYear(),TODAY.getMonth(),15);
  const LW=['R15','R16','R23'],lw=d.kes.filter(k=>LW.includes(k.kod)),per=lw.filter(k=>k.tarikh>=iso(prev)),t=tally(per,k=>k.murid).map(([id,n])=>[d.M.get(id),n,lw.filter(k=>k.murid===id).length]).filter(x=>x[0]);
  $('#al-title').textContent='Semakan Anti Lewat '+fmtD(iso(last));
  $('#antilewat').innerHTML=`<p class="mute">Kes lewat sejak ${fmtD(iso(prev))}. Semakan seterusnya ${fmtD(iso(next))} (atau hari persekolahan terdekat).</p><ul class="list">${t.length?t.map(([m,n,tot])=>`<li><span>${esc(m.nama)} <span class="mute">${esc(m.kelas)}</span><br><span class="mute">${tot} kali sesi ini · ${tot>=5?'kaunseling + hubungi penjaga':tot>=3?'maklum guru tingkatan + hubungi penjaga':'teguran'}</span></span><b>${n}</b></li>`).join(''):'<li class="ok">Tiada kes lewat dalam tempoh ini.</li>'}</ul>`;
}
function drawTakwim(d){
  $('#berulang').innerHTML=BERULANG.map(([a,b])=>`<li><span><b>${a}</b><br><span class="mute">${b}</span></span></li>`).join('');
  const ti=TODAY.getFullYear()===2027?TODAY.getMonth():-1;
  $('#bulan').innerHTML=TAKWIM.map((T,i)=>{const s=V().takwim.find(x=>x.id==='m'+(i+1))||{},rel=T[4].length?d.kes.filter(k=>T[4].includes(k.tema)).length:null;
    return`<div class="month ${i===ti?'cur':''}"><div><div class="mn">${BLN[i]}</div><select data-tk="${i+1}" aria-label="Status ${BLN[i]}" style="margin-top:8px">${['Belum','Sedang','Selesai'].map(x=>`<option ${x===(s.status||'Belum')?'selected':''}>${x}</option>`).join('')}</select></div>
    <div><h3>${esc(T[0])}</h3><p>${esc(T[1])}</p><p class="mute">Penyelaras: ${esc(T[2])}</p>${rel!==null?`<p class="mute">Data berkaitan sesi ${esc(yr)}: <b>${rel}</b> kes (${T[4].map(t=>TEMA[t]).join(', ')}).</p>`:''}</div>
    <div><label for="tk-e${i}">Evidens (${esc(T[3])})</label><textarea id="tk-e${i}" data-te="${i+1}" rows="3" placeholder="Cth: minit mesyuarat, pautan folder foto">${esc(s.evidens||'')}</textarea></div></div>`}).join('');
}
function laporan(d,ym){
  const [y,mm]=ym.split('-').map(Number),pre=mm===1?(y-1)+'-12':y+'-'+String(mm-1).padStart(2,'0');
  const all=deriveYear(String(y)),k=all.kes.filter(x=>x.tarikh.startsWith(ym)),kp=(mm===1?deriveYear(String(y-1)):all).kes.filter(x=>x.tarikh.startsWith(pre));
  const c={R:0,S:0,B:0};k.forEach(x=>c[x.kat]++);const ch=kp.length?Math.round((k.length-kp.length)/kp.length*100):null;
  const mu=tally(k,x=>x.murid),ul=mu.filter(x=>x[1]>=2).length,tm=tally(k,x=>x.tema).slice(0,3),lk=tally(k,x=>x.lokasi||'-').slice(0,3),wk=tally(k,x=>x.waktu||'-').slice(0,2);
  const sus=k.filter(x=>x.status!=='Baru').length,ris=all.murid.filter(m=>m.t>=2),pel=ris.filter(m=>(m.pelan||'').trim()).length;
  const due=V().hadir.map(surat).filter(s=>s.due),mer=V().merit.filter(x=>(x.tarikh||'').startsWith(ym)).length,T=TAKWIM[mm-1];
  return`LAPORAN RINGKAS UNIT DISIPLIN: ${BLN[mm-1].toUpperCase()} ${y}
SMK Arshad, Kota Belud (SULIT)

1. Jumlah kes: ${k.length} (Ringan ${c.R}, Sederhana ${c.S}, Berat ${c.B})${ch===null?'':`; ${ch<=0?'turun':'naik'} ${Math.abs(ch)}% berbanding ${BLN[(mm+10)%12]} (${kp.length} kes)`}.
2. Murid terlibat: ${mu.length} orang; berulang (2 kes atau lebih bulan ini): ${ul} orang.
3. Jenis salah laku utama: ${tm.map(([t,n])=>TEMA[t]+' ('+n+')').join(', ')||'tiada'}.
4. Lokasi panas: ${lk.map(([l,n])=>l+' ('+n+')').join(', ')||'tiada'}. Waktu kritikal: ${wk.map(([l,n])=>l+' ('+n+')').join(', ')||'tiada'}.
5. Status tindakan: ${sus}/${k.length} kes disusuli (${k.length?Math.round(sus/k.length*100):100}%; sasaran KPI 100%).
6. Murid berisiko (Oren/Merah) sesi ${y}: ${ris.length} orang; mempunyai pelan intervensi: ${pel}/${ris.length}.
7. Kehadiran: ${due.length} surat amaran tidak hadir perlu dihantar${due.length?' ('+Object.entries(due.reduce((o,s)=>(o[s.due.n]=(o[s.due.n]||0)+1,o),{})).map(([n,v])=>n+' '+v).join(', ')+')':''}.
8. Penghargaan amalan baik direkod: ${mer}.
9. Fokus takwim ${BLN[mm-1]}: ${T[0]}.
10. Cadangan tindakan:
${(tm.length?tm:[['lain',0]]).map(([t])=>'   - '+CADANG[t]).join('\n')}${c.B?'\n   - Pastikan semua kes Berat dibawa ke Lembaga Disiplin dan dokumentasi lengkap.':''}

Disediakan oleh: Penyelaras Unit Disiplin
Disemak: Penolong Kanan HEM`;
}
function deriveYear(y){const o=yr;yr=y;const r=derive();yr=o;return r}
function drawPanduan(){
  $('#tangga').innerHTML=TAHAP.map((t,i)=>`<li><span>${chipT(i)} <b>${TAHAPD[i]}</b><br><span class="mute">${esc(TINDAK[i])}</span></span></li>`).join('');
  if(!$('#senarai').innerHTML)$('#senarai').innerHTML=['R','S','B'].map(c=>`<details ${c==='B'?'':''}><summary>Kesalahan ${KAT[c]} (${OF.filter(o=>o[1]===c).length}${c!=='R'?' + peningkatan automatik':''})</summary><ol class="ofs">${OF.filter(o=>o[1]===c).map(o=>`<li value="${o[0].slice(1)}">${esc(o[2])} <span class="mute">· ${TEMA[o[3]]}</span></li>`).join('')}</ol></details>`).join('');
  const st=tet();if(document.activeElement?.closest('#fset'))return;['R','S','B'].forEach(k=>$('#s-'+k).value=st.mata[k]);st.had.forEach((v,i)=>$('#s-h'+i).value=v);
}
function guessW(){const h=new Date(),x=h.getHours()+h.getMinutes()/60,dw=h.getDay();if(dw===0||dw===6||x>=18)return'Luar waktu sekolah';if(x<6.84)return'Sebelum sekolah';if(dw===1&&x<7.6)return'Perhimpunan';return'Waktu P&P'}
function drawPantas(d){
  if(!$('#qp-lain').options.length){$('#qp-lain').innerHTML='<option value="">Pilih jika tiada di atas</option>'+['R','S','B'].map(c=>`<optgroup label="${KAT[c]}">${OF.filter(o=>o[1]===c).map(o=>`<option value="${o[0]}">${esc(o[2])}</option>`).join('')}</optgroup>`).join('');$('#qp-pelapor').value=namaSaya()}
  const q=$('#qp-cari').value.trim().toLowerCase(),sel=qp.m&&d.M.get(qp.m);
  if(sel&&!q)$('#qp-murid').innerHTML=`<div class="qsel"><span><b>${esc(sel.nama)}</b><br><span class="mute">${esc(sel.kelas)}${guru()?` · ${sel.mata} mata · ${sel.kes.length} kes`:''}</span></span><span>${guru()?chipT(sel.t):''} <button type="button" class="g sm" data-qm="">Tukar</button></span></div>`;
  else{const lim=iso(new Date(TODAY.getTime()-14*864e5));let r,ttl='';
    if(q)r=d.murid.filter(m=>(m.nama+' '+m.kelas).toLowerCase().includes(q)).slice(0,8);
    else if(!guru())r=[];else{r=d.murid.filter(m=>m.kes.some(k=>k.tarikh>=lim)).sort((a,b)=>b.t-a.t).slice(0,6);ttl=r.length?'<p class="mute" style="margin-top:8px">Murid dengan kes dalam 14 hari lepas:</p>':''}
    $('#qp-murid').innerHTML=ttl+(r.length?`<div class="qgrid">${r.map(m=>`<button type="button" class="qb" data-qm="${esc(m.id)}">${esc(m.nama)}<small>${esc(m.kelas)}${guru()?` · ${TAHAP[m.t]} · ${m.mata} mata`:''}</small></button>`).join('')}</div>`:q?'<p class="warn" style="margin-top:8px">Tiada murid sepadan.</p>':d.murid.length?'':`<p class="mute" style="margin-top:8px">Belum ada senarai murid. ${peranan()==='admin'?'<a href="#murid">Tampal senarai murid</a> dahulu.':'Minta admin memasukkannya dahulu.'}</p>`)}
  $('#qp-kes').innerHTML=QK.map(c=>`<button type="button" class="qb" data-qk="${c}" aria-pressed="${qp.k===c}">${esc(OFM[c].n)}<small>${KAT[OFM[c].k]}</small></button>`).join('');
  $('#qp-lain').value=qp.k&&!QK.includes(qp.k)?qp.k:'';
  $('#qp-lok').innerHTML=LOKASI.map(l=>`<button type="button" class="qb" data-ql="${esc(l)}" aria-pressed="${qp.l===l}">${esc(l)}</button>`).join('');
  $('#qp-wkt').innerHTML=WAKTU.map(w=>`<button type="button" class="qb" data-qw="${esc(w)}" aria-pressed="${qp.w===w}">${esc(w)}</button>`).join('');
  const p=sel&&qp.k&&preview(d,sel.id,qp.k,iso(TODAY));
  $('#qp-ring').innerHTML=p?`<b>${esc(sel.nama)}</b>: ${chipK(p.kat)} −${d.st.mata[p.kat]} mata, ${p.m.mata} → <b>${p.mata}</b> ${chipT(p.t)}${p.naik?`<br><span class="naik" style="font-size:14px">${esc(p.naik)}</span>`:''}<br><span class="mute">${esc(p.tind)}</span>`:`<span class="mute">${sel?'Pilih kesalahan.':'Pilih murid dahulu.'}</span>`;
  $('#qp-simpan').disabled=!p;
  const L=qp.last&&V().kes.find(k=>k.id===qp.last);
  $('#qp-akhir').innerHTML=L?`<div class="qsel" style="border-color:var(--t0)"><span><span class="ok">Disimpan:</span> ${esc(d.M.get(L.murid)?.nama||'')}, ${esc(OFM[L.kod]?.n||'')}</span><button type="button" class="d sm" id="qp-undo">Batal rekod ini</button></div>`:'';
}
function draw(){
  segarTarikh();const d=derive();
  $('#demo').innerHTML=demo?`<div class="demo"><span><b>Data contoh.</b> Nama rekaan, tiada perubahan disimpan.</span><button class="sm" id="d-off">Keluar</button></div>`:'';
  if(view==='papan')drawPapan(d);
  if(view==='pantas')drawPantas(d);
  if(view==='rekod'||view==='murid'||view==='kehadiran')fillSelects(d);
  if(view==='rekod'){drawKesan(d);drawKes(d)}
  if(view==='murid')drawMurid(d);
  if(view==='kehadiran')drawHadir(d);
  if(view==='takwim'&&!document.activeElement?.closest('#bulan textarea'))drawTakwim(d);
  if(view==='panduan')drawPanduan();
  if(view==='laporan'){if(!$('#lp-bulan').value)$('#lp-bulan').value=yr+'-'+String(yr==TODAY.getFullYear()?TODAY.getMonth()+1:12).padStart(2,'0');$('#lp').textContent=laporan(d,$('#lp-bulan').value)}
  const ae=document.activeElement;if(openM&&!(ae&&ae.matches('textarea,input,select')&&ae.closest('#profil')))drawProfil(d);
}
// App boleh terbuka berhari-hari di telefon: pastikan "hari ini" sentiasa betul.
function segarTarikh(){const k=new Date();if(iso(k)===iso(TODAY)){TODAY=k;return}
  if(!editKes&&$('#k-tarikh').value===iso(TODAY))$('#k-tarikh').value=iso(k);
  if(yr===String(TODAY.getFullYear())&&!demo)yr=String(k.getFullYear());TODAY=k}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(demo||sambungan())&&iso(new Date())!==iso(TODAY)){qp.w=null;route()}});

/* ---------- data contoh ---------- */
function makeDemo(){
  let s=20271;const rnd=()=>(s=s*16807%2147483647)/2147483647,pick=a=>a[Math.floor(rnd()*a.length)];
  const LM=['Ahmad Faiz','Mohd Hafiz','Aidil','Jefri','Amirul','Shahrul','Danial','Irwan','Syafiq','Rizal'],PM=['Nur Aisyah','Siti Hajar','Nurul Izzah','Farah','Amira','Hanis','Dayang Nadia','Fatin'],BP=['Sulaiman','Jumadil','Masdin','Sahari','Ismail','Abd Rahman','Jaafar','Lamsah'],NM=['Kelvin Ginsos','Jonathan Majimbun','Adrian Gunsalam','Grace Lajinga','Clarissa Mojinun','Rosalind Gimbang','Marcus Ladsou','Mira Sinsoh'];
  const kls=[];for(let t=1;t<=5;t++)for(const n of['Amanah','Bestari','Cekal'])kls.push(t+' '+n);
  const murid=[];kls.forEach(k=>{for(let i=0;i<4;i++){const r=rnd(),nama=r<.15?pick(NM):r<.58?pick(LM)+' bin '+pick(BP):pick(PM)+' binti '+pick(BP);if(!murid.some(m=>m.nama===nama))murid.push({id:'d'+murid.length,nama,kelas:k,penjaga:'',tel:''})}});
  const hot=murid.filter(()=>rnd()<.22),per=[14,12,13,11,12,9,10,8,9,7,6],kes=[];
  const RW=['R15','R15','R15','R13','R13','R14','R14','R23','R23','R37','R37','R20','R5','R30','R21','R17','R27','R29','R10','R24'],SW=['S3','S4','S5','S8','S7'],BW=['B4','B4','B5','B7','B10','B21'];
  const LOK={hadir:'Pintu masuk / pagar',tampil:'Dewan / tapak perhimpunan',belajar:'Bilik darjah',elektronik:'Bilik darjah',harta:'Bilik darjah',kawasan:'Blok terpencil',hormat:'Koridor',buli:'Tandas',bahan:'Tandas',jujur:'Bilik darjah'};
  per.forEach((n,mi)=>{for(let i=0;i<n;i++){const r=rnd(),kod=r<.78?pick(RW):r<.94?pick(SW):pick(BW),o=OFM[kod];let dt=new Date(2026,mi,1+Math.floor(rnd()*26));if(dt.getDay()===0)dt.setDate(dt.getDate()+1);if(dt.getDay()===6)dt.setDate(dt.getDate()-1);
    const ds=iso(dt),age=(TODAY-dt)/864e5,m=rnd()<.4?pick(hot):pick(murid);
    kes.push({id:'k'+kes.length,murid:m.id,kod,tarikh:ds,masa:'',dibuat:ds+String(i).padStart(2,'0'),waktu:o.t==='hadir'?(kod==='R15'?'Sebelum sekolah':'Pertukaran waktu'):rnd()<.5?'Waktu P&P':pick(WAKTU.slice(1,6)),lokasi:rnd()<.7?(LOK[o.t]||pick(LOKASI)):pick(LOKASI.slice(0,12)),pelapor:pick(['Cikgu Rosmah','Cikgu Azlan','Pengawas','Guru bertugas','Cikgu Juliana']),tindakan:'',status:age>21?'Selesai':age>6?pick(['Selesai','Dalam tindakan']):pick(['Baru','Dalam tindakan','Baru']),penjaga:o.k!=='R'||rnd()<.2,catatan:''})}});
  const merit=[];for(let i=0;i<28;i++){const j=Math.floor(rnd()*6);merit.push({id:'g'+i,murid:pick(rnd()<.4?hot:murid).id,tarikh:iso(new Date(2026,Math.floor(rnd()*11),2+Math.floor(rnd()*24))),jenis:MERIT[j][0],mata:MERIT[j][1],catatan:''})}
  hot.slice(0,4).forEach(m=>m.pelan='Sesi kaunseling dua minggu sekali; laporan kehadiran mingguan kepada penjaga; semakan pada akhir bulan.');
  const hadir=[[hot[0],2,11,{a1:'2026-10-06'}],[hot[1],4,6,{}],[hot[2],0,23,{a1:'2026-08-12',a2:'2026-10-02'}],[murid[7],11,4,{a1:'2026-11-16'}],[murid[20],0,9,{}]].filter(x=>x[0]).map(([m,bt,tb,surat])=>({id:m.id,bt,tb,surat}));
  return{murid,kes,merit,hadir,takwim:[],tetapan:[]};
}

/* ---------- acara ---------- */
const TAJUK={papan:'Disiplin',pantas:'Rekod pantas',rekod:'Kes',murid:'Murid dan mata',kehadiran:'Kehadiran dan lewat',takwim:'Takwim 2027',laporan:'Laporan bulanan',panduan:'Peraturan dan mata',lagi:'Lagi',pengguna:'Pengguna',akaun:'Akaun dan sambungan',sertai:'Disiplin'};
const UTAMA=['papan','pantas','rekod','murid'];
let view='sertai';
function route(){
  const kod=bacaKod(location.hash);if(kod){terimaKod(kod);return}
  if(!demo&&!sambungan()){view='sertai'}
  else{let h=location.hash.slice(1);if(!TAJUK[h]||h==='sertai')h=guru()?'papan':'pantas';if(!guru()&&!['pantas','lagi','akaun'].includes(h))h='pantas';if(h==='pengguna'&&peranan()!=='admin')h='lagi';view=h}
  $$('.view').forEach(e=>e.classList.toggle('on',e.id==='v-'+view));
  $$('#nav a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+(UTAMA.includes(view)?view:'lagi')));
  document.body.classList.toggle('tanpa-menu',view==='sertai');
  $('#tajuk').textContent=TAJUK[view];
  if(view==='pantas'&&!qp.w)qp.w=guessW();
  if(view==='lagi')paparLagi();if(view==='akaun')paparAkaun();if(view==='pengguna')paparPengguna();if(view==='sertai')paparSertai();
  if(view!=='sertai')render();paparStatus();
}
function tetapPeranan(){const s=sambungan(),p=demo?'guru':s?.saya.peranan||'';document.documentElement.className=p?'role-'+p:'';$('#siapa').textContent=s&&!demo?`${s.saya.nama} · SMK Arshad`:'SMK Arshad, Kota Belud'}
addEventListener('hashchange',()=>{openM=null;$('#ov').classList.remove('on');scrollTo(0,0);route()});
document.addEventListener('click',e=>{
  const t=e.target;
  if(t.id==='d-off'){demo=false;D=null;yr=String(new Date().getFullYear());tetapPeranan();history.replaceState(null,'',location.pathname);route();return}
  const qb=t.closest('[data-qm],[data-qk],[data-ql],[data-qw]');
  if(qb){const ds=qb.dataset;if('qm' in ds){qp.m=ds.qm||null;$('#qp-cari').value='';if(!ds.qm)$('#qp-cari').focus()}if(ds.qk){qp.k=ds.qk;const tm=OFM[ds.qk].t;if(!qp.l&&QL[tm])qp.l=QL[tm]}if(ds.ql)qp.l=ds.ql;if(ds.qw)qp.w=ds.qw;render();return}
  if(t.id==='qp-simpan'&&qp.m&&qp.k){segarTarikh();const id=uid();const tm=OFM[qp.k].t;
    const d=derive(),p=preview(d,qp.m,qp.k,iso(TODAY));
    if(!put('kes',{id,murid:qp.m,kod:qp.k,tarikh:iso(TODAY),masa:new Date().toTimeString().slice(0,5),waktu:qp.w||guessW(),lokasi:qp.l||QL[tm]||'Lain-lain',pelapor:$('#qp-pelapor').value.trim(),tindakan:p?p.tind:'',status:'Baru',penjaga:$('#qp-penjaga').checked,catatan:'',dibuat:new Date().toISOString()}))return;
    qp.last=id;qp.m=null;qp.k=null;qp.l=null;qp.w=guessW();$('#qp-penjaga').checked=false;render();scrollTo({top:0,behavior:'smooth'});return}
  if(t.id==='qp-undo'&&qp.last){del('kes/'+qp.last);qp.last=null;toast('Rekod dibatalkan');render();return}
  const dm=t.closest('[data-m]');if(dm&&!t.closest('#profil')){openM=dm.dataset.m;render();return}
  if(t.id==='p-tutup'||t.id==='ov'){openM=null;$('#ov').classList.remove('on');return}
  if(t.dataset.ed){const k=V().kes.find(x=>x.id===t.dataset.ed);if(!k)return;const m=V().murid.find(x=>x.id===k.murid);editKes=k.id;$('#k-murid').value=m?m.nama+' — '+m.kelas:'';$('#k-tarikh').value=k.tarikh;$('#k-waktu').value=k.waktu||WAKTU[0];$('#k-kod').value=k.kod;$('#k-lokasi').value=k.lokasi||LOKASI[0];$('#k-pelapor').value=k.pelapor||'';$('#k-tindakan').value=k.tindakan||'';$('#k-tindakan').dataset.touched=1;$('#k-status').value=k.status;$('#k-penjaga').checked=!!k.penjaga;$('#k-catatan').value=k.catatan||'';$('#k-catatan').disabled=!!k._sulit;$('#k-catatan').placeholder=k._sulit?'Ada catatan sulit oleh pelapor. Hanya pelapor dan admin boleh melihatnya.':'';$('#dkes').open=true;$('#k-simpan').textContent='Simpan perubahan';$('#k-batal').hidden=false;$('#fkes').scrollIntoView({behavior:'smooth'});render();return}
  if(t.id==='k-batal'){resetKes();return}
  if(t.dataset.sur){const h=V().hadir.find(x=>x.id===t.dataset.sur);if(h)put('hadir',{...h,surat:{...(h.surat||{}),[t.dataset.k]:iso(TODAY)}});return}
  if(t.id==='p-spelan'){const m=V().murid.find(x=>x.id===openM);if(m)put('murid',{...m,pelan:$('#p-pelan').value.trim()});return}
  if(t.id==='e-del'){if(t.dataset.sure){const id=openM;openM=null;$('#ov').classList.remove('on');del('murid/'+id,...V().kes.filter(k=>k.murid===id).map(k=>'kes/'+k.id),...V().merit.filter(k=>k.murid===id).map(k=>'merit/'+k.id),...V().hadir.filter(k=>k.id===id).map(k=>'hadir/'+k.id));toast('Murid dan rekodnya dipadam')}else{t.dataset.sure=1;t.textContent='Sahkan padam (termasuk semua kes)'}return}
  if(t.id==='lp-copy'||t.id==='csv-copy'){const d=derive();const txt=t.id==='lp-copy'?$('#lp').textContent:['Tarikh,Nama,Kelas,Kod,Kesalahan,Kategori asal,Kategori,Mata,Lokasi,Waktu,Pelapor,Tindakan,Status,Penjaga dimaklum'].concat(d.kes.map(k=>[k.tarikh,k.nama,k.kelas,k.kod,k.nk,KAT[k.asal],KAT[k.kat],k.mata,k.lokasi,k.waktu,k.pelapor,k.tindakan,k.status,k.penjaga?'Ya':'Tidak'].map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(','))).join('\n');
    navigator.clipboard?.writeText(txt).then(()=>toast('Disalin. Tampal dalam Word / Excel.'),()=>toast('Tidak dapat menyalin dalam paparan ini'));return}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&openM){openM=null;$('#ov').classList.remove('on')}if(e.key==='Enter'&&e.target.matches('tr[data-m]')){openM=e.target.dataset.m;render()}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='yr'){yr=t.value;render()}
  if(t.dataset.st){const k=V().kes.find(x=>x.id===t.dataset.st);if(k)put('kes',{...k,status:t.value})}
  if(t.dataset.tk){const id='m'+t.dataset.tk,s=V().takwim.find(x=>x.id===id)||{id};put('takwim',{...s,status:t.value})}
  if(t.dataset.te){const id='m'+t.dataset.te,s=V().takwim.find(x=>x.id===id)||{id};if((s.evidens||'')!==t.value)put('takwim',{...s,evidens:t.value})}
  if(t.id==='mr-j')$('#mr-m').value=MERIT[t.value][1];
  if(t.id==='lp-bulan')render();
  if(t.id==='qp-lain'&&t.value){qp.k=t.value;const tm=OFM[t.value].t;if(!qp.l&&QL[tm])qp.l=QL[tm];render()}
  if(['k-kod','k-murid','k-tarikh'].includes(t.id))render();
});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='k-tindakan')t.dataset.touched=1;if(['q-kes','f-kat','f-stat','q-m','f-kelas','f-tahap','k-murid','qp-cari'].includes(t.id))render()});
function resetKes(){editKes=null;$('#fkes').reset();$('#k-catatan').disabled=false;$('#k-catatan').placeholder='Butiran ringkas kejadian, saksi, bukti';$('#k-tarikh').value=iso(TODAY);$('#k-pelapor').value=namaSaya();delete $('#k-tindakan').dataset.touched;$('#k-simpan').textContent='Simpan kes';$('#k-batal').hidden=true;render()}
document.addEventListener('submit',e=>{e.preventDefault();document.activeElement?.blur();const f=e.target;if(borangApp(f))return;const d=derive();
  if(f.id==='fkes'){const m=findM(d,$('#k-murid').value);if(!m){toast('Pilih murid daripada senarai');return}if(!OFM[$('#k-kod').value]){toast('Pilih kesalahan');return}
    const old=editKes&&V().kes.find(x=>x.id===editKes);
    put('kes',{id:editKes||uid(),murid:m.id,kod:$('#k-kod').value,tarikh:$('#k-tarikh').value,masa:'',waktu:$('#k-waktu').value,lokasi:$('#k-lokasi').value,pelapor:$('#k-pelapor').value.trim(),tindakan:$('#k-tindakan').value.trim(),status:$('#k-status').value,penjaga:$('#k-penjaga').checked,catatan:$('#k-catatan').value.trim(),dibuat:old?.dibuat||new Date().toISOString()});resetKes()}
  if(f.id==='fmurid'){put('murid',{id:uid(),nama:$('#m-nama').value.trim(),kelas:$('#m-kelas').value.trim(),daftar:$('#m-daftar').value.trim(),penjaga:$('#m-penjaga').value.trim(),tel:$('#m-tel').value.trim()});f.reset()}
  if(f.id==='fimport'){
    const ada=new Set(V().murid.map(m=>(m.nama+'|'+m.kelas).toLowerCase())),L=[];
    $('#imp').value.split(/\n/).map(l=>l.split(/\t|,/).map(x=>x.trim())).filter(a=>a[0]&&a[1]).forEach(a=>{const k=(a[0]+'|'+a[1]).toLowerCase();if(ada.has(k))return;ada.add(k);L.push({id:uid(),nama:a[0],kelas:a[1],...(a[2]?{daftar:a[2]}:{}),...(a[3]?{penjaga:a[3]}:{}),...(a[4]?{tel:a[4]}:{})})});
    if(!L.length){toast('Tiada murid baharu. Setiap baris perlu Nama, Kelas.',5000);return}
    if(put('murid',...L)){$('#imp').value='';toast(L.length+' murid dimasukkan')}}
  if(f.id==='fhadir'){const m=findM(d,$('#h-murid').value);if(!m){toast('Pilih murid daripada senarai');return}const h=V().hadir.find(x=>x.id===m.id)||{id:m.id,surat:{}};put('hadir',{...h,bt:Math.max(0,+$('#h-bt').value||0),tb:Math.max(0,+$('#h-tb').value||0)});f.reset()}
  if(f.id==='fmerit'){const j=MERIT[$('#mr-j').value];put('merit',{id:uid(),murid:openM,tarikh:iso(TODAY),jenis:j[0],mata:Math.max(1,+$('#mr-m').value||j[1]),catatan:$('#mr-c').value.trim()})}
  if(f.id==='fedm'){const m=V().murid.find(x=>x.id===openM);if(m)put('murid',{...m,nama:$('#e-nama').value.trim()||m.nama,kelas:$('#e-kelas').value.trim()||m.kelas,daftar:$('#e-daftar').value.trim(),penjaga:$('#e-penjaga').value.trim(),tel:$('#e-tel').value.trim()})}
  if(f.id==='fset'){const had=[0,1,2].map(i=>+$('#s-h'+i).value).sort((a,b)=>b-a);put('tetapan',{id:'umum',mata:{R:+$('#s-R').value||0,S:+$('#s-S').value||0,B:+$('#s-B').value||0},had})}
});

/* ---------- Lagi, akaun dan pengguna ---------- */
const mulaDemo=()=>{demo=true;D=makeDemo();yr='2026';tetapPeranan();location.hash='#papan';route()};
const iPhone=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const dariIkon=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;
let pasangAndroid=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pasangAndroid=e;if(view==='lagi')paparLagi()});
async function salin(teks,ok){try{await navigator.clipboard.writeText(teks);toast(ok)}catch{toast('Tidak dapat menyalin. Tekan lama pada teks untuk menyalin.',5000)}}

function paparLagi(){
  const L=[['kehadiran','Kehadiran dan lewat','Surat amaran dan semakan Anti Lewat',1],['takwim','Takwim 2027','Tindakan dan evidens setiap bulan',1],['laporan','Laporan bulanan','Ringkasan untuk PK HEM, dan salin semua kes',1],['panduan','Peraturan dan mata','Senarai kesalahan dan tangga tindakan',1],['pengguna','Pengguna','Jemput guru dan pengawas, atau batalkan akses',2],['akaun','Akaun dan sambungan','Nama, peranan dan log keluar',0]];
  $('#lagi').innerHTML=`<ul class="baris sempit">${L.filter(x=>x[3]===0?!demo:x[3]===1?guru():peranan()==='admin').map(([h,a,b])=>`<li><a class="r" href="#${h}"><span><b>${a}</b><br><span class="mute">${b}</span></span><span aria-hidden="true">›</span></a></li>`).join('')}</ul>${dariIkon()||demo?'':`<div class="card sempit jarak"><h3>Letak ikon di skrin utama</h3>${pasangAndroid?'<button type="button" id="a-pasang" class="penuh">Pasang app</button>':iPhone?'<p>Buka <a href="#akaun">Akaun dan sambungan</a> untuk langkah pasang di iPhone.</p>':'<p>Android: buka menu Chrome (⋮), kemudian <b>Add to Home screen</b> atau <b>Install app</b>.</p>'}</div>`}`;
}
const LANGKAH_IPHONE=`<ol class="langkah"><li>Salin kod anda.<br><button type="button" id="a-salinkod" class="penuh">Salin kod saya</button></li><li>Dalam Safari, tekan butang <b>Share</b> (kotak dengan anak panah), kemudian <b>Add to Home Screen</b>.</li><li>Buka ikon <b>Disiplin</b>, tampal kod, kemudian tekan <b>Sertai</b>.</li></ol>`;
function paparAkaun(){
  const s=sambungan();if(!s)return;
  $('#akaun').innerHTML=`<div class="sempit"><h2 id="a-nama">${esc(s.saya.nama)}</h2><p class="mute">Peranan: ${esc(s.saya.peranan)}. ${s.saya.peranan==='pengawas'?'Anda boleh merekod kes, dan membatalkan rekod sendiri dalam 10 minit.':'Perubahan dihantar sendiri apabila ada internet.'}</p>
  ${s.url?`<p class="jarak"><a href="${esc(s.url)}" target="_blank" rel="noopener">Buka Google Sheet</a></p>`:''}
  <div class="card jarak"><h3>${iPhone&&!dariIkon()?'Pasang di iPhone ini':'Guna pada peranti lain'}</h3>${iPhone&&!dariIkon()?LANGKAH_IPHONE:`<p>Salin kod anda, kemudian tampal dalam app pada peranti lain milik anda.</p><button type="button" id="a-salinkod" class="penuh">Salin kod saya</button>`}<p class="mute">Kod ini milik anda sahaja. Jangan kongsi.</p></div>
  <div class="card jarak"><h3>Log keluar</h3><p>Semua rekod dalam peranti ini dipadam. Data dalam Google Sheet kekal.</p><button type="button" class="d penuh" id="a-keluar">Log keluar daripada peranti ini</button></div></div>`;
}

let PG=null;
async function paparPengguna(){
  if(!PG){$('#pengguna').innerHTML='<p class="empty">Memuatkan senarai…</p>';try{PG=await urusPengguna('senarai')}catch(e){$('#pengguna').innerHTML=`<div class="empty">Senarai perlukan internet. ${e.pelayan?esc(e.message):''}<div class="acts" style="justify-content:center"><button type="button" id="pg-semula">Cuba lagi</button></div></div>`;return}}
  const L=PG.slice().sort((a,b)=>b.aktif-a.aktif||a.peranan.localeCompare(b.peranan)||a.nama.localeCompare(b.nama));
  $('#pengguna').innerHTML=`<div class="sempit"><form class="card" id="fpengguna"><h3>Tambah pengguna</h3><label for="pg-nama">Nama, satu sebaris</label><textarea id="pg-nama" rows="3" required placeholder="Cikgu Rosmah&#10;Cikgu Azlan"></textarea>
    <label for="pg-peranan" style="margin-top:10px">Peranan</label><select id="pg-peranan"><option value="guru">Guru: lihat dan urus semua kes</option><option value="pengawas">Pengawas: rekod kes sahaja</option><option value="admin">Admin: termasuk pengguna dan tetapan mata</option></select>
    <div class="acts"><button class="penuh">Tambah</button></div></form>
    <h3 class="jarak">Senarai pengguna (${PG.filter(p=>p.aktif).length} aktif)</h3><p class="mute">Setiap orang ada pautan sendiri. Hantar terus kepada orang itu, bukan dalam kumpulan.</p>
    <ul class="baris">${L.map(p=>`<li style="padding:12px 0"><b>${esc(p.nama)}</b> <span class="mute">${esc(p.peranan)}${p.aktif?'':' · akses dibatalkan'}</span><div class="acts" style="margin-top:6px">${p.aktif?`<button type="button" class="sm" data-pw="${esc(p.id)}">WhatsApp</button><button type="button" class="g sm" data-ps="${esc(p.id)}">Salin pautan</button><button type="button" class="d sm" data-pb="${esc(p.id)}">Batalkan akses</button>`:`<button type="button" class="g sm" data-pp="${esc(p.id)}">Pulihkan akses</button>`}</div></li>`).join('')||'<li class="empty">Belum ada pengguna selain anda.</li>'}</ul></div>`;
}
const teksJemputan=p=>`Jemputan ${p.nama} ke app Disiplin SMK Arshad (${p.peranan}). Buka pautan ini dalam Safari atau Chrome. Pautan ini untuk anda sahaja, jangan kongsi:\n${pautanJemputan(p.kod)}`;

/* ---------- Sertai ---------- */
let jemput=null,notaSertai='';
function terimaKod(k){
  history.replaceState(null,'',location.pathname);
  const s=sambungan();
  if(s&&s.u===k.u&&s.k===k.k){route();return}
  if(s){toast('Peranti ini sudah log masuk sebagai '+s.saya.nama+'. Log keluar dahulu untuk guna pautan lain.',7000);route();return}
  demo=false;D=null;jemput=k;tetapPeranan();route();
}
function mulaSertai(){PG=null;openM=null;qp.m=qp.k=qp.last=null;$('#ov').classList.remove('on');muatRekod();tetapPeranan();route()}
function tamatAkses(){notaSertai='Akses anda telah dibatalkan oleh admin, dan rekod dalam peranti ini sudah dipadam.';mulaSertai()}
function paparSertai(){
  const ip=iPhone&&!dariIkon();
  $('#sertai').innerHTML=`<div class="sempit">${notaSertai?`<p class="demo">${esc(notaSertai)}</p>`:''}${jemput?`<h2>Anda dijemput</h2><p>App ini untuk merekod kes disiplin SMK Arshad. Rekod murid adalah sulit.</p>
    ${ip?`<div class="card jarak"><h3>Pasang di iPhone</h3>${LANGKAH_IPHONE}</div><button type="button" class="g penuh jarak" id="s-terus">Guna dalam Safari sahaja</button>`:'<button type="button" class="penuh jarak" id="s-terus">Sertai</button>'}`
  :`<h2>Rekod disiplin SMK Arshad</h2><p>Untuk guru dan pengawas yang dijemput. Tampal kod atau pautan jemputan anda.</p>
    <form id="fsertai" class="jarak"><label for="s-kod">Kod atau pautan jemputan</label><textarea id="s-kod" class="kodteks" rows="3" required autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="DIS-…"></textarea><button class="penuh" style="margin-top:8px">Sertai</button></form>
    <button type="button" class="g penuh jarak" id="s-demo">Cuba dengan data contoh</button>
    <details class="jarak" id="s-sedia"><summary>Saya penyelaras: sediakan Google Sheet</summary><p class="mute">Sekali sahaja, guna komputer. Ambil masa kira-kira 5 minit.</p>
    <form id="fsedia"><ol class="langkah">
    <li>Buka <a href="https://sheets.new" target="_blank" rel="noopener">Google Sheet baharu</a> dan namakan "Data Disiplin 2027".</li>
    <li>Tekan <b>Extensions</b>, kemudian <b>Apps Script</b>. Padam semua kod yang ada di situ.</li>
    <li>Salin skrip ini, tampal di sana, kemudian tekan ikon simpan.<textarea id="s-skrip" class="kodteks" rows="3" readonly aria-label="Skrip">Memuatkan skrip…</textarea><button type="button" class="g penuh" id="s-salin" disabled>Salin skrip</button></li>
    <li>Tekan <b>Deploy</b>, <b>New deployment</b>, ikon gear di sebelah Select type, kemudian <b>Web app</b>.</li>
    <li>Pilih Execute as: <b>Me</b>, dan Who has access: <b>Anyone</b>. Tekan <b>Deploy</b>. App tetap menolak sesiapa yang tiada kod.</li>
    <li>Tekan <b>Authorize access</b> dan pilih akaun anda. Jika muncul "Google hasn't verified this app", tekan <b>Advanced</b>, kemudian <b>Go to</b>. Amaran itu muncul kerana skrip ini milik anda sendiri.</li>
    <li>Salin <b>Web app URL</b> dan tampal di sini.<input id="s-alamat" required placeholder="https://script.google.com/macros/s/…/exec" aria-label="Web app URL" autocapitalize="off" autocomplete="off"></li>
    <li>Nama anda<input id="s-nama" required maxlength="60" placeholder="Contoh: Cikgu Ali" aria-label="Nama anda"><button class="penuh">Sambung</button></li></ol></form></details>`}<p class="warn" id="s-ralat" role="alert"></p></div>`;
}
async function cubaSambung(b,u,k,nama){
  const asal=b.textContent;b.disabled=true;b.textContent='Menyambung…';$('#s-ralat').textContent='';
  try{await sambung(u,k,nama);buangLS('kod-sedia');jemput=null;notaSertai='';muatRekod();tetapPeranan();location.hash='';route();toast('Selamat datang, '+namaSaya(),4000)}
  catch(e){b.disabled=false;b.textContent=asal;$('#s-ralat').textContent=!e.pelayan?'Tidak dapat berhubung. Semak internet. Penyelaras: pastikan Who has access ialah Anyone.':e.message==='kod'?(nama?'Kod tidak sepadan. Salin skrip sekali lagi, simpan, kemudian buat New deployment.':'Kod ini tidak diterima. Minta jemputan baharu.'):e.message==='dibuang'?'Akses ini telah dibatalkan. Hubungi admin.':'Ralat: '+e.message}
}
function borangApp(f){
  const b=f.querySelector('button:not([type=button])');
  if(f.id==='fsertai'){const k=bacaKod($('#s-kod').value);if(k)cubaSambung(b,k.u,k.k);else $('#s-ralat').textContent='Kod tidak lengkap. Salin keseluruhan kod atau pautan jemputan.';return true}
  if(f.id==='fsedia'){const u=$('#s-alamat').value.trim();if(alamatSah(u))cubaSambung(b,u,bacaLS('kod-sedia',''),$('#s-nama').value.trim());else $('#s-ralat').textContent='Alamat mesti bermula dengan https://script.google.com dan berakhir dengan /exec.';return true}
  if(f.id==='fpengguna'){
    const p=$('#pg-peranan').value,senarai=$('#pg-nama').value.split('\n').map(x=>x.trim()).filter(Boolean).map(nama=>({nama,peranan:p}));
    b.disabled=true;b.textContent='Menambah…';
    urusPengguna('tambah',{senarai}).then(L=>{PG=L;paparPengguna();toast(senarai.length+' pengguna ditambah. Hantar pautan masing-masing.',5000)},e=>{b.disabled=false;b.textContent='Tambah';toast(e.pelayan?e.message:'Perlukan internet untuk menambah pengguna.',5000)});return true}
  return false;
}
document.addEventListener('toggle',async e=>{
  if(e.target.id!=='s-sedia'||!e.target.open)return;const b=$('#s-salin');if(!b.disabled)return;
  // Kod dijana sekali dan diingati supaya tetap sepadan jika halaman dimuat semula semasa persediaan.
  const k=bacaLS('kod-sedia','')||rawak(32);simpanLS('kod-sedia',k);
  try{const r=await fetch('apps-script/Kod.gs');if(!r.ok)throw 0;$('#s-skrip').value=(await r.text()).replace('TUKAR_KOD_INI',k);b.disabled=false}catch{$('#s-skrip').value='Skrip gagal dimuatkan. Semak internet, kemudian tutup dan buka semula bahagian ini.'}
},true);
document.addEventListener('click',async e=>{
  const t=e.target.closest('button');if(!t)return;const p=id=>PG.find(x=>x.id===id);
  if(t.id==='status'){if(SH.ralat)segerak();else if(sambungan())location.hash='#akaun'}
  else if(t.id==='s-demo')mulaDemo();
  else if(t.id==='s-terus')cubaSambung(t,jemput.u,jemput.k);
  else if(t.id==='s-salin')salin($('#s-skrip').value,'Skrip disalin');
  else if(t.id==='a-salinkod'){const s=jemput||sambungan();salin(buatKod(s.u,s.k),'Kod disalin')}
  else if(t.id==='a-pasang'){pasangAndroid.prompt();pasangAndroid=null}
  else if(t.id==='a-keluar'){const n=senaraiOps().length;if(!t.dataset.pasti){t.dataset.pasti=1;t.textContent=n?`${n} perubahan belum dihantar akan hilang. Tekan sekali lagi`:'Tekan sekali lagi untuk log keluar';return}lupakan();mulaSertai();toast('Anda telah log keluar.')}
  else if(t.id==='pg-semula')paparPengguna();
  else if(t.dataset.ps)salin(teksJemputan(p(t.dataset.ps)),'Jemputan disalin');
  else if(t.dataset.pw)open('https://wa.me/?text='+encodeURIComponent(teksJemputan(p(t.dataset.pw))),'_blank','noopener');
  else if(t.dataset.pb||t.dataset.pp){
    if(t.dataset.pb&&!t.dataset.pasti){t.dataset.pasti=1;t.textContent='Tekan sekali lagi';return}
    t.disabled=true;try{PG=await urusPengguna('akses',{id:t.dataset.pb||t.dataset.pp,aktif:!!t.dataset.pp});paparPengguna()}catch(x){t.disabled=false;toast(x.pelayan?x.message:'Perlukan internet.',5000)}}
});

/* ---------- mula ---------- */
muatRekod();tetapPeranan();route();segerak();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
