// sunum.js — eğitmen ekranı (paylaşılan ekran)
(function () {
  const A = window.AYAR, S = window.SLAYTLAR, E = window.ETK, { esc } = window.Yardim;
  const $ = id => document.getElementById(id);
  const NS = "http://www.w3.org/2000/svg";
  const sahne = $("sahne");
  const sec = {}; sahne.querySelectorAll(":scope > section.s").forEach(b => sec[b.dataset.id] = b);
  S.forEach(x => { if (!sec[x.id]) console.warn("Slayt bulunamadı:", x.id); });
  const N = S.length;
  const qs = new URLSearchParams(location.search);
  const OTO = qs.get("demo") === "oto";

  // ---------- ölçek ----------
  const olcekle = () => sahne.style.setProperty("--k", Math.min(innerWidth / 1600, innerHeight / 900));
  addEventListener("resize", olcekle); olcekle();

  // ---------- sabit metinler ----------
  $("kTarih").textContent = A.tarih;
  $("seritSol").innerHTML = "<b>" + esc(A.baslik) + "</b><br>" + esc(A.tarihKisa) + " · " + esc(A.sunan);
  $("sunanYazi").innerHTML = "<b style='color:#0E2551'>" + esc(A.sunan) + "</b><br>" + esc(A.unvan);
  $("cizgi").innerHTML = (window.ASAMA_KISA || window.ASAMALAR).map((a, i) => `<div class="d" data-k="${i}"><i></i><span>${i ? i + ". " : ""}${esc(a)}</span></div>`).join("");

  // ---------- karekod ----------
  const katUrl = (() => { const u = new URL("index.html", location.href); u.search = ""; if (qs.get("o")) u.searchParams.set("o", qs.get("o")); if (qs.has("deneme")) u.searchParams.set("deneme", ""); return u.href.replace(/index\.html(\?|$)/, "$1"); })();
  const qrYap = (el, boyut) => {
    if (!el) return; el.innerHTML = "";
    if (typeof QRCode === "undefined") { el.innerHTML = '<div style="font-size:12px;word-break:break-all">' + esc(katUrl) + "</div>"; return; }
    new QRCode(el, { text: katUrl, width: boyut, height: boyut, colorDark: "#0E2551", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M });
  };
  qrYap($("qrKapak"), 600); qrYap($("qrBuyuk"), 800); qrYap($("qrSon"), 600);
  document.querySelectorAll(".mini .qr").forEach(el => qrYap(el, 300));
  $("urlKapak").textContent = katUrl.replace(/^https?:\/\//, "");
  $("urlBuyuk").textContent = katUrl.replace(/^https?:\/\//, "");

  // ---------- bölüm kapakları ----------
  const NV = "#0E2551", TQ = "#13A09F", AM = "#E9A23B", LN = "#DCE2EC";
  const RESIM = {
    1: `<svg viewBox="0 0 500 440"><path id="r1y" class="ak" d="M250 86 V140 M250 250 V300 M250 200 H130 V300 M250 200 H370 V300" fill="none" stroke="${TQ}" stroke-width="5" stroke-dasharray="10 10"/>
      <rect x="160" y="30" width="180" height="56" rx="28" fill="${NV}"/><text x="250" y="65" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="22" fill="#fff">Başla</text>
      <polygon points="250,140 330,195 250,250 170,195" fill="#fff" stroke="${TQ}" stroke-width="5"/><text x="250" y="202" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="30" fill="${NV}">?</text>
      <rect x="60" y="300" width="140" height="60" rx="12" fill="#fff" stroke="${NV}" stroke-width="5"/><rect x="300" y="300" width="140" height="60" rx="12" fill="#fff" stroke="${NV}" stroke-width="5"/>
      <rect x="85" y="318" width="90" height="8" rx="4" fill="${LN}"/><rect x="85" y="334" width="60" height="8" rx="4" fill="${LN}"/><rect x="325" y="318" width="90" height="8" rx="4" fill="${LN}"/><rect x="325" y="334" width="60" height="8" rx="4" fill="${LN}"/>
      <circle r="11" fill="${AM}"><animateMotion dur="3.2s" repeatCount="indefinite" path="M250 86 V195 H370 V300"/></circle></svg>`,
    2: `<svg viewBox="0 0 500 440"><rect x="30" y="40" width="380" height="120" rx="26" fill="#fff" stroke="${TQ}" stroke-width="5"/><path d="M80 160 L70 200 L120 160 Z" fill="#fff" stroke="${TQ}" stroke-width="5" stroke-linejoin="round"/>
      ${["Öğret", "men", "ler", "imiz", "le"].map((t, i) => `<g class="yuzer" style="animation-delay:${i * .25}s"><rect x="${55 + i * 68}" y="80" width="60" height="44" rx="10" fill="${["#D7F0EF", "#DCE5F5", "#FBEBCF", "#F6DADA", "#E5DDF2"][i]}"/><text x="${85 + i * 68}" y="109" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="17" fill="${NV}">${t}</text></g>`).join("")}
      <rect x="110" y="250" width="360" height="110" rx="26" fill="${NV}"/><path d="M420 360 L440 400 L380 360 Z" fill="${NV}"/>
      <rect x="140" y="285" width="260" height="12" rx="6" fill="#7FE0DE"/><rect x="140" y="312" width="190" height="12" rx="6" fill="#4A6A9E"/><circle cx="420" cy="318" r="7" fill="#7FE0DE"><animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/></circle></svg>`,
    3: `<svg viewBox="0 0 500 440">${[60, 150, 240, 330].map((y, i) => `<path class="ak" d="M95 ${y + 25} C 190 ${y + 25} 190 220 250 220" fill="none" stroke="${TQ}" stroke-width="4" stroke-dasharray="8 8"/><rect x="20" y="${y}" width="80" height="50" rx="12" fill="#fff" stroke="${TQ}" stroke-width="4"/>`).join("")}
      <circle cx="300" cy="220" r="72" fill="${NV}"/><circle cx="300" cy="220" r="72" fill="none" stroke="${TQ}" stroke-width="4" stroke-dasharray="12 10" class="ak"/><text x="300" y="230" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="30" fill="#fff">YZ</text>
      <path class="ak" d="M372 220 H420" stroke="${AM}" stroke-width="5" stroke-dasharray="8 8"/><rect x="420" y="170" width="64" height="100" rx="12" fill="#fff" stroke="#2E9E5B" stroke-width="4"/><rect x="432" y="190" width="40" height="7" rx="3" fill="${LN}"/><rect x="432" y="206" width="30" height="7" rx="3" fill="${LN}"/><rect x="432" y="222" width="40" height="7" rx="3" fill="${LN}"/></svg>`,
    4: `<svg viewBox="0 0 500 440"><path d="M90 300 Q 250 250 250 330 Q 250 250 410 300 V390 Q 250 340 250 410 Q 250 340 90 390 Z" fill="#fff" stroke="${NV}" stroke-width="6" stroke-linejoin="round"/><path d="M250 330 V410" stroke="${NV}" stroke-width="5"/>
      <g class="yuzer"><path d="M250 70 L430 140 L250 210 L70 140 Z" fill="${NV}"/><path d="M150 172 V230 Q 250 270 350 230 V172" fill="${NV}"/><path d="M430 140 V220" stroke="${AM}" stroke-width="6"/><circle cx="430" cy="226" r="12" fill="${AM}"/></g>
      ${[[70, 60], [440, 70], [60, 250], [450, 280]].map(([x, y], i) => `<path d="M${x} ${y - 14} L${x + 5} ${y - 4} L${x + 15} ${y} L${x + 5} ${y + 4} L${x} ${y + 14} L${x - 5} ${y + 4} L${x - 15} ${y} L${x - 5} ${y - 4} Z" fill="${TQ}"><animate attributeName="opacity" values=".2;1;.2" dur="2s" begin="${i * .5}s" repeatCount="indefinite"/></path>`).join("")}</svg>`,
    5: `<svg viewBox="0 0 500 440"><path d="M0 380 Q 250 350 500 380 V440 H0 Z" fill="#fff"/><g transform="translate(170,250)"><circle cy="70" r="70" fill="#fff" stroke="#B9C9DA" stroke-width="4"/><circle cy="-20" r="50" fill="#fff" stroke="#B9C9DA" stroke-width="4"/><circle cy="-92" r="36" fill="#fff" stroke="#B9C9DA" stroke-width="4"/>
      <rect x="-30" y="-160" width="60" height="40" rx="5" fill="${NV}"/><rect x="-44" y="-124" width="88" height="9" rx="4" fill="${NV}"/><circle cx="-12" cy="-98" r="4" fill="${NV}"/><circle cx="12" cy="-98" r="4" fill="${NV}"/><path d="M0 -90 L30 -85 L0 -82 Z" fill="${AM}"/><path d="M-42 -52 Q 0 -38 42 -52 L 38 -42 Q 0 -28 -38 -42 Z" fill="${TQ}"/></g>
      ${[0, 1, 2].map(i => `<g><circle r="26" fill="#fff" stroke="#B9C9DA" stroke-width="4"><animateMotion dur="5s" begin="${-i * 1.66}s" repeatCount="indefinite" path="M250 240 C 330 150 470 180 440 290 C 420 360 300 350 250 240"/></circle></g>`).join("")}</svg>`
  };
  document.querySelectorAll(".asamaK").forEach(b => {
    const n = +b.dataset.asama;
    const cip = b.dataset.ank.split("·").map(x => `<span>${esc(x.trim())}</span>`).join("");
    b.innerHTML = `<div class="kapakB"><div><div class="ust"><div class="no">${n}</div><div class="et">Bölüm ${n} / 5</div></div><h3>${esc(window.ASAMALAR[n])}</h3><p>${esc(b.dataset.alt)}</p><div class="cip">${cip}</div></div><div class="resimK">${RESIM[n] || ""}</div></div>`;
  });

  // ---------- kapak: yapay sinir ağı süsü ----------
  {
    const svg = $("agSvg"), kat = [4, 6, 6, 3], X = [110, 300, 490, 680], nok = [];
    kat.forEach((n, i) => { const arr = []; for (let j = 0; j < n; j++) arr.push([X[i], 90 + (j + .5) * (480 / n)]); nok.push(arr); });
    let h = "";
    for (let i = 0; i < kat.length - 1; i++) nok[i].forEach(a => nok[i + 1].forEach(b => { h += `<path class="agc" id="ag${i}_${a[1] | 0}_${b[1] | 0}" d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}"/>`; }));
    nok.flat().forEach(p => h += `<circle class="agn" cx="${p[0]}" cy="${p[1]}" r="13"/>`);
    svg.innerHTML = h;
    const yollar = [...svg.querySelectorAll(".agc")];
    for (let k = 0; k < 14; k++) {
      const p = yollar[(k * 7) % yollar.length], c = document.createElementNS(NS, "circle");
      c.setAttribute("r", 5); c.setAttribute("class", "agp");
      const m = document.createElementNS(NS, "animateMotion"); m.setAttribute("dur", (2.2 + (k % 5) * .4) + "s"); m.setAttribute("repeatCount", "indefinite"); m.setAttribute("begin", (k * .37) + "s"); m.setAttribute("path", p.getAttribute("d"));
      c.appendChild(m); svg.appendChild(c);
    }
  }

  // ---------- token ----------
  const TR = ["Öğret", "men", "ler", "imiz", "le", " yapay", " zek", "â", "yı", " konuş", "uyor", "uz", "."];
  const EN = ["We", " are", " talking", " about", " AI", " with", " our", " teachers", "."];
  $("tTR").innerHTML = TR.map(t => `<span class="tk">${esc(t.trim())}</span>`).join("");
  $("tEN").innerHTML = EN.map(t => `<span class="tk">${esc(t.trim())}</span>`).join("");
  $("sEN").textContent = EN.length + " token";

  // ---------- pencere (ev) ----------
  const SOHBET = [["k", "Kural: öğrenci adı yazma"], ["s", "7. sınıf"], ["s", "kesirler"], ["s", "etkinlik"], ["s", "hazırla"], ["y", "Elbette"], ["y", "işte"], ["y", "40"], ["y", "dakikalık"], ["y", "plan"], ["y", "Giriş"], ["y", "5 dk"], ["y", "pizza"], ["y", "dilimleri"], ["s", "daha"], ["s", "kısa"], ["s", "olsun"], ["y", "Tamam"], ["y", "kısalttım"], ["s", "rubrik"], ["s", "ekle"], ["y", "Ölçüt"], ["y", "1"], ["y", "2"], ["y", "3"], ["s", "Şimdi"], ["s", "veli"], ["s", "mektubu"], ["y", "Sayın"], ["y", "velimiz"], ["y", "bu"], ["y", "hafta"], ["y", "kesirler"], ["s", "Bir"], ["s", "de"], ["s", "quiz"], ["y", "Soru"], ["y", "1"], ["y", "Soru"], ["y", "2"], ["s", "Bir"], ["s", "de"], ["s", "afiş"], ["y", "Başlık"], ["y", "Kesir"], ["y", "Şenliği"], ["s", "Renkler"], ["s", "turkuaz"], ["y", "Tamam"], ["y", "güncelledim"], ["s", "Kısalt"], ["y", "Kısalttım"], ["s", "Teşekkürler"]];
  const EV_KAP = 48;

  // ---------- akış ----------
  const AKIS = { // kaynak kutusu sağ-orta noktaları → bağlam penceresi
    1: "M330 48 C 440 48 430 200 520 210", 2: "M330 166 C 430 166 440 250 520 250", 3: "M330 280 C 420 280 440 295 520 295",
    4: "M330 394 C 430 394 440 340 520 340", 5: "M330 512 C 440 512 430 390 520 380", 6: "M820 295 H902", 7: "M1118 295 H1172"
  };
  $("akisYollar").innerHTML = Object.entries(AKIS).map(([k, d]) => `<path class="yolA" data-k="${k}" id="ay${k}" d="${d}"/>`).join("");
  const YANIT = "Elbette! 7. sınıf için 40 dakikalık “Kesir Pizzacısı” etkinliği: 1) Giriş (5 dk): pizza dilimi sorusu. 2) Gruplar…";

  // ---------- üretim ----------
  const URET = [
    { c: ["Öğretmenlerin", "YZ", "kullanımı", "üzerine", "en", "çok", "atıf", "alan", "çalışma"], a: [["Yılmaz", 24], ["Demir", 19], ["Kaya", 15], ["Şahin", 9], ["Aydın", 7]] },
    { c: ["Yılmaz"], a: [["ve", 46], ["(2021)", 22], ["(2019)", 14], ["tarafından", 9], ["ile", 5]] },
    { c: ["ve"], a: [["arkadaşlarının", 52], ["Kaya'nın", 15], ["Demir'in", 11], ["diğerlerinin", 6], ["ekibinin", 4]] }
  ];

  // ---------- zamanlanmış ----------
  const GUNLER = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma"];
  const GOREV = [[0, "08.30", "Haftalık plan taslağı hazırla", 70], [0, "11.00", "Eğitimle ilgili yenilikleri bul, bana rapor ver", 150], [0, "15.00", "Proje takibi: eksik kanıtları listele", 260], [1, "12.00", "Gelen e-postaların özeti", 110], [2, "09.00", "Sınav takvimini kontrol et, çakışma var mı?", 70], [2, "16.00", "Gelen e-postaların özeti", 260], [3, "12.00", "Gelen e-postaların özeti", 110], [4, "14.00", "Haftalık rapor ve gelecek hafta hatırlatmaları", 170]];
  $("hGun").innerHTML = GUNLER.map((g, i) => `<div><h5>${g}</h5>${GOREV.filter(x => x[0] === i).map(x => `<div class="gk" style="top:${x[3]}px"><b>${x[1]}</b>${esc(x[2])}</div>`).join("")}</div>`).join("");

  // ---------- kar topları (alt ajanlar) ----------
  const TOP = [{ ad: "Etkinlik fikirlerini araştır", arac: "internet", x: 620 }, { ad: "Malzeme listesini çıkar", arac: "tablo", x: 900 }, { ad: "Veli duyurusunu yaz", arac: "metin", x: 1180 }];
  const EV_IKON = (x, y) => `<path d="M${x - 14} ${y} L${x} ${y - 13} L${x + 14} ${y} V${y + 14} H${x - 14} Z" fill="#fff" stroke="#13A09F" stroke-width="3"/>`;
  $("toplar").innerHTML = TOP.map((t, i) => `<g class="kTop" id="kt${i}" style="transform:translate(190px,410px);opacity:0">
      <g class="don"><circle r="40" fill="#fff" stroke="#B9C9DA" stroke-width="3"/><path d="M-30 6 A 32 32 0 0 0 10 34" fill="none" stroke="#DCE6F0" stroke-width="5" stroke-linecap="round"/><circle cx="14" cy="-14" r="5" fill="#EEF3F8"/></g>
      <g class="ust" style="opacity:0;transition:opacity .6s"><text class="etiket" y="-96" style="font-size:22px">${t.ad}</text><text class="arac" y="-70" style="font-size:18px">araç: ${t.arac}</text>${EV_IKON(0, -140)}
        <rect x="-80" y="58" width="160" height="12" rx="6" fill="#EAF6F6"/><rect class="cubuk" id="kc${i}" x="-80" y="58" width="0" height="12" rx="6"/><text class="tik" id="kk${i}" x="96" y="70">✓</text></g></g>`).join("");

  // ================= SAHNE KANCALARI =================
  let zamanlar = [], rafler = [];
  const zaman = (f, ms) => zamanlar.push(setTimeout(f, ms));
  const zamanTemizle = () => { zamanlar.forEach(clearTimeout); zamanlar = []; rafler.forEach(r => r.dur = true); rafler = []; };
  // bir yol üzerinde nokta yürüt
  function yurut(el, yol, sure, bitti) {
    const L = yol.getTotalLength(), t0 = performance.now(), d = { dur: false }; rafler.push(d);
    const f = t => { if (d.dur) return; const k = Math.min(1, (t - t0) / sure), p = yol.getPointAtLength(L * (1 - Math.pow(1 - k, 2))); el.setAttribute("cx", p.x); el.setAttribute("cy", p.y); if (k < 1) requestAnimationFrame(f); else bitti && bitti(); };
    requestAnimationFrame(f);
  }
  // yol boyunca sürekli akan parçacıklar
  function akit(kap, yol, n, sure, renk) {
    const L = yol.getTotalLength(), ps = [], d = { dur: false }; rafler.push(d);
    for (let i = 0; i < n; i++) { const c = document.createElementNS(NS, "circle"); c.setAttribute("r", 6); c.setAttribute("fill", renk || "#13A09F"); kap.appendChild(c); ps.push(c); }
    const t0 = performance.now();
    const f = t => { if (d.dur) { ps.forEach(c => c.remove()); return; } ps.forEach((c, i) => { const k = (((t - t0) / sure) + i / n) % 1, p = yol.getPointAtLength(L * k); c.setAttribute("cx", p.x); c.setAttribute("cy", p.y); c.setAttribute("opacity", Math.min(1, k * 6, (1 - k) * 6)); }); requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }
  function ciz(yol, sure) { const L = yol.getTotalLength(); yol.style.transition = "none"; yol.style.strokeDasharray = L; yol.style.strokeDashoffset = L; yol.getBoundingClientRect(); yol.style.transition = `stroke-dashoffset ${sure}s ease`; yol.style.strokeDashoffset = 0; }

  const LAMBA_YOL = { 1: ["p1a", "p1b"], 2: ["p2"], 3: ["p3"], 4: ["p4", "p4b"], 5: ["p5", "p5b", "p5c"] };
  const K = {
    annem(b, s) {
      b.classList.toggle("sec", s >= 1);
      secDurum = s; secCiz();
      $("rYuz").classList.toggle("on", s === 2);
      $("rHed").classList.toggle("on", s >= 3);
    },
    lamba(b, s, girdi, once) {
      b.querySelectorAll(".fg").forEach(g => g.classList.toggle("on", +g.dataset.k <= s));
      b.classList.toggle("yan", s === 2 || s === 4);
      const nok = $("lnok");
      if (s === 0) { nok.setAttribute("cx", -50); nok.setAttribute("cy", -50); return; }
      const ids = LAMBA_YOL[s];
      const zincir = (i) => { if (i >= ids.length) return; yurut(nok, $(ids[i]), 1100, () => zincir(i + 1)); };
      if (s !== once) zaman(() => zincir(0), 250);
    },
    token(b, s) {
      $("tTR").classList.toggle("bol", s >= 1);
      $("sTR").textContent = s >= 1 ? TR.length + " token" : "";
    },
    pencere(b, s, girdi, once) {
      const ic = $("evIc"), dol = $("evDol"), SIK = 18;
      const tile = (x, i) => `<span class="tt ${x[0] === "y" ? "y" : x[0] === "k" ? "k" : ""}" style="animation-delay:${i * 45}ms">${esc(x[1])}</span>`;
      const ozet = '<span class="tt ozet">özet: kesir etkinliği hazırlandı, kısaltıldı</span>';
      if (s === 0) { ic.innerHTML = ""; dol.textContent = "0 / " + EV_KAP; return; }
      if (s === 1 || girdi || once > s) { ic.innerHTML = SOHBET.slice(0, EV_KAP).map(tile).join(""); dol.textContent = EV_KAP + " / " + EV_KAP + " · ev dolu"; }
      if (s >= 2) {
        const ilk = [...ic.children].slice(0, SIK);
        const bitir = () => { ilk.forEach(el => el.remove()); ic.insertAdjacentHTML("afterbegin", ozet); ic.insertAdjacentHTML("beforeend", SOHBET.slice(EV_KAP).map((x, i) => tile(x, i)).join("")); dol.textContent = "sohbet sıkıştırıldı · kural kayboldu"; };
        if (once === 1) { ilk.forEach((el, i) => setTimeout(() => el.classList.add("sik"), i * 60)); zaman(bitir, SIK * 60 + 900); } else bitir();
      }
    },
    akis(b, s, girdi, once) {
      b.querySelectorAll(".kn").forEach(g => g.classList.toggle("on", +g.dataset.k <= s));
      b.querySelectorAll(".kn").forEach(g => g.style.opacity = +g.dataset.k <= s ? 1 : .25);
      b.querySelectorAll(".yolA").forEach(p => p.classList.toggle("on", +p.dataset.k <= Math.min(s, 5) || (s >= 6 && +p.dataset.k >= 6)));
      zamanTemizle(); const kap = $("akisNok"); kap.innerHTML = "";
      for (let k = 1; k <= Math.min(s, 5); k++) akit(kap, $("ay" + k), 3, 2200 + k * 150, k === 1 ? "#0E2551" : "#13A09F");
      // bağlam penceresindeki token kareleri
      const bt = $("bagTok"); let h = ""; const say = [0, 4, 9, 13, 17, 24, 24][s];
      for (let i = 0; i < say; i++) h += `<rect x="${548 + (i % 6) * 42}" y="${250 + Math.floor(i / 6) * 40}" width="34" height="30" rx="6" fill="${i < 4 ? "#0E2551" : "#13A09F"}" opacity=".85"/>`;
      bt.innerHTML = h;
      const yz = $("yanitYazi");
      if (s >= 6) {
        akit(kap, $("ay6"), 4, 1600, "#0E2551"); akit(kap, $("ay7"), 3, 1400, "#2E9E5B");
        const kel = YANIT.split(" "); let i = 0; yz.innerHTML = "<i></i>";
        const yaz = () => { if (i > kel.length) return; yz.innerHTML = esc(kel.slice(0, i).join(" ")) + " <i></i>"; i++; zaman(yaz, 170); };
        zaman(yaz, 700);
      } else yz.innerHTML = '<span style="color:#9AA6B6">…</span>';
    },
    uretim(b, s, girdi, once) {
      const st = Math.min(s, 2), kelime = URET.slice(0, st + 1).flatMap(x => x.c);
      $("uCumle").innerHTML = kelime.map((w, i) => i >= 9 ? `<span>${esc(w)}</span>` : esc(w)).join(" ") + "<i></i>";
      const a = URET[st].a, el = $("uAday");
      el.innerHTML = a.map(([w, p], i) => `<div class="r ${s > st && i === 0 ? "sec" : ""}"><span>${esc(w)}</span><div class="tr"><div class="f"></div></div><span class="v">%${p}</span></div>`).join("");
      requestAnimationFrame(() => requestAnimationFrame(() => el.querySelectorAll(".f").forEach((f, i) => f.style.width = (a[i][1] / a[0][1] * 100) + "%")));
      if (s >= 3) { $("uCumle").innerHTML = kelime.concat(["arkadaşlarının", "(2021)", "çalışmasıdır."]).map((w, i) => i >= 9 ? `<span>${esc(w)}</span>` : esc(w)).join(" "); el.querySelector(".r").classList.add("sec"); }
    },
    ajan(b, s, girdi, once) {
      const z = [...$("ajanZincir").children];
      z.forEach((d, i) => { d.classList.toggle("on", i <= s); d.classList.toggle("su", i === s); });
      $("gorevK").style.opacity = s >= 4 ? 0 : 1; b.querySelector(".planK").style.visibility = s >= 4 ? "hidden" : "";
      TOP.forEach((t, i) => {
        const g = $("kt" + i), ust = g.querySelector(".ust"), c = $("kc" + i), tk = $("kk" + i);
        const disari = s >= 2 && s < 4;
        g.style.transitionDelay = (s >= 2 ? i * .35 : (2 - i) * .2) + "s";
        g.style.transform = disari ? `translate(${t.x}px,410px)` : "translate(190px,410px)";
        g.style.opacity = disari ? 1 : 0;
        if ((s === 2 && once < 2) || (s === 3 && once === 4) || (s === 4 && once === 3)) { g.classList.remove("yuvarla"); void g.getBBox(); g.classList.add("yuvarla"); }
        ust.style.opacity = disari ? 1 : 0; ust.style.transitionDelay = disari ? (1.2 + i * .35) + "s" : "0s";
        c.style.transition = "none"; c.style.width = "0px";
        tk.classList.remove("on");
        if (s === 3) { const sure = [2600, 3600, 2000][i]; requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transition = `width ${sure}ms linear`; c.style.width = "160px"; })); zaman(() => tk.classList.add("on"), sure + 100); }
      });
      if (girdi) { const k = $("karS"); k.querySelectorAll(".kartane").forEach(x => x.remove()); for (let i = 0; i < 28; i++) { const t = document.createElement("div"); t.className = "kartane"; t.textContent = "❄"; t.style.left = (i * 53 % 1400) + "px"; t.style.fontSize = (14 + (i * 7) % 16) + "px"; t.style.animationDuration = (7 + (i * 13) % 9) + "s"; t.style.animationDelay = (-(i * 1.7) % 9) + "s"; k.appendChild(t); } }
    },
    zamanli(b, s, girdi) {
      const c = $("simdiC"), kutular = [...b.querySelectorAll(".gk")];
      kutular.forEach(k => k.classList.remove("calisti"));
      const W = $("hGun").clientWidth || 1432;
      const sira = GOREV.map((g, i) => ({ i, x: (g[0] + (parseFloat(g[1]) - 8) / 9) / 5 }));
      const t0 = performance.now(), sure = 9000, d = { dur: false }; rafler.push(d);
      const f = t => { if (d.dur) return; const k = Math.min(1, (t - t0) / sure); c.style.left = (k * W) + "px"; sira.forEach(o => { if (o.x <= k) kutular[o.i] && kutular[o.i].classList.add("calisti"); }); if (k < 1) requestAnimationFrame(f); };
      if (girdi) requestAnimationFrame(f); else { c.style.left = W + "px"; kutular.forEach(k => k.classList.add("calisti")); }
    },
    chrome(b, s, girdi) {
      if (!girdi) return;
      const im = $("imlec"), d = $("ajanD"), F = [["f1", "Kış Bilim Şenliği"], ["f2", "26.12.2026"], ["f3", "6-A, 6-B, 7-C"]];
      F.forEach(([id]) => { $(id).textContent = ""; $(id).classList.remove("od"); });
      d.innerHTML = "Ajan: <b>sayfayı okuyorum…</b>";
      const git = (x, y) => { im.style.left = x + "px"; im.style.top = y + "px"; };
      git(600, 380);
      let t = 900;
      F.forEach(([id, deger], k) => {
        const el = $(id);
        zaman(() => { git(80 + 60, el.offsetTop + 16); d.innerHTML = `Ajan: <b>${["etkinlik adını", "tarihi", "sınıfları"][k]} yazıyorum</b>`; }, t);
        zaman(() => el.classList.add("od"), t + 800);
        for (let j = 1; j <= deger.length; j++) zaman(() => el.textContent = deger.slice(0, j), t + 900 + j * 55);
        t += 900 + deger.length * 55 + 500;
      });
      zaman(() => { const g = $("fGonder"); git(g.offsetLeft + 40, g.offsetTop + 14); d.innerHTML = "Ajan: <b>“Kaydet”e basmadan önce onayınızı bekliyorum.</b>"; }, t);
    },
    yol(b, s, girdi, once) {
      b.classList.toggle("sade", s >= 2);
      const k = $("karmasik"), y = $("sadeYol");
      if (girdi) { k.classList.remove("akar"); ciz(k, 4.5); y.style.opacity = 0; zaman(() => { k.style.transition = "none"; k.style.strokeDasharray = ""; k.style.strokeDashoffset = ""; k.classList.add("akar"); }, 4600); }
      if (s >= 2) { y.style.opacity = 1; y.classList.remove("akar"); if (once < 2) { ciz(y, 1.6); zaman(() => { y.style.transition = "none"; y.style.strokeDasharray = ""; y.style.strokeDashoffset = ""; y.classList.add("akar"); }, 1700); } else y.classList.add("akar"); } else y.style.opacity = 0;
      b.querySelectorAll(".yama").forEach(t => t.style.opacity = s >= 2 ? .3 : 1);
    }
  };

  // ================= GEZİNME =================
  let cur = { i: -1, s: 0 };
  function uygula(i, s) {
    i = Math.max(0, Math.min(N - 1, i)); const m = S[i]; s = Math.max(0, Math.min(m.adim, s));
    const girdi = i !== cur.i, once = girdi ? -1 : cur.s;
    if (girdi && cur.i >= 0) { zamanTemizle(); const eski = S[cur.i]; sec[eski.id] && sec[eski.id].classList.remove("akt"); }
    const b = sec[m.id];
    if (b) {
      b.classList.add("akt");
      b.querySelectorAll("[data-a]").forEach(e => e.classList.toggle("on", +e.dataset.a <= s));
      if (K[m.id]) K[m.id](b, s, girdi, girdi ? -1 : once);
    }
    cur = { i, s };
    $("sayfaNo").textContent = (i + 1) + " / " + N;
    document.querySelectorAll("#cizgi .d").forEach(d => { const k = +d.dataset.k; d.className = "d " + (k < m.a ? "gecti" : k === m.a ? "simdi" : ""); });
    otoSim();
  }
  let yazabilir = Canli.deneme;
  function git(i, s) { uygula(i, s); if (yazabilir) Canli.durumYaz({ i: cur.i, s: cur.s, t: Date.now() }); }
  const ileri = () => { const m = S[cur.i]; if (cur.s < m.adim) git(cur.i, cur.s + 1); else if (cur.i < N - 1) git(cur.i + 1, 0); };
  const geri = () => { if (cur.s > 0) git(cur.i, cur.s - 1); else if (cur.i > 0) git(cur.i - 1, S[cur.i - 1].adim); };
  window.SUNUM = { git, ileri, geri, cur: () => cur };
  addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    const k = e.key;
    if (["ArrowRight", "PageDown", " ", "Enter", "ArrowDown"].includes(k)) { e.preventDefault(); ileri(); }
    else if (["ArrowLeft", "PageUp", "ArrowUp", "Backspace"].includes(k)) { e.preventDefault(); geri(); }
    else if (k === "Home") git(0, 0);
    else if (k === "q" || k === "Q") $("buyukQR").classList.toggle("on");
    else if (k === "f" || k === "F") { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else document.exitFullscreen(); }
    else if ((k === "d" || k === "D") && Canli.deneme) simule(8);
    else if (k === "g" || k === "G") $("giris").classList.toggle("on");
    else if (k === "h" || k === "H") $("durumYazi").hidden = !$("durumYazi").hidden;
  });
  sahne.addEventListener("click", e => { const r = sahne.getBoundingClientRect(); (e.clientX - r.left) < r.width * .2 ? geri() : ileri(); });
  $("buyukQR").addEventListener("click", () => $("buyukQR").classList.remove("on"));

  // ================= CANLI SONUÇLAR =================
  let tum = {}, gizli = {};
  const sayYaz = (etk, n) => document.querySelectorAll(`[data-say="${etk}"]`).forEach(el => el.textContent = n);
  function oylamaCiz(el, etk, c) {
    const d = E[etk], say = Hesap.sayim(c), top = Object.keys(c).length || 0;
    if (!el.children.length) el.innerHTML = d.secenekler.map(s => `<div class="r"><span>${esc(s)}</span><div class="tr"><div class="f"></div></div><span class="v">%0<small>0 kişi</small></span></div>`).join("");
    [...el.children].forEach((r, i) => { const n = say[i] || 0, p = top ? n / top * 100 : 0; r.querySelector(".f").style.width = p.toFixed(1) + "%"; r.querySelector(".v").innerHTML = `%${Math.round(p)}<small>${n} kişi</small>`; });
  }
  function bulutCiz(el, etk, c) {
    const liste = Hesap.kelimeler(c, gizli[etk] || {});
    if (!el._m) el._m = new Map();
    if (!liste.length) { if (!el.querySelector(".bos")) el.innerHTML = '<div class="bos">Kelimeler burada belirecek…</div>'; el._m.clear(); return; }
    el.querySelector(".bos") && el.querySelector(".bos").remove();
    const mx = liste[0][1], aktif = new Set();
    liste.forEach(([w, n]) => {
      aktif.add(w);
      let sp = el._m.get(w); if (!sp) { sp = document.createElement("span"); sp.textContent = w; el.appendChild(sp); el._m.set(w, sp); }
      const min = 24, max = Math.max(44, Math.min(110, (el.clientWidth || 1400) / 9));
      sp._fs = min + (max - min) * Math.sqrt(n / mx);
    });
    // Sığdırma: kelimelerin toplam alanı kutuyu aşıyorsa hepsini orantılı küçült
    const W = el.clientWidth - 80, H = el.clientHeight - 20;
    let k = 1;
    if (W > 0 && H > 0) {
      const cv = bulutCiz._cv || (bulutCiz._cv = document.createElement("canvas").getContext("2d"));
      let alan = 0;
      liste.forEach(([w]) => { const fs = el._m.get(w)._fs; cv.font = "800 " + fs + "px Montserrat, sans-serif"; alan += (cv.measureText(w).width + 26) * (fs + 10); });
      const hedef = W * H * 0.62;
      if (alan > hedef) k = Math.sqrt(hedef / alan);
    }
    liste.forEach(([w]) => { const sp = el._m.get(w); sp.style.fontSize = Math.max(12, sp._fs * k).toFixed(1) + "px"; });
    [...el._m.keys()].forEach(w => { if (!aktif.has(w)) { el._m.get(w).remove(); el._m.delete(w); } });
    if (etk === "annem") { sonListe = liste; if (secDurum >= 1) secCiz(); }
  }
  let secDurum = 0, sonListe = [];
  function secCiz() {
    const liste = sonListe.filter(x => x[0] !== "kızgın" && x[0] !== "mutlu").slice(0, 6).map(x => [x[0], x[1]]);
    const enAz = liste.length ? liste[liste.length - 1][1] : 1;
    // Öğretmenler yazdıysa gerçek sayısıyla, yazmadıysa en düşük oyla eklenir
    const gercek = w => { const x = sonListe.find(y => y[0] === w); return x ? x[1] : 0; };
    liste.splice(Math.min(2, liste.length), 0, ["kızgın", gercek("kızgın") || enAz]);
    liste.splice(Math.min(4, liste.length), 0, ["mutlu", gercek("mutlu") || enAz]);
    const hedef = secDurum === 2 ? "kızgın" : secDurum >= 3 ? "mutlu" : null;
    if (hedef) { // bağlam olasılıkları değiştirir: hedef kelime %60'a çıkar, diğerleri kalan %40'ı paylaşır
      const digerTop = liste.filter(x => x[0] !== hedef).reduce((a, x) => a + x[1], 0) || 1;
      liste.forEach(x => { x[1] = x[0] === hedef ? 60 : x[1] / digerTop * 40; });
    }
    const ust = Math.max(...liste.map(x => x[1])), top = liste.reduce((a, x) => a + x[1], 0);
    const el = $("secList");
    el.innerHTML = liste.map(([w, n]) => `<div class="r ${w === hedef ? "sec" : ""}" data-w="${esc(w)}"><span${w.length > 12 ? ` style="font-size:${Math.max(15, Math.round(26 * 12 / w.length))}px"` : ""}>${esc(w)}</span><div class="tr"><div class="f"></div></div><span class="v">%${Math.round(n / top * 100)}</span></div>`).join("");
    el.classList.toggle("odak", !!hedef);
    requestAnimationFrame(() => requestAnimationFrame(() => el.querySelectorAll(".f").forEach((f, i) => f.style.width = (liste[i][1] / ust * 100) + "%")));
    // çizgiler: resim → cümle sonu → kelime
    const gv = el.parentElement, k = gv.getBoundingClientRect(), olc = 1432 / (k.width || 1432);
    const yol = (id, resimId, kelime, on) => {
      const p = $(id); p.classList.toggle("on", on); if (!on) return;
      const r = el.querySelector(`[data-w="${kelime}"]`); if (!r) return;
      const rr = r.getBoundingClientRect(), y = (rr.top + rr.height / 2 - k.top) * olc;
      const re = $(resimId), rb = re.offsetTop + (resimId === "rYuz" ? 120 : 0);
      p.setAttribute("d", `M310 ${rb} C 310 ${resimId === "rYuz" ? 230 : 340} 560 ${resimId === "rYuz" ? 240 : 320} 640 280 S 740 ${y} 795 ${y}`);
    };
    setTimeout(() => { yol("cizYuz", "rYuz", "kızgın", secDurum === 2); yol("cizHed", "rHed", "mutlu", secDurum >= 3); }, 60);
  }
  const BRENK = ["#13A09F", "#0E2551", "#E9A23B", "#4A7FB0", "#8A9BB3"];
  function balonCiz(c) {
    const d = E.son, say = Hesap.sayim(c), top = Object.keys(c).length, el = $("balonlar");
    if (!el.children.length) el.innerHTML = d.secenekler.map((t, i) => `<div class="balon" style="background:${BRENK[i]};left:50%;top:50%;width:0;height:0;font-size:0"><div class="ic">${esc(t)}<small></small></div></div>`).join("");
    const sira = d.secenekler.map((_, i) => i).sort((a, b) => (say[b] || 0) - (say[a] || 0));
    const W = 1600, H = 814, mx = Math.max(1, ...d.secenekler.map((_, i) => say[i] || 0));
    const yer = [[.5, .5], [.2, .3], [.8, .32], [.22, .74], [.78, .72]];
    sira.forEach((i, r) => {
      const b = el.children[i], n = say[i] || 0;
      if (!top || !n) { b.style.width = b.style.height = "0px"; b.style.fontSize = "0px"; b.style.visibility = "hidden"; return; }
      b.style.visibility = "";
      const cap = (r === 0 ? 340 : 170) + 150 * Math.sqrt(n / mx) * (r === 0 ? .3 : 1);
      b.style.left = yer[r][0] * W + "px"; b.style.top = yer[r][1] * H + "px";
      b.style.width = b.style.height = cap + "px"; b.style.fontSize = (r === 0 ? 34 : 22) + "px";
      b.querySelector("small").textContent = "%" + Math.round(n / top * 100);
    });
    const bos = $("balonBos"); if (bos) bos.style.display = top ? "none" : "";
  }
  function hepsiniCiz() {
    balonCiz(tum.son || {});
    Object.keys(E).forEach(etk => {
      const c = tum[etk] || {}, d = E[etk];
      sayYaz(etk, Object.keys(c).length);
      document.querySelectorAll(`[data-sonuc="${etk}"]`).forEach(el => {
        if (d.tur === "oylama") oylamaCiz(el, etk, c);
        else if (d.tur === "bulut") bulutCiz(el, etk, c);
      });
    });
  }
  Canli.tumCevaplarDinle(v => { tum = v; hepsiniCiz(); });
  Object.keys(E).filter(e => E[e].tur === "bulut").forEach(e => Canli.gizliDinle(e, v => { gizli[e] = v; hepsiniCiz(); }));
  Canli.katilimDinle(n => { $("kisiSay").textContent = n; $("kisiKapak").textContent = n; });
  hepsiniCiz();

  // ================= DURUM SENKRONU =================
  let ilkDurum = true;
  Canli.durumDinle(d => {
    const i = +d.i || 0, s = +d.s || 0;
    if (ilkDurum || i !== cur.i || s !== cur.s) uygula(i, s);
    if ("qr" in d) $("buyukQR").classList.toggle("on", !!d.qr);
    ilkDurum = false;
  });
  setTimeout(() => { if (cur.i < 0) uygula(0, 0); }, 1500);

  // ================= GİRİŞ =================
  if (!Canli.deneme) {
    Canli.girisVar(v => { yazabilir = v; $("giris").classList.toggle("on", !v && !sessionStorage.getItem("yz_sadece")); });
    $("gE").value = A.egitmenEposta || "";
    $("gBtn").onclick = () => { $("gHata").textContent = ""; Canli.girisYap($("gE").value.trim(), $("gS").value).then(() => $("giris").classList.remove("on")).catch(e => $("gHata").textContent = "Giriş olmadı: " + (e.code || e.message)); };
    $("gKapat").onclick = () => { sessionStorage.setItem("yz_sadece", 1); $("giris").classList.remove("on"); };
  }
  $("durumYazi").textContent = Canli.deneme ? `Deneme modu · oturum: ${Canli.oturum} · D: örnek yanıt · Q: büyük karekod · F: tam ekran · H: gizle` : `Canlı · oturum: ${Canli.oturum} · Q: büyük karekod · F: tam ekran · G: giriş · H: gizle`;

  // ================= DENEME: örnek yanıtlar =================
  const KEL = ["yorgun", "mutlu", "yorgun", "güzel", "neşeli", "yorgun", "meşgul", "mutlu", "sinirli", "heyecanlı", "yorgun", "mutlu", "telaşlı", "güzel", "üzgün", "yorgun", "mutlu", "hasta", "şık", "meşgul"];
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  function tekSim(etk) {
    const d = E[etk], id = "sim" + Math.random().toString(36).slice(2, 9);
    if (d.tur === "bulut") Canli.simCevap(etk, id, rnd(KEL));
    else if (d.tur === "oylama") { const w = d.secenekler.map((_, i) => etk === "arac" ? [9, 5, 3, 2, 1, 2][i] : [7, 9, 5, 2, 1][i]); let r = Math.random() * w.reduce((a, b) => a + b), k = 0; while (r > w[k]) { r -= w[k]; k++; } Canli.simCevap(etk, id, k); }
  }
  function simule(n) { const m = S[cur.i]; if (!m || !m.etk) return; for (let k = 0; k < n; k++) tekSim(m.etk); }
  let otoZ = null;
  function otoSim() {
    if (!OTO || !Canli.deneme) return;
    clearInterval(otoZ);
    const m = S[cur.i]; if (!m) return;
    if (m.id === "kapak") { let k = 0; otoZ = setInterval(() => { if (k++ > 46) return clearInterval(otoZ); Canli.simKatil("sim" + k); }, 100); return; }
    if (!m.etk) return;
    const etk = m.etk;
    otoZ = setInterval(() => { if (Object.keys(tum[etk] || {}).length >= 42) return clearInterval(otoZ); tekSim(etk); }, 200);
  }
})();
