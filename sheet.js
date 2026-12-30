'use strict';
// Sambungan ke Google Sheet (apps-script/Kod.gs). Telefon menyimpan salinan rekod yang dibenarkan untuk peranannya,
// jadi app berfungsi tanpa internet. Perubahan beratur dalam "ops" dan dihantar apabila ada internet.
// Alamat dan kod disimpan dalam telefon sahaja. Repo ini awam: jangan commit alamat, kod atau pautan jemputan.
// disiplin-sambungan: {u,k,saya:{id,nama,peranan},url,masa}   disiplin-asas: {versi,r:{kunci:rekod}}   disiplin-ops: [{i,k,j,p,h}]
const AW='disiplin-';
const simpanLS=(k,v)=>{try{localStorage.setItem(AW+k,JSON.stringify(v));return true}catch{return false}};
const bacaLS=(k,d)=>{try{return JSON.parse(localStorage.getItem(AW+k))??d}catch{return d}};
const buangLS=k=>{try{localStorage.removeItem(AW+k)}catch{}};
const SH={sibuk:false,ulang:false,ralat:'',tm:null,asas:bacaLS('asas',{versi:0,r:{}})};
const sambungan=()=>bacaLS('sambungan',null);
const peranan=()=>sambungan()?.saya.peranan||'';
const senaraiOps=()=>bacaLS('ops',[]);

// ---------- Rekod dan perubahan ----------
const samaNilai=(a,b)=>JSON.stringify(a)===JSON.stringify(b)||((a??'')===''&&(b??'')==='');
const terapOps=(r,ops)=>{
  const H={...r};
  for(const o of ops){
    if(o.j==='padam'){delete H[o.k];continue}
    if(o.j==='baru'?H[o.k]:o.j==='ubah'&&!H[o.k])continue;
    const x={...H[o.k],...o.p};(o.h||[]).forEach(m=>delete x[m]);H[o.k]=x;
  }
  return H;
};
const semuaRekod=()=>terapOps(SH.asas.r,senaraiOps());
const kePerubahan=(kini,jenis,obj)=>{
  const{id,...b}=obj,k=jenis+'/'+id,a=kini[k];
  if(!a)return{k,j:['kes','merit','murid'].includes(jenis)?'baru':'set',p:b};
  // Medan yang berubah sahaja, supaya dua guru boleh mengemas kini rekod yang sama.
  const p={};for(const m in b)if(m[0]!=='_'&&!samaNilai(a[m],b[m]))p[m]=b[m];
  return Object.keys(p).length?{k,j:['kes','merit','murid'].includes(jenis)?'ubah':'set',p}:null;
};
const beratur=L=>{
  L=L.filter(Boolean).map((o,n)=>({i:Date.now().toString(36)+n.toString(36)+Math.random().toString(36).slice(2,7),...o}));
  if(L.length&&!simpanLS('ops',[...senaraiOps(),...L]))return false;
  clearTimeout(SH.tm);SH.tm=setTimeout(segerak,700);paparStatus();return true;
};
const simpanRekod=(jenis,L)=>{const kini=semuaRekod();return beratur(L.map(o=>kePerubahan(kini,jenis,o)))};
const padamRekod=K=>beratur(K.map(k=>({k,j:'padam'})));

// ---------- Hubungan ----------
const panggil=async(u,badan)=>{
  const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);
  try{ // Tiada header khas: Apps Script tidak menyokong semakan CORS "preflight"
    const j=await(await fetch(u,{method:'POST',body:JSON.stringify(badan),signal:c.signal})).json();
    if(!j.ok)throw Object.assign(Error(j.ralat),{pelayan:true});return j;
  }finally{clearTimeout(t)}
};
const berkunci=f=>navigator.locks?navigator.locks.request('disiplin-sheet',f):f();
const lupakan=()=>{['sambungan','asas','ops'].forEach(buangLS);SH.asas={versi:0,r:{}};SH.ralat='';clearTimeout(SH.tm)};

const segerak=async()=>{
  if(!sambungan())return;if(SH.sibuk){SH.ulang=true;return}
  SH.sibuk=true;paparStatus();let lagi=false;
  try{await berkunci(async()=>{
    const s=sambungan();if(!s)return;
    SH.asas=bacaLS('asas',SH.asas);
    const ops=senaraiOps().slice(0,400),j=await panggil(s.u,{kod:s.k,sejak:SH.asas.versi,peranan:s.saya.peranan,ubah:ops}),kini=sambungan();
    if(!kini||kini.k!==s.k||kini.u!==s.u)return; // log keluar semasa menunggu
    const r=j.semula?{}:{...SH.asas.r};for(const x of j.rekod)if(x.d)delete r[x.k];else r[x.k]=x.r;
    const berubah=j.semula||j.rekod.length||j.tolak.length;
    if(j.semula||j.rekod.length||j.versi!==SH.asas.versi){const b={versi:j.versi,r};if(!simpanLS('asas',b))throw Object.assign(Error('storan telefon penuh'),{pelayan:true});SH.asas=b}
    const siap=new Set(ops.map(o=>o.i));simpanLS('ops',senaraiOps().filter(o=>!siap.has(o.i)));
    simpanLS('sambungan',{...s,saya:s.saya.id===j.saya.id?{...j.saya,nama:s.saya.id==='penyelaras'?s.saya.nama:j.saya.nama}:j.saya,url:/^https:\/\/docs\.google\.com\/spreadsheets\//.test(j.url)?j.url:'',masa:Date.now()});
    SH.ralat='';lagi=senaraiOps().length>0;
    if(j.tolak.length)toast('Tidak disimpan: '+j.tolak[0].sebab,6000);
    if(berubah||s.saya.peranan!==j.saya.peranan)dataBaharu();
  })}catch(e){
    if(e.pelayan&&e.message==='dibuang'){lupakan();tamatAkses()}
    SH.ralat=!sambungan()?'':e.pelayan?e.message:'talian';
  }finally{SH.sibuk=false;paparStatus();if((lagi||SH.ulang)&&!SH.ralat&&sambungan()){clearTimeout(SH.tm);SH.tm=setTimeout(segerak,300)}SH.ulang=false}
};

const sambung=async(u,k,nama)=>{
  const j=await panggil(u,{kod:k,sejak:0,peranan:'',ubah:[]});
  const b={versi:j.versi,r:Object.fromEntries(j.rekod.filter(x=>!x.d).map(x=>[x.k,x.r]))};
  lupakan();
  if(!simpanLS('asas',b)||!simpanLS('sambungan',{u,k,saya:{...j.saya,nama:j.saya.id==='penyelaras'&&nama||j.saya.nama},url:j.url||'',masa:Date.now()})){lupakan();throw Object.assign(Error('storan telefon penuh'),{pelayan:true})}
  SH.asas=b;
};
const urusPengguna=(aksi,lain)=>{const s=sambungan();return panggil(s.u,{kod:s.k,aksi,...lain}).then(j=>j.pengguna)};

// ---------- Kod jemputan ----------
const rawak=n=>[...crypto.getRandomValues(new Uint32Array(n))].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join('');
const alamatSah=u=>/^https:\/\/script\.google\.com\/(a\/macros\/[^/]+|macros)\/s\/[\w-]+\/exec$/.test(u)||(location.hostname==='localhost'&&/^http:\/\/localhost:\d+\/exec$/.test(u));
const buatKod=(u,k)=>'DIS-'+btoa(JSON.stringify([u,k])).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const bacaKod=t=>{try{const[u,k]=JSON.parse(atob(String(t).match(/DIS-([\w-]+)/)[1].replace(/-/g,'+').replace(/_/g,'/')));return alamatSah(u)&&typeof k==='string'?{u,k}:null}catch{return null}};
const pautanJemputan=k=>`${location.origin}${location.pathname}#${buatKod(sambungan().u,k)}`;

const teksStatus=()=>{
  const s=sambungan();if(!s)return'';
  const n=senaraiOps().length,j=s.masa?new Date(s.masa).toTimeString().slice(0,5):'';
  return SH.ralat==='kod'?'Kod anda tidak lagi diterima. Minta jemputan baharu'
    :SH.ralat==='talian'?(n?`Tiada sambungan. ${n} perubahan selamat di sini dan dihantar kemudian`:'Tiada sambungan. Akan dicuba semula')
    :SH.ralat?'Belum dihantar: '+SH.ralat
    :n?`Menghantar ${n} perubahan…`:`✓ Disimpan di Google Sheet${j?', '+j:''}`;
};
const paparStatus=()=>{const b=document.querySelector('#status');if(!b)return;b.textContent=teksStatus();b.classList.toggle('ralat',!!SH.ralat);b.hidden=!b.textContent};

setInterval(()=>{if(!document.hidden)segerak()},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden||senaraiOps().length)segerak()});
addEventListener('online',segerak);
addEventListener('storage',e=>{if(e.key?.startsWith(AW)){SH.asas=bacaLS('asas',{versi:0,r:{}});dataBaharu();paparStatus()}});
