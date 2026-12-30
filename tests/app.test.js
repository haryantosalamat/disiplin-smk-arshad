// Kod.gs sebenar dijalankan dengan Google Sheet tiruan, dan app dibuka pada beberapa peranti berasingan. Semua nama rekaan.
// Jalankan: node tests/app.test.js (perlukan Playwright). FOTO=folder untuk simpan tangkapan skrin.
const fs=require('fs'),http=require('http'),path=require('path'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const {chromium}=require('playwright'),AKAR=path.join(__dirname,'..'),foto=process.env.FOTO;
let buku={},sifat={},ctx,putus=false,hilang=false,anjak=0;
const tab=()=>{const o={sel:[],b:1000};return{o,getLastRow:()=>o.sel.length,getMaxRows:()=>o.b,insertRowsAfter:(_,x)=>{o.b+=x},setFrozenRows(){},
  getRange:(r,c,h,w)=>{assert(r+h-1<=o.b,'julat melebihi helaian');return{getValues:()=>o.sel.slice(r-1,r-1+h).map(x=>x.slice(c-1,c-1+w)),
    setValues:v=>{assert.equal(v.length,h);v.forEach((x,i)=>{assert.equal(x.length,w);x.forEach(y=>assert(!/^[=+]/.test(y),'formula'));o.sel[r-1+i]=[...x]})}}}}};
const mulaSkrip=t=>{const J=Date;class D extends J{constructor(...a){a.length?super(...a):super(J.now()+anjak)}}
  ctx=vm.createContext({Date:D,SpreadsheetApp:{flush(){},getActiveSpreadsheet:()=>({getUrl:()=>'https://docs.google.com/spreadsheets/d/x/edit',getSheetByName:n=>buku[n]||null,insertSheet:n=>buku[n]=tab()})},
  LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},PropertiesService:{getScriptProperties:()=>({getProperty:k=>sifat[k]??null,setProperty:(k,v)=>{sifat[k]=v}})},
  Session:{getScriptTimeZone:()=>''},Utilities:{getUuid:()=>crypto.randomUUID(),formatDate:d=>d.toISOString().slice(0,10)},
  ContentService:{MimeType:{JSON:1},createTextOutput:t=>({t,setMimeType(){return this}})}});vm.runInContext(t,ctx)};
const jawab=[],post=b=>JSON.parse(ctx.doPost({postData:{contents:JSON.stringify(b)}}).t);
const srv=http.createServer((q,s)=>{const u=new URL(q.url,'http://x');
  if(u.pathname==='/exec'){assert.equal(q.method,'POST','tiada preflight');let b='';q.on('data',d=>b+=d).on('end',()=>{
    if(putus)return q.socket.destroy();const t=ctx.doPost({postData:{contents:b}}).t;if(hilang){hilang=false;return q.socket.destroy()}
    jawab.push(t);s.writeHead(302,{Location:'/echo?n='+(jawab.length-1),'Access-Control-Allow-Origin':'*'});s.end()})}
  else if(u.pathname==='/echo')s.end(jawab[u.searchParams.get('n')]);
  else{const f=path.join(AKAR,u.pathname==='/'?'index.html':u.pathname);if(!fs.existsSync(f)){s.writeHead(404);return s.end()}
    s.setHeader('Content-Type',{'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json'}[path.extname(f)]||'application/octet-stream');s.end(fs.readFileSync(f))}});
const IP='Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/19.0 Mobile/15E148 Safari/604.1';
(async()=>{
  await new Promise(r=>srv.listen(0,r));const U=`http://localhost:${srv.address().port}/`,br=await chromium.launch(),ralat=[];
  const buka=async(nama,url=U,o={})=>{const c=await br.newContext({viewport:{width:390,height:844},serviceWorkers:'block',deviceScaleFactor:2,permissions:['clipboard-read','clipboard-write'],...o}),p=await c.newPage();p.setDefaultTimeout(6000);
    p.on('pageerror',e=>ralat.push(nama+': '+e.message));await p.goto(url);return p};
  const seg=p=>p.evaluate(async()=>{do{clearTimeout(SH.tm);await segerak();while(SH.sibuk)await new Promise(r=>setTimeout(r,20))}while(!SH.ralat&&senaraiOps().length)});
  const rek=p=>p.evaluate(()=>semuaRekod()),pergi=(p,h)=>p.evaluate(h=>{location.hash=h},h).then(()=>p.waitForTimeout(120));
  const gambar=async(p,n,o)=>{if(foto){await p.waitForTimeout(3200);await p.screenshot({path:`${foto}/${n}.png`,...o})}};
  const ok=t=>console.log('✓ '+t),kes=async p=>Object.entries(await rek(p)).filter(([k])=>k.startsWith('kes/'));
  const catat=async(p,nama,salah)=>{await pergi(p,'#pantas');await p.fill('#qp-cari',nama);await p.click(`[data-qm]:has-text("${nama}")`);await p.click(`[data-qk]:has-text("${salah}")`);await p.click('#qp-simpan');await p.waitForSelector('#qp-undo')};

  // Data contoh tidak menyentuh storan
  const X=await buka('Contoh');await gambar(X,'0-mula');await X.click('#s-demo');await X.waitForSelector('#kpis .kpi');
  for(const h of['papan','pantas','rekod','murid','kehadiran','takwim','laporan','panduan','lagi']){await pergi(X,'#'+h);assert(await X.isVisible('#v-'+h),h);
    assert(await X.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'melimpah: '+h);await gambar(X,'contoh-'+h)}
  assert.deepEqual(await X.evaluate(()=>Object.keys(localStorage)),[]);await X.click('#d-off');await X.waitForSelector('#fsertai');ok('data contoh: semua skrin, tiada data disimpan');

  // Penyelaras menyediakan Sheet
  const A=await buka('Admin',U,{viewport:{width:1280,height:860},deviceScaleFactor:1});
  await A.click('#s-sedia summary');await A.waitForSelector('#s-salin:not([disabled])');const skrip=await A.inputValue('#s-skrip');assert(!skrip.includes('TUKAR_KOD_INI'));mulaSkrip(skrip);
  await A.fill('#s-alamat',U+'exec');await A.fill('#s-nama','Cikgu Penyelaras');await A.click('#fsedia button.penuh:not([type=button])');await A.waitForSelector('#kpis .kpi');
  await pergi(A,'#murid');await A.fill('#imp','MURID SATU, 4 Bestari, 101, Encik Satu, 0110000001\nMURID DUA\t2 Amanah\nMURID TIGA, 5 Cekal\nMURID SATU, 4 Bestari');await A.click('#fimport button');
  await pergi(A,'#pengguna');await A.fill('#pg-nama','Cikgu Guru\n=Cikgu Dua');await A.click('#fpengguna button');await A.waitForSelector('text=Cikgu Dua');
  await A.fill('#pg-nama','Pengawas Hafiz');await A.selectOption('#pg-peranan','pengawas');await A.click('#fpengguna button');await A.waitForSelector('text=Pengawas Hafiz');await seg(A);await gambar(A,'1-admin-pengguna');
  const jemputan=async n=>{await A.locator('#pengguna li',{hasText:n}).locator('[data-ps]').click();await A.waitForTimeout(100);return(await A.evaluate(()=>navigator.clipboard.readText())).match(/http\S+/)[0]};
  const jG=await jemputan('Cikgu Guru'),jD=await jemputan('Cikgu Dua'),jP=await jemputan('Pengawas Hafiz');ok('penyelaras sediakan Sheet, senarai murid dan pengguna');

  // Guru sertai melalui pautan; pengawas guna iPhone dan menampal kod dalam ikon app
  const G=await buka('Guru',jG);assert(!G.url().includes('DIS-'));await gambar(G,'2-jemputan');await G.click('#s-terus');await G.waitForSelector('#kpis .kpi');
  const iS=await buka('Safari',jP,{userAgent:IP});await gambar(iS,'3-jemputan-iphone');await iS.click('#a-salinkod');await iS.waitForTimeout(100);const kodP=await iS.evaluate(()=>navigator.clipboard.readText());
  const P=await buka('Pengawas',U,{userAgent:IP});await P.fill('#s-kod','DIS-rosak');await P.click('#fsertai button');assert.match(await P.textContent('#s-ralat'),/tidak lengkap/);
  await P.fill('#s-kod',kodP);await P.click('#fsertai button');await P.waitForSelector('#qp-cari',{state:'visible'});
  assert.equal(Object.keys(await rek(P)).length,3);assert(!JSON.stringify(await rek(P)).includes('0110000001'));assert(JSON.stringify(await rek(G)).includes('0110000001'));ok('guru dan pengawas sertai; pengawas tidak menerima maklumat penjaga');

  // Pengawas merekod, guru nampak
  await catat(P,'MURID SATU','Lewat ke sekolah');await seg(P);await gambar(P,'4-pengawas');await seg(G);let K=await kes(G);assert.equal(K.length,1);assert.equal(K[0][1].pelapor,'Pengawas Pengawas Hafiz');
  for(const h of['papan','rekod','murid','laporan']){await pergi(P,'#'+h);assert(!await P.isVisible('#v-'+h),h)}ok('rekod pengawas sampai kepada guru; skrin lain tertutup bagi pengawas');

  // Guru: catatan sulit hanya dilihat oleh pelapor dan admin
  await pergi(G,'#rekod');await G.click('#dkes summary');await G.fill('#k-murid','MURID DUA');await G.selectOption('#k-kod','B5');await G.fill('#k-catatan','RAHSIA');await G.click('#k-simpan');await seg(G);
  const H=await buka('Guru dua',jD);await H.click('#s-terus');await H.waitForSelector('#kpis .kpi');await seg(A);
  assert(!JSON.stringify(await rek(H)).includes('RAHSIA'));assert(JSON.stringify(await rek(A)).includes('RAHSIA'));
  await pergi(H,'#rekod');await H.locator('#t-kes li',{hasText:'MURID DUA'}).locator('[data-ed]').click();assert(await H.isDisabled('#k-catatan'));await H.selectOption('#k-status','Selesai');await H.click('#k-simpan');await seg(H);await seg(A);
  const kd=Object.values(await rek(A)).find(x=>x.kod==='B5');assert.equal(kd.status,'Selesai');assert.equal(kd.catatan,'RAHSIA');ok('catatan sulit tersembunyi dan tidak hilang apabila guru lain menyunting');

  // Tanpa internet, app ditutup dan dibuka semula, jawapan hilang
  putus=true;await catat(P,'MURID TIGA','Lewat masuk kelas');await P.evaluate(()=>segerak());assert.match(await P.textContent('#status'),/1 perubahan selamat/);await gambar(P,'5-tanpa-internet');await P.reload();assert.equal((await kes(P)).length,2);
  putus=false;hilang=true;await P.evaluate(()=>segerak());await seg(P);await seg(G);assert.equal((await kes(G)).length,3);ok('tanpa internet: rekod kekal, dihantar kemudian, tidak berganda');

  // Dua guru mengubah medan berbeza pada murid yang sama, serentak
  const kM=Object.entries(await rek(G)).find(([,r])=>r.nama==='MURID SATU')[0];putus=true;
  for(const[p,o]of[[G,{pelan:'Pelan G'}],[H,{penjaga:'Puan Baharu'}]])await p.evaluate(([k,o])=>{const r=semuaRekod()[k];put('murid',{...r,...o,id:k.split('/')[1]})},[kM,o]);
  putus=false;await seg(G);await seg(H);await seg(G);const m=(await rek(G))[kM];assert.equal(m.pelan,'Pelan G');assert.equal(m.penjaga,'Puan Baharu');assert.deepEqual((await rek(H))[kM],m);ok('dua guru serentak: kedua-dua perubahan kekal');

  // Batal dalam 10 minit sahaja
  await catat(P,'MURID DUA','Lewat ke sekolah');await seg(P);await P.click('#qp-undo');await seg(P);await seg(G);assert.equal((await kes(G)).length,3);
  await catat(P,'MURID DUA','Lewat ke sekolah');await seg(P);anjak=11*60000;await P.click('#qp-undo');await seg(P);assert.match(await P.textContent('#toast'),/10 minit/);assert.equal((await kes(P)).length,3);await seg(G);assert.equal((await kes(G)).length,4);anjak=0;ok('pengawas boleh membatalkan rekod sendiri dalam 10 minit sahaja');

  // Permintaan terus kepada pelayan, tanpa melalui app
  const kod=async p=>p.evaluate(()=>sambungan().k),kp=await kod(P),kg=await kod(G),cuba=(k,ubah,x={})=>post({kod:k,sejak:0,peranan:'',ubah,...x}),b5=Object.entries(await rek(A)).find(([,r])=>r.kod==='B5')[0];
  assert.equal(cuba('x'.repeat(32),[]).ralat,'kod');assert.equal(cuba('',[]).ralat,'kod');
  for(const o of[{k:b5,j:'padam'},{k:b5,j:'set',p:{status:'Baru'}},{k:kM,j:'ubah',p:{nama:'X'}},{k:'tetapan/umum',j:'set',p:{}}])assert.equal(cuba(kp,[{i:'1',...o}]).tolak.length,1,JSON.stringify(o));
  assert(!JSON.stringify(cuba(kp,[])).includes('RAHSIA'));assert.equal(cuba(kp,[]).url,'');assert.equal(cuba(kg,[]).url,'');
  for(const o of[{k:kM,j:'padam'},{k:'tetapan/umum',j:'set',p:{}},{k:'jahat/x',j:'set',p:{}}])assert.equal(cuba(kg,[{i:'1',...o}]).tolak.length,1);
  for(const k of[kp,kg])assert.equal(cuba(k,[],{aksi:'senarai'}).ok,false);ok('pelayan menolak perubahan dan bacaan di luar peranan');

  // Skrin guru
  await catat(G,'MURID SATU','Lewat ke sekolah');await pergi(G,'#pantas');await G.fill('#qp-cari','MURID TIGA');await G.click('[data-qm]:has-text("MURID TIGA")');await G.click('[data-qk]:has-text("Rokok")');await gambar(G,'6-guru-pantas');
  await seg(G);await pergi(G,'#rekod');await gambar(G,'7-guru-kes');await pergi(G,'#murid');await G.click('#t-murid button:has-text("MURID SATU")');await G.waitForSelector('#p-nama');await gambar(G,'8-guru-profil');assert(!await G.isVisible('#fimport'));

  // Akses dibatalkan: data dalam telefon dipadam
  await A.evaluate(()=>{PG=null});await pergi(A,'#lagi');await pergi(A,'#pengguna');const bt=A.locator('#pengguna li',{hasText:'Pengawas Hafiz'}).locator('[data-pb]');await bt.click();await bt.click();await A.waitForSelector('text=akses dibatalkan');
  await P.evaluate(()=>segerak());await P.waitForSelector('#fsertai');assert.deepEqual(await P.evaluate(()=>Object.keys(localStorage)),[]);ok('akses dibatalkan: rekod dalam telefon itu dipadam');

  // Peranan ditukar dalam Sheet: telefon mengambil semula data ikut peranan baharu
  buku.Pengguna.o.sel.find(b=>b[1]==='Cikgu Dua')[2]='pengawas';await seg(H);assert(!Object.keys(await rek(H)).some(k=>k.startsWith('kes/')));assert(!JSON.stringify(await rek(H)).includes('0110000001'));assert(await H.isVisible('#v-pantas'));ok('peranan ditukar: data lama dibuang');

  // Admin memadam murid dan rekodnya; sekolah penuh
  await pergi(A,'#murid');await A.click('#t-murid button:has-text("MURID TIGA")');await A.click('#profil details summary');await A.click('#e-del');await A.click('#e-del');await seg(A);await seg(G);assert(!JSON.stringify(await rek(G)).includes('MURID TIGA'));
  await A.fill('#imp',Array.from({length:900},(_,i)=>`RAMAI ${i}, ${1+i%5} Bestari`).join('\n'));await A.click('#fimport button');await seg(A);await seg(G);assert.equal(Object.keys(await rek(G)).filter(k=>k.startsWith('murid/')).length,902);
  await G.click('#p-tutup').catch(()=>{});await pergi(G,'#murid');const t0=Date.now();await G.fill('#q-m','RAMAI 77');await G.waitForFunction(()=>document.querySelectorAll('#t-murid button').length===11);assert(Date.now()-t0<1500);ok('padam murid; 902 murid diterima dan carian pantas');

  // Log keluar
  await G.evaluate(()=>{location.hash='#akaun'});await G.click('#a-keluar');await G.click('#a-keluar');await G.waitForSelector('#fsertai');assert.deepEqual(await G.evaluate(()=>Object.keys(localStorage)),[]);ok('log keluar memadam data dalam peranti');

  // Dibuka tanpa internet selepas dipasang
  const W=await buka('SW',U,{serviceWorkers:'allow'});await W.evaluate(()=>navigator.serviceWorker.ready);await W.waitForTimeout(500);await W.context().setOffline(true);await W.reload();assert(await W.isVisible('#fsertai'));ok('app dibuka tanpa internet');
  assert.deepEqual(ralat,[]);await br.close();srv.close();console.log('Semua ujian lulus');
})().catch(e=>{console.error(e);process.exit(1)});
