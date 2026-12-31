/* Pembuat Video Reels Markaz Inayah (markazinayah.com/pembuat-video/). Disusun dari mesin.js, naskah.js, suara.js, reels.js. */
/* Mesin Pembuat Video Reels Markaz Inayah. Semua digambar dengan kode di kanvas 1080x1920.
   Tanpa makhluk bernyawa, tanpa musik, tanpa server. */
const MesinReels = (() => {
  const W = 1080, H = 1920, TAU = Math.PI * 2;
  const jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lembut = x => 1 - Math.pow(1 - jepit(x), 3);
  const pantul = x => { x = jepit(x); return Math.max(0, 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2)); };
  const acakTetap = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  /* a gelap, b sedang, e aksen, p kertas, t tinta, s aksen untuk latar terang */
  const WARNA = {
    hijau: { n: 'Hijau', a: '#0c3329', b: '#1d6650', e: '#e8c57a', p: '#f7f1e1', t: '#12352a', s: '#a2701a' },
    biru: { n: 'Biru', a: '#0b2747', b: '#1f5c96', e: '#ffd27a', p: '#eef4fa', t: '#10294a', s: '#b0601a' },
    toska: { n: 'Toska', a: '#083a42', b: '#148292', e: '#ffd58a', p: '#edf7f5', t: '#0c3a41', s: '#a8621a' },
    marun: { n: 'Marun', a: '#3f1020', b: '#8a2c41', e: '#f3cd8b', p: '#fbf1ea', t: '#431522', s: '#9c3b25' },
    ungu: { n: 'Ungu', a: '#2a1a4a', b: '#5d428f', e: '#f5cf83', p: '#f5f0fa', t: '#2c1c4c', s: '#8c4a9c' },
    bata: { n: 'Bata', a: '#4a1f10', b: '#a9522b', e: '#ffdf9c', p: '#fcf2e6', t: '#4a2212', s: '#ab4a1c' },
    zaitun: { n: 'Zaitun', a: '#262e12', b: '#66752e', e: '#f2dc8c', p: '#f7f6e6', t: '#2b3314', s: '#7c6a12' },
    mawar: { n: 'Mawar', a: '#4a1734', b: '#b04b78', e: '#ffd9b8', p: '#fdf1f3', t: '#4b1835', s: '#a83a68' },
    langit: { n: 'Langit', a: '#0f3a5e', b: '#3a8fc4', e: '#ffe08a', p: '#eef7fc', t: '#113a5c', s: '#b55a12' },
    kopi: { n: 'Kopi', a: '#2b1b12', b: '#7a5237', e: '#f0cf9a', p: '#f8f0e4', t: '#33211a', s: '#94551f' },
    emas: { n: 'Hitam Emas', a: '#0d0c0a', b: '#3b3018', e: '#e9c46a', p: '#faf5e6', t: '#1d1809', s: '#8f6a10' },
    zamrud: { n: 'Zamrud', a: '#04342a', b: '#0b8a66', e: '#ffe39a', p: '#ecfaf3', t: '#06372b', s: '#9a6b08' },
    nila: { n: 'Nila', a: '#171c4d', b: '#4650b4', e: '#ffd98f', p: '#f0f1fc', t: '#191e50', s: '#a3541f' },
    delima: { n: 'Delima', a: '#4c0d12', b: '#b3262f', e: '#ffd7a1', p: '#fff2ef', t: '#4e1014', s: '#a5202a' },
    jingga: { n: 'Jingga', a: '#54260a', b: '#cf6a1c', e: '#fff0b8', p: '#fff5ea', t: '#55280c', s: '#b04a0c' },
    pasir: { n: 'Pasir', a: '#4b3d28', b: '#a58a5e', e: '#fff0c9', p: '#fbf6eb', t: '#46392a', s: '#8b5e1b' },
    pirus: { n: 'Pirus', a: '#063f47', b: '#19a7a5', e: '#ffe5a3', p: '#eafafa', t: '#08424a', s: '#a5570f' },
    lembayung: { n: 'Lembayung', a: '#331444', b: '#9250a8', e: '#ffdba6', p: '#f9f1fb', t: '#361647', s: '#9a3f86' },
    baja: { n: 'Baja', a: '#1b2a38', b: '#53718a', e: '#ffd58a', p: '#f0f4f7', t: '#1d2d3b', s: '#97601a' },
    arang: { n: 'Arang', a: '#181b1f', b: '#414a54', e: '#f2c14e', p: '#f4f4f1', t: '#1d2125', s: '#9a6a00' }
  };

  const IKON = {
    masjid: ['Masjid', 'M8 56V36h48v20zM19 36c0-11 13-12 13-22 0 10 13 11 13 22M32 14V7M26 56V47a6 6 0 0 1 12 0v9'],
    buku: ['Buku', 'M32 16C26 11 16 10 7 12v38c9-2 19-1 25 4 6-5 16-6 25-4V12c-9-2-19-1-25 4zM32 16v38M14 21c5-1 9 0 12 2M14 30c5-1 9 0 12 2M50 21c-5-1-9 0-12 2M50 30c-5-1-9 0-12 2'],
    jam: ['Jam', 'M32 8a24 24 0 1 0 .01 0zM32 18v14l10 7'],
    hati: ['Hati', 'M32 55C10 39 7 29 7 23a12.5 12.5 0 0 1 25-3 12.5 12.5 0 0 1 25 3c0 6-3 16-25 32z'],
    bulan: ['Bulan', 'M41 9a24 24 0 1 0 14 34A21 21 0 0 1 41 9zM49 14l2 5 5 1-4 4 1 5-4-3-5 3 1-5-4-4 5-1z'],
    koin: ['Harta', 'M24 18a16 6 0 1 0 .01 0zM8 24v10c0 3 7 6 16 6s16-3 16-6V24M8 34v10c0 3 7 6 16 6 5 0 10-1 13-3M44 34a12 12 0 1 0 .01 0zM44 40v12'],
    air: ['Air', 'M32 7c10 14 17 22 17 32a17 17 0 0 1-34 0C15 29 22 21 32 7zM23 40a9 9 0 0 0 8 9'],
    rumah: ['Rumah', 'M7 32 32 10l25 22M14 27v28h36V27M26 55V40h12v15'],
    timbang: ['Timbangan', 'M32 8v46M20 56h24M10 18h44M10 18 3 38h14zM54 18l-7 20h14zM3 38a7 6 0 0 0 14 0M47 38a7 6 0 0 0 14 0'],
    lampu: ['Pelita', 'M32 5v8M20 13h24l-4 8H24zM24 21c-9 6-9 22 0 28h16c9-6 9-22 0-28M26 49l-4 8h20l-4-8M32 42c-6-4-3-9 0-13 3 4 6 9 0 13z'],
    tanya: ['Tanya', 'M32 7a25 25 0 1 0 .01 0zM24 26a8 8 0 1 1 12 7c-3 2-4 3-4 7M32 47v1'],
    awas: ['Peringatan', 'M32 8 5 55h54zM32 25v15M32 47v1'],
    benar: ['Benar', 'M32 7a25 25 0 1 0 .01 0zM20 33l9 9 17-19'],
    kunci: ['Kunci', 'M20 20a12 12 0 1 0 .01 0zM32 32h26v9M48 32v7'],
    daun: ['Daun', 'M10 54C8 26 24 10 56 9c0 31-15 46-40 41M10 54c7-15 17-25 31-32'],
    gunung: ['Gunung', 'M4 54 24 18l12 20 7-11 17 27zM17 31l7 5 6-6'],
    surya: ['Matahari', 'M32 20a12 12 0 1 0 .01 0zM32 5v7M32 52v7M5 32h7M52 32h7M13 13l5 5M46 46l5 5M51 13l-5 5M18 46l-5 5'],
    kakbah: ['Kakbah', 'M10 18 34 10l20 8v32l-22 8-22-9zM10 18l22 8 22-8M32 26v32M10 28l22 8 22-8'],
    pesan: ['Pesan', 'M8 12h48v32H30L18 55V44H8zM18 23h28M18 32h18'],
    sajadah: ['Sajadah', 'M14 10h36v44H14zM20 48V28c0-7 12-7 12-14 0 7 12 7 12 14v20zM14 54v5M22 54v5M32 54v5M42 54v5M50 54v5'],
    kurma: ['Pohon kurma', 'M32 24c2 14 1 24-2 34M32 24c-4-10-13-12-22-7M32 24c4-10 13-12 22-7M32 24c-9-2-17 4-19 13M32 24c9-2 17 4 19 13M32 24c-1-7 0-12 3-16M20 58h24'],
    pena: ['Pena', 'M50 8 22 36l-6 14 14-6 28-28zM44 14l8 8M10 57h40'],
    lentera: ['Lentera', 'M32 5v7M24 18l8-6 8 6zM20 18h24v30H20zM27 18v30M37 18v30M24 48v7h16v-7'],
    perisai: ['Perisai', 'M32 7 53 15v16c0 13-9 22-21 27C20 53 11 44 11 31V15zM23 31l7 7 12-13'],
    roda: ['Kalender', 'M10 14h44v42H10zM10 26h44M21 8v11M43 8v11M20 35h6M30 35h6M40 35h5M20 45h6M30 45h6'],
    pintu: ['Pintu', 'M14 57V26c0-12 18-12 18-20 0 8 18 8 18 20v31zM32 24v33M27 42v3M37 42v3M8 57h48'],
    unta: ['Tenda', 'M32 10 6 54h52zM32 10v10M32 28 22 54M32 28l10 26M32 6v4'],
    bintang5: ['Bintang', 'M32 8l7 16 17 2-13 12 4 17-15-9-15 9 4-17L8 26l17-2z'],
    jalan: ['Jalan', 'M22 8 8 56M42 8l14 48M32 10v8M32 26v9M32 44v11']
  };
  const KUNCI = [
    ['kakbah', /ka.?bah|haji|umrah|tawaf|ihram|makkah|mekah/i], ['koin', /utang|piutang|harta|uang|zakat|sedekah|infak|riba|dagang|dinar|dirham|jual|beli|rezeki/i],
    ['masjid', /masjid|sal[aeo]t|shalat|sujud|rukuk|imam|azan|jamaah|jumat/i], ['air', /wudu|bersuci|\bair\b|zamzam|mandi|hujan|minum/i],
    ['bintang5', /\bdoa\b|berdoa|memohon|munajat/i], ['sajadah', /sal[aeo]t|shalat|sujud/i], ['hati', /zikir|dzikir|istigfar|selawat|shalawat/i], ['pintu', /tobat|taubat|surga|ampun/i], ['roda', /tahun|pekan|jadwal|tanggal|jumat|senin|kamis/i], ['bintang5', /hadiah|pahala|balasan|karunia/i], ['perisai', /lindung|benteng|jaga|perisai/i], ['kurma', /kurma|buka puasa|madinah|sahur/i], ['pena', /menulis|catat|tulis/i], ['bulan', /malam|ramad|puasa|rajab|sya.?ban|bulan|sahur|tahajud/i], ['buku', /qur|ilmu|belajar|kitab|membaca|hadis|tafsir|ayat|ulama/i],
    ['jam', /waktu|umur|tenggang|menunggu|segera|menunda|hari|kiamat/i], ['rumah', /rumah|keluarga|orang tua|\bibu\b|ayah|anak|suami|istri/i],
    ['timbang', /adil|zalim|hisab|timbang|\bhak\b|hukum/i], ['awas', /dosa|neraka|jangan|haram|dilarang|bahaya|azab|maksiat/i],
    ['kunci', /tobat|taubat|ampun|surga/i], ['hati', /hati|cinta|sayang|ikhlas|tenang|tenteram|sedih|gelisah|sabar|lapang/i],
    ['pesan', /lisan|ucap|berkata|nasihat|menasihati|doa|berdoa/i], ['jalan', /jalan|safar|perjalanan|hidayah|petunjuk/i],
    ['surya', /pagi|cahaya|matahari|dhuha|syukur|nikmat/i], ['tanya', /\?/]
  ];
  const tebakIkon = (s, lewati = []) => (KUNCI.find(k => k[1].test(s) && !lewati.includes(k[0])) || [['lampu', 'pesan', 'surya', 'buku', 'daun', 'jalan'].find(k => !lewati.includes(k)) || 'lampu'])[0];
  const jalur = {}; const path = k => jalur[k] || (jalur[k] = new Path2D(IKON[k][1]));

  function ikon(g, k, x, y, u, warna, p, tebal = 2.6) {
    if (!IKON[k] || p <= 0) return;
    g.save(); g.translate(x, y); g.scale(u / 64, u / 64); g.strokeStyle = warna; g.lineWidth = tebal; g.lineCap = g.lineJoin = 'round';
    if (p < 1) g.setLineDash([190 * p, 400]);
    g.stroke(path(k)); g.restore();
  }

  /* ---------- Tata huruf ---------- */
  const AR = '"Amiri Quran Reels",Amiri,serif';
  const H_ = { teks: 'Poppins,Amiri,system-ui,sans-serif', kapur: '"Patrick Hand",Poppins,Amiri,cursive', kitab: 'Lora,Amiri,serif', padat: 'Oswald,Poppins,Amiri,sans-serif', lembut: '"Plus Jakarta Sans",Poppins,Amiri,sans-serif', bulat: 'Nunito,Poppins,Amiri,sans-serif', geometris: 'Montserrat,Poppins,Amiri,sans-serif', anggun: '"Playfair Display",Lora,Amiri,serif', buku: 'Merriweather,Lora,Amiri,serif', poster: '"Bebas Neue",Oswald,Amiri,sans-serif', santai: 'Caveat,"Patrick Hand",Amiri,cursive', klasik: 'Amiri,serif' };
  const HURUF_AR = { amiri: 'Amiri', naskh: 'Noto Naskh', syahrazad: 'Scheherazade' }, HAR = { amiri: 'Amiri,serif', naskh: '"Noto Naskh Arabic",Amiri,serif', syahrazad: '"Scheherazade New",Amiri,serif' };
  const HURUF = { teks: 'Poppins', lembut: 'Jakarta', kitab: 'Lora', padat: 'Oswald', kapur: 'Tulisan tangan', bulat: 'Nunito', geometris: 'Montserrat', anggun: 'Playfair', buku: 'Merriweather', poster: 'Bebas', santai: 'Caveat', klasik: 'Amiri' };
  const GERAK = { naik: 'Naik', sapu: 'Muncul dari bawah', ketik: 'Ketik', besar: 'Membesar', geser: 'Geser', pudar: 'Pudar', jatuh: 'Jatuh', putar: 'Berputar', baris: 'Per baris', gelombang: 'Gelombang', denyut: 'Denyut', buka: 'Tirai kata' };
  const GERAK_I = { denyut: 'Berdenyut', layang: 'Melayang', goyang: 'Bergoyang', putar: 'Berputar', loncat: 'Meloncat', gambar: 'Digambar ulang' };
  const PINDAH = { pudar: 'Pudar', geser: 'Geser', angkat: 'Angkat', zoom: 'Zoom', tirai: 'Tirai', lingkar: 'Lingkaran', bintang: 'Bintang', belah: 'Pintu', bilah: 'Bilah', miring: 'Sapuan miring', putar: 'Berputar', turun: 'Turun' };
  const simpan = new Map();
  function katakan(s, rtl) {
    let on = false; const o = [];
    /* frasa Arab di tengah kalimat Latin harus tetap satu kesatuan, kalau tidak urutannya terbalik */
    if (!rtl) s = String(s).replace(/[\u0600-\u06ff]+(?:\s+[\u0600-\u06ff]+)+/g, m => m.replace(/\s+/g, '\u00a0'));
    String(s).split(/[ \t\n]+/).filter(Boolean).forEach(w => {
      let hi = on; if (/^[“"(‘]*\*/.test(w)) { on = hi = true; }
      const tutup = /\*[^\w*]*$/.test(w) && (w.match(/\*/g).length > 1 || !/^[“"(‘]*\*/.test(w));
      if (tutup) on = false; o.push({ s: w.replace(/\*/g, ''), hi });
    });
    return o.filter(k => k.s);
  }
  function kataPenting(o) {
    if (o.some(k => k.hi) || o.length < 4) return o;
    const umum = /^(seseorang|sesungguhnya|merupakan|bagaimana|sebagaimana|kemudian|terhadap|sementara|sedangkan|beberapa|melainkan|meskipun|apabila|tersebut|walaupun)$/i;
    let b = -1, n = 6; o.forEach((k, i) => { const c = k.s.replace(/[^\p{L}]/gu, ''); if (c.length > n && !umum.test(c) && !/^(me[mnlrwy]|meng|di[a-z]{5}|ber[a-z]{6})/i.test(c)) { n = c.length; b = i; } });
    return b < 0 ? o : o.map((k, i) => i === b ? { s: k.s, hi: true } : k);
  }
  function tata(g, s, o) {
    const kunci = [s, o.f, o.b, o.maks, o.min, o.w, o.h, o.lh, o.oto ? 1 : 0].join('|'); let r = simpan.get(kunci); if (r) return r;
    let kata = katakan(s, o.rtl); if (o.oto) kata = kataPenting(kata);
    for (let u = o.maks; ; u -= 2) {
      g.font = o.b + ' ' + u + 'px ' + o.f; const sp = g.measureText(' ').width * (o.rtl ? 1.15 : 1), br = []; let L = { k: [], w: 0 }, lebar = 0;
      kata.forEach(k => { const w = g.measureText(k.s).width; lebar = Math.max(lebar, w); if (L.k.length && L.w + sp + w > o.w) { br.push(L); L = { k: [], w: 0 }; } const x = L.k.length ? L.w + sp : 0; L.k.push({ s: k.s, hi: k.hi, x, w }); L.w = x + w; });
      if (L.k.length) br.push(L);
      const h = br.length * u * o.lh;
      if ((h <= o.h && lebar <= o.w) || u <= o.min) { r = { u, br, h, lh: u * o.lh, font: g.font, n: kata.length }; break; }
    }
    if (simpan.size > 400) simpan.clear(); simpan.set(kunci, r); return r;
  }
  /* Gambar blok kata demi kata. gerak: naik, sapu, ketik, besar */
  function tulis(g, T, o) {
    g.font = T.font; g.textBaseline = 'alphabetic'; g.direction = o.rtl ? 'rtl' : 'ltr'; g.textAlign = o.rtl ? 'right' : 'left';
    let n = 0; const jeda = o.lama / Math.max(1, T.n);
    T.br.forEach((L, i) => {
      const x0 = o.rata === 'kiri' ? o.x : o.x + (o.w - L.w) / 2, y = o.y + i * T.lh + T.lh * (o.rtl ? .66 : .74);
      L.k.forEach(k => {
        let e = (o.t - n * jeda) / (o.gerak === 'ketik' ? .12 : .45); n++; if (o.gerak === 'baris') e = (o.t - i * o.lama / T.br.length) / .6; if (e <= 0) return;
        const z = lembut(e), x = o.rtl ? x0 + L.w - k.x : x0 + k.x, kiri = o.rtl ? x - k.w : x; g.save();
        if (k.hi && o.stabilo) { g.globalAlpha *= 1; g.fillStyle = o.stabilo; const m = T.u * .1; g.beginPath(); g.moveTo(kiri - m, y - T.u * .72); g.lineTo(kiri - m + (k.w + 2 * m) * z, y - T.u * .78); g.lineTo(kiri - m + (k.w + 2 * m) * z, y + T.u * .2); g.lineTo(kiri - m, y + T.u * .24); g.fill(); }
        g.fillStyle = k.hi ? o.aksen : o.warna;
        if (o.gerak === 'sapu' && o.gaya !== 'pijar') { g.beginPath(); g.rect(kiri - 12, y - T.u * 1.5, (k.w + 24), T.u * 2.3); g.clip(); g.translate(0, (1 - z) * T.u * 1.2); g.globalAlpha *= jepit(e * 2); }
        else if (o.gerak === 'besar') { const c = .6 + .4 * pantul(e); g.translate(kiri + k.w / 2, y - T.u * .3); g.scale(c, c); g.translate(-kiri - k.w / 2, -y + T.u * .3); g.globalAlpha *= jepit(e * 2.5); }
        else if (o.gerak === 'geser') { g.translate((o.rtl ? -1 : 1) * (1 - z) * 90, 0); g.globalAlpha *= z; }
        else if (o.gerak === 'jatuh') { g.translate(0, -(1 - pantul(e)) * 120); g.globalAlpha *= jepit(e * 2); }
        else if (o.gerak === 'putar') { g.translate(kiri + k.w / 2, y - T.u * .3); g.rotate((1 - z) * -.5); g.scale(.7 + .3 * z, .7 + .3 * z); g.translate(-kiri - k.w / 2, -y + T.u * .3); g.globalAlpha *= z; }
        else if (o.gerak === 'baris') { g.translate((1 - z) * -60, 0); g.globalAlpha *= z; }
        else if (o.gerak === 'gelombang') { g.translate(0, (1 - z) * 50 + Math.sin(o.t * 2.2 + n * .55) * 5); g.globalAlpha *= z; }
        else if (o.gerak === 'denyut') { const c = (k.hi ? 1 + .045 * Math.sin(o.t * 4) : 1) * (.85 + .15 * z); g.translate(kiri + k.w / 2, y - T.u * .3); g.scale(c, c); g.translate(-kiri - k.w / 2, -y + T.u * .3); g.globalAlpha *= z; }
        else if (o.gerak === 'buka' && o.gaya !== 'pijar') { g.beginPath(); g.rect(o.rtl ? kiri + k.w * (1 - z) - 10 : kiri - 10, y - T.u * 1.5, k.w * z + 20, T.u * 2.4); g.clip(); }
        else if (o.gerak === 'pudar') g.globalAlpha *= jepit(e * .8);
        else if (o.gerak === 'naik') { g.translate(0, (1 - z) * 42); g.globalAlpha *= z; }
        if (o.gaya === 'bayang') { g.shadowColor = '#000000a0'; g.shadowBlur = T.u * .18; g.shadowOffsetY = T.u * .06; } else if (o.gaya === 'tepi') { g.strokeStyle = o.lawan; g.lineWidth = T.u * .13; g.lineJoin = 'round'; g.strokeText(k.s, x, y); } else if (o.gaya === 'timbul') { const n = Math.max(4, Math.round(T.u * .1)), f = g.fillStyle; g.fillStyle = o.sisi; for (let d = n; d > 0; d -= 1.5) g.fillText(k.s, x + d * .8, y + d); g.fillStyle = f; } else if (o.gaya === 'pijar') { g.shadowColor = o.aksen; g.shadowBlur = T.u * .35; }
        g.fillText(k.s, x, y);
        if (k.hi && o.garis) { g.strokeStyle = o.aksen; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(kiri, y + T.u * .2); g.quadraticCurveTo(kiri + k.w * z / 2, y + T.u * .3, kiri + k.w * z, y + T.u * .18); g.stroke(); }
        g.restore();
      });
    });
    g.direction = 'ltr'; g.textAlign = 'left';
  }

  /* ---------- Latar ---------- */
  const isi = (g, c) => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
  const lereng = (g, x0, y0, x1, y1, ...c) => { const q = g.createLinearGradient(x0, y0, x1, y1); c.forEach((k, i) => q.addColorStop(i / (c.length - 1), k)); return q; };
  const pijar = (g, x, y, r, c, a) => { g.save(); g.globalAlpha *= a; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, c + '00'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };
  const kotak = (g, x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  function bintang8(g, x, y, r, a) { g.beginPath(); for (let i = 0; i < 16; i++) { const q = a + i * TAU / 16, R = i % 2 ? r * .765 : r; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(q) * R, y + Math.sin(q) * R); } g.closePath(); }
  function bukit(g, y, tinggi, f, geser, c) { g.fillStyle = c; g.beginPath(); g.moveTo(0, H); for (let x = 0; x <= W; x += 24) g.lineTo(x, y + Math.sin(x * f + geser) * tinggi + Math.sin(x * f * 2.3 + geser * 1.7) * tinggi * .35); g.lineTo(W, H); g.closePath(); g.fill(); }
  function siluetMasjid(g, x, y, s, c) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.rect(-120, -90, 240, 120); g.moveTo(-80, -90); g.bezierCurveTo(-95, -170, -20, -180, 0, -225); g.bezierCurveTo(20, -180, 95, -170, 80, -90); g.fill(); g.fillRect(-2, -250, 4, 30); [-165, 150].forEach(q => { g.fillRect(q, -250, 18, 280); g.beginPath(); g.moveTo(q - 7, -250); g.lineTo(q + 9, -300); g.lineTo(q + 25, -250); g.fill(); }); g.restore(); }

  const S0 = {};
  /* ---------- Ruang 3D sederhana: titik diproyeksikan, bidang jauh digambar lebih dulu ---------- */
  const pr = (x, y, z, cy = 900, f = 1000) => { const k = f / Math.max(60, z); return [540 + x * k, cy + y * k, k]; };
  const campurW = (a, b, t) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * jepit(t))).join() + ')'; };
  const poli = (g, t, c) => { g.fillStyle = c; g.beginPath(); t.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.fill(); };
  function bintang3(g, x, y, r, a, P, tebal = .32) {
    const n = 16, d = r * tebal, C = Math.cos(a), S_ = Math.sin(a), t = z => Array.from({ length: n }, (_, i) => { const q = i * TAU / n + .2, R = i % 2 ? r * .72 : r, X = Math.cos(q) * R, Y = Math.sin(q) * R, xx = X * C + z * S_, zz = -X * S_ + z * C, k = 900 / (900 + zz); return [x + xx * k, y + Y * k, zz]; }), A = t(-d / 2), B = t(d / 2), sisi = A.map((p, i) => { const j = (i + 1) % n; return { z: (p[2] + A[j][2] + B[i][2] + B[j][2]) / 4, p: [p, A[j], B[j], B[i]], c: .25 + .5 * Math.abs(Math.cos((i + .5) * TAU / n + .7)) }; });
    sisi.sort((u, v) => v.z - u.z).forEach(s => poli(g, s.p, campurW(P.a, P.e, s.c))); poli(g, C >= 0 ? A : B, campurW(P.e, '#ffffff', .12 + .3 * Math.abs(C)));
  }
  function kubus3(g, x, y, z, r, a, b, P, cy) {
    const v = []; for (let i = 0; i < 8; i++) { let X = (i & 1 ? 1 : -1) * r, Y = (i & 2 ? 1 : -1) * r, Z = (i & 4 ? 1 : -1) * r; [X, Z] = [X * Math.cos(a) - Z * Math.sin(a), X * Math.sin(a) + Z * Math.cos(a)]; [Y, Z] = [Y * Math.cos(b) - Z * Math.sin(b), Y * Math.sin(b) + Z * Math.cos(b)]; v.push([X + x, Y + y, Z + z]); }
    [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]].map(f => ({ f, z: f.reduce((q, i) => q + v[i][2], 0) })).sort((p, q) => q.z - p.z).slice(3).forEach(({ f }) => { const [p, q_, , r_] = f.map(i => v[i]), u = [0, 1, 2].map(i => q_[i] - p[i]), w = [0, 1, 2].map(i => r_[i] - p[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], L = Math.hypot(...n) || 1, c = Math.abs(n[0] * .35 + n[1] * .8 + n[2] * .48) / L, t = f.map(i => pr(...v[i], cy)); poli(g, t, campurW(P.a, P.b, .25 + c * .9)); g.strokeStyle = P.e; g.lineWidth = 2.5; g.globalAlpha *= .7; g.stroke(); g.globalAlpha /= .7; });
  }
  const hias3 = (g, t, P) => [[130, 300, 78, .7], [955, 360, 62, -.9], [90, 1640, 92, -.6], [985, 1690, 108, .8]].forEach(([x, y, r, v], i) => { g.save(); g.shadowColor = '#0007'; g.shadowBlur = 24; g.shadowOffsetY = 14; bintang3(g, x, y + Math.sin(t * .8 + i) * 16, r, t * v + i, P); g.restore(); });

  /* Tokoh tanpa wajah, celana di atas mata kaki. Tidak muncul bila adegan menyebut nabi, sahabat, malaikat, atau memuat dalil. */
  const SUCI = /\b(nabi|rasul|rasulullah|malaikat|jibril|sahabat|khalifah|khidir|musa|isa|ibrahim|yusuf|adam|nuh|dawud|daud|sulaiman|yunus|ayyub|maryam|hajar|ismail|ishaq|yaqub|abu|umar|utsman|ali bin|bin|binti|ibnu|ummu|aisyah|khadijah|fatimah|bilal|salman|anas|tabiin|imam)\b|ﷺ|رضي|عليه/i;
  /* adegan yang menyebut nabi atau sahabat, dan lanjutannya yang memakai kata ganti ("ia", "beliau"), tidak diberi tokoh */
  const ternaung = (A, i) => { let n = false; for (let k = 0; k <= i; k++) { const s = [A[k].teks, A[k].src].join(' '); n = SUCI.test(s) || (n && /\b(ia|dia|beliau|mereka|keduanya|lalu|kemudian|lelaki itu|orang itu)\b|nya\b/i.test(s)); } return n; };
  function orang(g, x, y, s, t, o = {}) {
    const j = o.jalan ? Math.sin(t * 6) : 0, n = Math.sin(t * 1.8 + x) * 3; g.save(); g.translate(x, y + (o.jalan ? -Math.abs(Math.cos(t * 6)) * 7 : 0)); g.scale(s * (o.balik ? -1 : 1), s); g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#00000033'; g.beginPath(); g.ellipse(0, 6, 88, 15, 0, 0, TAU); g.fill(); const kulit = o.kulit || '#c98f63', baju = o.baju || '#ffffff', cel = o.celana || '#3b4650';
    if (o.duduk) { g.fillStyle = cel; g.beginPath(); g.ellipse(0, -28, 98, 34, 0, 0, TAU); g.fill(); g.translate(0, 92); }
    else [[-22, j], [22, -j]].forEach(([a, k]) => { g.save(); g.translate(a, -150); g.rotate(k * .34); g.strokeStyle = kulit; g.lineWidth = 17; g.beginPath(); g.moveTo(0, 100); g.lineTo(0, 138); g.stroke(); g.fillStyle = '#4a3527'; g.beginPath(); g.ellipse(9, 146, 23, 9, 0, 0, TAU); g.fill(); g.fillStyle = cel; g.fillRect(-18, -4, 36, 112); g.restore(); });
    g.fillStyle = baju; g.beginPath(); g.moveTo(-50, -298 + n); g.quadraticCurveTo(0, -322 + n, 50, -298 + n); g.lineTo(64, -112); g.quadraticCurveTo(0, -98, -64, -112); g.closePath(); g.fill(); g.strokeStyle = '#00000022'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -304 + n); g.lineTo(0, -215); g.stroke();
    const tg = (a, r, r2) => { g.strokeStyle = baju; g.lineWidth = 30; const X = a * 46, Y = -280 + n, X1 = X + Math.sin(r) * 70 * a, Y1 = Y + Math.cos(r) * 70, X2 = X1 + Math.sin(r2) * 58 * a, Y2 = Y1 + Math.cos(r2) * 58; g.beginPath(); g.moveTo(X, Y); g.lineTo(X1, Y1); g.lineTo(X2, Y2); g.stroke(); g.strokeStyle = '#0000001c'; g.lineWidth = 3; g.stroke(); g.fillStyle = kulit; g.beginPath(); g.arc(X2, Y2, 15, 0, TAU); g.fill(); return [X2, Y2]; };
    if (o.sikap === 'bicara') { tg(-1, .2, .3); tg(1, .6, 2.1 + Math.sin(t * 3.4) * .28); } else if (o.sikap === 'doa') { tg(-1, .15, -2.45); tg(1, .15, -2.45); } else if (o.sikap === 'baca') { tg(-1, .2, -1.8); tg(1, .2, -1.8); g.fillStyle = '#7c4a2a'; g.fillRect(-46, -222 + n, 92, 60); g.fillStyle = '#fff8e6'; g.fillRect(-40, -218 + n, 38, 50); g.fillRect(2, -218 + n, 38, 50); } else if (o.sikap === 'pikir') { tg(-1, .3, -.9); tg(1, .5, -2.75); } else { tg(-1, .12 + j * .4, .1 + j * .3); tg(1, .12 - j * .4, .1 - j * .3); }
    g.fillStyle = kulit; g.fillRect(-14, -330 + n, 28, 34); g.save(); g.translate(0, -372 + n); g.rotate(o.tunduk ? .22 : Math.sin(t * 1.2 + x) * .03); g.fillStyle = kulit; g.beginPath(); g.ellipse(0, 0, 44, 52, 0, 0, TAU); g.fill(); if (o.jenggot) { g.fillStyle = o.jenggot; g.beginPath(); g.moveTo(-42, 4); g.quadraticCurveTo(-36, 76, 0, 82); g.quadraticCurveTo(36, 76, 42, 4); g.quadraticCurveTo(0, 36, -42, 4); g.fill(); } g.fillStyle = o.peci || '#1d2125'; g.beginPath(); g.moveTo(-46, -14); g.lineTo(-40, -58); g.quadraticCurveTo(0, -74, 40, -58); g.lineTo(46, -14); g.quadraticCurveTo(0, -30, -46, -14); g.fill(); g.restore(); g.restore();
  }
  const TEMPAT = [['majelis', /ilmu|belajar|guru|murid|kitab|nasihat|menasihati|tanya|bertanya|jawab|kajian|faedah|pelajaran/i], ['masjid', /masjid|sal[aeo]t|shalat|sujud|imam|jamaah|berjemaah|azan|jumat|zikir|doa|tobat|ampun/i], ['pasar', /utang|berutang|piutang|dagang|pedagang|jual|beli|harta|uang|menagih|penagihan|bayar|zakat|sedekah|kerja/i], ['rumah', /rumah|keluarga|ibu|ayah|orang tua|anak|suami|istri|tetangga|tamu/i], ['malam', /malam|tidur|sunyi|gelisah|sedih|menangis|sempit|gelap|tahajud/i], ['jalan', /jalan|perjalanan|pergi|safar|langkah|melangkah|menuju|datang|mengunjungi/i]];
  const tempat = (a, i) => (TEMPAT.find(k => k[1].test(a.teks || '')) || [['jalan', 'masjid', 'rumah', 'majelis'][i % 4]])[0];
  const awanD = (g, t) => { g.fillStyle = '#ffffff'; for (let i = 0; i < 4; i++) { const x = ((acakTetap(i) * 1500 + t * (14 + i * 6)) % 1500) - 210, y = 330 + i * 95; g.globalAlpha = .75; g.beginPath(); [[0, 0, 44], [48, -20, 40], [96, 0, 46], [140, 8, 30]].forEach(c => { g.moveTo(x + c[0] + c[2], y + c[1]); g.arc(x + c[0], y + c[1], c[2], 0, TAU); }); g.fill(); } g.globalAlpha = 1; };
  const jendela = (g, x, y, w, h, c, P) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + h); g.lineTo(x, y + h * .4); g.quadraticCurveTo(x, y + h * .12, x + w / 2, y); g.quadraticCurveTo(x + w, y + h * .12, x + w, y + h * .4); g.lineTo(x + w, y + h); g.closePath(); g.fill(); g.strokeStyle = P.e; g.lineWidth = 9; g.stroke(); };
  function panggung(g, k, t, P) {
    const L = 1130, lantai = (a, b) => { g.fillStyle = lereng(g, 0, L, 0, H, a, b); g.fillRect(0, L, W, H - L); };
    if (k === 'masjid') { isi(g, lereng(g, 0, 0, 0, L, P.p, P.e)); [90, 390, 690].forEach(x => jendela(g, x, 400, 300, 640, lereng(g, 0, 400, 0, 1040, '#bfe3f5', '#fff6d8'), P)); g.fillStyle = P.b; [60, 368, 668, 975].forEach(x => { g.fillRect(x, 330, 44, L - 330); g.fillRect(x - 14, 330, 72, 34); }); lantai(P.b, P.a); g.fillStyle = P.e; for (let i = 0; i < 6; i++) { g.globalAlpha = .5; bintang8(g, 90 + i * 180, 1540, 46, 0); g.fill(); } g.globalAlpha = 1; [540].forEach(x => { const a = Math.sin(t * .8) * 8; pijar(g, x + a, 380, 180, P.e, .5); g.strokeStyle = P.a; g.lineWidth = 4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + a, 320); g.stroke(); ikonLampion(g, x + a, 316, P); }); }
    else if (k === 'majelis') { isi(g, lereng(g, 0, 0, 0, L, '#f3e6cd', '#e6cfa6')); g.fillStyle = '#8a5a34'; g.fillRect(70, 380, 940, 520); for (let r = 0; r < 3; r++) { g.fillStyle = '#5f3c22'; g.fillRect(90, 398 + r * 166, 900, 150); for (let i = 0; i < 20; i++) { const h = 92 + acakTetap(i + r * 21) * 46; g.fillStyle = [P.b, P.s, P.a, '#a33b2f', '#c79a3b'][Math.floor(acakTetap(i * 3 + r) * 5)]; g.fillRect(102 + i * 44, 546 + r * 166 - h, 36, h); g.fillStyle = P.e; g.fillRect(102 + i * 44, 560 + r * 166 - h, 36, 6); } } lantai('#a9744a', '#6e4526'); g.fillStyle = P.b; g.beginPath(); g.ellipse(540, 1440, 520, 150, 0, 0, TAU); g.fill(); g.strokeStyle = P.e; g.lineWidth = 8; g.beginPath(); g.ellipse(540, 1440, 480, 126, 0, 0, TAU); g.stroke(); }
    else if (k === 'pasar') { isi(g, lereng(g, 0, 0, 0, L, '#8fd0ee', '#fdf1cf')); awanD(g, t); [[-40, P.b], [360, P.s], [760, '#b5452f']].forEach(([x, c], i) => { g.fillStyle = '#c79a66'; g.fillRect(x + 20, 640, 340, L - 640); g.fillStyle = '#6b4527'; g.fillRect(x + 60, 760, 260, 180); for (let q = 0; q < 6; q++) { g.fillStyle = q % 2 ? '#fff7e6' : c; g.beginPath(); g.moveTo(x + 10 + q * 60, 600); g.lineTo(x + 70 + q * 60, 600); g.lineTo(x + 72 + q * 60, 720); g.arc(x + 41 + q * 60, 720, 31, 0, Math.PI); g.fill(); } g.fillStyle = '#8a5a34'; g.fillRect(x + 40, 940, 300, 190); for (let q = 0; q < 6; q++) { g.fillStyle = [P.e, '#d9622b', '#7ba23f'][(q + i) % 3]; g.beginPath(); g.arc(x + 70 + q * 48, 930, 26, 0, TAU); g.fill(); } }); lantai('#d9b98a', '#a88455'); }
    else if (k === 'rumah') { isi(g, lereng(g, 0, 0, 0, L, P.p, '#f0dcc0')); jendela(g, 90, 420, 330, 470, lereng(g, 0, 420, 0, 890, '#9fd6f0', '#fff3cf'), P); g.fillStyle = '#7c5233'; g.fillRect(680, 520, 290, L - 520); g.fillStyle = '#8f6240'; g.fillRect(704, 550, 242, L - 550); g.fillStyle = P.e; g.beginPath(); g.arc(728, 860, 12, 0, TAU); g.fill(); g.strokeStyle = P.e; g.lineWidth = 10; g.strokeRect(490, 470, 140, 180); bintang8(g, 560, 560, 46, t * .2); g.fillStyle = P.b; g.fill(); lantai('#c08e5f', '#80552f'); g.fillStyle = P.s; g.globalAlpha = .85; g.beginPath(); g.ellipse(540, 1450, 470, 130, 0, 0, TAU); g.fill(); g.globalAlpha = 1; g.fillStyle = '#5f7d3a'; for (let i = 0; i < 7; i++) { g.save(); g.translate(480, 1120); g.rotate(-1.1 + i * .36 + Math.sin(t + i) * .03); g.beginPath(); g.ellipse(0, -90, 18, 88, 0, 0, TAU); g.fill(); g.restore(); } g.fillStyle = '#b5663a'; g.fillRect(440, 1070, 80, 80); }
    else if (k === 'malam') { MODEL.malam.latar(g, t, P); g.fillStyle = P.a; g.fillRect(0, 700, 190, 500); g.fillRect(900, 620, 200, 600); [[40, 780], [110, 860], [940, 700], [1010, 800]].forEach(([x, y], i) => { g.globalAlpha = .6 + .3 * Math.sin(t + i); g.fillStyle = P.e; g.fillRect(x, y, 40, 56); }); g.globalAlpha = 1; lantai(P.a, '#05080f'); }
    else { isi(g, lereng(g, 0, 0, 0, L, '#7cc4ea', '#fff2cc')); pijar(g, 860, 360, 260, '#fff3b8', .9); g.fillStyle = '#fff6cf'; g.beginPath(); g.arc(860, 360, 70, 0, TAU); g.fill(); awanD(g, t); bukit(g, 930, 60, .005, 1, '#a5c48a'); siluetMasjid(g, 250, 1080, 1, P.b); bukit(g, 1080, 30, .006, 2.4, '#7fae63'); lantai('#c9b48c', '#93794f'); g.fillStyle = '#e2d2ad'; g.beginPath(); g.moveTo(430, L); g.lineTo(650, L); g.lineTo(1000, H); g.lineTo(80, H); g.fill(); [130, 960].forEach((x, i) => { g.strokeStyle = '#7a5433'; g.lineWidth = 24; g.beginPath(); g.moveTo(x, 1180); g.quadraticCurveTo(x + 14, 960, x, 780); g.stroke(); g.fillStyle = '#4e8a3c'; for (let q = 0; q < 8; q++) { g.save(); g.translate(x, 780); g.rotate(q * TAU / 8 + Math.sin(t * .9 + i) * .05); g.beginPath(); g.ellipse(74, 0, 82, 17, .25, 0, TAU); g.fill(); g.restore(); } }); }
  }
  const drama = beda => ({ gelap: 0, luar: 1, drama: 1, gerak: 'ketik', huruf: 'lembut', latar(g, t, P, i, q) {
    const A = S0.A || {}, k = beda && beda !== 'drama' ? beda : tempat(A, i); panggung(g, k, t, P); g.fillStyle = lereng(g, 0, 0, 0, 420, P.a + 'd0', P.a + '00'); g.fillRect(0, 0, W, 420);
    if (!/^(teks|judul)$/.test(A.j) || SUCI.test([A.teks, A.src].join(' ')) || S0.tanpaTokoh) return; const e = lembut(q / 1.2), dua = /tanya|jawab|berkata|orang lain|saudara|teman|sahabatnya|tetangga|pembeli|penagih|nasihat|kepada|kita/i.test(A.teks || ''), s = 1.35;
    if (k === 'majelis') { orang(g, 300, 1400, s, t, { duduk: 1, baju: '#f7f3e8', jenggot: '#5b4636', peci: '#ffffff', sikap: 'bicara' }); orang(g, 780, 1430, s, t + 1, { duduk: 1, baju: P.b, balik: 1, sikap: i % 2 ? 'baca' : 'pikir' }); }
    else if (k === 'masjid') orang(g, 540, 1470, s * 1.05, t, { baju: '#ffffff', celana: '#d9d2c0', peci: '#ffffff', sikap: 'doa', tunduk: 1 });
    else if (k === 'malam') orang(g, 540, 1420, s, t, { duduk: 1, baju: P.b, sikap: 'pikir', tunduk: 1 });
    else if (dua) { orang(g, -120 + 440 * e, 1460, s, t, { baju: P.b, jalan: e < .97, sikap: 'bicara' }); orang(g, 780, 1460, s, t + 2, { baju: '#f3e7cf', balik: 1, jenggot: '#4a3728', peci: '#ffffff', sikap: i % 2 ? 'pikir' : '' }); }
    else orang(g, -120 + (660 + Math.min(q, 14) * 14) * e, 1460, s * 1.05, t, { baju: P.b, jalan: k === 'jalan' || e < .97, sikap: k === 'jalan' ? '' : 'pikir' });
  } });

  const MODEL = {
    cahaya: { n: 'Cahaya', gelap: 1, gerak: 'naik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 300, H, P.b, P.a, P.a)); pijar(g, 540 + Math.sin(t * .35) * 260, 420 + Math.cos(t * .28) * 90, 820, P.b, .95); pijar(g, 880 + Math.cos(t * .3) * 120, 1500, 520, P.e, .13);
      g.save(); g.translate(540, -160); for (let i = 0; i < 7; i++) { g.save(); g.rotate((i - 3) * .23 + Math.sin(t * .2 + i) * .05); g.globalAlpha = .045; g.fillStyle = P.e; g.beginPath(); g.moveTo(-20, 0); g.lineTo(20, 0); g.lineTo(120, 1700); g.lineTo(-120, 1700); g.fill(); g.restore(); } g.restore();
      g.fillStyle = P.e; for (let i = 0; i < 46; i++) { const y = (((acakTetap(i) - t * (.014 + acakTetap(i + 90) * .03)) % 1) + 1) % 1; g.globalAlpha = .12 + .4 * Math.abs(Math.sin(t * .9 + i)); g.beginPath(); g.arc((acakTetap(i + 40) + Math.sin(t * .4 + i) * .015) * W, y * H, 2 + acakTetap(i + 7) * 5, 0, TAU); g.fill(); } g.globalAlpha = 1; } },
    kertas: { n: 'Kertas', gelap: 0, gerak: 'sapu', rata: 'kiri', stabilo: 1, latar(g, t, P) {
      isi(g, P.b); g.save(); g.globalAlpha = .1; g.strokeStyle = '#fff'; g.lineWidth = 2; for (let i = -10; i < 24; i++) { g.beginPath(); g.moveTo(i * 90 + (t * 9) % 90, 0); g.lineTo(i * 90 - 900 + (t * 9) % 90, H); g.stroke(); } g.restore(); pijar(g, 200, 200, 800, P.e, .16); },
      panel(g, b, t, P, i) { const e = pantul(t / .5), m = (i % 2 ? 1 : -1) * .012; g.save(); g.translate(540, b.y + b.h / 2 + (1 - e) * 260); g.rotate(m + (1 - e) * .05); const x = -475, y = -b.h / 2 - 90, h = b.h + 180;
        const sobek = d => { g.beginPath(); g.moveTo(x + d, y + d); for (let q = 0; q <= 950; q += 25) g.lineTo(x + q + d, y + d + acakTetap(q + i) * 9); for (let q = 0; q <= h; q += 30) g.lineTo(x + 950 + d - acakTetap(q + i + 3) * 8, y + q + d); for (let q = 950; q >= 0; q -= 25) g.lineTo(x + q + d, y + h + d - acakTetap(q + i + 8) * 16); g.closePath(); };
        g.fillStyle = '#00000040'; sobek(16); g.fill(); g.fillStyle = P.p; sobek(0); g.fill(); g.strokeStyle = P.t + '14'; g.lineWidth = 2; for (let q = y + 80; q < y + h - 30; q += 62) { g.beginPath(); g.moveTo(x + 24, q); g.lineTo(x + 926, q); g.stroke(); }
        [[-1, -.1], [1, .12]].forEach(([s, r]) => { g.save(); g.translate(s * 360, y + 2); g.rotate(r); g.fillStyle = P.e + 'e0'; g.fillRect(-95, -28, 190, 56); g.fillStyle = '#ffffff55'; for (let q = -85; q < 90; q += 34) g.fillRect(q, -28, 12, 56); g.restore(); }); g.restore(); } },
    papan: { n: 'Papan Tulis', gelap: 1, gerak: 'ketik', huruf: 'kapur', garis: 1, latar(g, t, P) {
      isi(g, lereng(g, 0, 0, W, H, P.a, P.a, P.b)); g.fillStyle = '#ffffff'; for (let i = 0; i < 26; i++) { g.save(); g.globalAlpha = .018 + acakTetap(i) * .025; g.translate(acakTetap(i + 3) * W, acakTetap(i + 5) * H); g.rotate(-.35); g.fillRect(-320, -26, 640, 40 + acakTetap(i + 9) * 50); g.restore(); }
      g.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { g.globalAlpha = .1 + acakTetap(i) * .2; g.fillRect(acakTetap(i + 1) * W, ((acakTetap(i + 2) + t * .012 * acakTetap(i + 4)) % 1) * H, 2.5, 2.5); } g.globalAlpha = 1;
      g.strokeStyle = '#8b5a2b'; g.lineWidth = 56; g.strokeRect(10, 10, W - 20, H - 20); g.strokeStyle = '#b57d45'; g.lineWidth = 9; g.strokeRect(38, 38, W - 76, H - 76); } },
    bintang: { n: 'Bintang', gelap: 1, gerak: 'naik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, W, H, P.a, P.b, P.a)); g.save(); g.strokeStyle = P.e; g.lineWidth = 2.5; for (let y = -1; y < 9; y++) for (let x = -1; x < 6; x++) { const X = x * 240 + (y % 2 ? 120 : 0), Y = y * 240 + 20; g.globalAlpha = .1 + .09 * Math.sin(t * .8 + x + y * .7); bintang8(g, X, Y, 118, t * .12 * (y % 2 ? 1 : -1)); g.stroke(); bintang8(g, X, Y, 64, -t * .16); g.stroke(); } g.restore(); },
      panel(g, b, t, P) { const e = lembut(t / .5), y = b.y - 80, h = b.h + 160; g.save(); g.globalAlpha *= e; kotak(g, 70, y, 940, h, 46); g.fillStyle = P.a + 'ee'; g.fill(); g.strokeStyle = P.e; g.lineWidth = 5; g.stroke(); kotak(g, 88, y + 18, 904, h - 36, 34); g.lineWidth = 2; g.stroke(); [y, y + h].forEach(q => { bintang8(g, 540, q, 44, t * .5); g.fillStyle = P.e; g.fill(); bintang8(g, 540, q, 24, -t * .5); g.fillStyle = P.a; g.fill(); }); g.restore(); } },
    tegas: { n: 'Tegas', gelap: 1, gerak: 'besar', rata: 'kiri', latar(g, t, P, i, q) {
      const c = [[P.a, P.b, P.e], [P.b, P.a, P.e], [P.t, P.s, P.e]][i % 3], e = lembut(q / .6); isi(g, c[0]); g.fillStyle = c[1];
      if (i % 3 === 0) { g.beginPath(); g.arc(1080, 260, 560 * e, 0, TAU); g.fill(); } else if (i % 3 === 1) { g.beginPath(); g.moveTo(0, H); g.lineTo(W * e, H); g.lineTo(0, H - 900 * e); g.fill(); } else { g.fillRect(0, 0, 60 * e, H); g.beginPath(); g.arc(860, 1640, 380 * e, 0, TAU); g.fill(); }
      g.fillStyle = c[2]; g.save(); g.translate(930, 1590); g.rotate(q * .3); g.globalAlpha = e; for (let k = 0; k < 8; k++) { g.rotate(TAU / 8); g.fillRect(30, -7, 52, 14); } g.restore(); } },
    senja: { n: 'Senja', gelap: 1, gerak: 'naik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, 1800, P.a, P.a, P.b, P.b, P.e)); const y = 1545 - Math.min(t, 40) * 1.6; pijar(g, 880, y, 520, P.e, .75); g.fillStyle = '#fff3d2'; g.beginPath(); g.arc(880, y, 104, 0, TAU); g.fill();
      g.fillStyle = '#ffffff'; for (let i = 0; i < 5; i++) { const x = ((acakTetap(i) * 1500 + t * (10 + i * 4)) % 1600) - 260, Y = 240 + i * 210; g.globalAlpha = .1; g.beginPath(); g.ellipse(x, Y, 210, 24, 0, 0, TAU); g.ellipse(x + 90, Y - 22, 120, 26, 0, 0, TAU); g.fill(); } g.globalAlpha = 1;
      bukit(g, 1610, 45, .0052, t * .03, P.b); siluetMasjid(g, 250, 1700, .72, P.a); bukit(g, 1700, 36, .0043, 2 + t * .06, P.a); g.save(); g.globalAlpha = .55; bukit(g, 1800, 34, .006, 4 + t * .1, '#000000'); g.restore();
      g.fillStyle = lereng(g, 0, 300, 0, 1450, P.a + '00', P.a + '80', P.a + '00'); g.fillRect(0, 300, W, 1150); } },
    malam: { n: 'Malam', gelap: 1, gerak: 'sapu', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, H, '#05080f', P.a, P.b)); g.fillStyle = '#fff'; for (let i = 0; i < 130; i++) { g.globalAlpha = .2 + .7 * Math.abs(Math.sin(t * (.4 + acakTetap(i)) + i)); g.beginPath(); g.arc(acakTetap(i + 1) * W, acakTetap(i + 2) * 1500, 1 + acakTetap(i + 3) * 2.6, 0, TAU); g.fill(); } g.globalAlpha = 1;
      const c = document.createElement ? bulanSabit(P) : null; pijar(g, 860, 400, 300, P.e, .28); if (c) g.drawImage(c, 770, 310 + Math.sin(t * .5) * 8);
      const k = (t % 7) / .9; if (k < 1) { g.strokeStyle = '#ffffffaa'; g.lineWidth = 4; g.beginPath(); g.moveTo(100 + k * 420, 330 + k * 160); g.lineTo(20 + k * 420, 300 + k * 160); g.stroke(); }
      bukit(g, 1600, 70, .0046, t * .04, P.a); g.save(); g.globalAlpha = .6; bukit(g, 1730, 46, .006, 3 + t * .07, '#000'); g.restore(); } },
    lengkung: { n: 'Lengkung', gelap: 0, gerak: 'naik', latar(g, t, P) {
      isi(g, P.b); g.save(); g.strokeStyle = P.e; g.lineWidth = 2; for (let y = 0; y < 13; y++) for (let x = 0; x < 8; x++) { g.globalAlpha = .28; bintang8(g, x * 160, y * 160, 74, Math.PI / 16 + Math.sin(t * .3) * .08); g.stroke(); } g.restore();
      const lk = (d, c) => { g.beginPath(); g.moveTo(60 + d, H); g.lineTo(60 + d, 760); g.bezierCurveTo(60 + d, 420, 420, 330 + d * .5, 540, 130 + d * 1.5); g.bezierCurveTo(660, 330 + d * .5, 1020 - d, 420, 1020 - d, 760); g.lineTo(1020 - d, H); g.closePath(); g.fillStyle = c; g.fill(); };
      g.save(); g.shadowColor = '#0006'; g.shadowBlur = 40; lk(0, P.e); g.restore(); lk(14, P.a); lk(26, P.p); pijar(g, 540, 760, 620, '#ffffff', .8);
      const a = Math.sin(t * .9) * .035; [[250, 300], [830, 300]].forEach(([x, l], i) => { g.save(); g.translate(x, 0); g.rotate(i ? a : -a); g.strokeStyle = P.e; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, l - 150); g.stroke(); pijar(g, 0, l - 90, 130, '#fff0b8', .55 + .15 * Math.sin(t * 3 + i)); g.restore(); ikonLampion(g, x + Math.sin(i ? -a : a) * l, l - 150, P); }); } },
    langit: { n: 'Langit', gelap: 0, gerak: 'naik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, H, '#ffffff', P.p, P.p)); pijar(g, 860, 240, 620, P.e, .7); g.fillStyle = P.b; for (let i = 0; i < 7; i++) { const x = ((acakTetap(i) * 1700 + t * (12 + i * 5)) % 1700) - 320, y = [150, 1480, 1640, 330, 1560, 1760, 1820][i], k = .8 + acakTetap(i + 3) * .9; g.globalAlpha = .13; g.beginPath(); [[0, 0, 90], [85, -38, 78], [170, 0, 88], [250, 14, 58], [-70, 18, 54]].forEach(c => { g.moveTo(x + c[0] * k + c[2] * k, y + c[1] * k); g.arc(x + c[0] * k, y + c[1] * k, c[2] * k, 0, TAU); }); g.fill(); } g.globalAlpha = 1; } },
    bingkai: { n: 'Bingkai', gelap: 0, gerak: 'pudar', huruf: 'kitab', latar(g, t, P) {
      isi(g, P.p); pijar(g, 540, 900, 900, '#ffffff', .9); g.strokeStyle = P.s; g.lineWidth = 8; g.strokeRect(44, 44, 992, 1832); g.lineWidth = 2.5; g.strokeRect(66, 66, 948, 1788); g.strokeRect(96, 96, 888, 1728);
      g.lineWidth = 2; for (let i = 0; i < 12; i++) [[81, 160 + i * 145], [999, 160 + i * 145]].forEach(([x, y]) => { bintang8(g, x, y, 12, t * .3); g.stroke(); });
      [[96, 96], [984, 96], [96, 1824], [984, 1824]].forEach(([x, y], i) => { bintang8(g, x, y, 82, (i % 3 ? 1 : -1) * t * .15); g.fillStyle = P.a; g.fill(); bintang8(g, x, y, 60, -t * .15); g.strokeStyle = P.e; g.lineWidth = 4; g.stroke(); bintang8(g, x, y, 30, t * .2); g.fillStyle = P.e; g.fill(); g.strokeStyle = P.s; g.lineWidth = 2; }); } },
    ubin: { n: 'Ubin', gelap: 1, luar: 1, gerak: 'besar', latar(g, t, P) {
      isi(g, P.a); const u = 180; for (let y = 0; y < 11; y++) for (let x = 0; x < 6; x++) { const v = Math.sin(t * .7 + x * .9 + y * .6), X = x * u, Y = y * u - 30; g.globalAlpha = .45 + v * .25; g.fillStyle = (x + y) % 2 ? P.b : P.a; g.fillRect(X, Y, u, u); g.globalAlpha = .35 + .2 * v; g.fillStyle = P.e; bintang8(g, X + 90, Y + 90, 52, Math.PI / 8); g.fill(); g.fillStyle = P.a; bintang8(g, X + 90, Y + 90, 30, v * .5); g.fill(); g.fillStyle = P.b; bintang8(g, X, Y, 30, 0); g.fill(); } g.globalAlpha = 1; g.fillStyle = lereng(g, 0, 0, 0, H, P.a + 'f0', P.a + '30', P.a + '30', P.a + 'f0'); g.fillRect(0, 0, W, H); if (S0.penutup) { g.fillStyle = P.a + 'e0'; kotak(g, 72, 470, 936, 980, 40); g.fill(); } },
      panel(g, b, t, P) { kartu(g, b, t, P.a + 'f2', P.e, 24, 5); } },
    samudra: { n: 'Samudra', gelap: 1, gerak: 'sapu', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, H, P.b, P.a)); for (let i = 0; i < 30; i++) { const y = ((acakTetap(i) - t * (.03 + acakTetap(i + 5) * .04)) % 1 + 1) % 1; g.globalAlpha = .2; g.strokeStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc((acakTetap(i + 9) + Math.sin(t + i) * .01) * W, y * H, 6 + acakTetap(i + 2) * 20, 0, TAU); g.stroke(); }
      [['#ffffff', .07, 1440, 1.1], [P.b, .7, 1530, -1.4], [P.e, .22, 1640, 1.7], [P.a, 1, 1720, -2]].forEach(([c, a, y, v], i) => { g.globalAlpha = a; bukit(g, y + Math.sin(t * .8 + i) * 12, 34, .009 - i * .001, t * v, c); }); g.globalAlpha = 1; } },
    daun: { n: 'Dedaunan', gelap: 0, gerak: 'pudar', huruf: 'kitab', latar(g, t, P) {
      isi(g, P.p); const ranting = (x, y, r, k, c) => { g.save(); g.translate(x, y); g.rotate(r + Math.sin(t * .7 + x) * .03); g.scale(k, k); g.strokeStyle = g.fillStyle = c; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(60, -260, 20, -560); g.stroke(); for (let i = 1; i < 9; i++) [-1, 1].forEach(s => { g.save(); g.translate(34 - Math.abs(i - 5) * 3, -i * 64); g.rotate(s * (.95 - i * .04) + Math.sin(t * 1.1 + i) * .04); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-34, -50, -22, -120, 0, -150); g.bezierCurveTo(22, -120, 34, -50, 0, 0); g.fill(); g.restore(); }); g.restore(); };
      g.globalAlpha = .28; ranting(1040, 420, -.6, .8, P.b); ranting(20, 1900, .45, .75, P.b); g.globalAlpha = 1; ranting(1150, 330, -1, .85, P.b); ranting(-60, 1880, .8, .8, P.a); ranting(1120, 1960, -.65, .8, P.b); g.globalAlpha = .8; ranting(180, 2000, .35, .62, P.s); g.globalAlpha = 1; } },
    majalah: { n: 'Majalah', gelap: 0, gerak: 'geser', rata: 'kiri', huruf: 'padat', latar(g, t, P, i, q) {
      isi(g, '#ffffff'); const e = lembut(q / .7); g.fillStyle = P.b; g.fillRect(0, 0, W * e, 26); g.fillStyle = P.p; g.font = '800 900px Poppins,sans-serif'; g.textAlign = 'right'; g.fillText(String(i + 1), 1100 + (1 - e) * 200, 1900); g.textAlign = 'left'; g.fillStyle = P.t; g.fillRect(110, 330, 220 * e, 16); g.fillStyle = P.s; g.fillRect(110, 1500, 860 * e, 4); } },
    garis: { n: 'Garis Cahaya', gelap: 1, gerak: 'ketik', huruf: 'lembut', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, W, H, '#07090c', P.a)); g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y0 = 180 + i * 200; g.beginPath(); for (let x = -40; x <= W + 40; x += 30) g[x < 0 ? 'moveTo' : 'lineTo'](x, y0 + Math.sin(x * .004 + t * .5 + i * .7) * 110 + Math.sin(x * .009 - t * .4) * 40); g.strokeStyle = i % 3 ? P.b : P.e; g.globalAlpha = .1; g.lineWidth = 18; g.stroke(); g.globalAlpha = .4; g.lineWidth = 2.5; g.stroke(); } g.globalAlpha = .5; g.fillStyle = lereng(g, 0, 250, 0, 1580, '#07090c00', '#07090c', '#07090c', '#07090c00'); g.fillRect(0, 250, W, 1330); g.globalAlpha = 1; } },
    catair: { n: 'Cat Air', gelap: 0, gerak: 'pudar', huruf: 'kitab', latar(g, t, P) {
      isi(g, '#fffdf8'); [[200, 260, 460, P.b], [930, 380, 400, P.e], [880, 1640, 520, P.b], [170, 1560, 430, P.s], [560, 1850, 360, P.e]].forEach(([x, y, r, c], i) => { for (let k = 0; k < 4; k++) { const R = r * (1 - k * .16); g.globalAlpha = .1; g.fillStyle = c; g.beginPath(); for (let a = 0; a <= 40; a++) { const q = a / 40 * TAU, z = R * (1 + .1 * Math.sin(q * 3 + i + k + t * .3) + .06 * Math.sin(q * 7 - t * .2 + k)); g[a ? 'lineTo' : 'moveTo'](x + Math.cos(q) * z, y + Math.sin(q) * z); } g.fill(); } }); g.globalAlpha = .5; pijar(g, 540, 920, 700, '#ffffff', 1); g.globalAlpha = 1; } },
    hujan: { n: 'Hujan', gelap: 1, gerak: 'sapu', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, H, P.a, P.b, P.a)); g.strokeStyle = '#ffffff'; g.lineCap = 'round'; for (let i = 0; i < 90; i++) { const v = .5 + acakTetap(i) * .7, y = ((acakTetap(i + 3) + t * v) % 1.1) * H - 90, x = acakTetap(i + 7) * 1200 - 40 - y * .06; g.globalAlpha = .08 + v * .16; g.lineWidth = 2 + v * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 7, y + 60 + v * 50); g.stroke(); } for (let i = 0; i < 14; i++) { const f = (t * .9 + acakTetap(i)) % 1; g.globalAlpha = (1 - f) * .4; g.lineWidth = 3; g.beginPath(); g.ellipse(acakTetap(i + 20) * W, 1640 + acakTetap(i + 30) * 240, 10 + f * 80, 3 + f * 20, 0, 0, TAU); g.stroke(); } g.globalAlpha = 1; } },
    kota: { n: 'Kota Kubah', gelap: 1, gerak: 'naik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, H, P.a, P.a, P.b)); g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { g.globalAlpha = .15 + .5 * Math.abs(Math.sin(t * acakTetap(i) + i)); g.fillRect(acakTetap(i + 1) * W, acakTetap(i + 2) * 1300, 3.5, 3.5); } g.globalAlpha = 1; pijar(g, 540, 1720, 800, P.e, .3); g.save(); g.globalAlpha = .55; siluetMasjid(g, 850, 1700, .9, P.a); siluetMasjid(g, 130, 1690, .7, P.a); g.restore(); siluetMasjid(g, 470, 1790, 1.05, '#00000088'); g.fillStyle = P.a; g.fillRect(0, 1780, W, 140);
      for (let i = 0; i < 16; i++) { const h = 60 + acakTetap(i) * 110, x = i * 70 - 10; g.fillStyle = P.a; g.fillRect(x, 1800 - h, 66, h + 20); g.fillStyle = P.e; for (let k = 0; k < 3; k++) { g.globalAlpha = .35 + .5 * Math.abs(Math.sin(t * .6 + i * 2 + k)); if (acakTetap(i * 3 + k) > .4) g.fillRect(x + 12 + (k % 2) * 26, 1816 - h + k * 24, 13, 15); } g.globalAlpha = 1; } } },
    catatan: { n: 'Buku Catatan', gelap: 0, luar: 1, gerak: 'ketik', huruf: 'kapur', stabilo: 1, rata: 'kiri', latar(g, t, P) { isi(g, lereng(g, 0, 0, W, H, P.b, P.a)); pijar(g, 900, 200, 700, P.e, .2); },
      panel(g, b, t, P) { const e = lembut(t / .5), x = 62, y = b.y - 120 + (1 - e) * 200, h = b.h + 210; g.save(); g.globalAlpha *= e; g.fillStyle = '#0005'; kotak(g, x + 14, y + 16, 956, h, 26); g.fill(); g.fillStyle = '#fffef8'; kotak(g, x, y, 956, h, 26); g.fill(); g.save(); g.clip(); g.strokeStyle = P.b + '38'; g.lineWidth = 1.5; g.beginPath(); for (let i = x; i < x + 956; i += 44) { g.moveTo(i, y); g.lineTo(i, y + h); } for (let i = y; i < y + h; i += 44) { g.moveTo(x, i); g.lineTo(x + 956, i); } g.stroke(); g.restore(); for (let i = 0; i < 12; i++) { const X = x + 50 + i * 78; g.fillStyle = P.t; g.beginPath(); g.arc(X, y + 38, 13, 0, TAU); g.fill(); g.strokeStyle = '#c9ccd2'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(X, y + 36); g.quadraticCurveTo(X - 18, y - 30, X + 3, y - 30); g.stroke(); } g.restore(); } },
    pesan: { n: 'Balon Pesan', gelap: 0, luar: 1, gerak: 'besar', huruf: 'lembut', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, W, H, P.a, P.b)); g.strokeStyle = '#fff'; g.lineWidth = 3; for (let i = 0; i < 26; i++) { g.save(); g.globalAlpha = .08; g.translate(acakTetap(i) * W, ((acakTetap(i + 4) - t * .008) % 1 + 1) % 1 * H); g.rotate(acakTetap(i + 8) * 2 - 1); g.scale(1.5, 1.5); g.lineWidth = 2; g.stroke(path(['buku', 'bulan', 'masjid', 'lampu', 'hati', 'daun'][i % 6])); g.restore(); } },
      panel(g, b, t, P, i) { const e = pantul(t / .5), k = i % 2 ? 1 : -1, y = b.y - 80, h = b.h + 160; g.save(); g.translate(540 + k * 400, y + h); g.scale(e, e); g.translate(-540 - k * 400, -y - h); g.shadowColor = '#0006'; g.shadowBlur = 36; g.shadowOffsetY = 14; g.fillStyle = P.p; kotak(g, 72, y, 936, h, 64); g.fill(); g.shadowColor = 'transparent'; g.beginPath(); g.moveTo(540 + k * 280, y + h - 4); g.lineTo(540 + k * 410, y + h + 74); g.lineTo(540 + k * 400, y + h - 40); g.fill(); g.restore(); } },
    potong: { n: 'Dua Warna', gelap: 1, gerak: 'geser', huruf: 'padat', latar(g, t, P, i, q) {
      const e = lembut(q / .7), a = 165 * e, b = 1920 - 250 * e; isi(g, P.a); g.fillStyle = P.b; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, i % 2 ? a : a * .4); g.lineTo(0, i % 2 ? a * .4 : a); g.fill(); g.beginPath(); g.moveTo(0, H); g.lineTo(W, H); g.lineTo(W, i % 2 ? b + 150 : b); g.lineTo(0, i % 2 ? b : b + 150); g.fill();
      g.strokeStyle = P.e; g.lineWidth = 9; g.beginPath(); g.moveTo(0, i % 2 ? a * .4 : a); g.lineTo(W * e, i % 2 ? a * .4 + a * .6 * e : a - a * .6 * e); g.stroke(); g.beginPath(); g.moveTo(W, i % 2 ? b + 150 : b); g.lineTo(W - W * e, i % 2 ? b + 150 - 150 * e : b + 150 * e); g.stroke(); } },
    mihrab: { n: 'Mihrab Malam', gelap: 1, gerak: 'pudar', huruf: 'kitab', latar(g, t, P) {
      isi(g, P.a); g.save(); g.strokeStyle = P.e; g.lineWidth = 2; for (let y = 0; y < 13; y++) for (let x = 0; x < 8; x++) { g.globalAlpha = .13; bintang8(g, x * 160, y * 160, 74, t * .05); g.stroke(); } g.restore(); const lk = d => { g.beginPath(); g.moveTo(56 + d, H); g.lineTo(56 + d, 700); g.quadraticCurveTo(56 + d, 150 + d, 540, 34 + d * 1.6); g.quadraticCurveTo(1024 - d, 150 + d, 1024 - d, 700); g.lineTo(1024 - d, H); g.closePath(); }; lk(0); g.fillStyle = lereng(g, 0, 100, 0, H, P.b, P.a); g.fill(); g.strokeStyle = P.e; g.lineWidth = 8; g.stroke(); lk(26); g.lineWidth = 2.5; g.stroke(); pijar(g, 540, 330, 420, P.e, .22 + .05 * Math.sin(t * 2)); } },
    gurun: { n: 'Gurun', gelap: 1, gerak: 'naik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, 1700, P.a, P.b, P.b)); g.globalAlpha = .9; g.fillStyle = P.e; g.beginPath(); g.arc(830, 330, 86, 0, TAU); g.fill(); g.globalAlpha = 1; pijar(g, 830, 330, 380, P.e, .35); [[1500, 70, .003, P.e, .35], [1590, 60, .0036, P.s, .75], [1690, 50, .0043, P.a, .9], [1790, 34, .005, '#000000', .35]].forEach(([y, h, f, c, a], i) => { g.globalAlpha = a; bukit(g, y, h, f, i * 1.9 + t * .03 * (i + 1), c); }); g.globalAlpha = .5; g.fillStyle = P.e; for (let i = 0; i < 40; i++) g.fillRect(((acakTetap(i) + t * (.05 + acakTetap(i + 3) * .08)) % 1) * W, 1480 + acakTetap(i + 6) * 400, 9, 2.5); g.globalAlpha = 1; } },
    marmer: { n: 'Marmer', gelap: 0, gerak: 'pudar', huruf: 'kitab', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, W, H, '#ffffff', P.p, '#ffffff')); for (let i = 0; i < 12; i++) { g.beginPath(); let x = acakTetap(i) * 1300 - 200, y = -40; g.moveTo(x, y); while (y < H + 60) { y += 70; x += (acakTetap(i * 9 + y) - .38) * 110 + Math.sin(t * .12 + i) * 3; g.lineTo(x, y); } g.strokeStyle = i % 4 ? P.t : P.s; g.globalAlpha = i % 4 ? .07 : .4; g.lineWidth = i % 4 ? 9 : 3; g.lineJoin = 'round'; g.stroke(); } g.globalAlpha = .6; g.fillStyle = lereng(g, 0, 300, 0, 1550, '#ffffff00', '#ffffff', '#ffffff', '#ffffff00'); g.fillRect(0, 300, W, 1250); g.globalAlpha = 1; } },
    lampion: { n: 'Lentera', gelap: 1, gerak: 'naik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, H, P.a, P.b, P.a)); [[130, 330, 1], [330, 170, .7], [760, 150, .75], [950, 360, 1.05], [60, 1640, .8], [1010, 1690, .9]].forEach(([x, y, k], i) => { const a = Math.sin(t * .9 + i) * 10; g.strokeStyle = P.e; g.globalAlpha = .7; g.lineWidth = 3; if (i < 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + a, y); g.stroke(); } pijar(g, x + a, y + 50, 200 * k, P.e, .45 + .15 * Math.sin(t * 2.4 + i * 2)); g.globalAlpha = 1; g.save(); g.translate(x + a, y); g.scale(k, k); ikonLampion(g, 0, 0, P); g.restore(); }); } },
    segi: { n: 'Segi Enam', gelap: 1, gerak: 'besar', latar(g, t, P) {
      isi(g, P.a); const r = 104; for (let y = 0; y < 14; y++) for (let x = 0; x < 8; x++) { const X = x * r * 1.74 + (y % 2 ? r * .87 : 0), Y = y * r * 1.5, v = Math.sin(t * .8 + x * 1.3 + y * .8); g.globalAlpha = .25 + v * .22; g.fillStyle = (x * 3 + y) % 7 ? P.b : P.e; g.beginPath(); for (let k = 0; k < 6; k++) g[k ? 'lineTo' : 'moveTo'](X + Math.cos(k * TAU / 6 + TAU / 12) * r * .95, Y + Math.sin(k * TAU / 6 + TAU / 12) * r * .95); g.fill(); } g.globalAlpha = 1; g.fillStyle = lereng(g, 0, 200, 0, 1650, P.a + '40', P.a + 'ee', P.a + 'ee', P.a + '40'); g.fillRect(0, 0, W, H); } },
    pita: { n: 'Pita', gelap: 0, gerak: 'geser', latar(g, t, P, i, q) {
      const e = lembut(q / .7); isi(g, P.p); [[0, P.a, 90], [90, P.b, 46], [136, P.e, 14]].forEach(([y, c, h]) => { g.fillStyle = c; g.fillRect(0, y, W, h); g.fillRect(0, H - y - h, W * 1, h); }); g.fillStyle = P.e; for (let x = 0; x < 14; x++) { bintang8(g, 40 + x * 80 + (t * 14) % 80, 113, 13, t * .4); g.fill(); bintang8(g, W - 40 - x * 80 - (t * 14) % 80, H - 113, 13, -t * .4); g.fill(); } g.globalAlpha = .06 * e; g.fillStyle = P.b; bintang8(g, 540, 920, 520 * e, t * .04); g.fill(); g.globalAlpha = 1; } },
    sorot: { n: 'Sorot', gelap: 1, gerak: 'besar', latar(g, t, P) {
      isi(g, '#050607'); [[-.35, 0], [.35, 2]].forEach(([r, f]) => { g.save(); g.translate(540 + r * 900, -60); g.rotate(-r * .75 + Math.sin(t * .5 + f) * .14); const q = g.createLinearGradient(0, 0, 0, 1900); q.addColorStop(0, P.e + '90'); q.addColorStop(1, P.e + '00'); g.fillStyle = q; g.globalAlpha = .5; g.beginPath(); g.moveTo(-24, 0); g.lineTo(24, 0); g.lineTo(420, 1900); g.lineTo(-420, 1900); g.fill(); g.restore(); }); pijar(g, 540, 1000, 760, P.b, .75); g.fillStyle = P.a; g.beginPath(); g.ellipse(540, 1860, 760, 150, 0, 0, TAU); g.fill(); } },
    kaca: { n: 'Kaca Patri', gelap: 1, gerak: 'pudar', latar(g, t, P) {
      const C = [P.b, P.e, P.s, P.a]; isi(g, P.a); for (let y = 0; y < 12; y++) for (let x = 0; x < 7; x++) { const X = x * 160, Y = y * 170, k = Math.floor(acakTetap(x * 7 + y * 13) * 4); [[0, 0, 160, 0, 0, 170], [160, 0, 160, 170, 0, 170]].forEach((p, i) => { g.globalAlpha = .32 + .2 * Math.sin(t * .8 + x + y * 1.4 + i); g.fillStyle = C[(k + i) % 4]; g.beginPath(); g.moveTo(X + p[0], Y + p[1]); g.lineTo(X + p[2], Y + p[3]); g.lineTo(X + p[4], Y + p[5]); g.fill(); g.globalAlpha = .8; g.strokeStyle = '#0a0a0a'; g.lineWidth = 6; g.stroke(); }); } g.globalAlpha = 1; if (S0.penutup) { g.fillStyle = P.a + 'ea'; kotak(g, 72, 470, 936, 980, 40); g.fill(); } },
      panel(g, b, t, P) { kartu(g, b, t, P.a + 'f0', P.e, 30, 4); } },
    lorong3: { n: '3D Lorong Mihrab', tiga: 1, gelap: 1, gerak: 'naik', latar(g, t, P) {
      isi(g, P.a); pijar(g, 540, 860, 420, P.e, .9); const J = 520, bk = (x, z, d) => { const t_ = [], w = 560 - d, y1 = 800, y0 = -420 - 0 + d; [[-w, y1], [-w, y0], [-w * .72, y0 - 210], [0, y0 - 470 + d * .6], [w * .72, y0 - 210], [w, y0], [w, y1]].forEach(p => t_.push(pr(p[0], p[1], z))); return t_; };
      const lk = (g, p) => { g.moveTo(p[0][0], p[0][1]); g.lineTo(p[1][0], p[1][1]); g.quadraticCurveTo(p[2][0], p[2][1], p[3][0], p[3][1]); g.quadraticCurveTo(p[4][0], p[4][1], p[5][0], p[5][1]); g.lineTo(p[6][0], p[6][1]); g.closePath(); };
      for (let k = 11; k >= 0; k--) { const z = 420 + k * J - (t * 150) % J, j = jepit(z / 5200), luar = campurW(P.b, P.e, j * .75); [[z + 150, .35], [z, 0]].forEach(([Z, g2], i) => { if (Z < 200) return; g.beginPath(); const q = pr(0, 0, Z); g.rect(q[0] - 3000 * q[2], q[1] - 3000 * q[2], 6000 * q[2], 6000 * q[2]); lk(g, bk(0, Z, 0)); g.fillStyle = i ? luar : campurW(P.a, P.e, j * .7); g.fill('evenodd'); if (i) { g.beginPath(); lk(g, bk(0, Z, 0)); g.strokeStyle = P.e; g.lineWidth = Math.max(1.5, 9 * q[2]); g.stroke(); } }); }
      g.fillStyle = lereng(g, 0, 250, 0, 1600, P.a + '30', P.a + 'c4', P.a + 'c4', P.a + '30'); g.fillRect(0, 0, W, H); } },
    lantai3: { n: '3D Lantai Girih', tiga: 1, gelap: 1, gerak: 'besar', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, 1300, P.a, P.a, P.b)); pijar(g, 540, 1300, 520, P.e, .45); const u = 330, geser = (t * 170) % (u * 2);
      for (let k = 16; k >= 0; k--) for (let x = -7; x < 7; x++) { const z = 330 + k * u - geser + u, X = x * u, a = pr(X, 420, z, 1230), b = pr(X + u, 420, z, 1230), c = pr(X + u, 420, z + u, 1230), d = pr(X, 420, z + u, 1230), j = jepit(z / 5400); if (z < 120) continue; poli(g, [a, b, c, d], campurW((x + k) & 1 ? P.a : P.b, P.b, j)); if (j < .75) { const tt = []; for (let i = 0; i < 16; i++) { const q = i * TAU / 16, R = i % 2 ? 88 : 122; tt.push(pr(X + u / 2 + Math.cos(q) * R, 420, z + u / 2 + Math.sin(q) * R, 1230)); } poli(g, tt, campurW(P.e, P.b, j * .5)); } }
      [[-430, 0], [430, 1.5]].forEach(([x, f]) => { const q = pr(x, 0, 1000, 0); bintang3(g, q[0], 330 + Math.sin(t + f) * 18, 84, t * .8 + f, P); }); } },
    kubus3: { n: '3D Kubus Melayang', tiga: 1, gelap: 1, gerak: 'besar', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, W, H, P.a, P.b, P.a)); pijar(g, 540, 900, 760, P.b, .8); Array.from({ length: 20 }, (_, i) => { const s = i % 2 ? 1 : -1; return { x: s * (430 + acakTetap(i) * 420), y: ((acakTetap(i + 5) * 2600 - t * (26 + acakTetap(i + 8) * 30)) % 2600 + 2600) % 2600 - 1300, z: 1000 + acakTetap(i + 3) * 1100, r: 52 + acakTetap(i + 6) * 62, i }; }).sort((a, b) => b.z - a.z).forEach(k => { g.globalAlpha = 1 - (k.z - 1000) / 1900; kubus3(g, k.x, k.y, k.z, k.r, t * .5 + k.i, t * .35 + k.i * 2, P, 900); }); g.globalAlpha = 1; } },
    bintang3: { n: '3D Bintang Putar', tiga: 1, gelap: 1, gerak: 'pudar', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, H, P.a, P.b, P.a)); pijar(g, 540, 900, 820, P.e, .22); g.save(); g.globalAlpha = .3; bintang3(g, 540, 900, 520, t * .35, P, .18); g.restore(); g.fillStyle = P.a + '88'; g.fillRect(0, 0, W, H); hias3(g, t, P); [[540, 1700, 60, 1], [330, 140, 34, -1.2], [760, 130, 40, 1.1]].forEach(([x, y, r, v]) => bintang3(g, x, y, r, t * v, P)); } },
    angkasa3: { n: '3D Menembus Bintang', tiga: 1, gelap: 1, gerak: 'naik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, H, '#04060c', P.a, '#04060c')); pijar(g, 540, 900, 560, P.b, .8); for (let i = 0; i < 260; i++) { const z = ((acakTetap(i) * 3000 - t * 420) % 3000 + 3000) % 3000 + 80, a = acakTetap(i + 1) * TAU, r = 160 + acakTetap(i + 2) * 1300, p = pr(Math.cos(a) * r, Math.sin(a) * r, z), q = pr(Math.cos(a) * r, Math.sin(a) * r, z + 70); g.globalAlpha = jepit(1.15 - z / 2900); g.strokeStyle = i % 5 ? '#ffffff' : P.e; g.lineWidth = Math.min(9, 2.2 * p[2]); g.lineCap = 'round'; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); } g.globalAlpha = 1; } },
    drama: { n: 'Drama Otomatis', ...drama('drama') }, dramaMajelis: { n: 'Drama Majelis', ...drama('majelis') }, dramaPasar: { n: 'Drama Pasar', ...drama('pasar') }, dramaMasjid: { n: 'Drama Masjid', ...drama('masjid') }, dramaRumah: { n: 'Drama Rumah', ...drama('rumah') }, dramaMalam: { n: 'Drama Malam', ...drama('malam') }, dramaJalan: { n: 'Drama Perjalanan', ...drama('jalan') },
    manuskrip: { n: 'Manuskrip Emas', gelap: 0, gerak: 'buka', huruf: 'klasik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, W, H, '#f3e3bd', '#fbf1d8', '#ecd6a6')); for (let i = 0; i < 40; i++) { g.globalAlpha = .05; g.fillStyle = '#7a4d1c'; g.beginPath(); g.arc(acakTetap(i) * W, acakTetap(i + 3) * H, 30 + acakTetap(i + 6) * 120, 0, TAU); g.fill(); } g.globalAlpha = 1; g.strokeStyle = '#b8862b'; [[40, 14], [66, 3], [150, 3], [164, 6]].forEach(([d, l]) => { g.lineWidth = l; g.strokeRect(d, d, W - 2 * d, H - 2 * d); }); const kil = .5 + .5 * Math.sin(t * 1.6); for (let i = 0; i < 25; i++) { const y = 108 + i * 71; [108, 972].forEach((x, k) => { bintang8(g, x, y, 32, t * .12 * (k ? -1 : 1)); g.fillStyle = i % 2 ? P.b : '#b8862b'; g.fill(); bintang8(g, x, y, 14, 0); g.fillStyle = '#f6dc91'; g.fill(); }); } for (let i = 1; i < 13; i++) [108, 1812].forEach(y => { bintang8(g, 108 + i * 66.5, y, 30, t * .12); g.fillStyle = i % 2 ? P.a : '#b8862b'; g.fill(); }); pijar(g, 200 + ((t * 130) % 900), 300, 260, '#fff2b0', .35 * kil); } },
    neon: { n: 'Neon', gelap: 1, gerak: 'denyut', huruf: 'geometris', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, H, '#06070d', '#0d1020')); const C = [P.e, '#5ce1e6', '#ff7ad1']; g.lineCap = 'round'; [[90, 330, 900, 1180, 60], [70, 310, 940, 1220, 74]].forEach(([x, y, w, h, r], i) => { g.save(); g.shadowColor = C[i]; g.shadowBlur = 40; g.strokeStyle = C[i]; g.lineWidth = i ? 4 : 9; g.globalAlpha = Math.sin(t * 13) * Math.sin(t * 2.1) > .93 ? .45 : 1; if (i) { g.setLineDash([500, 260]); g.lineDashOffset = -t * 260; } kotak(g, x, y, w, h, r); g.stroke(); g.restore(); }); for (let i = 0; i < 3; i++) { g.save(); g.shadowColor = C[i]; g.shadowBlur = 34; g.strokeStyle = C[i]; g.lineWidth = 5; bintang8(g, [170, 910, 540][i], [1690, 1700, 1760][i], 62, t * .4 * (i % 2 ? -1 : 1)); g.stroke(); g.restore(); } } },
    coretan: { n: 'Coretan Kajian', gelap: 0, gerak: 'ketik', huruf: 'kapur', garis: 1, latar(g, t, P, i, q) {
      isi(g, '#fffdf6'); g.fillStyle = P.t; g.globalAlpha = .13; for (let y = 0; y < 38; y++) for (let x = 0; x < 21; x++) g.fillRect(x * 52 + 18, y * 52 + 14, 4, 4); g.globalAlpha = 1; g.strokeStyle = P.b; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; const e = lembut(q / 1.4); g.setLineDash([2600 * e, 9999]); g.beginPath(); for (let a = 0; a <= 64; a++) { const z = a / 64 * TAU, r = 1 + .02 * Math.sin(z * 5 + i); g[a ? 'lineTo' : 'moveTo'](540 + Math.cos(z) * 485 * r, 920 + Math.sin(z) * 610 * r); } g.stroke(); g.setLineDash([]); ['buku', 'lampu', 'hati', 'jam', 'pena', 'masjid'].forEach((k, n) => { const x = [90, 860, 70, 880, 120, 830][n], y = [250, 235, 1530, 1520, 1690, 1690][n]; g.save(); g.translate(x + 60, y + 60); g.rotate(Math.sin(t * 1.5 + n) * .09); ikon(g, k, -55, -55, 110, n % 2 ? P.s : P.b, lembut((q - n * .16) / .8), 3); g.restore(); }); } },
    peta: { n: 'Peta Kuno', gelap: 0, gerak: 'baris', huruf: 'kitab', latar(g, t, P, i, q) {
      isi(g, lereng(g, 0, 0, W, H, '#ead2a0', '#f5e6c2', '#d9b97e')); g.strokeStyle = '#8a5f2c'; for (let k = 0; k < 9; k++) { g.globalAlpha = .16; g.lineWidth = 3; g.beginPath(); for (let a = 0; a <= 50; a++) { const z = a / 50 * TAU, r = 90 + k * 95 + Math.sin(z * 3 + k) * 34; g[a ? 'lineTo' : 'moveTo'](260 + Math.cos(z) * r, 1500 + Math.sin(z) * r * .8); } g.stroke(); } g.globalAlpha = 1; const T_ = [[120, 1720], [330, 1560], [240, 330], [560, 230], [880, 330], [960, 1520], [800, 1720]], e = jepit((i + lembut(q / 1.6)) / Math.max(1, S0.n - 1)); g.strokeStyle = '#a5321f'; g.lineWidth = 9; g.lineCap = 'round'; g.setLineDash([26, 24]); g.beginPath(); const J = [[90, 1740], [230, 1640], [420, 1690], [620, 1620], [820, 1690], [985, 1600]], pj = e * 5; J.forEach((p, n) => { if (!n) g.moveTo(...p); else if (n <= pj) g.lineTo(...p); else if (n - 1 < pj) { const f = pj - n + 1; g.lineTo(J[n - 1][0] + (p[0] - J[n - 1][0]) * f, J[n - 1][1] + (p[1] - J[n - 1][1]) * f); } }); g.stroke(); g.setLineDash([]); J.forEach((p, n) => { g.fillStyle = n <= pj + .01 ? '#a5321f' : '#8a5f2c'; g.beginPath(); g.arc(p[0], p[1], 17, 0, TAU); g.fill(); }); siluetMasjid(g, 975, 1560, .34, '#6b4420'); g.save(); g.translate(905, 330); g.rotate(Math.sin(t * .7) * .16); bintang8(g, 0, 0, 104, 0); g.fillStyle = '#c99b4e'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#6b4420'; g.stroke(); g.fillStyle = '#a5321f'; g.beginPath(); g.moveTo(-15, 0); g.lineTo(0, -84); g.lineTo(15, 0); g.fill(); g.fillStyle = '#6b4420'; g.beginPath(); g.moveTo(-15, 0); g.lineTo(0, 84); g.lineTo(15, 0); g.fill(); g.restore(); g.strokeStyle = '#6b4420'; g.lineWidth = 9; g.strokeRect(34, 34, 1012, 1852); g.lineWidth = 3; g.strokeRect(54, 54, 972, 1812); } },
    jalur: { n: 'Peta Jalur', gelap: 0, gerak: 'geser', rata: 'kiri', huruf: 'lembut', latar(g, t, P, i, q) {
      isi(g, '#ffffff'); const n = Math.max(2, S0.n), y0 = 300, tg = 1290, e = (i + lembut(q / .8) - 1) / (n - 1); g.lineCap = 'round'; g.strokeStyle = P.t + '22'; g.lineWidth = 26; g.beginPath(); g.moveTo(62, y0); g.lineTo(62, y0 + tg); g.stroke(); g.strokeStyle = P.b; g.beginPath(); g.moveTo(62, y0); g.lineTo(62, y0 + tg * jepit(e)); g.stroke(); for (let k = 0; k < n; k++) { const y = y0 + tg * k / (n - 1); g.fillStyle = '#fff'; g.strokeStyle = k <= i ? P.b : '#c7d0d4'; g.lineWidth = 9; g.beginPath(); g.arc(62, y, k === i ? 25 + 3 * Math.sin(t * 4) : 15, 0, TAU); g.fill(); g.stroke(); } g.fillStyle = P.b; g.fillRect(0, 0, W, 130); g.fillStyle = P.e; g.fillRect(0, 130, W, 12); g.fillStyle = P.b; g.fillRect(0, H - 90, W, 90); } },
    siluet: { n: 'Siluet Senja', gelap: 1, gerak: 'pudar', latar(g, t, P, i) {
      isi(g, lereng(g, 0, 0, 0, 1560, '#2a1236', '#b0413e', '#f7a340', '#ffe09a')); g.fillStyle = '#fff1c0'; g.beginPath(); g.arc(540, 1440, 190, 0, TAU); g.fill(); pijar(g, 540, 1440, 560, '#ffd98a', .7); bukit(g, 1540, 26, .006, 1, '#3a1626'); siluetMasjid(g, 860, 1560, .62, '#2a0f1c'); g.fillStyle = '#1b0912'; g.fillRect(0, 1570, W, 400); [120, 235].forEach((x, k) => { g.strokeStyle = '#1b0912'; g.lineWidth = 20 - k * 5; g.beginPath(); g.moveTo(x, 1620); g.quadraticCurveTo(x + 16, 1460, x, 1330 + k * 60); g.stroke(); for (let q = 0; q < 8; q++) { g.save(); g.translate(x, 1330 + k * 60); g.rotate(q * TAU / 8 + Math.sin(t + k) * .06); g.fillStyle = '#1b0912'; g.beginPath(); g.ellipse(54, 0, 60, 11, .28, 0, TAU); g.fill(); g.restore(); } }); const A = S0.A || {}; if (A.j !== 'dalil' && A.j !== 'penutup' && !SUCI.test(A.teks || '') && !S0.tanpaTokoh) orang(g, 330 + ((t * 26 + i * 40) % 420), 1622, .62, t, { baju: '#1b0912', celana: '#1b0912', kulit: '#1b0912', peci: '#1b0912', jalan: 1 }); g.fillStyle = lereng(g, 0, 250, 0, 1400, '#2a123600', '#2a1236a0', '#2a123600'); g.fillRect(0, 250, W, 1150); } },
    padang: { n: 'Padang Hijau', gelap: 0, gerak: 'naik', latar(g, t, P) {
      isi(g, lereng(g, 0, 0, 0, 1500, '#ffffff', P.p)); pijar(g, 200, 260, 460, P.e, .8); [[1500, 50, .004, P.b, .35], [1590, 44, .005, P.b, .7], [1700, 34, .0044, P.a, .95]].forEach(([y, h, f, c, a], i) => { g.globalAlpha = a; bukit(g, y, h, f, i * 2 + 1, c); }); g.globalAlpha = 1; g.strokeStyle = P.b; g.lineWidth = 5; g.lineCap = 'round'; for (let i = 0; i < 60; i++) { const x = i * 19, y = 1800 + acakTetap(i) * 100; g.beginPath(); g.moveTo(x, y + 60); g.quadraticCurveTo(x, y, x + Math.sin(t * 1.4 + i * .3) * 16 + 6, y - 40 - acakTetap(i + 2) * 40); g.stroke(); } } }
  };
  const MOTIF = {
    girih: ['Girih', (g, t, c) => { for (let y = 0; y < 11; y++) for (let x = 0; x < 7; x++) { bintang8(g, x * 180, y * 180, 84, Math.PI / 8); g.stroke(); bintang8(g, x * 180 + 90, y * 180 + 90, 34, t * .1); g.stroke(); } }],
    titik: ['Titik', (g, t, c) => { g.fillStyle = c; for (let y = 0; y < 30; y++) for (let x = 0; x < 17; x++) { g.beginPath(); g.arc(x * 66 + (y % 2 ? 33 : 0), y * 66, 5 + 2.5 * Math.sin(t + x * .5 + y * .4), 0, TAU); g.fill(); } }],
    garis: ['Garis miring', (g, t, c) => { g.beginPath(); for (let i = -28; i < 20; i++) { const x = i * 70 + (t * 10) % 70; g.moveTo(x, H); g.lineTo(x + 1920 * .6, 0); } g.stroke(); }],
    ombak: ['Gelombang', (g, t, c) => { for (let y = 0; y < 26; y++) { g.beginPath(); for (let x = 0; x <= W; x += 20) g[x ? 'lineTo' : 'moveTo'](x, y * 78 + Math.sin(x * .018 + t * .6 + y) * 16); g.stroke(); } }],
    bata: ['Bata', (g, t, c) => { for (let y = 0; y < 22; y++) for (let x = -1; x < 7; x++) g.strokeRect(x * 180 + (y % 2 ? 90 : 0), y * 90, 172, 82); }],
    sisik: ['Sisik', (g, t, c) => { for (let y = 0; y < 22; y++) for (let x = 0; x < 9; x++) { const X = x * 135 + (y % 2 ? 67 : 0), Y = y * 94; [66, 44, 22].forEach(r => { g.beginPath(); g.arc(X, Y, r, 0, Math.PI); g.stroke(); }); } }],
    intan: ['Intan', (g, t, c) => { for (let y = 0; y < 17; y++) for (let x = 0; x < 10; x++) { const X = x * 120, Y = y * 120, r = 52 + 6 * Math.sin(t + x + y); g.beginPath(); g.moveTo(X, Y - r); g.lineTo(X + r, Y); g.lineTo(X, Y + r); g.lineTo(X - r, Y); g.closePath(); g.stroke(); } }],
    kubah: ['Lengkung', (g, t, c) => { for (let y = 0; y < 13; y++) for (let x = 0; x < 9; x++) { const X = x * 136 + (y % 2 ? 68 : 0), Y = y * 160; g.beginPath(); g.moveTo(X - 56, Y + 70); g.lineTo(X - 56, Y); g.quadraticCurveTo(X - 52, Y - 48, X, Y - 74); g.quadraticCurveTo(X + 52, Y - 48, X + 56, Y); g.lineTo(X + 56, Y + 70); g.stroke(); } }]
  };
  /* kartu di belakang tulisan; gelap menentukan warna tulisannya */
  const KARTU = {
    tanpa: ['Tanpa kartu', null],
    bulat: ['Kartu terang', 0, (g, b, t, P) => kartu(g, b, t, P.p, P.e, 48, 0.01)],
    gelap: ['Kartu gelap', 1, (g, b, t, P) => kartu(g, b, t, P.a + 'f0', P.e, 48, 0.01)],
    kaca: ['Kaca', 1, (g, b, t, P) => kartu(g, b, t, '#00000066', '#ffffff66', 40, 3)],
    emas: ['Bertepi emas', 1, (g, b, t, P) => { kartu(g, b, t, P.a + 'f4', P.e, 20, 7); const e = lembut(t / .5); g.save(); g.globalAlpha *= e; g.strokeStyle = P.e; g.lineWidth = 2; g.strokeRect(94, b.y - 58, 892, b.h + 116); g.restore(); }],
    kertas: ['Kertas sobek', 0, (g, b, t, P, i) => MODEL.kertas.panel(g, b, t, P, i)],
    kubah: ['Kubah', 0, (g, b, t, P) => { const e = lembut(t / .5), y = b.y - 90, h = b.h + 170; g.save(); g.globalAlpha *= e; g.beginPath(); g.moveTo(72, y + h); g.lineTo(72, y + 60); g.quadraticCurveTo(90, y - 40, 400, y - 60); g.quadraticCurveTo(510, y - 72, 540, y - 150); g.quadraticCurveTo(570, y - 72, 680, y - 60); g.quadraticCurveTo(990, y - 40, 1008, y + 60); g.lineTo(1008, y + h); g.closePath(); g.shadowColor = '#0006'; g.shadowBlur = 30; g.fillStyle = P.p; g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = P.e; g.lineWidth = 7; g.stroke(); g.restore(); }],
    pesan: ['Balon pesan', 0, (g, b, t, P, i) => MODEL.pesan.panel(g, b, t, P, i)],
    blok: ['Garis samping', 1, (g, b, t, P) => { const e = lembut(t / .45), y = b.y - 70, h = b.h + 140; g.save(); g.globalAlpha *= e; g.fillStyle = P.a + 'd8'; g.fillRect(60, y, 960, h); g.fillStyle = P.e; g.fillRect(60, y, 18, h * e); g.restore(); }],
    catatan: ['Buku catatan', 0, (g, b, t, P) => MODEL.catatan.panel(g, b, t, P)]
  };
  function kartu(g, b, t, isiW, tepi, r, tb) { const e = lembut(t / .5), y = b.y - 80, h = b.h + 160; g.save(); g.globalAlpha *= e; g.translate(0, (1 - e) * 60); g.shadowColor = '#0007'; g.shadowBlur = 34; kotak(g, 72, y, 936, h, r); g.fillStyle = isiW; g.fill(); g.shadowColor = 'transparent'; g.strokeStyle = tepi; g.lineWidth = tb; g.stroke(); g.restore(); }
  function ikonLampion(g, x, y, P) { g.fillStyle = P.e; g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x + 34, y + 28); g.lineTo(x - 34, y + 28); g.fill(); g.fillStyle = '#fff3c4'; kotak(g, x - 30, y + 28, 60, 72, 14); g.fill(); g.strokeStyle = P.e; g.lineWidth = 6; g.stroke(); g.beginPath(); g.moveTo(x, y + 28); g.lineTo(x, y + 100); g.stroke(); g.fillStyle = P.e; g.fillRect(x - 24, y + 98, 48, 12); }
  const sabit = {}; function bulanSabit(P) { if (sabit[P.e]) return sabit[P.e]; const c = document.createElement('canvas'); c.width = c.height = 190; const q = c.getContext('2d'); q.fillStyle = P.e; q.beginPath(); q.arc(95, 95, 86, 0, TAU); q.fill(); q.globalCompositeOperation = 'destination-out'; q.beginPath(); q.arc(132, 74, 74, 0, TAU); q.fill(); return sabit[P.e] = c; }

  /* ---------- Efek gambar dan bingkai, digambar di atas latar ---------- */
  const EFEK = {
    butir: ['Butir emas', (g, t, P) => { g.fillStyle = P.e; for (let i = 0; i < 60; i++) { const y = ((acakTetap(i) - t * (.02 + acakTetap(i + 9) * .05)) % 1 + 1) % 1; g.globalAlpha = .75 * Math.abs(Math.sin(t * 1.4 + i)); g.beginPath(); g.arc((acakTetap(i + 50) + Math.sin(t * .6 + i) * .02) * W, y * H, 2 + acakTetap(i + 3) * 5, 0, TAU); g.fill(); } }],
    bokeh: ['Bokeh', (g, t, P) => { for (let i = 0; i < 16; i++) { const x = (acakTetap(i) + Math.sin(t * .2 + i) * .06) * W, y = (acakTetap(i + 20) + Math.cos(t * .17 + i) * .05) * H, r = 40 + acakTetap(i + 40) * 110; g.globalAlpha = .06 + .1 * Math.abs(Math.sin(t * .5 + i)); g.fillStyle = i % 3 ? P.e : '#ffffff'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.globalAlpha *= 1.6; g.strokeStyle = g.fillStyle; g.lineWidth = 3; g.stroke(); } }],
    kilau: ['Kilau', (g, t, P) => { g.fillStyle = P.e; for (let i = 0; i < 22; i++) { const u = t * .45 + acakTetap(i), z = Math.sin((u % 1) * Math.PI), k = Math.floor(u), x = acakTetap(i * 7 + k * 13) * W, y = acakTetap(i * 11 + k * 17) * H, r = 26 * z * (.5 + acakTetap(i)); g.globalAlpha = Math.max(0, z * .85); g.beginPath(); bintang8(g, x, y, Math.max(0, r * .8), u); g.fill(); } }],
    kapas: ['Kapas melayang', (g, t) => { g.fillStyle = '#ffffff'; for (let i = 0; i < 46; i++) { const y = ((acakTetap(i) + t * (.03 + acakTetap(i + 4) * .05)) % 1.05) * H; g.globalAlpha = .25 + acakTetap(i + 6) * .45; g.beginPath(); g.arc((acakTetap(i + 11) + Math.sin(t * .8 + i) * .03) * W, y, 4 + acakTetap(i + 2) * 9, 0, TAU); g.fill(); } }],
    gugur: ['Daun gugur', (g, t, P) => { for (let i = 0; i < 16; i++) { const y = ((acakTetap(i) + t * (.05 + acakTetap(i + 4) * .05)) % 1.1) * H - 80, x = (acakTetap(i + 11) + Math.sin(t * .9 + i) * .06) * W; g.save(); g.translate(x, y); g.rotate(t * (.6 + acakTetap(i)) + i); g.scale(1, .55 + .45 * Math.sin(t * 1.3 + i)); g.globalAlpha = .7; g.fillStyle = i % 2 ? P.e : P.s; g.beginPath(); g.moveTo(0, -30); g.quadraticCurveTo(24, 0, 0, 32); g.quadraticCurveTo(-24, 0, 0, -30); g.fill(); g.restore(); } }],
    sinar: ['Sinar menyapu', (g, t) => { g.translate(((t * .16) % 1.6 - .3) * W, 0); g.rotate(.22); const q = g.createLinearGradient(-170, 0, 170, 0); q.addColorStop(0, '#ffffff00'); q.addColorStop(.5, '#ffffff38'); q.addColorStop(1, '#ffffff00'); g.fillStyle = q; g.fillRect(-170, -500, 340, H + 1000); }],
    bintang: ['Bintang geometri', (g, t, P) => { g.strokeStyle = P.e; g.lineWidth = 3; [[140, 300, 90], [950, 340, 70], [120, 1660, 80], [940, 1690, 110]].forEach(([x, y, r], i) => { g.globalAlpha = .3 + .2 * Math.sin(t + i); bintang8(g, x, y, r, t * .25 * (i % 2 ? 1 : -1)); g.stroke(); bintang8(g, x, y, r * .55, -t * .3); g.stroke(); }); }],
    hujan: ['Rintik hujan', (g, t) => { g.strokeStyle = '#ffffff'; g.lineCap = 'round'; for (let i = 0; i < 70; i++) { const v = .6 + acakTetap(i) * .7, y = ((acakTetap(i + 3) + t * v) % 1.1) * H - 90; g.globalAlpha = .12 + v * .15; g.lineWidth = 3; g.beginPath(); g.moveTo(acakTetap(i + 7) * W, y); g.lineTo(acakTetap(i + 7) * W - 7, y + 80); g.stroke(); } }],
    gelembung: ['Gelembung', (g, t, P) => { for (let i = 0; i < 26; i++) { const y = ((acakTetap(i) - t * (.04 + acakTetap(i + 5) * .05)) % 1 + 1) % 1, r = 12 + acakTetap(i + 2) * 42, x = (acakTetap(i + 9) + Math.sin(t + i) * .02) * W; g.globalAlpha = .4; g.strokeStyle = i % 2 ? '#ffffff' : P.e; g.lineWidth = 3; g.beginPath(); g.arc(x, y * H, r, 0, TAU); g.stroke(); g.beginPath(); g.arc(x, y * H, r * .65, 3.6, 4.6); g.stroke(); } }],
    kabut: ['Kabut', (g, t) => { for (let i = 0; i < 7; i++) { const x = ((acakTetap(i) + t * (.012 + i * .003)) % 1.5 - .25) * W; pijar(g, x, 250 + i * 260, 430, '#ffffff', .16); } }],
    kunang: ['Titik cahaya', (g, t, P) => { for (let i = 0; i < 24; i++) { const x = (.5 + .48 * Math.sin(t * (.1 + acakTetap(i) * .18) + i * 2.4)) * W, y = (.5 + .48 * Math.cos(t * (.08 + acakTetap(i + 3) * .16) + i * 1.7)) * H; pijar(g, x, y, 34, P.e, .35 + .55 * Math.abs(Math.sin(t * 1.5 + i))); } }],
    lentera: ['Lentera naik', (g, t, P) => { for (let i = 0; i < 9; i++) { const y = ((acakTetap(i) - t * (.018 + acakTetap(i + 5) * .02)) % 1.2 + 1.2) % 1.2 * H - 160, k = .4 + acakTetap(i + 2) * .5, x = (acakTetap(i + 9) + Math.sin(t * .5 + i) * .02) * W; pijar(g, x, y + 50 * k, 130 * k, P.e, .5); g.save(); g.translate(x, y); g.scale(k, k); g.globalAlpha = .8; ikonLampion(g, 0, 0, P); g.restore(); } }],
    jatuh: ['Bintang jatuh', (g, t) => { for (let i = 0; i < 4; i++) { const f = ((t * .35 + i * .27) % 1), x = acakTetap(i + Math.floor(t * .35 + i * .27) * 5) * 900 + f * 500, y = 60 + i * 150 + f * 420; g.globalAlpha = Math.sin(f * Math.PI) * .8; const q = g.createLinearGradient(x - 220, y - 185, x, y); q.addColorStop(0, '#ffffff00'); q.addColorStop(1, '#ffffff'); g.strokeStyle = q; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(x - 220, y - 185); g.lineTo(x, y); g.stroke(); } }],
    film: ['Bintik film', (g, t) => { const f = Math.floor(t * 12); for (let i = 0; i < 150; i++) { g.globalAlpha = .1; g.fillStyle = i % 2 ? '#000' : '#fff'; g.fillRect(acakTetap(i + f * 3.3) * W, acakTetap(i * 2 + f * 1.7) * H, 4, 4); } g.globalAlpha = .07; g.fillStyle = '#fff'; g.fillRect(acakTetap(f) * W, 0, 3, H); }],
    tepi: ['Tepi gelap', g => { const q = g.createRadialGradient(540, 960, 620, 540, 960, 1240); q.addColorStop(0, '#00000000'); q.addColorStop(1, '#000000b0'); g.fillStyle = q; g.fillRect(0, 0, W, H); }]
  };
  const BINGKAI = {
    tipis: ['Garis tipis', (g, P, c) => { g.strokeStyle = c; g.lineWidth = 5; kotak(g, 36, 36, 1008, 1848, 34); g.stroke(); }],
    ganda: ['Garis ganda', (g, P, c) => { g.strokeStyle = c; g.lineWidth = 9; g.strokeRect(30, 30, 1020, 1860); g.lineWidth = 3; g.strokeRect(52, 52, 976, 1816); }],
    sudut: ['Sudut', (g, P, c) => { g.strokeStyle = c; g.lineWidth = 11; g.lineCap = 'round'; [[40, 40, 1, 1], [1040, 40, -1, 1], [40, 1880, 1, -1], [1040, 1880, -1, -1]].forEach(([x, y, a, b]) => { g.beginPath(); g.moveTo(x, y + b * 170); g.lineTo(x, y + b * 40); g.quadraticCurveTo(x, y, x + a * 40, y); g.lineTo(x + a * 170, y); g.stroke(); bintang8(g, x + a * 62, y + b * 62, 20, .2); g.fillStyle = c; g.fill(); }); }],
    arabes: ['Bintang keliling', (g, P, c) => { g.strokeStyle = c; g.lineWidth = 3; for (let x = 0; x < 15; x++) [40, 1880].forEach(y => { bintang8(g, 40 + x * 71.4, y, 26, 0); g.stroke(); }); for (let y = 1; y < 25; y++) [40, 1040].forEach(x => { bintang8(g, x, 40 + y * 73.6, 26, 0); g.stroke(); }); }],
    titik: ['Titik keliling', (g, P, c) => { g.strokeStyle = c; g.lineWidth = 11; g.lineCap = 'round'; g.setLineDash([0, 30]); kotak(g, 34, 34, 1012, 1852, 40); g.stroke(); }],
    lengkung: ['Lengkung kubah', (g, P, c) => { g.strokeStyle = c; g.lineWidth = 7; [0, 20].forEach((d, i) => { g.lineWidth = i ? 2.5 : 7; g.beginPath(); g.moveTo(34 + d, 1888 - d); g.lineTo(34 + d, 330); g.quadraticCurveTo(60 + d, 120 + d, 540, 34 + d); g.quadraticCurveTo(1020 - d, 120 + d, 1046 - d, 330); g.lineTo(1046 - d, 1888 - d); g.closePath(); g.stroke(); }); }],
    pita: ['Pita atas bawah', (g, P, c) => { [[0, 1], [H, -1]].forEach(([y, a]) => { g.fillStyle = P.b; g.fillRect(0, y - (a < 0 ? 64 : 0), W, 64); g.fillStyle = P.e; g.fillRect(0, y + (a < 0 ? -76 : 64), W, 12); }); }],
    film: ['Pita film', (g, P) => { g.fillStyle = '#0b0b0b'; g.fillRect(0, 0, 62, H); g.fillRect(W - 62, 0, 62, H); g.fillStyle = '#f2efe6'; for (let y = 0; y < 26; y++) [15, W - 47].forEach(x => { kotak(g, x, 18 + y * 75, 32, 42, 8); g.fill(); }); }],
    tebal: ['Tebal', (g, P) => { g.strokeStyle = P.b; g.lineWidth = 60; g.strokeRect(0, 0, W, H); g.strokeStyle = P.e; g.lineWidth = 6; g.strokeRect(33, 33, 1014, 1854); }]
  };

  /* ---------- Infografis bergerak: daftar, langkah, banding, angka, diagram ---------- */
  const pisah = s => String(s || '').split(/\n|;/).map(x => x.replace(/^\s*(?:\d{1,2}[.)]|[-•])\s*/, '').trim()).filter(Boolean);
  const centang = (g, x, y, r, p, c) => { g.save(); g.strokeStyle = c; g.lineWidth = r * .3; g.lineCap = g.lineJoin = 'round'; g.setLineDash([r * 3 * p, 999]); g.beginPath(); g.moveTo(x - r * .5, y); g.lineTo(x - r * .12, y + r * .4); g.lineTo(x + r * .55, y - r * .42); g.stroke(); g.restore(); };
  const daftarI = urut => (g, A, o) => { const it = pisah(A.teks), m = it.length > 5 ? 40 : it.length > 3 ? 48 : 58, T = it.map(s => tata(g, s, { f: o.F, b: 700, maks: m * o.uk, min: 28, w: o.w - 120, h: 230, lh: 1.32 })), jr = it.length > 5 ? 26 : 40, h = T.reduce((a, t) => a + Math.max(84, t.h) + jr, -jr); return { h, gambar(q, x, y) { const lj = Math.min(1.1, o.lama / Math.max(1, it.length)); let Y = y; T.forEach((t, i) => { const e = q - .15 - i * lj, z = pantul(e / .45), tt = Math.max(84, t.h), cy = Y + tt / 2; if (urut && i < T.length - 1) { const tb = Math.max(84, T[i + 1].h), pn = tt / 2 + jr + tb / 2; g.fillStyle = o.aks; g.globalAlpha *= .45; g.fillRect(x + 37, cy, 8, pn * jepit((e - .3) / lj)); g.globalAlpha /= .45; } g.save(); g.translate(x + 41, cy); g.scale(z, z); g.fillStyle = o.aks; if (urut) { bintang8(g, 0, 0, 46, 0); g.fill(); g.fillStyle = o.lawan; g.font = '800 40px ' + H_.teks; g.textAlign = 'center'; g.fillText(String(i + 1), 0, 14); } else { g.beginPath(); g.arc(0, 0, 39, 0, TAU); g.fill(); centang(g, 0, 0, 36, jepit((e - .2) / .4), o.lawan); } g.restore(); tulis(g, t, { t: e - .1, lama: lj * .6, x: x + 112, w: o.w - 112, y: Y + (tt - t.h) / 2, rata: 'kiri', warna: o.warna, aksen: o.aks, gerak: o.gerak }); Y += tt + jr; }); } }; };
  const INFO = {
    daftar: daftarI(false), langkah: daftarI(true),
    banding: (g, A, o) => { const k = String(A.teks || '').split('|').slice(0, 2), l = (o.w - 26) / 2, B = [0, 1].map(i => { const m = (k[i] || '').trim().match(/^([^:\n]{1,40}):\s*([\s\S]*)$/), j = m ? m[1] : ['Sebelum', 'Sesudah'][i], n = m ? m[2] : k[i] || ' '; return [tata(g, j, { f: o.F, b: 800, maks: 50 * o.uk, min: 26, w: l - 50, h: 130, lh: 1.2 }), tata(g, n || ' ', { f: o.F, b: 500, maks: 44 * o.uk, min: 26, w: l - 50, h: 560, lh: 1.36 })]; }), h = Math.max(...B.map(b => b[0].h + b[1].h)) + 130; return { h, gambar(q, x, y) { B.forEach((b, i) => { const e = lembut((q - .15 - i * .5) / .6), X = x + i * (l + 26) + (i ? 1 : -1) * (1 - e) * 220; g.save(); g.globalAlpha *= e; kotak(g, X, y, l, h, 30); g.fillStyle = i ? o.aks : o.gelap ? '#ffffff26' : '#00000012'; g.fill(); const w = i ? o.lawan : o.warna; tulis(g, b[0], { t: 9, lama: 0, x: X + 25, w: l - 50, y: y + 36, warna: w, aksen: w, gerak: 'pudar' }); g.fillStyle = w; g.fillRect(X + l / 2 - 45, y + 50 + b[0].h, 90 * e, 6); tulis(g, b[1], { t: q - .6 - i * .6, lama: o.lama * .4, x: X + 25, w: l - 50, y: y + 84 + b[0].h, warna: w, aksen: w, gerak: 'naik' }); g.restore(); }); } }; },
    angka: (g, A, o) => { const s = String(A.teks || ''), m = s.match(/\d[\d.,]*/), n = m ? +m[0].replace(/[.,]$/, '').replace(/[.,]/g, '') : 0, T = tata(g, s.replace(m ? m[0].replace(/[.,]$/, '') : '', '').trim() || ' ', { f: o.F, b: 600, maks: 62 * o.uk, min: 30, w: o.w, h: 420, lh: 1.36 }), u = n > 99999 ? 170 : n > 999 ? 230 : 320; return { h: u + 50 + T.h, gambar(q, x, y) { const e = lembut((q - .1) / Math.min(2.2, o.lama)), c = 540; g.save(); g.globalAlpha *= .16; g.fillStyle = o.aks; bintang8(g, c, y + u * .5, u * .82, q * .15); g.fill(); g.restore(); g.save(); g.font = '800 ' + u + 'px ' + H_.teks; g.textAlign = 'center'; g.fillStyle = o.aks; g.fillText(Math.round(n * e).toLocaleString('id-ID'), c, y + u * .86, o.w); g.restore(); tulis(g, T, { t: q - .8, lama: o.lama * .5, x, w: o.w, y: y + u + 50, warna: o.warna, aksen: o.aks, gerak: o.gerak }); } }; },
    diagram: (g, A, o) => { const it = pisah(A.teks).map(s => { const m = s.match(/^(.*?)\s*[=:]\s*([\d.,]+)\s*(.*)$/); return m ? [m[1], +m[2].replace(/\./g, '').replace(',', '.'), m[3]] : [s, 0, '']; }).slice(0, 7), mx = Math.max(1, ...it.map(i => i[1])), T = it.map(i => tata(g, i[0] || ' ', { f: o.F, b: 700, maks: 42 * o.uk, min: 26, w: o.w, h: 110, lh: 1.3 })), h = T.reduce((a, t) => a + t.h + 104, -28); return { h, gambar(q, x, y) { let Y = y; it.forEach((i, k) => { const e = lembut((q - .2 - k * .35) / 1.1), t = T[k]; tulis(g, t, { t: q - k * .35, lama: .3, x, w: o.w, y: Y, rata: 'kiri', warna: o.warna, aksen: o.aks, gerak: 'naik' }); const by = Y + t.h + 8, l = o.w - 190; kotak(g, x, by, l, 48, 24); g.fillStyle = o.gelap ? '#ffffff24' : '#00000014'; g.fill(); if (i[1] * e > 0) { kotak(g, x, by, Math.max(48, l * i[1] / mx * e), 48, 24); g.fillStyle = o.aks; g.fill(); } g.font = '800 40px ' + H_.teks; g.textAlign = 'left'; g.fillStyle = o.warna; g.fillText((Math.round(i[1] * e * (i[1] % 1 ? 10 : 1)) / (i[1] % 1 ? 10 : 1)).toLocaleString('id-ID') + (i[2] || ''), x + l + 18, by + 38, 170); Y += t.h + 104; }); } }; }
  };

  /* ---------- Satu bingkai ---------- */
  function bingkai(g, S, t) {
    const M = MODEL[S.model], P = WARNA[S.warna]; t = jepit(t, 0, S.total - .001);
    let i = S.mulai.length - 1; while (i > 0 && S.mulai[i] > t) i--;
    const A = S.adegan[i], q = t - S.mulai[i], D = (S.mulai[i + 1] || S.total) - S.mulai[i], akhir = i === S.adegan.length - 1;
    S0.penutup = A.j === 'penutup'; S0.A = A; S0.n = S.adegan.length; S0.tanpaTokoh = S.tokoh2 === false || (M.drama || S.model === 'siluet' ? ternaung(S.adegan, i) : false); g.save(); let gelap = M.gelap;
    if (S.foto) { const z = 1.04 + .1 * (t / S.total), f = S.foto, k = Math.max(W / f.width, H / f.height) * z, w = f.width * k, h = f.height * k; g.drawImage(f, (W - w) / 2, (H - h) / 2, w, h); g.fillStyle = lereng(g, 0, 0, 0, H, P.a + 'c8', P.a + '94', P.a + 'e0'); g.fillRect(0, 0, W, H); if (!M.panel || M.gelap) gelap = 1; }
    else if (S.dimensi && S.dimensi !== '2d') { const sx = Math.sin(t * .55) * 40, sy = Math.cos(t * .42) * 30; g.save(); g.translate(540 - sx, 960 - sy); g.scale(1.1, 1.1); g.translate(-540, -960); M.latar(g, t, P, i, q); g.restore(); }
    else M.latar(g, t, P, i, q);
    const lapis = S.dimensi === '2.5d', tiga = S.dimensi === '3d'; if (tiga && !M.tiga) hias3(g, t, P);
    if (MOTIF[S.motif]) { g.save(); const c = (S.foto || M.gelap || M.luar || S.model === 'kertas') ? P.e : P.b; g.globalAlpha = .17; g.strokeStyle = c; g.lineWidth = 3; MOTIF[S.motif][1](g, t, c); g.restore(); }
    if (EFEK[S.efekG]) { g.save(); EFEK[S.efekG][1](g, t, P); g.restore(); }
    const luarGelap = S.foto ? 1 : (S.model === 'kertas' || M.luar ? 1 : M.gelap), ada = (k, d) => S[k] && S[k] !== 'oto' ? S[k] : d;
    const gk = ada('gerak', M.gerak), rata = !S.rata || S.rata === 'oto' ? (S.rata && S.rata !== 'oto' ? S.rata : M.rata) : S.rata, pd = ada('pindah', { sapu: 'angkat', besar: 'geser' }[M.gerak] || 'pudar'), uk = S.ukuran || 1, kt = KARTU[S.kartu], pan = kt ? kt[2] : M.panel || (M.drama ? KARTU.bulat[2] : null); if (kt) gelap = pan ? kt[1] : luarGelap;
    const lawan = gelap ? P.a : '#ffffff', AR_ = HAR[S.hurufAr] || AR;
    const keluar = akhir ? 1 : 1 - jepit((q - (D - .28)) / .28);
    const TUTUP = ['tirai', 'lingkar', 'bintang', 'belah', 'bilah', 'miring'].includes(pd); if (!TUTUP) g.globalAlpha = keluar; if (lapis) g.translate(Math.sin(t * .55) * 26, Math.cos(t * .42) * 20); else if (tiga) { const a = Math.sin(t * .7) * .2; g.transform(Math.cos(a), Math.sin(a) * .16, 0, 1, 540 - 540 * Math.cos(a), -540 * Math.sin(a) * .16); }
    const kl = 1 - keluar, ms = i ? 1 - lembut(q / .45) : 0;
    if (pd === 'angkat') g.translate(0, -kl * 90 + ms * 90); else if (pd === 'geser') g.translate(-kl * 260 + ms * 260, 0); else if (pd === 'turun') g.translate(0, kl * 160 - ms * 160); else if (pd === 'putar') { const r = kl * .16 - ms * .16, z = 1 - (kl + ms) * .2; g.translate(540, 920); g.rotate(r); g.scale(z, z); g.translate(-540, -920); } else if (pd === 'zoom') { const z = 1 + kl * .18 - ms * .14; g.translate(540, 920); g.scale(z, z); g.translate(-540, -920); }
    const cAda = A.j !== 'penutup' && pan, wTeks = gelap ? '#ffffff' : P.t, aks = gelap ? P.e : P.s, F = H_[ada('huruf', M.huruf || 'teks')], kiri = rata === 'kiri';
    if (A.j === 'penutup' && M.drama && !S.foto) { g.fillStyle = P.a + 'd9'; g.fillRect(0, 0, W, H); }
    if (A.j === 'penutup') penutup(g, S, A, q, D, luarGelap ? '#ffffff' : P.t, luarGelap ? P.e : P.s, luarGelap, F);
    else {
      const lk = S.model === 'lengkung' && !S.foto, w = lk ? (pan ? 730 : 770) : { manuskrip: 700, neon: 780, coretan: 800 }[S.model] && !S.foto ? { manuskrip: 700, neon: 780, coretan: 800 }[S.model] : pan ? 800 : 860, x = (W - w) / 2, blok = [], lamaBaca = Math.max(.3, Math.min(D * (S.suara ? .78 : .5), 6)); let h = 0;
      const tambah = (o, jarak) => { if (blok.length) h += jarak; o.y = h; h += o.h; blok.push(o); };
      if (S.hiasan !== false && !(M.drama && A.j !== 'dalil') && !INFO[A.j] && A.ikon && A.ikon !== 'tanpa') tambah({ k: 'ikon', h: A.j === 'judul' ? 190 : 150 }, 0);
      if (INFO[A.j]) tambah(Object.assign({ k: 'I' }, INFO[A.j](g, A, { F, w, uk, gelap, warna: wTeks, aks, lawan: gelap ? P.a : '#ffffff', lama: lamaBaca, gerak: gk })), 46);
      else if (A.j === 'judul') { tambah({ k: 'T', T: tata(g, A.teks, { f: F, b: 800, maks: (M.drama ? 84 : 116) * uk, min: 40, w, h: M.drama ? 380 : 760, lh: 1.18, oto: S.oto }) , h: 0 }, 50); }
      else if (A.j === 'dalil') {
        const adaA = !!A.ar, adaT = !!A.teks; if (adaA) tambah({ k: 'A', T: tata(g, A.ar, { f: AR_, b: 700, maks: 92 * uk, min: 40, w, h: lk ? (adaT ? 440 : 760) : adaT ? 560 : 800, lh: 1.82, rtl: 1 }), h: 0 }, 34);
        if (adaT) tambah({ k: 'T', T: tata(g, A.teks, { f: F, b: 500, maks: (adaA ? 54 : 66) * uk, min: 30, w, h: adaA ? (lk ? 340 : 420) : 760, lh: 1.42 }), h: 0 }, 36);
        if (A.src) tambah({ k: 'S', T: tata(g, A.src, { f: F, b: 700, maks: 40, min: 26, w: w - 90, h: 110, lh: 1.35 }), h: 0 }, 44);
      } else { if (A.no) tambah({ k: 'N', h: 150 }, 30); tambah({ k: 'T', T: tata(g, A.teks, { f: F, b: 700, maks: (M.drama ? 58 : 82) * uk, min: 32, w, h: M.drama ? 330 : 800, lh: 1.32, oto: S.oto }), h: 0 }, 46); }
      /* tinggi blok teks diketahui setelah ditata */
      h = 0; blok.forEach((b, n) => { if (b.T) b.h = b.T.h + (b.k === 'S' ? 36 : 0); if (n) h += b.k === 'S' ? 40 : 44; b.y = h; h += b.h; });
      const tengah = S.model === 'lengkung' && !S.foto ? 1010 : S.model === 'senja' && !S.foto ? 860 : M.drama && !S.foto && /^(teks|judul)$/.test(A.j) ? (A.j === 'judul' ? 600 : 570) : S.model === 'siluet' ? 820 : 920, y0 = Math.max(M.drama ? 380 : lk ? (pan ? 640 : 570) : pan ? 440 : 370, tengah - h / 2), kotakIsi = { y: y0, h };
      S0.tutupNama = cAda && lk; if (cAda) pan(g, kotakIsi, q, P, i);
      const mulai = cAda ? .25 : .08, tot = blok.reduce((a, b) => a + (b.T ? b.T.n : 0), 0) || 1; let lalu = 0;
      blok.forEach(b => { const y = y0 + b.y;
        if (b.k === 'ikon') { const u = b.h, X = kiri ? x : 540 - u / 2; g.save(); if (!cAda && !kiri) { g.globalAlpha *= .16 * lembut(q / .5); g.fillStyle = aks; g.beginPath(); g.arc(540, y + u / 2, u * .78 * pantul(q / .6), 0, TAU); g.fill(); } g.restore(); const gi = S.gerakI, ps = X + u / 2, pt = y + u / 2, mt = q * 2; g.save(); g.translate(ps, pt + (gi === 'layang' ? Math.sin(mt) * 12 : 0));
          if (gi === 'denyut') { const c = 1 + .09 * Math.sin(mt * 2); g.scale(c, c); } else if (gi === 'goyang') g.rotate(Math.sin(mt * 1.6) * .2); else if (gi === 'putar') { const c = Math.cos(q * 1.8); g.scale(Math.abs(c) < .08 ? .08 : c, 1); } else if (gi === 'loncat') g.translate(0, -Math.abs(Math.sin(mt * 1.4)) * 26);
          g.translate(-ps, -pt); ikon(g, A.ikon, X + u * .08, y + u * .08, u * .84, aks, gi === 'gambar' ? .5 - .5 * Math.cos(Math.min(q * 1.1, 1e3)) || .01 : lembut((q - mulai) / 1.1), 3); g.restore(); }
        else if (b.k === 'I') { g.save(); b.gambar(q - mulai, x, y); g.restore(); }
        else if (b.k === 'N') { const e = pantul((q - mulai) / .5); g.save(); const X = kiri ? x + 70 : 540; g.translate(X, y + 72); g.scale(e, e); g.fillStyle = aks; bintang8(g, 0, 0, 76, q * .12); g.fill(); g.fillStyle = gelap ? P.a : '#fff'; g.font = '800 68px ' + H_.teks; g.textAlign = 'center'; g.fillText(A.no, 0, 24); g.restore(); }
        else { const t0 = mulai + lamaBaca * lalu / tot, lama = lamaBaca * b.T.n / tot; lalu += b.T.n;
          if (b.k === 'S') { const e = lembut((q - mulai - lamaBaca * .75) / .4); g.save(); g.globalAlpha *= e; const lw = Math.max(...b.T.br.map(l => l.w)) + 76, X = kiri ? x : 540 - lw / 2; kotak(g, X, y, lw, b.h, Math.min(40, b.h / 2)); g.fillStyle = aks; g.fill(); tulis(g, b.T, { t: 99, lama: 0, x: X, w: lw, y: y + 18, warna: gelap ? P.a : '#ffffff', aksen: gelap ? P.a : '#ffffff', gerak: 'naik' }); g.restore(); }
          else tulis(g, b.T, { gaya: b.k === 'A' && (tiga || S.gayaT === 'timbul') ? (gelap ? 'bayang' : '') : S.gayaT && S.gayaT !== 'biasa' ? S.gayaT : tiga && !(M.stabilo && !gelap) ? 'timbul' : lapis && gelap ? 'bayang' : '', lawan, sisi: gelap ? campurW(P.a, '#000000', .35) : campurW(P.p, P.b, .5), t: q - t0, lama, x, w, y, rtl: b.k === 'A', rata: b.k === 'A' ? 'tengah' : rata, warna: b.k === 'A' ? (gelap ? P.e : P.t) : wTeks, aksen: M.stabilo && !S.foto && !gelap ? P.t : aks, stabilo: M.stabilo && !gelap && b.k !== 'A' ? P.e : null, garis: M.garis && b.k !== 'A', gerak: b.k === 'A' && gk === 'besar' ? 'naik' : gk }); }
      });
    }
    g.restore();
    if (A.j !== 'penutup') kepala(g, S, luarGelap, P);
    if (TUTUP) { const a = akhir ? 0 : jepit((q - (D - .3)) / .3), b = i ? 1 - jepit(q / .35) : 0, c = [P.e, P.b][i % 2], c2 = [P.e, P.b][(i + 1) % 2]; g.save();
      if (pd === 'tirai') { if (a) { g.fillStyle = c; g.fillRect(0, H * (1 - lembut(a)), W, H); } if (b) { g.fillStyle = c2; g.fillRect(0, 0, W, H * b * b); } }
      else if (pd !== 'lingkar') [[a && lembut(a), c, 1], [b * b, c2, 0]].forEach(([v, w, masuk]) => { if (!v) return; g.fillStyle = w;
        if (pd === 'bintang') { bintang8(g, 540, 960, 1500 * v, v * 1.2); g.fill(); }
        else if (pd === 'belah') { g.fillRect(0, 0, 541 * v, H); g.fillRect(W - 541 * v, 0, 541 * v, H); }
        else if (pd === 'bilah') for (let k = 0; k < 8; k++) g.fillRect(0, k * 240 + (masuk ? 0 : 240 * (1 - v)), W, 241 * v);
        else { const x = masuk ? -500 + 2080 * v : 0; g.beginPath(); if (masuk) { g.moveTo(-10, 0); g.lineTo(x + 500, 0); g.lineTo(x, H); g.lineTo(-10, H); } else { const z = W + 500 - (W + 500) * v; g.moveTo(z, 0); g.lineTo(W + 10, 0); g.lineTo(W + 10, H); g.lineTo(z - 500, H); } g.fill(); } });
      else { if (a) { g.fillStyle = c; g.beginPath(); g.arc(540, 960, 1120 * lembut(a), 0, TAU); g.fill(); } if (b) { g.fillStyle = c2; g.beginPath(); g.arc(540, 960, 1120 * b * b, 0, TAU); g.fill(); } } g.restore(); }
    if (lapis) { g.save(); [[-30, 1500, 150], [1100, 420, 120], [1060, 1760, 200], [40, 120, 90]].forEach(([x, y, r], k) => { const X = x + Math.sin(t * .55) * 110, Y = y + Math.cos(t * .42 + k) * 70, z = g.createRadialGradient(X, Y, r * .35, X, Y, r); z.addColorStop(0, P.e + '66'); z.addColorStop(1, P.e + '00'); g.fillStyle = z; g.fillRect(X - r, Y - r, 2 * r, 2 * r); }); g.restore(); }
    if (BINGKAI[S.bingkai]) { g.save(); BINGKAI[S.bingkai][1](g, P, luarGelap ? P.e : P.s); g.restore(); }
    if (S.garisMaju) { g.save(); g.fillStyle = luarGelap ? '#ffffff40' : '#00000024'; g.fillRect(0, 0, W, 12); g.fillStyle = luarGelap ? P.e : P.s; g.fillRect(0, 0, W * t / S.total, 12); g.restore(); }
  }
  function kepala(g, S, gelap, P) {
    const L = S.letakLogo === 'penutup' ? null : gelap ? S.logoTerang : S.logoWarna; g.save();
    if (S.model === 'lengkung' && !S.foto) { if (S.nama && !S0.tutupNama) { g.font = '600 34px ' + H_.teks; g.textAlign = 'center'; g.fillStyle = P.t; g.globalAlpha = .85; g.fillText(S.nama, 540, 1600, 760); } if (L) { const h = 96, w = Math.min(320, L.width * h / L.height); g.drawImage(L, 540 - w / 2, 430, w, w * L.height / L.width); } g.restore(); return; }
    if (L) { const k = Math.min(400 / L.width, 120 / L.height); g.drawImage(L, 540 - L.width * k / 2, 185, L.width * k, L.height * k); }
    if (S.nama) { g.font = '600 34px ' + H_.teks; g.textAlign = 'center'; g.fillStyle = gelap ? '#ffffff' : P.t; g.globalAlpha = .88; if (gelap) { g.shadowColor = '#0008'; g.shadowBlur = 10; } g.fillText(S.nama, 540, S.model === 'senja' && !S.foto ? 1440 : MODEL[S.model].drama && !S.foto ? 1640 : 1590, 800); }
    g.restore();
  }
  const AJAK = [['Suka', 'M32 55C10 39 7 29 7 23a12.5 12.5 0 0 1 25-3 12.5 12.5 0 0 1 25 3c0 6-3 16-25 32z'], ['Komentar', 'M8 12h48v32H30L18 55V44H8z'], ['Bagikan', 'M58 6 6 28l19 8zM58 6 33 57l-8-21zM58 6 25 36']];
  function penutup(g, S, A, q, D, c, aks, gelap, F) {
    const L = gelap ? S.logoTerang : S.logoWarna; let y = 560; const e = lembut(q / .6);
    if (L) { const k = Math.min(620 / L.width, 300 / L.height), w = L.width * k, h = L.height * k; g.save(); g.globalAlpha *= e; g.drawImage(L, 540 - w / 2, y + (1 - e) * 40, w, h); g.restore(); y += h + 70; } else y += 60;
    const T = tata(g, A.teks || ' ', { f: F, b: 700, maks: 66, min: 34, w: 820, h: 330, lh: 1.32 }); tulis(g, T, { t: q - .4, lama: .9, x: 130, w: 820, y, warna: c, aksen: aks, gerak: 'naik' }); y += T.h + 80;
    if (S.ajak !== false) AJAK.forEach((a, i) => { const z = pantul((q - 1 - i * .22) / .5); if (q < 1 + i * .22) return; const x = 270 + i * 270; g.save(); g.translate(x, y + 70); g.scale(z, z); g.globalAlpha *= .18; g.fillStyle = aks; g.beginPath(); g.arc(0, 0, 82, 0, TAU); g.fill(); g.globalAlpha = 1; g.scale(1.35, 1.35); g.translate(-32, -32); g.strokeStyle = aks; g.lineWidth = 4; g.lineJoin = g.lineCap = 'round'; g.stroke(new Path2D(a[1])); g.restore(); g.save(); g.globalAlpha *= jepit(z); g.fillStyle = c; g.font = '600 36px ' + H_.teks; g.textAlign = 'center'; g.fillText(a[0], x, y + 204); g.restore(); });
    if (S.nama) { g.save(); g.globalAlpha *= lembut((q - 1.7) / .5); g.fillStyle = aks; g.font = '700 46px ' + H_.teks; g.textAlign = 'center'; g.fillText(S.nama, 540, y + (S.ajak === false ? 60 : 330), 860); g.restore(); }
  }
  return { W, H, SUCI, INFO, GERAK_I, MOTIF, KARTU, HURUF_AR, H_, HAR, EFEK, BINGKAI, HURUF, GERAK, PINDAH, WARNA, IKON, MODEL, tebakIkon, bingkai, bersihkan: () => simpan.clear() };
})();

/* Mengubah naskah atau artikel menjadi daftar adegan. Dalil tidak pernah dipotong: yang panjang dibagi berurutan. */
const NaskahReels = (() => {
  const rapi = s => String(s || '').replace(/[\u200b-\u200d\ufeff]/g, '').replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();
  const arab = s => { const a = (s.match(/[\u0621-\u064a\u0671]/g) || []).length, l = (s.match(/[A-Za-z]/g) || []).length; return a > 3 && a > l; };
  const SRC = /^\(?\s*(QS\.?|HR\.?|H\.R\.?|Q\.S\.?|Muttafaq|Surah|Diriwayatkan)/i;
  const kalimat = s => rapi(s).replace(/([.!?]["”’)]*)\s+(?=["“‘(]*[A-Z])/g, '$1\u0001').split('\u0001').filter(Boolean);
  /* bagi teks panjang di akhir kalimat, lalu di koma, lalu di spasi */
  function bagi(s, n) {
    const o = []; let b = '';
    const masuk = k => { if (b && (b + ' ' + k).length > n) { o.push(b); b = ''; } b = b ? b + ' ' + k : k; };
    kalimat(s).forEach(k => {
      if (k.length <= n * 1.15) return masuk(k);
      let p = k.replace(/([,;:—])\s+/g, '$1\u0001').split('\u0001'), c = '';
      const potong = []; p.forEach(x => { if (c && (c + ' ' + x).length > n) { potong.push(c); c = x; } else c = c ? c + ' ' + x : x; }); potong.push(c);
      potong.forEach(x => { if (x.length <= n * 1.25) return masuk(x); let d = ''; x.split(' ').forEach(w => { if (d && (d + ' ' + w).length > n) { masuk(d); d = w; } else d = d ? d + ' ' + w : w; }); masuk(d); });
    });
    if (b) o.push(b); return o;
  }
  function dalil(ar, tr, src) {
    ar = rapi(ar); tr = rapi(tr); src = rapi(src).replace(/^\((.*)\)\.?$/, '$1');
    if (ar.length <= 170 && tr.length <= 190) return [{ j: 'dalil', ar, teks: tr, src }];
    const o = []; if (ar) { const k = ar.split(' '), n = Math.ceil(ar.length / 210), per = Math.ceil(k.length / n); for (let i = 0; i < k.length; i += per) o.push({ j: 'dalil', ar: k.slice(i, i + per).join(' '), teks: '', src }); }
    bagi(tr, 170).forEach(t => o.push({ j: 'dalil', ar: '', teks: t, src })); return o;
  }
  const PENUTUP = 'Semoga bermanfaat. Bagikan kepada keluarga dan sahabat.';
  function dariTeks(s) {
    const o = []; const blok = String(s).replace(/\r/g, '').split(/\n\s*\n/).map(b => b.split('\n').map(rapi).filter(Boolean)).filter(b => b.length);
    /* satu baris per paragraf juga diterima; baris Arab, terjemah, dan rujukannya disatukan */
    const gab = []; blok.forEach(b => { const u = gab[gab.length - 1]; if (u && u.some(arab) && !u.some(x => SRC.test(x)) && !b.some(arab) && b.some(x => SRC.test(x) || /\((QS|HR)[^)]*\)\.?$/i.test(x))) u.push(...b); else gab.push(b); });
    let no = 0;
    gab.forEach((b, i) => {
      if (b.some(arab)) { const ar = b.filter(arab).join(' '); let sisa = b.filter(x => !arab(x)), src = sisa.filter(x => SRC.test(x)).join(' '); let tr = sisa.filter(x => !SRC.test(x)).join(' '); if (!src) { const m = tr.match(/\(((?:QS|HR|H\.R|Q\.S|Muttafaq)[^)]*)\)\.?\s*$/i); if (m) { src = m[1]; tr = tr.slice(0, m.index); } } o.push(...dalil(ar, tr, src)); return; }
      if (!i && b.join(' ').length <= 110) { o.push({ j: 'judul', teks: b.join(' ') }); return; }
      if (!i && b[0].length <= 90 && b.length > 1) { o.push({ j: 'judul', teks: b.shift() }); }
      let para = ''; const kosong = () => { bagi(para, 120).forEach(t => o.push({ j: 'teks', teks: t })); para = ''; };
      b.forEach(l => { const m = l.match(/^(?:(\d{1,2})[.)]|[-•*✅▪])\s+(.*)$/); if (m) { kosong(); no = m[1] ? +m[1] : no + 1; bagi(m[2], 130).forEach((t, k) => o.push({ j: 'teks', teks: t, no: k ? 0 : no })); } else { if (SRC.test(l) && o.length && para === '') { o[o.length - 1].src = l; o[o.length - 1].j = 'dalil'; } else para += ' ' + l; } }); if (rapi(para)) kosong();
    });
    if (o.length && !o.some(a => a.j === 'judul') && o[0].j === 'teks' && o[0].teks.length <= 120) o[0].j = 'judul';
    return hias(o);
  }
  const hias = o => { if (o[o.length - 1]?.j !== 'penutup') o.push({ j: 'penutup', teks: PENUTUP }); const pakai = []; o.forEach(a => { if (a.ikon) return; if (a.j === 'penutup' || a.no || a.j === 'dalil') { a.ikon = 'tanpa'; return; } a.ikon = MesinReels.tebakIkon(a.teks, pakai); pakai.push(a.ikon); if (pakai.length > 5) pakai.shift(); }); return o; };
  /* Artikel situs: judul, dalil terpendek yang utuh, dan kalimat pokok tiap bagian; semua kalimat lain tersedia untuk dipilih */
  function dariArtikel(judul, html) {
    const d = new DOMParser().parseFromString(html, 'text/html'); d.querySelectorAll('style,script,nav,.mi-toc,.mi-kuis,.mi-bacaan-terkait,.mi-hero,.mi-js-panel,figure,table,form,aside,sup').forEach(e => e.remove());
    const akar = d.querySelector('.mi-body') || d.body, bag = []; let B = { h: '', p: [], d: [] }; bag.push(B); const buang = /rujukan|daftar pustaka|referensi|kosakata|bacaan|catatan kaki|penutup doa/i;
    akar.querySelectorAll('h2,h3,h4,p,li,.mi-quote,blockquote').forEach(e => {
      if (/^H\d$/.test(e.tagName)) { B = { h: rapi(e.textContent), p: [], d: [] }; bag.push(B); return; }
      if (e.matches('.mi-quote,blockquote')) { const x = s => rapi(e.querySelector(s)?.textContent); const D = { ar: x('.mi-arabic'), tr: x('.mi-translation'), src: x('.mi-source') }; if (D.ar || D.tr) B.d.push(D); return; }
      if (e.closest('.mi-quote,blockquote') || e.querySelector('p,li')) return; const t = rapi(e.textContent); if (t.length > 25 && !arab(t)) B.p.push(t);
    });
    const pakai = bag.filter(b => !buang.test(b.h)), D = pakai.flatMap(b => b.d).filter(x => x.src && x.tr), nilai = x => x.ar.length + x.tr.length;
    const inti = D[0] && nilai(D[0]) <= 640 ? D[0] : [...D].sort((a, b) => nilai(a) - nilai(b))[0];
    const awal = pakai.flatMap(b => b.p)[0], o = [{ j: 'judul', teks: rapi(judul).replace(/\s*[|–-]\s*Markaz Inayah.*$/, '') }];
    if (awal) o.push({ j: 'teks', teks: bagi(awal, 130)[0] }); if (inti) o.push(...dalil(inti.ar, inti.tr, inti.src));
    const calon = []; pakai.forEach((b, i) => b.p.forEach((p, k) => kalimat(p).forEach((s, m) => { if (s.length >= 45 && s.length <= 150 && !/^(Ia|Dia|Mereka|Kemudian|Lalu|Karena itu|Oleh|Dari sini|Sebaliknya|Ayat|Hadis|Kalimat|Judul|Riwayat|Tersebut|Ini|Itu|Namun|Akan tetapi|Faedahnya|Jika ditunda|Muslim|Al-)\b/.test(s) && !/\b(no\.|bab|riwayat|tersebut|ini)\b/i.test(s) && awal.indexOf(s) < 0) calon.push({ s, i, v: (/(hendaklah|jangan|segera|jagalah|ingat|maka|kita|sampaikan|mulailah|berilah|keutamaan|kewajiban)/i.test(s) ? 3 : 0) - k * .5 - m * .3 + (/pelajaran|faedah|amal|kesimpulan|penutup/i.test(b.h) ? 3 : 0) }); })));
    const dapat = [], perB = {}; [...calon].sort((a, b) => b.v - a.v).forEach(c => { if (dapat.length < 4 && !perB[c.i]) { perB[c.i] = 1; dapat.push(c); } }); dapat.sort((a, b) => a.i - b.i).forEach(c => o.push({ j: 'teks', teks: c.s }));
    o.push({ j: 'penutup', teks: 'Baca selengkapnya di markazinayah.com' });
    const bahan = []; pakai.forEach(b => { b.d.forEach(x => bahan.push({ d: x, t: (x.tr || x.ar), s: x.src })); b.p.forEach(p => bagi(p, 130).forEach(t => bahan.push({ t }))); });
    return { adegan: hias(o), bahan };
  }
  return { dariTeks, dariArtikel, dalil, bagi, hias, rapi, arab };
})();

/* Suara AI Indonesia di perangkat pengunjung: Supertonic 3 (int8) lewat onnxruntime-web, di dalam Web Worker.
   Gratis, tanpa token, tanpa server. Mesinnya diunduh sekali lalu disimpan peramban. */
const SuaraReels = (() => {
  /* ---------- Ejaan baca. Hanya untuk telinga; tulisan di layar tidak berubah. ---------- */
  const SAT = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  const bilang = n => n < 12 ? SAT[n] : n < 20 ? bilang(n - 10) + ' belas' : n < 100 ? bilang(Math.floor(n / 10)) + ' puluh' + (n % 10 ? ' ' + bilang(n % 10) : '') : n < 200 ? 'seratus' + (n % 100 ? ' ' + bilang(n % 100) : '') : n < 1000 ? bilang(Math.floor(n / 100)) + ' ratus' + (n % 100 ? ' ' + bilang(n % 100) : '') : n < 2000 ? 'seribu' + (n % 1000 ? ' ' + bilang(n % 1000) : '') : n < 1e6 ? bilang(Math.floor(n / 1000)) + ' ribu' + (n % 1000 ? ' ' + bilang(n % 1000) : '') : String(n);
  /* Lafal yang harus tepat makhrajnya diucapkan utuh dengan bahasa Arab oleh suara yang sama, lalu disisipkan. */
  const LAFAL = { A: 'صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ', B: 'سُبْحَانَهُ وَتَعَالَى', C: 'رَضِيَ اللَّهُ عَنْهُ', D: 'رَضِيَ اللَّهُ عَنْهَا', E: 'رَضِيَ اللَّهُ عَنْهُمَا', F: 'رَضِيَ اللَّهُ عَنْهُمْ', G: 'عَلَيْهِ السَّلَامُ', H: 'رَحِمَهُ اللَّهُ' };
  const SHL = ' \ue000A ';
  const GANTI = [
    [/ﷺ|\bS\.?A\.?W\.?(?![a-z])|\bshall?all?[ao]+h?u?\s+['‘’`]?ala[iy]hi\s+wa\s?sall?am\b/gi, SHL], [/صل[ىي]\s*الله\s*عليه\s*وسلم/g, SHL],
    [/ﷻ|\bS\.?W\.?T\.?(?![a-z])/g, ' \ue000B '], [/رضي\s*الله\s*عنهما/g, ' \ue000E '], [/رضي\s*الله\s*عنهم/g, ' \ue000F '], [/رضي\s*الله\s*عنها/g, ' \ue000D '], [/رضي\s*الله\s*عنه/g, ' \ue000C '], [/عليه\s*السلام/g, ' \ue000G '], [/رحمه\s*الله/g, ' \ue000H '],
    [/\bra[dh]{1,2}h?iy[ao]ll?[ao]+hu\s+['‘’`]?anh(uma|um|u|a)\b/gi, (m, a) => ' \ue000' + ({ u: 'C', a: 'D', uma: 'E', um: 'F' })[a.toLowerCase()] + ' '], [/\brahimahull?ah\b/gi, ' \ue000H '], [/['‘’`]?\balaihis? ?salam\b/gi, ' \ue000G '], [/\bsubhanahu wa ?ta['‘’`]?ala\b/gi, ' \ue000B '], [/\bta['‘’`]ala\b/gi, "ta'aala"],
    [/\b(ber|men|di|pen)?(s|sh)alat(kan|lah|nya|i|an)?\b/gi, (m, a = '', s, b = '') => (/^(men|pen)$/i.test(a) ? a.slice(0, 2) + 'nyolat' : a + 'solat') + b], [/\b(ber|men)?(s|sh)[ae]lawat(nya|lah|an)?\b/gi, '$1solawat$3'],
    [/\b(s|sh)ah[iī]h(ain|nya)?\b/gi, 'sohih$2'], [/\bshad[ao]q[ao]h?\b/gi, 'sodaqoh'], [/\b(s|sh)[aā]l[ei]h(ah)?\b/gi, (m, a, b) => 'solih' + (b || '')], [/\bramadh?an\b/gi, 'romadon'], [/\bwudh?u['‘’`]?\b/gi, 'wudu'], [/\bfardh?u\b/gi, 'fardu'], [/\bdzikir\b/gi, 'zikir'], [/\bdz/gi, 'z'], [/\bzhalim\b|\bdzalim\b|\bzalim\b/gi, 'zolim'], [/\bzh/gi, 'z'], [/\bhadh?ir\b/gi, 'hadir'], [/\bsh(?=[aiou])/gi, 's'], [/dh(?=[aiou])/gi, 'd'], [/\bth(?=[aiou])/gi, 't'],
    [/\bAl-?Qur['‘’`]?an\b/gi, "Al-Qur'an"], [/\bH\.?R\.?(?=\s)/g, 'Hadis riwayat'], [/\bQ\.?S\.?(?=\s)/g, 'Surah'], [/\bno\.\s*(?=\d)/gi, 'nomor '], [/\bhlm\.\s*/gi, 'halaman '], [/\bdll\.?/gi, 'dan lain-lain'], [/\bdsb\.?/gi, 'dan sebagainya'], [/\byg\b/gi, 'yang'],
    [/:\s*(\d+)\s*[-–]\s*(\d+)/g, ' ayat $1 sampai $2'], [/(\S)\s*:\s*(?=\d)/g, '$1 ayat '], [/markazinayah\.com/gi, 'markaz inayah titik kom'], [/\.(com|id|net|org)\b/gi, ' titik $1']
  ];
  function ejaan(s) {
    s = ' ' + String(s || '').replace(/\*/g, '') + ' '; GANTI.forEach(([a, b]) => { s = s.replace(a, b); });
    s = s.replace(/[\u0600-\u06ff\ufb50-\ufdff\ufe70-\ufeff]+/g, ' ').replace(/[‘’`]/g, "'").replace(/[“”"()«»﴾﴿\[\]{}]/g, ' ').replace(/(\d+)[a-z]\b/g, '$1').replace(/\d+/g, n => bilang(+n)).replace(/\s*[—–]\s*/g, ', ').replace(/\s+/g, ' ').replace(/\s+([,.;:!?'])/g, '$1').trim();
    return s.replace(/^[,.;:\s]+/, '').replace(/([.!?])[.\s]*\.(?=\s|$)/g, '$1');
  }
  /* yang dibacakan pada satu adegan: tulisan Indonesia saja, teks Arab dilewati */
  const ORD = ['', 'Pertama', 'Kedua', 'Ketiga', 'Keempat', 'Kelima', 'Keenam', 'Ketujuh', 'Kedelapan', 'Kesembilan', 'Kesepuluh'];
  function bacaan(a, rujukan) { let s = a.baca != null && a.baca !== '' ? a.baca : a.teks || ''; if (/^(daftar|langkah|banding|diagram)$/.test(a.j)) s = s.replace(/\s*[|;\n]\s*/g, '. ').replace(/\s*=\s*/g, ' ').replace(/([a-z])\s*:\s*/gi, '$1, ').replace(/\.\s*\./g, '.'); if (a.no && ORD[a.no] && !(a.baca)) s = ORD[a.no] + ', ' + s.charAt(0).toLowerCase() + s.slice(1); if (rujukan && a.src && a.teks) s = s.replace(/[\s.]*$/, '. ') + a.src.replace(/\bno\.\s*\d+\w?/gi, '').trim() + '.'; return ejaan(s); }

  const TOKOH = [
    { id: 'M2', sid: 6, n: 'Laki-laki 1', k: 'berat dan tenang' }, { id: 'M5', sid: 9, n: 'Laki-laki 2', k: 'dalam' }, { id: 'M1', sid: 5, n: 'Laki-laki 3', k: 'jelas' }, { id: 'M3', sid: 7, n: 'Laki-laki 4', k: 'mantap' }, { id: 'M4', sid: 8, n: 'Laki-laki 5', k: 'ringan' },
    { id: 'F1', sid: 0, n: 'Perempuan 1', k: 'tenang' }, { id: 'F2', sid: 1, n: 'Perempuan 2', k: 'cerah' }, { id: 'F3', sid: 2, n: 'Perempuan 3', k: 'jelas' }, { id: 'F4', sid: 3, n: 'Perempuan 4', k: 'tegas' }, { id: 'F5', sid: 4, n: 'Perempuan 5', k: 'lembut' }];

  function pekerja() {
    let ort, M = {}, ids, gaya;
    const T = (t, d, s) => new ort.Tensor(t, d, s);
    async function siap(d) {
      ort = await import(d.ort); ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1; if (d.wasm) ort.env.wasm.wasmBinary = d.wasm; else ort.env.wasm.wasmPaths = d.wasmPaths; ort.env.logLevel = 'error';
      for (const n of ['duration_predictor', 'text_encoder', 'vector_estimator', 'vocoder']) { M[n] = await ort.InferenceSession.create(new Uint8Array(d.berkas[n]), { executionProviders: ['wasm'], graphOptimizationLevel: 'all' }); d.berkas[n] = null; }
      ids = new Int32Array(d.berkas.unicode_indexer); gaya = new Float32Array(d.berkas.voice, 48);
    }
    async function ucap({ teks, sid, langkah, laju, bhs }) {
      let s = teks.normalize('NFKD').replace(/\s+/g, ' ').trim(); if (!/[.!?;:,]$/.test(s)) s += '.'; s = '<' + bhs + '>' + s + '</' + bhs + '>'; const n = s.length, id = new BigInt64Array(n); for (let i = 0; i < n; i++) { const c = s.charCodeAt(i); id[i] = BigInt(c < ids.length ? ids[c] : -1); }
      const ti = T('int64', id, [1, n]), tm = T('float32', new Float32Array(n).fill(1), [1, 1, n]), ttl = T('float32', gaya.slice(sid * 12800, (sid + 1) * 12800), [1, 50, 256]), dp = T('float32', gaya.slice(128000 + sid * 128, 128000 + (sid + 1) * 128), [1, 8, 16]);
      const dur = (await M.duration_predictor.run({ text_ids: ti, style_dp: dp, text_mask: tm })).duration.data[0] / laju, emb = (await M.text_encoder.run({ text_ids: ti, style_ttl: ttl, text_mask: tm })).text_emb;
      const L = Math.max(1, Math.ceil(dur * 44100 / 3072)); let x = new Float32Array(144 * L); for (let i = 0; i < x.length; i++) x[i] = Math.sqrt(-2 * Math.log(Math.max(1e-4, Math.random()))) * Math.cos(2 * Math.PI * Math.random());
      const lm = T('float32', new Float32Array(L).fill(1), [1, 1, L]), tot = T('float32', new Float32Array([langkah]), [1]);
      for (let k = 0; k < langkah; k++) x = (await M.vector_estimator.run({ noisy_latent: T('float32', x, [1, 144, L]), text_emb: emb, style_ttl: ttl, latent_mask: lm, text_mask: tm, current_step: T('float32', new Float32Array([k]), [1]), total_step: tot })).denoised_latent.data;
      const w = (await M.vocoder.run({ latent: T('float32', x, [1, 144, L]) })).wav_tts.data; return w.slice(0, Math.min(w.length, Math.floor(dur * 44100)));
    }
    self.onmessage = async e => { const d = e.data; try { if (d.p === 'siap') { await siap(d); postMessage({ i: d.i, ok: 1 }); } else { const w = await ucap(d); postMessage({ i: d.i, w }, [w.buffer]); } } catch (x) { postMessage({ i: d.i, galat: String(x && x.message || x) }); } };
  }

  let kolam = [], giliran = 0, no = 0, siapkan = null; const tunggu = new Map();
  const kirim = (d, t, W = kolam[giliran++ % kolam.length]) => new Promise((y, n) => { if (!W) return n(new Error('batal')); const i = ++no; tunggu.set(i, [y, n]); W.postMessage(Object.assign({ i }, d), t || []); });
  /* unduh bertahap, dengan simpanan peramban supaya cukup sekali */
  async function berkas(alas, maju) {
    const D = await (await fetch(alas + 'daftar.json')).json(), nm = Object.keys(D), total = nm.reduce((a, k) => a + D[k].n, 0); let dapat = 0, C = null; try { C = await caches.open('mi-suara-1'); } catch (e) {} const o = {};
    for (const n of nm) { const b = new Uint8Array(D[n].n); let p = 0; for (const f of D[n].p) { const u = new URL(/^https:/.test(f) ? f : alas + f, document.baseURI).href, cad = u.replace(/^https:\/\/cdn\.jsdelivr\.net\/gh\/([^@]+)@/, 'https://raw.githubusercontent.com/$1/'); let r = null; try { r = C && await C.match(u); } catch (e) {} const lama = !!r; if (!r) { for (let c = 0; c < 3 && !(r && r.ok); c++) try { r = await fetch(c ? cad : u); } catch (e) { await new Promise(y => setTimeout(y, 1200 * (c + 1))); } if (!r || !r.ok) throw new Error('unduh'); }
      const rd = r.body.getReader(), awal = p; for (;;) { const { done, value } = await rd.read(); if (done) break; b.set(value, p); p += value.length; dapat += value.length; maju(dapat / total, dapat, total, lama); } if (!lama && C) try { await C.put(u, new Response(b.slice(awal, p))); } catch (e) {} }
      if (p !== D[n].n) throw new Error('unduh'); o[n] = b.buffer; }
    return o;
  }
  function siap(k, maju) {
    return siapkan || (siapkan = (async () => {
      const b = await berkas(k.alas, maju), wasm = k.wasm ? await (await fetch(k.wasm)).arrayBuffer() : null, kode = URL.createObjectURL(new Blob(['(' + pekerja + ')()'], { type: 'text/javascript' }));
      const nyala = async (isi, w) => { const W = new Worker(kode); W.onmessage = e => { const t = tunggu.get(e.data.i); tunggu.delete(e.data.i); if (t) e.data.galat ? t[1](new Error(e.data.galat)) : t[0](e.data.w); }; W.onerror = e => { tunggu.forEach(t => t[1](new Error(e.message || 'pekerja'))); tunggu.clear(); }; kolam.push(W); try { await kirim({ p: 'siap', ort: k.ort, wasmPaths: k.wasmPaths, wasm: w, berkas: isi }, Object.values(isi).concat(w || []), W); } catch (e) { W.terminate(); kolam = kolam.filter(x => x !== W); throw e; } };
      /* perangkat bertenaga: dua pekerja sekaligus, jadi dua adegan dibuat bersamaan */
      const kembar = (navigator.hardwareConcurrency || 1) >= 6 && (navigator.deviceMemory || 0) >= 8 ? Object.fromEntries(Object.entries(b).map(([a, x]) => [a, x.slice(0)])) : null, w2 = kembar && wasm ? wasm.slice(0) : null;
      await nyala(b, wasm); if (kembar) try { await nyala(kembar, w2); } catch (e) {}
    })().catch(e => { siapkan = null; kolam.forEach(w => w.terminate()); kolam = []; throw e; }));
  }
  const rapikan = w => { let a = 0, b = w.length - 1; while (a < b && Math.abs(w[a]) < .01) a++; while (b > a && Math.abs(w[b]) < .01) b--; return w.subarray(Math.max(0, a - 1300), Math.min(w.length, b + 3500)); };
  const lafal = new Map();
  /* satu kalimat: potongan Indonesia dan lafal Arab diucapkan sendiri-sendiri lalu disambung rapat */
  async function ucap(teks, sid, laju = 1, langkah = 6) {
    const bag = []; teks.split(/\ue000([A-H])/).forEach((x, i) => { if (i % 2) bag.push([LAFAL[x], 'ar']); else if (/[a-z0-9]/i.test(x)) bag.push([x.replace(/^[\s,.;:!?]+/, '').trim() + (/[.!?;:,]\s*$/.test(x) ? '' : ','), 'id']); else if (bag.length && /[.!?]/.test(x)) bag[bag.length - 1].push(1); });
    const o = [], jeda = d => new Float32Array(Math.round(44100 * d)); for (let i = 0; i < bag.length; i++) { const [t, b, akhir] = bag[i], k = [t, sid, laju].join('|'); let w = b === 'ar' && lafal.get(k); if (!w) { w = rapikan(await kirim({ p: 'ucap', teks: t, sid, laju, langkah: b === 'ar' ? 6 : langkah, bhs: b })).slice(); if (b === 'ar') lafal.set(k, w); } o.push(w); if (i < bag.length - 1) o.push(jeda(akhir ? .3 : .03)); }
    const r = new Float32Array(o.reduce((a, b) => a + b.length, 0)); let p = 0; o.forEach(x => { r.set(x, p); p += x.length; }); return r;
  }
  const batal = () => { kolam.forEach(w => w.terminate()); kolam = []; siapkan = null; tunggu.forEach(t => t[1](new Error('batal'))); tunggu.clear(); };
  return { TOKOH, tampil: s => s.replace(/\ue000([A-H])/g, (m, k) => LAFAL[k]), ejaan, bacaan, siap, ucap, batal, jumlah: () => Math.max(1, kolam.length) };
})();

/* Antarmuka Pembuat Video Reels: naskah, adegan, model, suara, lalu berkas MP4 di perangkat pengunjung. */
(() => {
  const $ = i => document.getElementById('vr-' + i), M = MesinReels, N = NaskahReels, DEMO = window.MI_REELS_DEMO || null;
  const LEMAH = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3;
  const st = { adegan: [], model: 'cahaya', warna: 'hijau', logo: 'markaz', nama: 'markazinayah.com', oto: true, laju: 1, efek: true, mutu: LEMAH ? 720 : 1080, gerak: 'oto', pindah: 'oto', huruf: 'oto', rata: 'oto', ukuran: 1, hiasan: true, garisMaju: false, letakLogo: 'atas', ajak: true, efekG: 'tanpa', bingkai: 'tanpa', tokoh2: true, dimensi: '2d', gerakI: 'layang', langkah: LEMAH ? 4 : 5, motif: 'tanpa', kartu: 'oto', gayaT: 'biasa', hurufAr: 'amiri', kuatS: 1, efekS: 'desir', mode: 'tanpa', tokoh: 'M2', lajuS: 1, rujukan: true, bahan: [] };
  const V = SuaraReels, klip = new Map(), K = window.MI_REELS_SUARA || null;
  const alat = { foto: null, suara: null, logoSendiri: null, terang: null, warna: null, cue: null }, FPS = LEMAH ? 24 : 30;
  const buat = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; };
  const tombol = (s, f, c = 'biasa') => { const b = buat('button', c, s); b.type = 'button'; b.onclick = f; return b; };
  const menit = d => Math.floor(d / 60) + ':' + String(Math.floor(d % 60)).padStart(2, '0');
  const mp4Muxer = 'https://cdn.jsdelivr.net/npm/mp4-muxer@5.2.2/build/mp4-muxer.js';

  /* ---------- Waktu ---------- */
  const bobot = a => { const k = s => (String(s || '').match(/\S+/g) || []).length; return a.j === 'penutup' ? 9 : k(a.teks) + k(a.ar) * 1.5 + k(a.src) * .5; };
  const lamaBaca = a => a.j === 'penutup' ? 4.2 : Math.max(2.6, Math.min(15, 1.3 + bobot(a) / 2.7)) / st.laju;
  /* narasi AI disimpan per adegan, jadi mengubah satu adegan tidak mengulang semuanya */
  const pakaiAI = () => st.mode === 'ai', baca = a => V.bacaan(a, st.rujukan), kunciK = a => baca(a) + '|' + st.tokoh + '|' + st.lajuS, perluK = a => /[a-z\ue000]/i.test(baca(a)), kurangK = () => st.adegan.filter(a => perluK(a) && !klip.has(kunciK(a)));
  function waktu() {
    const n = st.adegan.length, mulai = []; let t = 0;
    if (pakaiAI()) { st.adegan.forEach(a => { mulai.push(t); const k = klip.get(kunciK(a)); t += k ? .3 + k.length / 44100 + (a.j === 'penutup' ? 1.6 : a.ar ? .9 : .45) : a.ar && !a.teks ? Math.min(8, lamaBaca(a)) : lamaBaca(a); }); return { mulai, total: t }; }
    if (alat.suara) {
      const D = alat.suara.duration, ekor = 3.4, total = D + (st.adegan[n - 1].j === 'penutup' ? ekor : .5);
      if (alat.cue && alat.cue.length === n) return { mulai: alat.cue.slice(), total: Math.max(total, alat.cue[n - 1] + 3.4) };
      const isi = st.adegan.filter(a => a.j !== 'penutup'), tot = isi.reduce((a, b) => a + bobot(b), 0) || 1; let c = 0;
      st.adegan.forEach(a => { if (a.j === 'penutup') { mulai.push(D); return; } let x = c / tot * D; if (c) x = sela(x, mulai[mulai.length - 1] + 1); mulai.push(x); c += bobot(a); });
      return { mulai, total };
    }
    st.adegan.forEach(a => { mulai.push(t); t += lamaBaca(a); }); return { mulai, total: t };
  }
  /* cari jeda napas terdekat dari titik perkiraan supaya adegan tidak berganti di tengah kata */
  function sela(x, min) { const e = alat.tenaga; if (!e) return x; let b = x, s = Infinity; const R = 1.6; for (let t = Math.max(min, x - R); t < x + R; t += .05) { const i = Math.round(t * 20); let v = 0; for (let k = -3; k <= 3; k++) v += e[i + k] || 0; v = v / alat.rata + Math.abs(t - x) * .5; if (v < s) { s = v; b = t; } } return b; }
  function ukurTenaga(b) { const d = b.getChannelData(0), n = Math.floor(b.sampleRate / 20), o = []; let s = 0; for (let i = 0; i + n < d.length; i += n) { let v = 0; for (let k = 0; k < n; k += 4) v += d[i + k] * d[i + k]; v = Math.sqrt(v / (n / 4)); o.push(v); s += v; } alat.tenaga = o; alat.rata = (s / o.length || 1) * 7; }
  function susun() {
    const w = waktu(), ada = st.logo === 'tanpa' ? null : st.logo === 'sendiri' ? alat.logoSendiri : 1;
    return { adegan: st.adegan, mulai: w.mulai, total: w.total, model: st.model, warna: st.warna, nama: st.nama, oto: st.oto, gerak: st.gerak, pindah: st.pindah, huruf: st.huruf, rata: st.rata, ukuran: st.ukuran, hiasan: st.hiasan, garisMaju: st.garisMaju, letakLogo: st.letakLogo, ajak: st.ajak, foto: alat.foto, efekG: st.efekG, bingkai: st.bingkai, tokoh2: st.tokoh2, dimensi: st.dimensi, gerakI: st.gerakI, motif: st.motif, kartu: st.kartu, gayaT: st.gayaT, hurufAr: st.hurufAr, suara: !!alat.suara || pakaiAI(), logoTerang: ada === 1 ? alat.terang : ada, logoWarna: ada === 1 ? alat.warna : ada };
  }

  /* ---------- Urungkan dan ulangi ---------- */
  const jejak = [], depan = []; let kini_ = '', diam = false;
  const tombolJejak = () => { $('urung').disabled = !jejak.length; $('ulang').disabled = !depan.length; };
  function catat() { const s = JSON.stringify(Object.assign({}, st, { bahan: 0, taut: 0 })); if (diam || s === kini_) return; if (kini_) { jejak.push(kini_); if (jejak.length > 60) jejak.shift(); } depan.length = 0; kini_ = s; tombolJejak(); }
  function pulihkan(a, b) { if (!a.length || sibuk) return; b.push(kini_); kini_ = a.pop(); diam = true; const d = JSON.parse(kini_); delete d.bahan; delete d.taut; delete d.mode; Object.assign(st, d); alat.cue = null; ubah(); samakan(); tokoh(); daftar(); $('nama').value = st.nama; diam = false; tombolJejak(); }
  $('urung').onclick = () => pulihkan(jejak, depan); $('ulang').onclick = () => pulihkan(depan, jejak);

  /* ---------- Pratinjau ---------- */
  const kanvas = $('kanvas'), g = kanvas.getContext('2d'); let S = null, T = 0, main = null, sibuk = false;
  const lukisKe = (q, k, s, t) => { q.setTransform(k, 0, 0, k, 0, 0); M.bingkai(q, s, t); };
  function lukis() { if (!S) return; if (!$('mini').hidden) lukisKe(kg, kecil.width / M.W, S, T); lukisKe(g, kanvas.width / M.W, S, T); $('garis').value = Math.round(T / S.total * 1000); $('jam').textContent = menit(T) + ' / ' + menit(S.total); let i = S.mulai.length - 1; while (i > 0 && S.mulai[i] > T + .001) i--; if (i !== lukis.i) { lukis.i = i; document.querySelectorAll('#vr-adegan>li').forEach((e, k) => e.classList.toggle('kini', k === i)); } }
  /* pengaman: bila tombol dan isi video berbeda, tombolnya yang disesuaikan */
  const cocokTombol = () => [['logo', 'logo'], ['letak', 'letakLogo'], ['mutu', 'mutu'], ['laju', 'laju']].forEach(([i, k]) => [...$(i).children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(st[k])))) || ringkas();
  function segar(simpanDraf = true) {
    if (!st.adegan.length) return; cocokTombol(); S = susun(); T = Math.min(T, S.total - .01); lukis.i = -1; if (!main) lukis();
    const p = $('awas'), tanpa = st.adegan.filter(a => a.j === 'dalil' && !N.rapi(a.src)).length; p.textContent = tanpa ? tanpa + ' adegan dalil belum berisi rujukan. Lengkapi dulu di daftar adegan.' : S.total > 90 ? 'Videonya ' + menit(S.total) + '. Reels yang nyaman ditonton biasanya di bawah 1:30; kurangi adegan bila perlu.' : '';
    jadwalGbr(); $('tanpas').hidden = !!alat.suara || pakaiAI(); statusAI(); catat(); if (simpanDraf) try { localStorage.setItem('mi-reels', JSON.stringify(Object.assign({}, st, { bahan: [] }))); } catch (e) {}
  }
  let AC = null; const ac = () => AC || (AC = new (window.AudioContext || window.webkitAudioContext)());
  /* campuran suara: rekaman pengguna ditambah desir halus tiap ganti adegan. Tanpa musik. */
  const selubung = (v, a, naik, puncak, turun) => { v.gain.setValueAtTime(.0001, a); v.gain.exponentialRampToValueAtTime(puncak, a + naik); v.gain.exponentialRampToValueAtTime(.0001, a + naik + turun); };
  const derau = (o, n, a, tipe, f0, f1, d, kuat, naik) => { const b = o.createBufferSource(), f = o.createBiquadFilter(), v = o.createGain(); b.buffer = n; f.type = tipe; f.Q.value = 1.1; f.frequency.setValueAtTime(f0, a); f.frequency.exponentialRampToValueAtTime(f1, a + d); selubung(v, a, naik, kuat, d - naik); b.connect(f).connect(v).connect(o.destination); b.start(a); b.stop(a + d + .02); };
  const nada = (o, t, tipe, f0, f1, d, kuat) => { const q = o.createOscillator(), v = o.createGain(); q.type = tipe; q.frequency.setValueAtTime(f0, t); q.frequency.exponentialRampToValueAtTime(f1, t + d * .6); selubung(v, t, .01, kuat, d); q.connect(v).connect(o.destination); q.start(t); q.stop(t + d + .03); };
  const EFS = { desir: (o, n, a, k) => derau(o, n, a, 'bandpass', 500, 3600, .55, k, .2), angin: (o, n, a, k) => derau(o, n, a, 'lowpass', 300, 1500, .57, k * 1.3, .3), kertas: (o, n, a, k) => [0, .07, .16].forEach((d, i) => derau(o, n, a + .1 + d, 'highpass', 2200 + i * 500, 4200, .09, k * (.9 - i * .2), .015)), ketuk: (o, n, a, k) => [0, .11].forEach(d => nada(o, a + .2 + d, 'triangle', 320, 110, .09, k * 1.6)), kayu: (o, n, a, k) => { nada(o, a + .2, 'sine', 900, 640, .07, k * 1.5); derau(o, n, a + .2, 'bandpass', 1400, 900, .05, k, .005); }, halaman: (o, n, a, k) => { derau(o, n, a, 'bandpass', 1200, 5200, .38, k * .9, .26); derau(o, n, a + .36, 'highpass', 3000, 1800, .08, k, .01); }, ombak: (o, n, a, k) => derau(o, n, a, 'lowpass', 900, 260, .58, k * 1.8, .22), klik: (o, n, a, k) => nada(o, a + .22, 'square', 1500, 700, .03, k * .5), naik: (o, n, a, k) => [392, 523, 659].forEach((f, i) => nada(o, a + .1 + i * .08, 'sine', f, f * 1.01, .18, k * .8)), tetes: (o, n, a, k) => nada(o, a + .2, 'sine', 480, 1250, .16, k * 1.2) };
  async function campur(s) {
    const ef = st.efekS !== 'tanpa', ai = pakaiAI(); if (!alat.suara && !ai && !ef) return null; const R = 48000, o = new OfflineAudioContext(2, Math.ceil(s.total * R), R);
    if (alat.suara) { const b = o.createBufferSource(), v = o.createGain(); b.buffer = alat.suara; v.gain.value = alat.kuat || 1; b.connect(v).connect(o.destination); b.start(0); }
    if (ai) s.adegan.forEach((a, i) => { const k = klip.get(kunciK(a)); if (!k) return; const b = o.createBuffer(1, k.length, 44100), q = o.createBufferSource(), v = o.createGain(); b.copyToChannel(k, 0); let p = 0; for (let x = 0; x < k.length; x += 5) p = Math.max(p, Math.abs(k[x])); v.gain.value = Math.min(4, .85 / (p || 1)); q.buffer = b; q.connect(v).connect(o.destination); q.start(s.mulai[i] + .3); });
    if (ef) {
      const n = o.createBuffer(1, R * .6, R), d = n.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const kuat = (alat.suara || ai ? .06 : .2) * st.kuatS; s.mulai.forEach((t, i) => {
        if (i) EFS[st.efekS](o, n, Math.max(0, t - .22), kuat);
        if (s.adegan[i].no || s.adegan[i].j === 'penutup') { const q = o.createOscillator(), v = o.createGain(), a = t + .2; q.type = 'sine'; q.frequency.setValueAtTime(420, a); q.frequency.exponentialRampToValueAtTime(760, a + .07); v.gain.setValueAtTime(.0001, a); v.gain.exponentialRampToValueAtTime(kuat * .9, a + .02); v.gain.exponentialRampToValueAtTime(.0001, a + .2); q.connect(v).connect(o.destination); q.start(a); q.stop(a + .25); }
      });
    }
    return o.startRendering();
  }
  const svg = d => { const n = 'http://www.w3.org/2000/svg', s = document.createElementNS(n, 'svg'), p = document.createElementNS(n, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); s.append(p); return s; };
  function tandaPutar(on) { $('putar').textContent = on ? 'Jeda' : 'Putar'; $('putar').setAttribute('aria-pressed', on); const b = $('mputar'); b.setAttribute('aria-label', on ? 'Jeda' : 'Putar'); b.replaceChildren(svg(on ? 'M7 4h3v16H7zM14 4h3v16h-3z' : 'M7 4l13 8-13 8z')); }
  function henti() { if (!main) return; main.mati = true; try { main.src && main.src.stop(); } catch (e) {} main = null; tandaPutar(false); }
  async function putar() {
    if (sibuk) return; if (main) return henti(); segar(false); if (T > S.total - .15) T = 0; const m = main = { mati: false }; tandaPutar(true);
    let jam0 = 0, awal = T, pakai = null; try { const c = ac(); await c.resume(); const b = await campur(S); if (m.mati) return; if (b) { const s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0, T); m.src = s; pakai = c; jam0 = c.currentTime; } } catch (e) {}
    if (!pakai) jam0 = performance.now() / 1000; const langkah = () => { if (m.mati) return; T = awal + (pakai ? pakai.currentTime : performance.now() / 1000) - jam0; if (T >= S.total - .02) { T = S.total - .02; lukis(); henti(); return; } lukis(); requestAnimationFrame(langkah); }; langkah();
  }
  const ubah = f => { henti(); f && f(); segar(); }, kecil = $('mini').querySelector('canvas'), kg = kecil.getContext('2d');

  /* ---------- Daftar adegan ---------- */
  const JENIS = { judul: 'Judul', teks: 'Teks', dalil: 'Ayat atau hadis', daftar: 'Daftar centang', langkah: 'Urutan langkah', banding: 'Perbandingan', angka: 'Angka menghitung', diagram: 'Diagram batang', penutup: 'Penutup' };
  const CARA = { daftar: 'Satu poin tiap baris', langkah: 'Satu langkah tiap baris', banding: 'Judul kiri: isinya | Judul kanan: isinya', angka: 'Tulis angka dan keterangannya, misal: 5 waktu salat sehari', diagram: 'Satu baris: Nama = angka' };
  const CONTOH = { daftar: 'Poin pertama\nPoin kedua\nPoin ketiga', langkah: 'Langkah pertama\nLangkah kedua\nLangkah ketiga', banding: 'Sebelum: tulis di sini | Sesudah: tulis di sini', angka: '5 waktu salat dalam sehari', diagram: 'Pekan 1 = 10\nPekan 2 = 25\nPekan 3 = 40' };
  let bukaA = -1;
  const IK = { ganda: 'M8 8h12v12H8zM16 8V4H4v12h4', naik: 'M12 20V5M5 12l7-7 7 7', turun: 'M12 4v15M5 12l7 7 7-7', hapus: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13' };
  const lihatA = i => { henti(); T = S.mulai[i] + ((S.mulai[i + 1] || S.total) - S.mulai[i]) * .8; lukis(); };
  function daftar() {
    const ul = $('adegan'); ul.textContent = ''; if (bukaA >= st.adegan.length) bukaA = -1; st.adegan.forEach((a, i) => {
      const li = buat('li', i === bukaA ? 'buka' : ''), c = buat('canvas'), x0 = buat('span', 'jt'), judulA = buat('b', '', (i + 1) + '. ' + JENIS[a.j]), isiA = buat('span', '', N.rapi(a.teks || a.ar || '').replace(/\*/g, '')), pilih = tombol('', () => { bukaA = bukaA === i ? -1 : i; lihatA(i); daftar(); const e = $('adegan').children[i]; e.querySelector('.jd').focus({ preventScroll: true }); if (bukaA === i) gulirKe(e); }, 'jd');
      c.width = 90; c.height = 160; x0.append(judulA, isiA); pilih.append(c, x0, svg('M6 9l6 6 6-6')); pilih.setAttribute('aria-expanded', i === bukaA); li.append(pilih); ul.append(li); if (i !== bukaA) return;
      const k = buat('div', 'kpl'), aksi = (n, l, f, mati) => { const b = tombol('', f, 'kc'); b.append(svg(IK[n]), buat('span', '', l)); b.setAttribute('aria-label', l + ' adegan ' + (i + 1)); b.disabled = mati; k.append(b); };
      const geser = d => () => { const [x] = st.adegan.splice(i, 1); st.adegan.splice(i + d, 0, x); bukaA = i + d; alat.cue = null; ubah(); lihatA(bukaA); daftar(); };
      aksi('naik', 'Naik', geser(-1), i === 0); aksi('turun', 'Turun', geser(1), i >= st.adegan.length - 1); aksi('ganda', 'Ganda', () => { st.adegan.splice(i + 1, 0, Object.assign({}, a)); bukaA = i + 1; alat.cue = null; ubah(); daftar(); }, a.j === 'penutup');
      aksi('hapus', 'Hapus', () => { const x = st.adegan.splice(i, 1)[0]; bukaA = -1; alat.cue = null; ubah(); daftar(); $('akabar').textContent = ''; $('akabar').append('Adegan ' + (i + 1) + ' dihapus. ', tombol('Batalkan', () => { st.adegan.splice(i, 0, x); $('akabar').textContent = ''; ubah(); daftar(); }, 'taut')); $('akabar').scrollIntoView({ block: 'center' }); }, st.adegan.length < 2);
      const isian = (f, l, baris, kls) => { const x = buat('textarea', kls); x.rows = baris; x.value = a[f] || ''; x.setAttribute('aria-label', l + ' adegan ' + (i + 1)); x.placeholder = l; x.oninput = () => { a[f] = x.value; isiA.textContent = N.rapi(a.teks || a.ar || '').replace(/\*/g, ''); clearTimeout(isian.t); isian.t = setTimeout(() => { henti(); segar(); T = S.mulai[i] + ((S.mulai[i + 1] || S.total) - S.mulai[i]) * .8; lukis(); }, 250); }; li.append(x); };
      if (a.j === 'dalil') isian('ar', 'Teks Arab', 2, 'ar'); isian('teks', a.j === 'dalil' ? 'Terjemah' : 'Tulisan', CARA[a.j] ? 4 : 2); if (CARA[a.j]) li.append(buat('p', 'kecil', CARA[a.j])); if (a.j === 'dalil') isian('src', 'Rujukan, misal HR. Muslim no. 1562', 1);
      if (a.j !== 'penutup') { const b = buat('div', 'dua'), j = buat('select'), ik = buat('select'); j.setAttribute('aria-label', 'Jenis adegan ' + (i + 1)); ik.setAttribute('aria-label', 'Ikon adegan ' + (i + 1)); Object.keys(JENIS).filter(x => x !== 'penutup').forEach(x => j.add(new Option(JENIS[x], x, false, x === a.j))); ik.add(new Option('Tanpa ikon', 'tanpa')); Object.keys(M.IKON).forEach(x => ik.add(new Option('Ikon: ' + M.IKON[x][0], x, false, x === a.ikon))); j.onchange = () => { a.j = j.value; ubah(); daftar(); }; ik.onchange = () => { a.ikon = ik.value; ubah(); T = S.mulai[i] + 1.6; lukis(); }; b.append(j, ik); li.append(b); }
      if (pakaiAI() && a.teks) { const d = buat('details'), p = buat('p', 'kecil'), x = buat('textarea'), tl = () => { p.textContent = 'Dibaca: ' + V.tampil(baca(a)); }; x.rows = 2; x.placeholder = 'Kosongkan untuk mengikuti tulisan. Isi bila ada kata yang salah ucap.'; x.value = a.baca || ''; x.setAttribute('aria-label', 'Cara baca adegan ' + (i + 1)); tl(); x.oninput = () => { a.baca = x.value; tl(); henti(); segar(); }; d.append(buat('summary', '', 'Cara baca'), p, x); li.append(d); }
      li.append(k);
    }); bahan(); jadwalGbr(0); }
  /* gambar kecil tiap adegan; hanya digambar saat tab Adegan terbuka */
  let tg = 0; const jadwalGbr = (t = 350) => { clearTimeout(tg); tg = setTimeout(() => { if (!S || sibuk || $('adegan').closest('.panel').hidden) return; [...$('adegan').children].forEach((li, i) => { if (S.mulai[i] != null) lukisKe(li.querySelector('canvas').getContext('2d'), 90 / M.W, S, S.mulai[i] + ((S.mulai[i + 1] || S.total) - S.mulai[i]) * .8); }); lukis(); }, t); };
  function tambah(a) { const n = st.adegan.length, i = st.adegan[n - 1]?.j === 'penutup' ? n - 1 : n; [].concat(a).forEach((x, k) => st.adegan.splice(i + k, 0, x)); bukaA = i; alat.cue = null; ubah(); daftar(); gulirKe($('adegan').children[i]); T = S.mulai[i] + 1.6; lukis(); $('akabar').textContent = 'Ditambahkan sebagai adegan ' + (i + 1) + '.'; }
  function bahan() { const k = $('bahan'), ul = $('bahanl'); k.hidden = !st.bahan.length; if (ul.dataset.n === String(st.bahan.length) + st.bahan[0]?.t) return; ul.dataset.n = String(st.bahan.length) + st.bahan[0]?.t; ul.textContent = ''; st.bahan.forEach(b => { const li = buat('li'); li.append(tombol((b.s ? '[' + b.s + '] ' : '') + b.t, () => tambah(b.d ? N.dalil(b.d.ar, b.d.tr, b.d.src).map(x => (x.ikon = 'tanpa', x)) : { j: 'teks', teks: b.t, ikon: M.tebakIkon(b.t) }), '')); ul.append(li); }); }
  function muat(adegan, bh = []) { henti(); bukaA = -1; st.adegan = adegan; st.bahan = bh; alat.cue = null; T = 2.5; M.bersihkan(); segar(); daftar(); }

  /* ---------- Sumber ---------- */
  const tab = (id, p) => { const b = [...$(id).children]; b.forEach((x, i) => x.onclick = () => { b.forEach((y, k) => { y.setAttribute('aria-pressed', k === i); $(p[k]).hidden = k !== i; }); }); }; tab('tab', ['p-artikel', 'p-tulis']);
  $('jadikan').onclick = () => { const o = N.dariTeks($('teks').value); if (o.length < 2) { $('tkabar').textContent = 'Tulis naskahnya dulu. Baris kosong memisahkan adegan.'; return; } $('tkabar').textContent = 'Jadi ' + o.length + ' adegan. Lihat hasilnya di bawah.'; muat(o); keHasil(); };
  const keHasil = () => $('kerja').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  const polos = h => { const e = buat('textarea'); e.innerHTML = String(h).replace(/<[^>]*>/g, ''); return e.value; };
  function artikel(a) { const r = N.dariArtikel(polos(a.title), a.content); $('hasil').hidden = true; $('ckabar').textContent = 'Terpilih: ' + polos(a.title); st.taut = a.link; const kisah = r.adegan.some(x => (x.j === 'dalil' && /HR|Bukhari|Muslim|hadis/i.test(x.src || '')) || M.SUCI.test(x.teks || '')); st.tokoh2 = !kisah; $('tokoh2').checked = !kisah; muat(r.adegan, r.bahan); keHasil(); }
  async function cari() {
    const q = $('cari').value.trim(); if (DEMO) return tampil(DEMO.filter(a => !q || a.title.toLowerCase().includes(q.toLowerCase()) || a.link === q)); if (q.length < 3) { $('hasil').hidden = true; return; }
    const no = cari.n = (cari.n || 0) + 1; $('ckabar').textContent = 'Mencari…'; try { const m = q.match(/markazinayah\.com\/([^/?#]+)/), r = await fetch('/wp-json/wp/v2/posts?per_page=8&_fields=id,title,link&' + (m ? 'slug=' + m[1] : 'search=' + encodeURIComponent(q))), d = await r.json(); if (no !== cari.n) return; $('ckabar').textContent = d.length ? '' : 'Belum ketemu. Coba kata lain.'; tampil(d.map(a => ({ id: a.id, title: polos(a.title.rendered), link: a.link }))); } catch (e) { $('ckabar').textContent = 'Pencarian belum berhasil. Periksa jaringan, lalu coba lagi.'; }
  }
  async function ambil(a) { if (a.content) return artikel(a); $('ckabar').textContent = 'Mengambil artikel…'; try { const d = await (await fetch('/wp-json/wp/v2/posts/' + a.id + '?_fields=title,link,content')).json(); artikel({ title: d.title.rendered, link: d.link, content: d.content.rendered }); } catch (e) { $('ckabar').textContent = 'Artikelnya belum bisa diambil. Coba lagi.'; } }
  function tampil(d) { const u = $('hasil'); u.textContent = ''; u.hidden = !d.length; d.forEach(a => { const li = buat('li'); li.append(tombol(a.title, () => ambil(a), '')); u.append(li); }); }
  let tc; $('cari').oninput = () => { clearTimeout(tc); tc = setTimeout(cari, 350); }; if (DEMO) $('cari').onfocus = cari;

  /* ---------- Model dan warna ---------- */
  const contoh = () => ({ adegan: [{ j: 'judul', teks: st.adegan[0]?.teks || 'Judul video', ikon: st.adegan[0]?.ikon }, { j: 'penutup', teks: '' }], mulai: [0, 9], total: 12, warna: st.warna, nama: '', oto: st.oto, huruf: st.huruf, rata: st.rata, ukuran: st.ukuran, hiasan: st.hiasan, efekG: st.efekG, bingkai: st.bingkai, tokoh2: st.tokoh2, dimensi: st.dimensi, gerakI: st.gerakI, motif: st.motif, kartu: st.kartu, gayaT: st.gayaT, hurufAr: st.hurufAr, foto: alat.foto });
  const KEL = { semua: ['Semua', () => 1], drama: ['Drama', m => M.MODEL[m].drama], seri: ['Gaya seri video', m => ['papan', 'kertas', 'catair', 'manuskrip', 'neon', 'coretan', 'peta', 'jalur', 'siluet', 'tegas', 'catatan'].includes(m)], tiga: ['3D', m => M.MODEL[m].tiga], terang: ['Terang', m => !M.MODEL[m].gelap && !M.MODEL[m].luar], gelap: ['Gelap', m => M.MODEL[m].gelap && !M.MODEL[m].tiga] }; let kelM = 'semua';
  Object.entries(KEL).forEach(([k, [n]]) => { const b = tombol(n, () => { kelM = k; model(); }, ''); b.dataset.v = k; $('kelm').append(b); });
  function model() { [...$('kelm').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === kelM)); const k = $('model'); $('mnama').textContent = $('mnama2').textContent = M.MODEL[st.model].n; if (!k.children.length) Object.keys(M.MODEL).forEach(m => { const b = tombol('', () => { ubah(() => { st.model = m; }); model(); if (!main) putar(); }, ''), c = buat('canvas'); c.width = 180; c.height = 320; b.append(c, M.MODEL[m].n); b.dataset.m = m; k.append(b); }); [...k.children].forEach(b => { b.hidden = !KEL[kelM][1](b.dataset.m); if (b.hidden) return; b.setAttribute('aria-pressed', b.dataset.m === st.model); lukisKe(b.firstChild.getContext('2d'), 180 / M.W, Object.assign(contoh(), { model: b.dataset.m }), 7); }); }
  function warna() { const k = $('warna'); k.textContent = ''; Object.keys(M.WARNA).forEach(w => { const P = M.WARNA[w], b = tombol('', () => { ubah(() => { st.warna = w; }); warna(); model(); }, ''), i = buat('i'); i.style.background = 'linear-gradient(135deg,' + P.a + ' 45%,' + P.b + ' 45% 72%,' + P.e + ' 72%)'; b.append(i, P.n); b.setAttribute('aria-pressed', w === st.warna); k.append(b); }); }
  const gambarDari = u => new Promise((y, n) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => y(i); i.onerror = n; i.src = u; });
  async function kecilkan(f, maks) { const u = URL.createObjectURL(f); try { const i = await gambarDari(u), k = Math.min(1, maks / Math.max(i.naturalWidth, i.naturalHeight)), c = buat('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c; } finally { URL.revokeObjectURL(u); } }
  $('foto').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { alat.foto = await kecilkan(f, 2000); $('fkabar').textContent = 'Foto terpasang sebagai latar.'; $('fhapus').hidden = false; ubah(); model(); } catch (x) { $('fkabar').textContent = 'Foto ini belum bisa dibuka. Pakai JPG atau PNG.'; } };
  $('tanpas').querySelector('button').onclick = () => { bukaTab(1); $('tabs').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  $('fhapus').onclick = () => { alat.foto = null; $('foto').value = ''; $('fkabar').textContent = ''; $('fhapus').hidden = true; ubah(); model(); };
  const pilihan = (id, k, f) => { const b = [...$(id).children]; const p = () => b.forEach(x => x.setAttribute('aria-pressed', String(st[k]) === x.dataset.v)); b.forEach(x => x.onclick = () => { st[k] = isNaN(x.dataset.v) || k === 'dimensi' ? x.dataset.v : +x.dataset.v; p(); f && f(); ubah(); }); p(); return p; };
  const isiCip = (id, o) => { const k = $(id); [['oto', 'Ikut model'], ...Object.entries(o)].forEach(([v, n]) => { const b = tombol(n, null, ''); b.dataset.v = v; k.append(b); }); }; isiCip('gerak', M.GERAK); isiCip('pindah', M.PINDAH); isiCip('huruf', M.HURUF);
  const isi2 = (id, awal, o) => [awal, ...Object.entries(o)].forEach(([v, n]) => { const b = tombol(Array.isArray(n) ? n[0] : n, null, ''); b.dataset.v = v; $(id).append(b); }); isi2('efekg', ['tanpa', 'Tanpa efek'], M.EFEK); isi2('bingkai', ['tanpa', 'Tanpa bingkai'], M.BINGKAI); isi2('geraki', ['diam', 'Diam'], M.GERAK_I); isi2('motif', ['tanpa', 'Tanpa motif'], M.MOTIF); isi2('kartu', ['oto', 'Ikut model'], M.KARTU); isi2('gayat', ['biasa', 'Biasa'], { bayang: 'Berbayang', tepi: 'Bergaris tepi', pijar: 'Berpijar', timbul: 'Timbul 3D' }); isi2('hurufar', ['amiri', 'Amiri'], { naskh: 'Noto Naskh', syahrazad: 'Scheherazade' }); isi2('efeks', ['tanpa', 'Tanpa bunyi'], { desir: 'Desir', angin: 'Angin', kertas: 'Kertas', ketuk: 'Ketuk', tetes: 'Tetes air', kayu: 'Ketukan kayu', halaman: 'Buka halaman', ombak: 'Ombak', klik: 'Klik', naik: 'Nada naik' });
  const PAKET = [['Nasihat lembut', { model: 'langit', warna: 'langit', gerak: 'pudar', pindah: 'pudar', efekG: 'kapas', efekS: 'angin' }], ['Ayat dan doa', { model: 'bingkai', warna: 'hijau', gerak: 'pudar', pindah: 'pudar', efekG: 'kilau', efekS: 'tanpa' }], ['Fikih ringkas', { model: 'papan', warna: 'hijau', gerak: 'ketik', pindah: 'geser', efekS: 'ketuk' }], ['Kisah hadis', { model: 'senja', warna: 'bata', gerak: 'naik', pindah: 'zoom', efekG: 'butir', efekS: 'angin' }], ['Peringatan tegas', { model: 'tegas', warna: 'marun', gerak: 'besar', pindah: 'tirai', efekS: 'desir' }], ['Malam Ramadan', { model: 'lengkung', warna: 'ungu', gerak: 'naik', pindah: 'angkat', efekG: 'butir', efekS: 'tetes' }], ['Seputar Jumat', { model: 'kota', warna: 'emas', gerak: 'naik', pindah: 'lingkar', efekG: 'bokeh', bingkai: 'sudut', efekS: 'desir' }], ['Catatan kajian', { model: 'catatan', warna: 'biru', gerak: 'ketik', pindah: 'geser', efekS: 'kertas' }], ['Untuk muslimah', { model: 'daun', warna: 'mawar', gerak: 'pudar', pindah: 'pudar', efekG: 'gugur', efekS: 'angin' }], ['Info singkat', { model: 'majalah', warna: 'biru', gerak: 'geser', pindah: 'tirai', efekS: 'desir' }],
    ['Malam Qadar', { model: 'malam', warna: 'nila', gerak: 'gelombang', pindah: 'pudar', efekG: 'jatuh', efekS: 'angin' }], ['Hadis pilihan', { model: 'mihrab', warna: 'zamrud', gerak: 'pudar', pindah: 'angkat', efekG: 'kilau', efekS: 'halaman' }], ['Adab dan akhlak', { model: 'catair', warna: 'pirus', gerak: 'pudar', pindah: 'zoom', efekS: 'halaman' }], ['Kisah gurun', { model: 'gurun', warna: 'jingga', gerak: 'naik', pindah: 'geser', efekG: 'kabut', efekS: 'angin' }], ['Tanya jawab', { model: 'pesan', warna: 'nila', gerak: 'besar', pindah: 'geser', motif: 'titik', efekS: 'klik' }], ['Doa harian', { model: 'lampion', warna: 'lembayung', gerak: 'naik', pindah: 'pudar', efekG: 'kunang', efekS: 'tetes' }], ['Keluarga', { model: 'padang', warna: 'zaitun', gerak: 'naik', pindah: 'pudar', huruf: 'bulat', efekG: 'gugur', efekS: 'kayu' }], ['Kutipan ulama', { model: 'marmer', warna: 'pasir', gerak: 'baris', pindah: 'pudar', huruf: 'anggun', bingkai: 'ganda', efekS: 'tanpa' }], ['Pengumuman', { model: 'pita', warna: 'delima', gerak: 'jatuh', pindah: 'miring', efekS: 'naik' }], ['Tafsir ayat', { model: 'ubin', warna: 'toska', gerak: 'pudar', pindah: 'bintang', efekS: 'halaman' }], ['Haji dan umrah', { model: 'bintang', warna: 'emas', gerak: 'naik', pindah: 'belah', efekG: 'butir', efekS: 'desir' }], ['Motivasi', { model: 'sorot', warna: 'arang', gerak: 'besar', pindah: 'zoom', huruf: 'geometris', efekS: 'ketuk' }], ['Drama kisah', { model: 'drama', warna: 'hijau', gerak: 'ketik', pindah: 'geser', efekS: 'angin' }], ['Drama majelis', { model: 'dramaMajelis', warna: 'biru', gerak: 'ketik', pindah: 'pudar', efekS: 'halaman' }], ['Drama masjid', { model: 'dramaMasjid', warna: 'toska', gerak: 'ketik', pindah: 'pudar', efekS: 'angin' }], ['Drama malam', { model: 'dramaMalam', warna: 'nila', gerak: 'pudar', pindah: 'pudar', efekG: 'jatuh', efekS: 'angin' }], ['Manuskrip', { model: 'manuskrip', warna: 'hijau', gerak: 'buka', pindah: 'pudar', efekS: 'halaman' }], ['Neon', { model: 'neon', warna: 'arang', gerak: 'denyut', pindah: 'zoom', efekS: 'klik' }], ['Coretan', { model: 'coretan', warna: 'biru', gerak: 'ketik', pindah: 'geser', efekS: 'kertas' }], ['Peta kuno', { model: 'peta', warna: 'bata', gerak: 'baris', pindah: 'geser', efekS: 'kertas' }], ['Peta jalur', { model: 'jalur', warna: 'toska', gerak: 'geser', pindah: 'angkat', efekS: 'klik' }], ['Siluet senja', { model: 'siluet', warna: 'marun', gerak: 'pudar', pindah: 'pudar', efekS: 'angin' }], ['3D Lorong', { model: 'lorong3', warna: 'emas', gerak: 'naik', pindah: 'zoom', dimensi: '3d', efekS: 'angin' }], ['3D Lantai', { model: 'lantai3', warna: 'nila', gerak: 'besar', pindah: 'geser', dimensi: '3d', efekS: 'desir' }], ['3D Kubus', { model: 'kubus3', warna: 'pirus', gerak: 'besar', pindah: 'putar', dimensi: '3d', efekS: 'ketuk' }], ['2.5D Senja', { model: 'senja', warna: 'jingga', gerak: 'naik', pindah: 'zoom', dimensi: '2.5d', efekG: 'butir', efekS: 'angin' }], ['2.5D Malam', { model: 'malam', warna: 'baja', gerak: 'pudar', pindah: 'angkat', dimensi: '2.5d', efekG: 'jatuh', efekS: 'angin' }]];
  const dasarGaya = { gerak: 'oto', pindah: 'oto', huruf: 'oto', rata: 'oto', efekG: 'tanpa', bingkai: 'tanpa', motif: 'tanpa', kartu: 'oto', gayaT: 'biasa', dimensi: '2d' };
  PAKET.forEach(([n, o]) => { const c = buat('canvas'), b = tombol('', () => { ubah(() => Object.assign(st, dasarGaya, o)); samakan(); muatHuruf(); T = 0; putar(); }, ''); c.width = 180; c.height = 320; b.append(c, n); b.lukis = () => lukisKe(c.getContext('2d'), 180 / M.W, Object.assign({ mulai: [0, 9], total: 12, nama: '', oto: true }, dasarGaya, o, { adegan: [{ j: 'judul', teks: n, ikon: 'tanpa' }, { j: 'penutup' }] }), 7); $('paket').append(b); });
  const lukisPaket = () => [...$('paket').children].forEach(b => b.lukis());
  const lihatPindah = () => setTimeout(() => { if (S.mulai.length > 1 && !sibuk) { henti(); T = Math.max(0, S.mulai[1] - 1); putar(); } }), lihatGerak = () => setTimeout(() => { if (!sibuk) { henti(); T = 0; putar(); } });
  const pgy = [pilihan('gerak', 'gerak', lihatGerak), pilihan('pindah', 'pindah', lihatPindah), pilihan('huruf', 'huruf', () => { muatHuruf(); model(); }), pilihan('rata', 'rata', () => model()), pilihan('ukuran', 'ukuran', () => model()), pilihan('letak', 'letakLogo'), pilihan('efekg', 'efekG', () => setTimeout(() => { if (!main) putar(); })), pilihan('bingkai', 'bingkai', () => model()), pilihan('motif', 'motif', () => model()), pilihan('dimensi', 'dimensi', () => { model(); lihatGerak(); }), pilihan('langkah', 'langkah'), pilihan('geraki', 'gerakI', lihatGerak), pilihan('kartu', 'kartu', () => model()), pilihan('gayat', 'gayaT', () => model()), pilihan('hurufar', 'hurufAr', () => { muatHuruf(); const i = st.adegan.findIndex(a => a.ar); if (i >= 0) setTimeout(() => { T = S.mulai[i] + 6; lukis(); }); }), pilihan('kuats', 'kuatS', lihatPindah), pilihan('efeks', 'efekS', lihatPindah)];
  /* ---------- Ubin bergambar dan lipatan ---------- */
  const lab = b => b.dataset.n || b.textContent, tileC = (w, h) => { const c = buat('canvas'); c.width = w; c.height = h; return c; };
  const ubin = (id, buatG) => { $(id).classList.add('u-' + id); [...$(id).children].forEach(b => { const n = b.textContent, v = b.dataset.v; b.dataset.n = n; b.textContent = ''; const o = buatG(v, b); o.classList.add('ug'); b.append(o, buat('span', '', n)); }); };
  const teksG = kls => { const o = buat('span', kls), i = buat('i', '', 'Aa'); o.append(i); return o; }, modelG = b => { const c = tileC(120, 120); b.lukis = () => lukisP(c, {}, 7, 600); return c; };
  const lukisP = (c, o, t, y) => { const q = c.getContext('2d'), k = c.width / M.W; q.setTransform(k, 0, 0, k, 0, -y * k); M.bingkai(q, Object.assign(contoh(), { model: st.model }, o), t); };
  const langsung = (c, f, y, k = c.width / M.W) => { const q = c.getContext('2d'), P = M.WARNA[st.warna]; q.setTransform(1, 0, 0, 1, 0, 0); q.globalAlpha = 1; const z = q.createLinearGradient(0, 0, c.width, c.height); z.addColorStop(0, P.a); z.addColorStop(1, P.b); q.fillStyle = z; q.fillRect(0, 0, c.width, c.height); q.setTransform(k, 0, 0, k, 0, -y * k); q.save(); f(q, P); q.restore(); };
  ubin('kartu', (v, b) => { const c = tileC(150, 150); b.lukis = () => lukisP(c, { kartu: v }, 7, 420); return c; });
  ubin('motif', (v, b) => { const c = tileC(150, 150); b.lukis = () => langsung(c, (q, P) => { if (M.MOTIF[v]) { q.globalAlpha = .75; q.strokeStyle = P.e; q.lineWidth = 7; M.MOTIF[v][1](q, 3, P.e); } }, 400, .2); return c; });
  ubin('efekg', (v, b) => { const c = tileC(180, 240); b.lukis = t => langsung(c, (q, P) => M.EFEK[v] && M.EFEK[v][1](q, t || 4, P), 300, .27); return c; });
  ubin('bingkai', (v, b) => { const c = tileC(216, 288); b.lukis = () => langsung(c, (q, P) => M.BINGKAI[v] && M.BINGKAI[v][1](q, P, P.e), 0, .33); return c; });
  ubin('gerak', (v, b) => v === 'oto' ? modelG(b) : teksG('gt gt-' + v)); ubin('pindah', (v, b) => v === 'oto' ? modelG(b) : (() => { const o = buat('span', 'pd pd-' + v); o.append(buat('i'), buat('i')); return o; })());
  ubin('geraki', v => { const o = buat('span', 'gi gi-' + v); o.append(svg('M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14')); return o; });
  ubin('huruf', (v, b) => { if (v === 'oto') return modelG(b); const o = teksG('ht'); o.firstChild.style.setProperty('font-family', M.H_[v], 'important'); return o; });
  ubin('hurufar', v => { const o = teksG('ht ha'); o.firstChild.textContent = 'بِسْمِ'; o.firstChild.style.setProperty('font-family', M.HAR[v], 'important'); return o; });
  ubin('gayat', v => teksG('ht gs-' + v));
  const LIP = [...document.querySelectorAll('#mi-reels .lip')], isiLip = d => { [...d.querySelectorAll('.ubin>button')].forEach(b => b.lukis && b.lukis()); };
  function ubinBuka() { M.WARNA[st.warna] && LIP.forEach(d => { if (d.open && !d.closest('.panel').hidden) isiLip(d); }); lukis(); }
  function ringkas() { LIP.forEach(d => { const k = $(d.dataset.k), b = k && [...k.children].find(x => x.getAttribute && x.getAttribute('aria-pressed') === 'true'), e = d.querySelector('summary>b'); e.textContent = d.dataset.k === 'foto' ? alat.foto ? 'Terpasang' : 'Belum ada' : d.dataset.k === 'akhir' ? N.rapi((st.adegan[st.adegan.length - 1] || {}).j === 'penutup' ? st.adegan[st.adegan.length - 1].teks : 'Belum ada') : b ? lab(b) : ''; }); }
  /* efek yang bergerak hanya dijalankan saat lipatannya terlihat, dan pelan supaya ringan */
  let te = 0; const efekHidup = () => { clearInterval(te); const d = $('efekg').closest('.lip'); if (LEMAH || !d.open || d.closest('.panel').hidden || matchMedia('(prefers-reduced-motion:reduce)').matches) return; let t = 4; te = setInterval(() => { if (!d.open || d.closest('.panel').hidden) return clearInterval(te); if (main || sibuk || document.hidden) return; const r = d.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; t += .12; [...$('efekg').children].forEach(b => b.lukis(t)); }, 120); };
  const tinggiLekat = () => $('mini').hidden ? 0 : $('mini').offsetHeight, gulirKe = e => requestAnimationFrame(() => { const a = tinggiLekat() + 10, r = e.getBoundingClientRect(); if (r.top < a || r.top > innerHeight * .6) scrollBy({ top: r.top - a, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); });
  LIP.forEach(d => { d.querySelector('summary').addEventListener('click', () => { if (d.open) return; const y = d.getBoundingClientRect().top; LIP.forEach(x => { if (x !== d && x.closest('.panel') === d.closest('.panel')) x.open = false; }); scrollBy(0, d.getBoundingClientRect().top - y); }); d.addEventListener('toggle', () => { if (!d.open) return; isiLip(d); efekHidup(); gulirKe(d); }); });
  $('msemua').onclick = () => { const r = $('model').classList.toggle('rel'); $('msemua').textContent = r ? 'Lihat semua' : 'Ringkas'; $('msemua').setAttribute('aria-expanded', !r); if (r) keModel(); };
  const keModel = () => { const k = $('model'), b = k.querySelector('[aria-pressed=true]'); if (b && !b.hidden && k.classList.contains('rel')) k.scrollLeft = b.offsetLeft - k.offsetLeft - k.clientWidth / 2 + b.offsetWidth / 2; };
  const centang = [['tokoh2', 'tokoh2'], ['hiasan', 'hiasan'], ['garism', 'garisMaju'], ['ajak', 'ajak']]; centang.forEach(([i, k]) => { $(i).onchange = () => ubah(() => { st[k] = $(i).checked; model(); }); });
  let pLain = []; const samakan = () => { pgy.concat(pLain).forEach(f => f()); $('logosg').hidden = st.logo !== 'sendiri'; $('oto').checked = st.oto; $('rujukan').checked = st.rujukan; centang.forEach(([i, k]) => { $(i).checked = st[k]; }); warna(); model(); ringkas(); ubinBuka(); };
  const gantiModel = d => { const k = Object.keys(M.MODEL); ubah(() => { st.model = k[(k.indexOf(st.model) + d + k.length) % k.length]; }); model(); keModel(); };
  $('msblm').onclick = () => gantiModel(-1); $('mlanjut').onclick = () => gantiModel(1);
  $('awarna').onclick = () => { ubah(() => { const w = st.warna; while (w === st.warna) st.warna = comot(M.WARNA); }); warna(); model(); };
  const comot = o => { const k = Object.keys(o); return k[Math.floor(Math.random() * k.length)]; };
  $('acak').onclick = () => { ubah(() => { let m = st.model; while (m === st.model) m = comot(M.MODEL); st.model = m; st.warna = comot(M.WARNA); st.gerak = Math.random() < .5 ? 'oto' : comot(M.GERAK); st.pindah = comot(M.PINDAH); st.huruf = 'oto'; st.efekG = Math.random() < .35 ? 'tanpa' : comot(M.EFEK); st.bingkai = Math.random() < .65 ? 'tanpa' : comot(M.BINGKAI); st.motif = Math.random() < .6 ? 'tanpa' : comot(M.MOTIF); st.kartu = Math.random() < .7 ? 'oto' : comot(M.KARTU); st.dimensi = M.MODEL[st.model].tiga ? '3d' : ['2d', '2d', '2.5d', '2.5d', '3d'][Math.floor(Math.random() * 5)]; }); samakan(); keModel(); T = 0; putar(); };
  $('semula').onclick = () => { ubah(() => Object.assign(st, { gerak: 'oto', pindah: 'oto', huruf: 'oto', rata: 'oto', ukuran: 1, hiasan: true, garisMaju: false, ajak: true }, dasarGaya)); samakan(); };
  const pl = pilihan('logo', 'logo', () => { $('logosg').hidden = st.logo !== 'sendiri'; }), pj = pilihan('laju', 'laju'), pm = pilihan('mutu', 'mutu');
  $('logof').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { alat.logoSendiri = await kecilkan(f, 900); ubah(); $('lkabar').textContent = 'Logo terpasang.'; } catch (x) { $('lkabar').textContent = 'Logo ini belum bisa dibuka. Pakai PNG atau JPG.'; } };
  $('nama').oninput = () => { st.nama = $('nama').value; segar(); }; $('oto').onchange = () => ubah(() => { st.oto = $('oto').checked; model(); }); 
  const AKHIR = ['Semoga bermanfaat. Bagikan kepada keluarga dan sahabat.', 'Baca selengkapnya di markazinayah.com', 'Simpan video ini, lalu amalkan.', 'Ikuti kami untuk faedah harian.', 'Tandai sahabat yang perlu melihat ini.', 'Punya pertanyaan? Tulis di kolom komentar.', 'Satu kali dibagikan, semoga jadi amal jariah.', 'Nantikan lanjutannya, insyaallah.', 'Wallahu a’lam. Semoga Allah memberi taufik.'];
  AKHIR.forEach(t => $('akhir').append(tombol(t, () => { let a = st.adegan[st.adegan.length - 1]; if (a.j !== 'penutup') { a = { j: 'penutup', ikon: 'tanpa' }; st.adegan.push(a); } a.teks = t; delete a.baca; ubah(); daftar(); T = S.mulai[S.mulai.length - 1] + 2.4; lukis(); }, '')));
  $('tteks').onclick = () => tambah({ j: 'teks', teks: 'Tulis di sini', ikon: 'lampu' }); $('tinfo').onchange = () => { const v = $('tinfo').value; $('tinfo').value = ''; if (v) tambah({ j: v, teks: CONTOH[v], ikon: 'tanpa' }); }; Object.keys(CARA).forEach(k => $('tinfo').add(new Option(JENIS[k], k)));
  $('tdalil').onclick = () => tambah({ j: 'dalil', ar: '', teks: 'Terjemah ayat atau hadis', src: '', ikon: 'tanpa' });

  /* ---------- Suara AI ---------- */
  const mode = () => { [...$('mode').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.v === st.mode)); ['ai', 'rekam', 'berkas'].forEach(m => { $('m-' + m).hidden = st.mode !== m; }); $('lajuk').hidden = st.mode !== 'tanpa'; $('sada').hidden = !alat.suara; };
  const lepas = () => { alat.suara = alat.cue = alat.tenaga = null; $('suara').value = ''; $('skabar').textContent = ''; };
  [...$('mode').children].forEach(b => b.onclick = () => { if (sibuk) return; ubah(() => { st.mode = b.dataset.v; if (st.mode === 'ai' || st.mode === 'tanpa') lepas(); }); mode(); daftar(); });
  let kel = 'M', dengar = null;
  function tokoh() { kel = st.tokoh[0]; [...$('kelamin').children].forEach(b => { b.setAttribute('aria-pressed', b.dataset.v === kel); b.onclick = () => { ubah(() => { st.tokoh = V.TOKOH.find(x => x.id[0] === b.dataset.v).id; }); tokoh(); }; });
    const u = $('tokoh'); u.textContent = ''; V.TOKOH.filter(t => t.id[0] === kel).forEach(t => { const li = buat('li'), a = tombol('', () => { ubah(() => { st.tokoh = t.id; }); tokoh(); }, 'pt'), d = tombol('Dengar', () => { const lama = dengar && !dengar.paused ? dengar.dataset.id : ''; if (dengar) dengar.pause(); if (lama === t.id) return; henti(); dengar = new Audio(K.contoh + t.id + '.mp3'); dengar.dataset.id = t.id; dengar.play().catch(() => { $('aikabar').textContent = 'Contoh suaranya belum bisa diputar.'; }); }, 'biasa'); a.append(buat('strong', '', t.n), buat('span', '', t.k)); a.setAttribute('aria-pressed', t.id === st.tokoh); d.setAttribute('aria-label', 'Dengar contoh ' + t.n); li.append(a, d); u.append(li); }); }
  $('rujukan').onchange = () => { ubah(() => { st.rujukan = $('rujukan').checked; }); daftar(); };
  function statusAI() { diamDiam(); if (!pakaiAI()) return; const n = kurangK().length, b = $('narasi'); b.hidden = !n; $('aisiap').hidden = !!n; b.textContent = n === st.adegan.filter(perluK).length ? 'Buat narasi' : 'Perbarui narasi (' + n + ' adegan)'; }
  let batalAI = false, jalanAI = null, lapor_ = null, bar_ = null, tundaAI = 0;
  const mesinAda = () => { try { return localStorage.getItem('mi-suara-ada') === '1'; } catch (e) { return false; } };
  /* satu antrean narasi untuk semua: dikerjakan di belakang layar selagi gaya dipilih, dan disambung saat tombol diketuk */
  function narasikan(lapor, bar) { lapor_ = lapor; bar_ = bar; batalAI = false; return jalanAI || (jalanAI = antre().finally(() => { jalanAI = null; statusAI(); })); }
  async function antre() {
    if (!K) throw new Error('mesin'); await V.siap(K, (p, d, t, lama) => { bar_(p * .5); lapor_(p >= 1 ? 'Menyiapkan mesin suara…' : (lama ? 'Membuka mesin suara, ' : 'Mengunduh mesin suara (sekali saja), ') + Math.round(d / 1048576) + ' dari ' + Math.round(t / 1048576) + ' MB'); }); try { localStorage.setItem('mi-suara-ada', '1'); } catch (e) {}
    const t0 = performance.now(), sedang = new Set(); let jadi = 0; const sisaK = () => kurangK().filter(a => !sedang.has(kunciK(a)));
    const kabari = () => { const n = kurangK().length, tot = st.adegan.filter(perluK).length, s = jadi ? (performance.now() - t0) / jadi * n / 1000 : 0; bar_(.5 + .5 * (tot - n) / (tot || 1)); lapor_('Membuat narasi, ' + (tot - n) + ' dari ' + tot + ' adegan selesai' + (s ? ', sekitar ' + (s > 90 ? Math.ceil(s / 60) + ' menit' : Math.max(1, Math.round(s)) + ' detik') + ' lagi' : '') + '.'); }; kabari();
    await Promise.all(Array.from({ length: V.jumlah() }, async () => { for (let a; pakaiAI() && (a = sisaK()[0]);) { if (batalAI) throw new Error('batal'); const k = kunciK(a), sid = V.TOKOH.find(t => t.id === st.tokoh).sid; sedang.add(k); klip.set(k, await V.ucap(baca(a), sid, st.lajuS, st.langkah)); sedang.delete(k); jadi++; kabari(); if (!main && !sibuk) segar(false); } }));
    bar_(1); if (!main) segar();
  }
  /* hanya bila mesinnya sudah pernah diunduh, supaya kuota pengunjung tidak terpakai tanpa diminta */
  function diamDiam() { clearTimeout(tundaAI); if (!pakaiAI() || jalanAI || sibuk || batalAI || !mesinAda() || !kurangK().length) return; tundaAI = setTimeout(() => { if (sibuk || jalanAI || !pakaiAI()) return; narasikan(s => { $('aikabar').textContent = s + ' Silakan sambil mengatur gaya.'; }, () => {}).then(() => { if (!sibuk) $('aikabar').textContent = ''; }).catch(e => { if (!sibuk) $('aikabar').textContent = batalAI ? '' : galatAI(e); }); }, 1500); }
  const galatAI = e => batalAI || e.message === 'batal' ? 'Pembuatan narasi dihentikan. Bagian yang sudah jadi tetap tersimpan.' : e.message === 'unduh' ? 'Mesin suaranya belum terunduh lengkap. Periksa jaringan, lalu ketuk lagi.' : 'Suara AI belum bisa berjalan di peramban ini. Rekam suara sendiri atau pakai rekaman yang ada.';
  $('narasi').onclick = async () => { if (sibuk) return; henti(); sibuk = true; $('narasi').disabled = $('buat').disabled = true; $('aip').hidden = false; try { await narasikan(s => { $('aikabar').textContent = s; }, p => { $('aimaju').value = p; }); $('aikabar').textContent = ''; T = 0; sibuk = false; segar(false); } catch (e) { console.error(e); $('aikabar').textContent = galatAI(e); } sibuk = false; $('narasi').disabled = $('buat').disabled = false; $('aip').hidden = true; statusAI(); };
  $('aihenti').onclick = () => { batalAI = true; V.batal(); };

  /* ---------- Suara ---------- */
  async function pasangSuara(buf, ket, cue) { alat.suara = buf; ukurTenaga(buf); let p = 0; const d = buf.getChannelData(0); for (let i = 0; i < d.length; i += 7) p = Math.max(p, Math.abs(d[i])); alat.kuat = p > .02 ? Math.min(5, .89 / p) : 1; alat.cue = cue || null; $('skabar').textContent = ket + ' (' + menit(buf.duration) + '). ' + (cue ? 'Adegan mengikuti ketukan Anda.' : 'Adegan dibagi menurut panjang tulisan dan jeda suara.'); T = 0; ubah(); mode(); }
  $('suara').onchange = async e => { const f = e.target.files[0]; if (!f) return; henti(); $('skabar').textContent = 'Membuka rekaman…'; try { const b = await ac().decodeAudioData(await f.arrayBuffer()); if (b.duration > 180) { $('skabar').textContent = 'Rekaman ini ' + menit(b.duration) + '. Batasnya 3 menit; potong dulu bagian yang dipakai.'; return; } await pasangSuara(b, 'Rekaman terpasang'); } catch (x) { $('skabar').textContent = 'Berkas suara ini belum bisa dibuka. Pakai MP3, M4A, atau WAV.'; } };
  $('shapus').onclick = () => { ubah(lepas); mode(); };
  /* ketuk tiap kali adegan berganti: dipakai saat merekam dan saat mencocokkan rekaman jadi */
  function ketuk(jamnya, selesai) { let i = 0; const cue = [0], n = st.adegan.length, layar = () => { T = S.mulai[i] + ((S.mulai[i + 1] || S.total) - S.mulai[i]) * .9; lukis(); $('ketuk').textContent = i >= n - 1 ? 'Selesai' : 'Adegan berikutnya (' + (i + 1) + ' dari ' + n + ')'; }; $('ketukan').hidden = false; $('buat').disabled = $('putar').disabled = true; layar(); $('kerja').scrollIntoView({ block: 'start' }); $('ketuk').focus({ preventScroll: true }); $('ketuk').onclick = () => { if (i >= n - 1) { tutup(); selesai(cue); return; } i++; cue.push(Math.max(cue[i - 1] + .4, jamnya())); layar(); if (st.adegan[i].j === 'penutup') { tutup(); selesai(cue); } }; const tutup = () => { $('ketukan').hidden = true; $('buat').disabled = $('putar').disabled = false; sibuk = false; }; $('kbatal').onclick = () => { tutup(); selesai(null); }; sibuk = true; return tutup; }
  $('cocok').onclick = async () => { henti(); alat.cue = null; segar(false); const c = ac(); await c.resume(); const s = c.createBufferSource(); s.buffer = alat.suara; s.connect(c.destination); const t0 = c.currentTime; s.start(); ketuk(() => c.currentTime - t0, cue => { try { s.stop(); } catch (e) {} if (cue && cue.length === st.adegan.length) { alat.cue = cue; $('skabar').textContent = 'Adegan sudah mengikuti ketukan Anda.'; } T = 0; ubah(); }); };
  $('rekam').onclick = async () => { henti(); let arus; try { arus = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } }); } catch (e) { $('skabar').textContent = DEMO ? 'Rekam suara belum bisa di demo ini. Pakai tombol Pilih rekaman; di situs tombol ini akan berfungsi.' : 'Mikrofon belum diizinkan. Izinkan lewat setelan peramban, atau pilih berkas rekaman.'; return; }
    alat.cue = null; segar(false); const r = new MediaRecorder(arus), p = []; r.ondataavailable = e => e.data.size && p.push(e.data); const usai = new Promise(y => { r.onstop = y; }); r.start(); const t0 = performance.now(); $('skabar').textContent = 'Sedang merekam. Baca tulisan di layar, lalu ketuk tombol emas setiap pindah adegan.';
    ketuk(() => (performance.now() - t0) / 1000, async cue => { r.stop(); await usai; arus.getTracks().forEach(t => t.stop()); if (!cue) { $('skabar').textContent = 'Rekaman dibatalkan.'; segar(); return; } try { await pasangSuara(await ac().decodeAudioData(await new Blob(p, { type: r.mimeType }).arrayBuffer()), 'Suara Anda terpasang', cue.length === st.adegan.length ? cue : null); } catch (e) { $('skabar').textContent = 'Rekamannya belum bisa dibuka. Coba lagi.'; } }); };

  /* ---------- Membuat MP4 ---------- */
  const skrip = u => new Promise((y, n) => { if (window.Mp4Muxer) return y(); const s = buat('script'); s.src = u; s.onload = y; s.onerror = n; document.head.append(s); });
  let batal = false, hasil = null, url = ''; const kabar = s => { $('vkabar').textContent = s; }, maju = p => { $('maju').value = p; };
  async function setelanVideo(w, h) { if (!window.VideoEncoder) return null; for (const c of ['avc1.640028', 'avc1.4d0028', 'avc1.42e028', 'avc1.42e01f']) { const o = { codec: c, width: w, height: h, bitrate: w > 800 ? 4e6 : w > 600 ? 2.4e6 : 1.5e6, framerate: FPS, latencyMode: LEMAH ? 'realtime' : 'quality', avc: { format: 'avc' } }; try { if ((await VideoEncoder.isConfigSupported(o)).supported) return o; } catch (e) {} } return null; }
  async function setelanSuara(c) { if (!window.AudioEncoder) return null; const o = { codec: c, sampleRate: 48000, numberOfChannels: 2, bitrate: 128000 }; try { return (await AudioEncoder.isConfigSupported(o)).supported ? o : null; } catch (e) { return null; } }
  async function cepat(s, audio, w, h, V, A) {
    await skrip(mp4Muxer); const { Muxer, ArrayBufferTarget } = window.Mp4Muxer, target = new ArrayBufferTarget(), aac = A && A.codec[0] === 'm', mux = new Muxer({ target, video: { codec: 'avc', width: w, height: h, frameRate: FPS }, audio: A ? { codec: aac ? 'aac' : 'opus', numberOfChannels: 2, sampleRate: 48000 } : undefined, fastStart: 'in-memory', firstTimestampBehavior: 'offset' });
    let salah = null; const ve = new VideoEncoder({ output: (c, m) => mux.addVideoChunk(c, m), error: e => { salah = e; } }); ve.configure(V); const c = buat('canvas'); c.width = w; c.height = h; const q = c.getContext('2d', { alpha: false }), n = Math.ceil(s.total * FPS), t0 = performance.now();
    for (let i = 0; i < n; i++) { if (batal) { ve.close(); throw new Error('batal'); } if (salah) throw salah; lukisKe(q, w / M.W, s, i / FPS); const f = new VideoFrame(c, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) }); ve.encode(f, { keyFrame: i % (FPS * 2) === 0 }); f.close(); while (ve.encodeQueueSize > 6) await new Promise(y => setTimeout(y, 4)); if (i % 6 === 0) { maju(i / n * .95); const sisa = (performance.now() - t0) / (i + 1) * (n - i) / 1000; kabar('Membuat video, ' + Math.round(i / n * 100) + '%' + (i > 45 ? ', sekitar ' + Math.max(1, Math.round(sisa)) + ' detik lagi' : '') + '. Biarkan laman ini terbuka.'); if (i % 48 === 0) g.setTransform(1, 0, 0, 1, 0, 0), g.drawImage(c, 0, 0, kanvas.width, kanvas.height); await new Promise(y => setTimeout(y)); } }
    await ve.flush(); ve.close(); if (salah) throw salah;
    if (A) { const ae = new AudioEncoder({ output: (x, m) => mux.addAudioChunk(x, m), error: e => { salah = e; } }); ae.configure(A); const L = audio.getChannelData(0), R = audio.getChannelData(1), B = 4800; for (let i = 0; i < L.length; i += B) { const k = Math.min(B, L.length - i), d = new Float32Array(k * 2); d.set(L.subarray(i, i + k)); d.set(R.subarray(i, i + k), k); const a = new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: k, numberOfChannels: 2, timestamp: Math.round(i / 48000 * 1e6), data: d }); ae.encode(a); a.close(); } await ae.flush(); ae.close(); if (salah) throw salah; }
    mux.finalize(); return new Blob([target.buffer], { type: 'video/mp4' });
  }
  /* cadangan untuk peramban tanpa WebCodecs lengkap: merekam kanvas selama videonya diputar */
  async function rekamLayar(s, audio, w, h, tipe) {
    const c = buat('canvas'); c.width = w; c.height = h; const q = c.getContext('2d', { alpha: false }); lukisKe(q, w / M.W, s, 0); const arus = c.captureStream(FPS), k = ac(); await k.resume(); let src; if (audio) { const d = k.createMediaStreamDestination(); src = k.createBufferSource(); src.buffer = audio; src.connect(d); d.stream.getAudioTracks().forEach(t => arus.addTrack(t)); }
    const r = new MediaRecorder(arus, { mimeType: tipe, videoBitsPerSecond: w > 800 ? 4e6 : 3.4e6 }), p = []; r.ondataavailable = e => e.data.size && p.push(e.data); const usai = new Promise(y => { r.onstop = y; }); r.start(500); if (src) src.start(); const t0 = k.currentTime;
    await new Promise(y => { const l = () => { const t = k.currentTime - t0; if (batal || t >= s.total) return y(); lukisKe(q, w / M.W, s, t); maju(t / s.total); kabar('Merekam, ' + Math.ceil(s.total - t) + ' detik lagi. Biarkan laman ini terbuka.'); requestAnimationFrame(l); }; l(); }); r.stop(); await usai; arus.getTracks().forEach(t => t.stop()); if (batal) throw new Error('batal'); return new Blob(p, { type: tipe.split(';')[0] });
  }
  $('buat').onclick = async () => {
    if (sibuk) return; henti(); segar(); sibuk = true; batal = false; $('buat').hidden = true; $('proses').hidden = false; $('vhasil').hidden = true; maju(0); kabar('Menyiapkan huruf dan suara…');
    let kunci; try { kunci = await navigator.wakeLock?.request('screen'); } catch (e) {}
    try {
      await huruf(); M.bersihkan(); if (pakaiAI() && kurangK().length) { try { await narasikan(kabar, maju); } catch (e) { e.ai = true; throw e; } } const s = susun(), w = st.mutu, h = w * 16 / 9, audio = await campur(s), V = await setelanVideo(w, h), aac = audio && await setelanSuara('mp4a.40.2'), rek = window.MediaRecorder && ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4'].find(t => MediaRecorder.isTypeSupported(t)); let b, ket = '';
      if (V && (!audio || aac)) b = await cepat(s, audio, w, h, V, aac || null);
      else if (rek && !(V && /^video\/mp4$/.test(rek) && window.AudioEncoder)) b = await rekamLayar(s, audio, w, h, rek);
      else { const op = V && audio && await setelanSuara('opus'); if (op) { b = await cepat(s, audio, w, h, V, op); ket = ' Peramban ini menyimpan suaranya dalam format Opus. Bila aplikasi tujuan menolak suaranya, buat lewat Chrome di Android.'; } else if (rek) b = await rekamLayar(s, audio, w, h, rek); else throw new Error('dukungan'); }
      hasil = new File([b], (N.rapi(st.adegan[0].teks).replace(/\*/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'video') + '-reels.mp4', { type: 'video/mp4' }); if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(hasil); $('video').src = url; $('vhasil').hidden = false; $('vbagi').hidden = !(navigator.canShare && navigator.canShare({ files: [hasil] })) || !!DEMO; kabar('Videonya jadi: ' + menit(s.total) + ', ' + (hasil.size / 1048576).toFixed(1) + ' MB.' + ket); $('vhasil').scrollIntoView({ block: 'nearest' }); window.__hasil = hasil;
    } catch (e) { kabar(batal ? 'Pembuatan video dihentikan.' : e.ai ? galatAI(e) : e.message === 'dukungan' ? 'Peramban ini belum bisa membuat video. Buka laman ini lewat Chrome atau Safari terbaru.' : 'Videonya belum berhasil dibuat. Coba mutu 720p, atau tutup aplikasi lain dulu.'); console.error(e); }
    try { kunci && kunci.release(); } catch (e) {} sibuk = false; $('buat').hidden = false; $('proses').hidden = true; lukis();
  };
  $('henti').onclick = () => { batal = batalAI = true; if (pakaiAI() && kurangK().length) V.batal(); };
  async function simpan(b) { if (window.claude?.use) { const d = await claude.use('downloads'); if (d) { try { await d.save({ filename: b.name, data: b }); } catch (e) { kabar('Unduhan tidak jadi disimpan. Ketuk lagi untuk mencoba.'); } return; } } const u = URL.createObjectURL(b), a = buat('a'); a.href = u; a.download = b.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); }
  const nm = e => (N.rapi(st.adegan[0].teks).replace(/\*/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'video') + e;
  $('sampul').onclick = () => { const c = buat('canvas'); c.width = 1080; c.height = 1920; lukisKe(c.getContext('2d'), 1, S, Math.max(0, (S.mulai[1] || S.total) - .5)); c.toBlob(b => simpan(new File([b], nm('-sampul.png'), { type: 'image/png' })), 'image/png'); };
  const jamS = t => { const m = Math.round(t * 1000); return [Math.floor(m / 36e5), Math.floor(m / 6e4) % 60, Math.floor(m / 1000) % 60].map(x => String(x).padStart(2, '0')).join(':') + ',' + String(m % 1000).padStart(3, '0'); };
  $('srt').onclick = () => simpan(new File([S.adegan.map((a, i) => (i + 1) + '\n' + jamS(S.mulai[i]) + ' --> ' + jamS((S.mulai[i + 1] || S.total) - .05) + '\n' + N.rapi((a.teks || a.ar || '').replace(/\*/g, '')) + '\n').join('\n')], nm('.srt'), { type: 'text/plain' }));
  $('vunduh').onclick = () => hasil && simpan(hasil);
  $('vbagi').onclick = async () => { try { await navigator.share({ files: [hasil], text: takarir() }); } catch (e) { if (e.name !== 'AbortError') kabar('Belum bisa dibagikan langsung. Unduh dulu videonya.'); } };
  const takarir = () => { const d = st.adegan.filter(a => a.j === 'dalil' && a.src).map(a => a.src).filter((x, i, y) => y.indexOf(x) === i), t = st.adegan.filter(a => a.j === 'teks').slice(0, 2).map(a => a.teks); return [st.adegan[0].teks, ...t, d.length ? 'Rujukan: ' + d.join('; ') : '', st.taut ? 'Selengkapnya: ' + st.taut : ''].filter(Boolean).join('\n\n').replace(/\*/g, ''); };
  $('salin').onclick = async () => { try { await navigator.clipboard.writeText(takarir()); kabar('Caption tersalin.'); } catch (e) { kabar('Caption belum bisa disalin di peramban ini.'); } };

  /* ---------- Tab dan pratinjau kecil ---------- */
  const tb = [...$('tabs').children], pn = [...document.querySelectorAll('#mi-reels .panel')], bukaTab = i => { tb.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; }); pn.forEach((p, k) => { p.hidden = k !== i; }); [...$('tabs2').children].forEach((b, k) => b.setAttribute('aria-pressed', k === i)); ubinBuka(); efekHidup(); jadwalGbr(0); };
  tb.forEach((b, i) => { const c = b.cloneNode(true); c.removeAttribute('role'); c.onclick = () => { bukaTab(i); requestAnimationFrame(() => scrollBy(0, pn[i].getBoundingClientRect().top - tinggiLekat() - 8)); }; $('tabs2').append(c); });
  tb.forEach((b, i) => { b.onclick = () => bukaTab(i); b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const k = (i + d + tb.length) % tb.length; bukaTab(k); tb[k].focus(); } }; });
  /* di HP: pratinjau kecil, tombol utama, dan tab menempel di atas selama pengaturan terlihat */
  let kLihat = true, pLihat = false; const lekat = () => { const a = !$('mini').hidden, b = !kLihat && pLihat && innerWidth < 860; if (a === b) return; $('mini').hidden = !b; if (b) lukis(); };
  new IntersectionObserver(e => { const x = e[e.length - 1]; kLihat = x.isIntersecting || x.boundingClientRect.top > 0; lekat(); }, { threshold: .25 }).observe(kanvas);
  new IntersectionObserver(e => { pLihat = e[e.length - 1].isIntersecting; lekat(); }, { rootMargin: '-300px 0px 0px 0px' }).observe(document.querySelector('#mi-reels .kanan')); addEventListener('resize', lekat);
  $('mbesar').onclick = () => keHasil(); $('mputar').onclick = putar; $('macak').onclick = () => $('acak').click(); $('mbuat').onclick = () => { $('buat').scrollIntoView({ block: 'center' }); $('buat').click(); };

  /* ---------- Mulai ---------- */
  $('putar').onclick = putar; $('garis').oninput = () => { henti(); T = $('garis').value / 1000 * S.total; lukis(); }; kanvas.onclick = putar;
  const batasi = p => Promise.race([p, new Promise(y => setTimeout(y, 6000))]).catch(() => {}), utama = f => f.split(',')[0];
  const muatF = d => Promise.all(d.map(f => document.fonts.load(f, 'Aa'))), hurufInti = () => batasi(Promise.all([muatF(['500', '600', '700', '800'].map(w => w + ' 40px Poppins')), document.fonts.load('700 40px Amiri', 'بسم ﷺ')]));
  const huruf = () => batasi(Promise.all([hurufInti(), muatF([...['500', '700', '800'].map(w => w + ' 40px "Plus Jakarta Sans"'), '500 40px Lora', '700 40px Lora', '500 40px Oswald', '700 40px Oswald', '400 40px "Patrick Hand"']), hurufPilihan()]));
  const hurufPilihan = () => Promise.all([...(M.H_[st.huruf] ? ['500', '700', '800'].map(w => document.fonts.load(w + ' 40px ' + utama(M.H_[st.huruf]), 'Aa')) : []), document.fonts.load('700 40px ' + utama(M.HAR[st.hurufAr] || 'Amiri'), 'بسم')]);
  const muatHuruf = () => batasi(hurufPilihan()).then(() => { M.bersihkan(); model(); if (!main) lukis(); });
  try { const d = JSON.parse(localStorage.getItem('mi-reels')); if (d && d.adegan?.length && M.MODEL[d.model] && M.WARNA[d.warna]) Object.assign(st, d, { bahan: [], logo: d.logo === 'sendiri' ? 'markaz' : d.logo }); } catch (e) {}
  $('nama').value = st.nama; $('oto').checked = st.oto; $('rujukan').checked = st.rujukan; if (st.mode !== 'ai' || !K) st.mode = 'tanpa'; mode(); tokoh(); pLain = [pilihan('lajus', 'lajuS'), pl, pj, pm]; pLain.forEach(f => f()); pgy.forEach(f => f()); centang.forEach(([i, k]) => { $(i).checked = st[k]; });
  const L = window.MI_REELS_LOGO || {}; Promise.all([L.terang, L.warna].map(u => u ? gambarDari(u).catch(() => null) : null)).then(([a, b]) => { alat.terang = a; alat.warna = b; S && segar(false); });
  const awal = () => { if (st.adegan.length) { M.bersihkan(); T = 2.5; segar(false); daftar(); } else if (DEMO) { const a = DEMO[0], r = N.dariArtikel(a.title, a.content); st.taut = a.link; $('ckabar').textContent = 'Contoh: ' + a.title; muat(r.adegan, r.bahan); } else muat(N.dariTeks($('teks').value)); warna(); model(); };
  bukaTab(0); awal(); ringkas(); setTimeout(keModel, 400); hurufInti().then(() => { M.bersihkan(); segar(false); }).then(() => new Promise(y => setTimeout(y, 600))).then(huruf).then(() => { M.bersihkan(); segar(false); model(); lukisPaket(); ubinBuka(); });
  const dariAlamat = () => { const m = (location.hash + location.search).match(/artikel[-=](\d+)/); if (m && !DEMO) ambil({ id: m[1] }); }; dariAlamat(); addEventListener('hashchange', dariAlamat);
  window.__reels = { st, alat, klip, S: () => S, segar, muat, lukisKe };
})();
