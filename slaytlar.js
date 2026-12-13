// slaytlar.js — slayt listesi (sunum, kumanda ve katılımcı sayfası aynı listeyi kullanır)
// adim: slaytın içindeki tık sayısı (0 = tek ekran). etk: katılımcı etkileşimi.
// not: kumandada görünen kısa konuşma notu.
window.ASAMALAR = ["Giriş", "Algoritma", "İstem ve token", "YZ nasıl yanıt verir?", "YZ'nin eğitimde kullanımı", "Ajanlar ve uygulamalar"];
window.ASAMA_KISA = ["Giriş", "Algoritma", "İstem ve token", "Nasıl yanıtlar?", "Eğitimde YZ", "Ajanlar"];

window.ETK = {
  annem: { tur: "bulut", soru: "“Annem bugün çok …” Cümleyi tek kelimeyle tamamlayın.", ipucu: "Tek kelime yazın" },
  arac: { tur: "oylama", soru: "En çok hangi yapay zekâ aracını kullanıyorsunuz?", secenekler: ["ChatGPT", "Gemini", "Claude", "Copilot", "Başka bir araç", "Henüz kullanmıyorum"] },
  son: { tur: "oylama", soru: "Bu akşamki eğitim için ne dersiniz?", secenekler: ["Teşekkürler hocam, fena değilsin", "YZ'yi daha iyi anladım", "Hemen denemek istiyorum", "Biraz karışıktı", "Sıkıldım"] }
};

window.SLAYTLAR = [
  { id: "kapak", a: 0, adim: 0, b: "Kapak", not: "Karekodu okutmaları için 30 sn ver. Katılımcı sayısı sağ altta." },

  { id: "a1", a: 1, adim: 0, kapak: true, b: "Algoritma", not: "1. bölüm · Algoritma (≈10 dk)" },
  { id: "annem", a: 1, adim: 4, b: "Annem bugün çok…", etk: "annem", not: "Tık 0: öğretmenler tamamlar, bulut. Tık 1: kelimeler seçenek olur. Tık 2: asık yüz → kızgın. Tık 3: hediye → mutlu. Tık 4: Bağlam, tercihi değiştirir." },
  { id: "lamba", a: 1, adim: 5, b: "Sabah yoklaması", not: "Algoritma = sırası belli, açık adımlar. Tık 1: yoklama · 2: gelmeyen yok → derse başla · 3: gelmeyen var → izin/rapor? · 4: evet → deftere · 5: hayır → idare, veli, devamsızlık. Sağda Turing (1950) ve Cahit Arf (1959)." },

  { id: "a2", a: 2, adim: 0, kapak: true, b: "İstem ve token", not: "2. bölüm · İstem, token, bağlam penceresi (≈10 dk)" },
  { id: "istem", a: 2, adim: 2, b: "İstem (prompt)", not: "Zayıf istem: 'Bana bir 2204 projesi yaz.' Tık 1: güçlü istem. Tık 2: dört parça (4D'ye bağlanır)." },
  { id: "token", a: 2, adim: 2, b: "Token", not: "Soru: Türkçe neden daha çok token harcar? Tık 1: Türkçe cümle parçalanır. Tık 2: İngilizcesi + cevap: Türkçe eklemelidir." },
  { id: "ev", a: 2, adim: 3, b: "Bana bir ev çiz", not: "Tek istem ≈100 token → basit ev. Tık 1–3: duvar, pencere ve kapı, çatı ayrı ayrı → ayrıntılı ev. Sayılar temsilî." },
  { id: "pencere", a: 2, adim: 3, b: "Bağlam penceresi", not: "Ev benzetmesi. Tık 1: ev dolar · Tık 2: sohbet sıkıştırılır, kural kaybolur · Tık 3: üç öneri." },

  { id: "a3", a: 3, adim: 0, kapak: true, b: "YZ nasıl yanıt verir?", not: "3. bölüm · İstemden yanıta (≈10 dk)" },
  { id: "akis", a: 3, adim: 6, b: "İstemden yanıta", not: "Tık 1: istem · 2: geçmiş sohbet · 3: bellek · 4: kullanıcı tercihleri · 5: internet ve dosyalar · 6: hepsi eğitilmiş modele, yanıt token token çıkar." },
  { id: "uretim", a: 3, adim: 3, b: "Kelime kelime", not: "Annem örneğine bağla. Model en olası ismi, yılı seçer; ortaya var olmayan bir makale çıkabilir. Tık 3: bilgi, sayı, kaynak isteyin." },

  { id: "a4", a: 4, adim: 0, kapak: true, b: "YZ'nin eğitimde kullanımı", not: "4. bölüm · Alanyazın, roller, araçlar, planlar (≈10 dk)" },
  { id: "alanyazin", a: 4, adim: 1, b: "Alanyazında YZ", not: "Alanyazındaki kullanım alanları. Tık 1: kaynak notu." },
  { id: "roller", a: 4, adim: 3, b: "YZ'nin üç rolü", not: "Bursa Eğitim Kongresi 2026, Bünyamin Aras ile. 188 tez, 949 kodlama. Tık 1: destek %28 · 2: zenginleştiren %61 · 3: yerini alan %11. Christensen: destek → genişleme → yerinden etme." },
  { id: "neler", a: 4, adim: 1, b: "Öğretmen için neler?", not: "Kartlar kendiliğinden gelir. Tık 1: insan döngüde." },
  { id: "arac", a: 4, adim: 0, b: "Hangi araç?", etk: "arac", not: "Oylar gelirken: 'Popüler olan her zaman işe en uygun olan değil.'" },
  { id: "ucret", a: 4, adim: 1, b: "Ücretsiz mi, ücretli mi?", not: "Fiyatlar Kasım 2026 ABD liste fiyatı. Tık 1: öneri." },

  { id: "a5", a: 5, adim: 0, kapak: true, b: "Ajanlar ve uygulamalar", not: "5. bölüm · Ajanlar, zamanlanmış görevler, uygulamalar (≈15 dk)" },
  { id: "ajan", a: 5, adim: 4, b: "Kardan Adam: ana ajan", not: "Tık 1: plan · 2: gövdeden kar topları kopar, alt ajanlar · 3: aynı anda çalışırlar · 4: geri döner, tek rapor. Her alt ajan temiz bir bağlamla başlar." },
  { id: "zamanli", a: 5, adim: 1, b: "Zamanlanmış görevler", not: "Görevler saat gelince kendiliğinden çalışır. Tık 1: sonucu siz onaylarsınız." },
  { id: "chrome", a: 5, adim: 2, b: "Tarayıcı eklentisi", not: "Form kendiliğinden dolar. Tık 1: neler yapar · Tık 2: sınırlar (resmî sistemler, şifre, onay)." },
  { id: "yol", a: 5, adim: 2, b: "Yanlış yolda ısrar", not: "Yol karmaşıklaşır. Tık 1: 'daha basit bir yol bul' istemi · Tık 2: sade yol." },
  { id: "dort", a: 5, adim: 4, b: "4D ile kendi uygulamanız", not: "Tık 1–4: Rol, Görev, Bağlam (müfredat, yıllık plan), Biçim." },
  { id: "etik", a: 5, adim: 3, b: "Üç soru", not: "Tık 1: teknik (işlevsel mi, ihtiyaç var mı — konuş: heves bilgisayarı çöplüğe çevirmesin, öğrenciye ve ailenize zaman kalsın) · 2: etik · 3: yasal, sorumluluk sizde." },
  { id: "sorular", a: 5, adim: 0, b: "Sorular", not: "Sesli sorular. Oylama yok." },
  { id: "ileri", a: 5, adim: 0, b: "İleri eğitim", not: "YZ ile TEKNOFEST, TÜBİTAK, MEB Robot, Erasmus+, eTwinning proje yazma eğitimi önerisi." },
  { id: "son", a: 5, adim: 0, b: "Son oylama", etk: "son", not: "Slaytta yazı yok; telefonlardan oy gelir, en çok seçilen ortaya gelir." },
  { id: "tesekkur", a: 5, adim: 0, b: "Teşekkürler", not: "Kapanış. Instagram ve e-posta. Sunum Claude ile hazırlandı notu." }
];
