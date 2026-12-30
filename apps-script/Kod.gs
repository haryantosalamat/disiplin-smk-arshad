/**
 * Pangkalan data Sistem Disiplin SMK Arshad, disimpan dalam Google Sheet ini.
 * @OnlyCurrentDoc
 *
 * Salin skrip ini daripada app (Sediakan Google Sheet), kerana app mengisi KOD untuk anda.
 * KOD ialah kunci penyelaras. Guru dan pengawas mendapat kod sendiri daripada app, dan kod itu boleh dibatalkan.
 * Jangan ubah tab "data" dengan tangan. Tab "Pengguna" mengandungi kod setiap orang: jangan kongsi Sheet ini.
 */
const KOD = 'TUKAR_KOD_INI';
const TAJUK = ['kunci', 'versi', 'masa', 'oleh', 'pengubah', 'dipadam', 'rekod'];
const TAJUK_P = ['id', 'nama', 'peranan', 'kod', 'aktif', 'ditambah'];
const KUNCI_SAH = /^(murid|kes|merit|hadir|takwim|tetapan)\/[\w-]{1,40}$/;
const PERANAN = ['admin', 'guru', 'pengawas'];

function doGet() {
  return ContentService.createTextOutput('Sistem Disiplin SMK Arshad aktif.');
}

function doPost(e) {
  let hasil;
  try {
    const minta = JSON.parse(e.postData.contents);
    const buku = SpreadsheetApp.getActiveSpreadsheet();
    const saya = kenal(buku, String(minta.kod || ''));
    if (minta.aksi) hasil = urusPengguna(buku, saya, minta);
    else hasil = segerak(buku, saya, minta);
  } catch (err) {
    hasil = { ok: false, ralat: String((err && err.message) || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(hasil)).setMimeType(ContentService.MimeType.JSON);
}

// ---------- Siapa yang meminta ----------
function kenal(buku, kod) {
  if (KOD.length < 20 || kod.length < 20) throw new Error('kod');
  if (kod === KOD) return { id: 'penyelaras', nama: 'Penyelaras Disiplin', peranan: 'admin' };
  const b = barisPengguna(buku).filter(x => x[3] === kod)[0];
  if (!b || PERANAN.indexOf(b[2]) < 0) throw new Error('kod');
  if (b[4] !== 'ya') throw new Error('dibuang');
  return { id: String(b[0]), nama: String(b[1]), peranan: b[2] };
}

function barisPengguna(buku) {
  const h = buku.getSheetByName('Pengguna');
  const n = h ? h.getLastRow() - 1 : 0;
  return n > 0 ? h.getRange(2, 1, n, TAJUK_P.length).getValues() : [];
}

// Hanya admin: senarai, tambah, batal atau pulihkan akses.
function urusPengguna(buku, saya, minta) {
  if (saya.peranan !== 'admin') throw new Error('Hanya admin boleh mengurus pengguna');
  return berkunci(() => {
    const h = bukaHelaian(buku, 'Pengguna', TAJUK_P), baris = barisPengguna(buku);
    if (minta.aksi === 'tambah') {
      const baharu = (minta.senarai || []).slice(0, 300).map(p => {
        const nama = teksSelamat(p.nama, 80);
        if (!nama || PERANAN.indexOf(p.peranan) < 0) throw new Error('Nama atau peranan tidak sah');
        return [rawak(8), nama, p.peranan, rawak(32), 'ya', new Date().toISOString()];
      });
      if (baharu.length) tulis(h, baris.length + 2, baharu);
    } else if (minta.aksi === 'akses') {
      const i = baris.findIndex(b => String(b[0]) === minta.id);
      if (i < 0) throw new Error('Pengguna tidak dijumpai');
      if (minta.id === saya.id) throw new Error('Anda tidak boleh membatalkan akses sendiri');
      baris[i][4] = minta.aktif ? 'ya' : 'tidak';
      tulis(h, i + 2, [baris[i]]);
    }
    SpreadsheetApp.flush();
    return { ok: true, pengguna: barisPengguna(buku).map(b => ({ id: String(b[0]), nama: String(b[1]), peranan: b[2], kod: b[3], aktif: b[4] === 'ya' })) };
  });
}

// ---------- Rekod ----------
// Terima { kod, sejak, peranan, ubah }: simpan perubahan, kemudian pulangkan rekod yang berubah selepas versi "sejak".
function segerak(buku, saya, minta) {
  const ubah = Array.isArray(minta.ubah) ? minta.ubah : [], sifat = PropertiesService.getScriptProperties();
  // Peranan ditukar: telefon mesti mengambil semula semuanya mengikut peranan baharu.
  const semula = minta.peranan !== saya.peranan, sejak = semula ? 0 : Number(minta.sejak) || 0;
  const asas = { ok: true, saya: saya, semula: semula, tolak: [], rekod: [], url: saya.peranan === 'admin' ? buku.getUrl() : '' };
  // Kebanyakan semakan tidak membawa apa-apa perubahan: jawab tanpa membaca seluruh Sheet.
  if (!ubah.length && sejak > 0 && sejak === Number(sifat.getProperty('versi'))) return Object.assign(asas, { versi: sejak });

  return berkunci(() => {
    const h = bukaHelaian(buku, 'data', TAJUK), n = h.getLastRow() - 1;
    const baris = n > 0 ? h.getRange(2, 1, n, TAJUK.length).getValues() : [], asal = baris.length;
    let versi = baris.reduce((m, b) => Math.max(m, Number(b[1]) || 0), Number(sifat.getProperty('versi')) || 0);
    const baharu = versi + 1, kini = new Date(), berubah = {};
    const cari = new Map(baris.map((b, i) => [b[0], i]));
    ubah.forEach(op => {
      const i = cari.get(op.k), b = i === undefined ? null : baris[i];
      const sebab = !KUNCI_SAH.test(op.k) ? 'tidak sah' : halang(saya, op, b, kini);
      if (sebab) { asas.tolak.push({ i: op.i, sebab: sebab }); return; }
      const ada = b && !b[5];
      if (op.j === 'padam' ? !ada : op.j === 'baru' ? b : op.j === 'ubah' ? !ada : false) return; // sudah dibuat, atau sudah dipadam orang lain
      const lama = b ? JSON.parse(b[6]) : {};
      const r = op.j === 'padam' ? lama : bersih(saya, op, ada ? lama : {}, kini);
      const teks = JSON.stringify(r);
      if (teks.length > 45000) { asas.tolak.push({ i: op.i, sebab: 'terlalu panjang' }); return; }
      const x = [op.k, baharu, kini.toISOString(), ada ? b[3] : saya.id, saya.id, op.j === 'padam' ? 'ya' : '', teks];
      if (!b) { cari.set(op.k, baris.length); baris.push(x); berubah[baris.length - 1] = 1; } else { baris[i] = x; berubah[i] = 1; }
    });
    const senarai = Object.keys(berubah).map(Number);
    if (senarai.length) {
      versi = baharu;
      const lama = senarai.filter(i => i < asal);
      if (lama.length > 40) tulis(h, 2, baris);
      else {
        lama.forEach(i => tulis(h, i + 2, [baris[i]]));
        if (baris.length > asal) tulis(h, asal + 2, baris.slice(asal));
      }
      SpreadsheetApp.flush();
    }
    sifat.setProperty('versi', String(versi));
    asas.rekod = baris.filter(b => Number(b[1]) > sejak).map(b => lihat(saya, b, kini)).filter(Boolean);
    return Object.assign(asas, { versi: versi });
  });
}

// Pulangkan sebab jika peranan ini tidak dibenarkan membuat perubahan itu.
function halang(saya, op, b, kini) {
  const jenis = String(op.k).split('/')[0];
  if (['baru', 'ubah', 'set', 'padam'].indexOf(op.j) < 0) return 'tidak sah';
  if (saya.peranan === 'admin') return '';
  const milik = b && b[3] === saya.id;
  if (saya.peranan === 'pengawas') {
    if (jenis !== 'kes') return 'tiada kebenaran';
    if (op.j === 'baru') return '';
    if (op.j === 'padam' && (!b || (milik && b[4] === saya.id && kini - new Date(b[2]) < 600000))) return '';
    return op.j === 'padam' ? 'rekod hanya boleh dibatalkan dalam 10 minit' : 'tiada kebenaran';
  }
  if (jenis === 'tetapan') return 'hanya admin boleh menukar tetapan';
  if (op.j === 'padam' && b && !(jenis === 'kes' && milik)) return 'hanya admin boleh memadam rekod ini';
  return '';
}

function bersih(saya, op, lama, kini) {
  const p = op.p || {}, r = Object.assign({}, lama);
  if (saya.peranan === 'pengawas') {
    // Rekod tanpa internet mungkin sampai lewat, jadi tarikh sehingga tujuh hari lalu diterima.
    const zon = Session.getScriptTimeZone(), hari = d => Utilities.formatDate(d, zon, 'yyyy-MM-dd');
    const t = String(p.tarikh || ''), sah = /^\d{4}-\d\d-\d\d$/.test(t) && t <= hari(kini) && t >= hari(new Date(kini.getTime() - 7 * 864e5));
    const s = (x, n) => String(x || '').slice(0, n);
    return { murid: s(p.murid, 40), kod: s(p.kod, 6), tarikh: sah ? t : hari(kini), masa: s(p.masa, 5), waktu: s(p.waktu, 40), lokasi: s(p.lokasi, 60),
      pelapor: 'Pengawas ' + saya.nama, tindakan: '', status: 'Baru', penjaga: false, catatan: '', dibuat: s(p.dibuat, 30) };
  }
  Object.keys(p).forEach(m => { if (m[0] !== '_' && m !== 'id') r[m] = p[m]; });
  (op.h || []).forEach(m => delete r[m]);
  return r;
}

// Apa yang setiap peranan boleh lihat.
function lihat(saya, b, kini) {
  const jenis = b[0].split('/')[0], milik = b[3] === saya.id;
  if (saya.peranan === 'pengawas') {
    if (jenis !== 'murid' && !(jenis === 'kes' && milik)) return null;
    if (b[5]) return { k: b[0], d: 1 };
    const r = JSON.parse(b[6]);
    if (jenis === 'murid') return { k: b[0], r: { nama: r.nama, kelas: r.kelas } };
    if (kini - new Date(b[2]) > 864e5) return null;
    return { k: b[0], r: { murid: r.murid, kod: r.kod, tarikh: r.tarikh, masa: r.masa, status: r.status, dibuat: r.dibuat } };
  }
  if (b[5]) return { k: b[0], d: 1 };
  const r = JSON.parse(b[6]);
  if (jenis === 'kes' && saya.peranan !== 'admin' && !milik && r.catatan) { delete r.catatan; r._sulit = 1; }
  return { k: b[0], r: r };
}

// ---------- Pembantu ----------
function berkunci(f) {
  const kunci = LockService.getScriptLock();
  kunci.waitLock(25000);
  try { return f(); } finally { kunci.releaseLock(); }
}
function bukaHelaian(buku, nama, tajuk) {
  let h = buku.getSheetByName(nama);
  if (!h) {
    h = buku.insertSheet(nama);
    h.getRange(1, 1, 1, tajuk.length).setValues([tajuk]);
    h.setFrozenRows(1);
  }
  return h;
}
function tulis(h, mula, baris) {
  const kurang = mula + baris.length - 1 - h.getMaxRows();
  if (kurang > 0) h.insertRowsAfter(h.getMaxRows(), kurang + 200);
  h.getRange(mula, 1, baris.length, baris[0].length).setValues(baris);
}
function teksSelamat(t, n) {
  return String(t || '').replace(/^[=+\-@'\s]+/, '').trim().slice(0, n);
}
function rawak(n) {
  let s = '';
  while (s.length < n) s += Utilities.getUuid().replace(/-/g, '');
  return s.slice(0, n);
}
