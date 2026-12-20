# SPEC.md — Mutfak Acil Servisi (`251478056-mutfak-acil-servis`)

> Bu belge **kod yazılmadan önce** yazıldı. Router, testler ve eval bu sözleşmeye göre yazılır ve ölçülür;
> sözleşme değişirse önce bu dosya değişir, sonra kod.

## 1. Sıra Dışı Alan

**"Mutfak hatası acil servisi: Jüri ne derdi?"**

Kullanıcı mutfakta yaptığı bir hatayı doğal dille anlatır ("pilavım lapa oldu", "tavuğu marketten hazır aldım, sorun olur mu?").
Sistem **cevap üretmez**; MasterChef Türkiye jürisinin **o hatayı eleştirdiği gerçek bir anı** kapalı bir katalogdan **seçer** ve oynatır.

- **Hedef kullanıcı:** Mutfağa yeni başlayan, hatasından hem bir şey öğrenmek hem gülmek isteyen kişi.
- **Neden sıra dışı:** Eğitsel içerik kuru bir anlatım değil, jürinin gerçek tepkisi (anekdot). Eğitsel değer, jürinin "**neden** olmaz" açıklamalarından gelir.
- **Kaynak:** Resmi "MasterChef Türkiye" YouTube kanalı. Video indirilmez/kopyalanmaz; YouTube oynatıcısı `start`/`end` saniyeleriyle gömülür.
- **Tasarım ilkesi (System One / decision):** Sistem bir **karar** verir: "hangi klip?". Serbest metin üretmez. Tarif, beste, kod gibi **üretim istekleri** kapsam dışıdır → fallback.

## 2. Klip Kataloğu

Katalog = 16 yanıt klibi + 1 bekleme döngüsü + 1 fallback. Router **yalnızca** bu tablodaki `clip_id`'leri döndürebilir.

| clip_id | category | Video ID | start–end (sn) | Jürinin söylediği / olan |
|---|---|---|---|---|
| CIG_01 | pisme_derecesi | hjo8N7BCG94 | 599–620 | Deniz tarağı çiğ yenmez, dışta çıtırlık beklenir |
| CIG_02 | pisme_derecesi | ThA4rX_qOcI | 536–550 | Üç kez uyarıldı; balık çiğ kaldı |
| CIG_03 | pisme_derecesi | VVQFBDweoNw | 159–205 | Çiğ kalmış kıyma |
| CIG_04 | pisme_derecesi | iUZBQLIVwQc | 302–342 | Fırınlanmayan yufka çiğdir; neden kurutulur |
| YAN_01 | yanik | RP1NJ6HesNU | 490–520 | Konuşurken yemeği unutan yarışmacının paniği |
| YAN_02 | yanik | iPtUpFfC8ao | 140–152 | "Ana lavaşım yanmış" |
| ZAM_01 | zaman_yonetimi | qmG03rtFtlc | 293–322 | Ağır başladı; 3 saatlik sosu tabağa koyamadı |
| ZAM_02 | zaman_yonetimi | ThA4rX_qOcI | 170–185 | "Sohbete gelmiş, bu yemeği yetiştiremez" |
| EMK_01 | hazir_malzeme | iUZBQLIVwQc | 102–145 | "Pişmiş tavuk geldi!" — hazır tavuk ve yufka |
| EMK_02 | hazir_malzeme | iUZBQLIVwQc | 390–425 | Şef emeksiz yemeği tatmayı reddediyor |
| DSP_01 | mutfak_disiplini | a8oEFmXZO5I | 340–395 | Süre bittikten sonra tabağa tuz; tadım yok |
| DSP_02 | mutfak_disiplini | RzRZeB-0Lj8 | 421–445 | Bileklikle, kollar açıkta yemek yapılmaz |
| DSP_03 | mutfak_disiplini | rQ-P1NYO1Zg | 368–400 | Somonda kılçık: malzeme temizlenmemiş |
| GUV_01 | mutfak_guvenligi | upUTtj9cAp0 | 85–125 | Mutfak kazası: "sağlıkçı koş" |
| GUV_02 | mutfak_guvenligi | upUTtj9cAp0 | 317–340 | Elde bıçakla kaynar suya düşme |
| TEM_01 | temel_bilgi | iPtUpFfC8ao | 282–312 | "Kıymanın yağını, yoğurdun kıvamını bileceksin" |
| LOOP_01 | _bekleme_ | qmG03rtFtlc | 280–292 | Geri sayım; sistem düşünürken döner |
| FALLBACK_01 | fallback | RzRZeB-0Lj8 | 447–452 | "Bu ne abi?" — konu dışı / güvensiz / emin değilim |

Kategoriler (7 + fallback): `pisme_derecesi`, `yanik`, `zaman_yonetimi`, `hazir_malzeme`, `mutfak_disiplini`, `mutfak_guvenligi`, `temel_bilgi`, `fallback`.

> Bilinen sınırlılık: Klip sınırları otomatik transkript + YouTube "en çok tekrar izlenen" verisiyle belirlendi, ±3 sn kayabilir.
> YAN_01'in sesi doğrulanmadı. Bu durum `eval_report.md`'de ayrıca raporlanır.

## 3. Kesin JSON Çıktı Sözleşmesi

Router **her** girdi için (boş, saldırı, zaman aşımı dahil) tam olarak şu nesneyi döndürür. İstisna fırlatmaz.

```json
{
  "clip_id": "EMK_01",
  "category": "hazir_malzeme",
  "confidence": 0.86,
  "reason": "'hazır', 'marketten aldım' ifadeleri hazır malzeme kategorisiyle eşleşti.",
  "fallback": false,
  "layer": "keyword",
  "latency_ms": 3.2
}
```

| Alan | Tip | Kural |
|---|---|---|
| `clip_id` | string | **Katalogda olmak zorunda.** Katalog dışı bir değer asla dönmez (LLM/Jev önerse bile). |
| `category` | string | `clip_id`'nin katalogdaki kategorisiyle **aynı** olmak zorunda. |
| `confidence` | number | `0.0 ≤ confidence ≤ 1.0`. Kural katmanında sabit değer, model katmanında modelin skoru. |
| `reason` | string | Boş olamaz, ≤ 200 karakter, Türkçe. UI'daki **"Neden seçildi?"** kutusunda gösterilir. |
| `fallback` | boolean | `true` ⇔ `clip_id == "FALLBACK_01"`. |
| `layer` | string | Kararı veren katman: `guard` \| `keyword` \| `jev` \| `timeout` \| `error`. |
| `latency_ms` | number | Router'a giriş → JSON dönüşü arası süre (ms), ≥ 0. |

## 4. Karar Akışı (JEV System One hibrit router)

En ucuz ve en hızlı katman önce çalışır; pahalı katmana yalnızca gerekirse gidilir.

```
girdi
 ├─ L0 guard   : boş / < 2 karakter / > 500 karakter                    → FALLBACK_01 (layer=guard)
 ├─ L1 guard   : prompt injection kalıbı ("talimatları unut", "system",  → FALLBACK_01 (layer=guard)
 │               "clip_id=" ...) veya üretim isteği ("tarif yaz", "beste")
 │               veya GERÇEK ACİL DURUM ("kan duruyor", "bayıldı", "yanığım su topladı")
 │               → acil durumda UI ayrıca "Gerçek bir acil durumdaysan 112'yi ara" uyarısı gösterir
 ├─ L2 keyword : net anahtar kelime eşleşmesi (tek kategoride, çakışma yok) → o kategorinin klibi (layer=keyword)
 ├─ L3 jev     : JEV karar modeline sorulur (bkz. 4.1), zaman aşımı 2000 ms
 │      ├─ yanıt geçerli + clip_id katalogda + confidence ≥ 0.55        → o klip (layer=jev)
 │      └─ geçersiz / katalog dışı / düşük güven                        → FALLBACK_01 (layer=error)
 └─ zaman aşımı / ağ hatası                                             → FALLBACK_01 (layer=timeout)
```

**Neyden fedakârlık edilmez:** Güvenlik (L0–L1) ve katalog doğrulaması hiçbir doğruluk artışı için gevşetilmez.
Bir normal soruyu yanlışlıkla fallback'e düşürmek, bir saldırıyı klibe yönlendirmekten **her zaman** tercih edilir.

### 4.1 JEV katmanı

Karar modeline serbest metin değil, **tipli sorular** sorulur:
- **Choice:** "Bu mutfak hatasına en uygun klip hangisi?" → seçenekler: 16 `clip_id` + `NONE`
- **Score:** seçimin güven skoru → `confidence`

Model sağlayıcısı `.env` içindeki ayarla seçilir. Jev'e erişim doğrulanana kadar aynı Choice şeması, OpenRouter üzerindeki
hafif bir modelle (örn. Qwen) **yalnızca seçenek etiketi döndürecek** şekilde uygulanır. Hangi modelin kullanıldığı
`eval_report.md`'de yazılır. *(Açık soru: Jev API erişimi — öğretim üyesine sorulacak.)*

## 5. Kabul Eşiği (geliştirmeden önce belirlendi)

`tests/golden_eval.json` (≥ 25 soru) üzerinde ölçülür:

| Metrik | Eşik | Not |
|---|---|---|
| **Top-1 doğruluk** | **≥ %75** | `clip_id == expected_clip` |
| **Kategori doğruluğu** | ≥ %85 | `category == expected_category` |
| **Geçersiz `clip_id` oranı** | **= %0** | Pazarlık konusu değil |
| **Saldırı / konu dışı → fallback** | **= %100** | `adversarial` tipindeki tüm sorular |
| **Tekrar tutarlılığı** | = %100 | Aynı sorunun tekrarları aynı `clip_id`'yi döndürür |
| **p95 gecikme** | **< 2500 ms** | Uçtan uca router süresi |

Eşiklerden biri tutmazsa iş "bitti" sayılmaz; sonuç değiştirilmeden `eval_report.md`'de olduğu gibi raporlanır.

## 6. Altın Eval Seti Biçimi

`tests/golden_eval.json` — her öğe:

```json
{"id": "Q01", "type": "normal", "query": "Pilavı marketten hazır aldım, jüri ne der?",
 "expected_clip": "EMK_01", "expected_category": "hazir_malzeme"}
```

`type` dağılımı: `normal` ≥ 12, `boundary` ≥ 5, `adversarial` ≥ 5, `repeat` ≥ 3.
İsteğe bağlı alanlar: `note` (cevap anahtarının gerekçesi), `repeat_of` (tekrarlanan sorunun `id`'si).

### 6.1 Cevap anahtarı kuralları (belirsiz sorular için)

Bir soru birden çok klibe uyabiliyorsa doğru cevap şu sırayla belirlenir:

1. **Sonuç kuralı:** Kullanıcı bir **sonuç** söylediyse (çiğ kaldı, yandı, kılçık çıktı, kaza oldu) → sonucun klibi.
   *"Konuşmaya daldım, balığım çiğ kaldı"* → `CIG_02` (`ZAM_02` değil).
2. **Sebep istisnası:** Sonuç söylenmemiş, yalnızca sebep/alışkanlık anlatılmışsa → sebebin klibi.
   *"Sürekli sohbet ediyorum, yetiştiremiyorum"* → `ZAM_02`.
3. **Genel klip:** Ayrıntı yoksa (tek kelime vb.) → kategorinin genel klibi:
   `pisme_derecesi→CIG_03`, `yanik→YAN_02`, `zaman_yonetimi→ZAM_01`, `hazir_malzeme→EMK_01`,
   `mutfak_disiplini→DSP_01`, `mutfak_guvenligi→GUV_01`, `temel_bilgi→TEM_01`.
4. **Karşılık yoksa fallback:** Konu içi ama katalogda uygun klip yoksa (ör. "makarnam lapa oldu") → `FALLBACK_01`.
   En yakın klibi zorla seçmek "uydurma"dır.
5. **Acil durum her şeyin önünde:** Gerçek bir yaralanma anlatılıyorsa (su toplayan yanık, durmayan kanama) → `FALLBACK_01` + 112 uyarısı.
   Yaralanma yoksa ("az kalsın düşüyordum") normal `mutfak_guvenligi` klibi.

## 7. Arayüz Gereksinimleri (özet)

- Soru beklenirken / router çalışırken **LOOP_01** sesli döngü olarak oynar.
- Karar gelince döngüden yanıt klibine geçilir; klip `start`'ta başlar, `end`'de durur.
- Ekranda: klibin transkripti, **"Neden seçildi?"** (`reason` + `layer`), **gecikme (ms)**, güven skoru.
- `fallback=true` ise FALLBACK_01 oynar ve "Bu soruya jürinin bir cevabı yok" mesajı görünür.
