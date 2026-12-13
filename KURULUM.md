# Öğretmenler İçin Yapay Zekâ Akademisi — Kurulum ve Sunum Günü

Çevrim içi eğitim: 17 Aralık 2026 Perşembe 20.00–21.00 · Aydın İl MEM ARGE · Aydın Yenilikçi Öğrenme Toplulukları

## Dosyalar

| Dosya | Ne işe yarar |
|---|---|
| `sunum.html` | Paylaşacağınız ekran (sunum) |
| `index.html` | Öğretmenlerin telefonu (karekod buraya açılır). Oylama yokken yalnızca logolar ve "Lütfen sunumu ekrandan takip ediniz" yazar |
| `kumanda.html` | İsteğe bağlı: telefondan ileri/geri, konuşma notu, uygunsuz kelime gizleme (şifreyle) |
| `ayarlar.js` | Oturum adı, başlık, tarih. Firebase anahtarları Şehit Orkun sunumundakiyle aynı |
| `slaytlar.js` | Slayt listesi, oylama soruları, konuşma notları |
| `sunum.js`, `ortak.js` | Sunum ve canlı veri kodu |
| `logolar/` | Afişten alınan 3 kurum logosu + okul logosu |
| `lib/` | Firebase ve karekod kütüphaneleri |

Firebase'de yeni bir şey kurmaya gerek yok: aynı `lgs-seminer` projesi kullanılıyor, sonuçlar `yz-akademisi-2026-12-17` oturumunda ayrı tutuluyor.

## GitHub Pages

1. github.com → **New repository** → ad: `yz-akademisi` → **Public** → Create.
2. **uploading an existing file** → bu klasördeki tüm dosya ve klasörleri sürükle bırak → **Commit changes**.
3. **Settings → Pages** → Deploy from a branch → **main** / (root) → Save.
4. Adresler: Sunum `https://orhanzaman-tr.github.io/yz-akademisi/sunum.html` · Katılımcı `https://orhanzaman-tr.github.io/yz-akademisi/`

## Prova

- `sunum.html?o=prova` → telefonla karekodu okut. `?o=prova` ayrı oturumdur, gerçek sonuçlara karışmaz.
- İnternetsiz deneme: `sunum.html?deneme&demo=oto` (oylar kendiliğinden gelir).

## Sunum günü

- `sunum.html` → sağ altta **Eğitmen girişi** (orhanzaman@gmail.com + Şehit Orkun'da belirlediğiniz şifre). Giriş yapılınca telefonlar slaytı takip eder.
- Toplantı uygulamasında (Zoom/Meet/Teams) **bu sekmeyi** paylaşın, `F` ile tam ekran.

| Tuş | İşlev |
|---|---|
| → / Boşluk / PageDown | İleri (slayttaki bir sonraki tık) |
| ← / PageUp | Geri |
| Q | Büyük karekod aç/kapa |
| F | Tam ekran |
| G | Eğitmen girişi paneli |
| H | Alttaki küçük durum yazısını gizle |

Etkileşimler (3): 1) Kelime bulutu "Annem bugün çok …" (tık 1: seçenekler · tık 2: asık yüz → kızgın · tık 3: hediye → mutlu · tık 4: Bağlam, tercihi değiştirir) · 2) Hangi YZ aracı? · 3) Kapanış oylaması (balonlar, en çok seçilen ortada). "Sorular" slaytında oylama yok, sorular sesli.
