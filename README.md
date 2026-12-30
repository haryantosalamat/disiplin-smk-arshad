# Disiplin SMK Arshad

App web untuk telefon dan komputer: rekod kes disiplin, mata sahsiah, kehadiran, takwim dan laporan. Untuk guru dan pengawas yang dijemput.

- **Repo ini awam.** Jangan commit nama murid, alamat Web app, KOD, kod sambungan (DIS-…) atau pautan jemputan. Semua rekod berada dalam Google Sheet penyelaras.
- `apps-script/Kod.gs` ialah pangkalan data. Ia menyemak kod dan peranan bagi setiap permintaan: admin, guru, pengawas.
- `sheet.js` menghantar dan menerima perubahan. `app.js` ialah skrin dan pengiraan mata.
- Selepas menukar fail yang disenaraikan dalam `sw.js`, naikkan nombor `V` di situ.
- Selepas menukar `Kod.gs`, penyelaras perlu menampal skrip baharu (kekalkan KOD), kemudian Deploy, Manage deployments, Edit, New version.
- Ujian: `node tests/app.test.js` (perlukan Playwright).
- Ikon: `ikon/ikon.svg` ialah sumber; fail PNG dijana daripadanya. Jika ditukar, naikkan `?v=` dalam `index.html` dan `manifest.webmanifest`.
