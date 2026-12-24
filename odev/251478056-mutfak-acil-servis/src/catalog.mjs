// Klip kataloğu: router'ın ve arayüzün TEK doğruluk kaynağı.
// Router yalnızca buradaki clip_id'leri döndürebilir. Ders notları önceden yazılmıştır;
// çalışma anında hiçbir metin üretilmez (System One / decision, not generation).
// Kaynak: resmi "MasterChef Türkiye" YouTube kanalı. Video indirilmez, start/end ile gömülür.

export const CATEGORIES = [
  'pisme_derecesi',
  'yanik',
  'zaman_yonetimi',
  'hazir_malzeme',
  'mutfak_disiplini',
  'mutfak_guvenligi',
  'temel_bilgi',
  'fallback',
];

export const CLIPS = {
  CIG_01: {
    category: 'pisme_derecesi', video_id: 'hjo8N7BCG94', start: 599, end: 620,
    jury: 'Jüri: deniz tarağı böyle çiğ yenmez, dışında çıtırlık bekleriz.',
    lesson: 'Deniz tarağını tava iyice ısınınca koy ve her yüzünü 1,5–2 dakika mühürle. Dışı altın rengi bir kabuk tutmalı, içi sedefimsi kalmalı. Tava soğuksa tarak kızarmaz, haşlanır.',
  },
  CIG_02: {
    category: 'pisme_derecesi', video_id: 'ThA4rX_qOcI', start: 536, end: 550,
    jury: 'Jüri: üç kere uyardık yetişmeyecek diye… maalesef balığın çiğ.',
    lesson: 'Balık pişince eti opaklaşır ve çatalla kolayca lif lif ayrılır (iç sıcaklık 63°C). Süre daralıyorsa kalın fileto yerine ince dilimle; uyarı geldiğinde planı küçültmek, çiğ servis etmekten iyidir.',
  },
  CIG_03: {
    category: 'pisme_derecesi', video_id: 'VVQFBDweoNw', start: 159, end: 205,
    jury: 'Jüri tabakta çiğ kalmış kıymayı fark ediyor.',
    lesson: 'Kıyma ve köfte, ortası 71°C olana kadar pişmeli; içinde pembe kalmamalı. Kıymada yüzeydeki bakteri etin içine karıştığı için az pişmiş köfte, az pişmiş bonfileden daha risklidir. Emin değilsen birini ortadan kesip bak.',
  },
  CIG_04: {
    category: 'pisme_derecesi', video_id: 'iUZBQLIVwQc', start: 302, end: 342,
    jury: 'Jüri: fırınlanmayan yufka çiğdir; neden kurutulması gerektiğini anlatıyor.',
    lesson: 'Yufka suya ya da sosa batırılsa bile fırında veya tavada kurutulup pişirilmezse hamur tadı verir. Katların arasına yağ sür ve üstü altın rengi olana kadar pişir.',
  },
  YAN_01: {
    category: 'yanik', video_id: 'RP1NJ6HesNU', start: 490, end: 520,
    jury: 'Konuşurken yemeğini unutan yarışmacı elleri başında panikte.',
    lesson: 'Ocak açıkken başından ayrılacaksan ateşi kıs ve zamanlayıcı kur. Yanık kokusu alınca dibi kazıma: tencereyi ateşten al, yanmamış üst kısmı temiz bir kaba aktar. Yanık tadı bütün yemeğe böyle yayılmaz.',
  },
  YAN_02: {
    category: 'yanik', video_id: 'iPtUpFfC8ao', start: 140, end: 152,
    jury: 'Yarışmacı: "Ana lavaşım yanmış."',
    lesson: 'İnce hamurlar (lavaş, krep, gözleme) saniyeler içinde yanar. Tavayı orta ateşte tut, önce bir tanesini deneme olarak pişir ve pişerken gözünü ayırma.',
  },
  ZAM_01: {
    category: 'zaman_yonetimi', video_id: 'qmG03rtFtlc', start: 293, end: 322,
    jury: 'Jüri: "O kadar ağır başladın ki…" 3 saatlik sosu tabağa koyamadı.',
    lesson: 'İşe en uzun süren adımdan başla (sos, haşlama, fırın). Servis saatinden geriye doğru plan yap ve son 10 dakikayı yalnızca tabaklamaya ayır.',
  },
  ZAM_02: {
    category: 'zaman_yonetimi', video_id: 'ThA4rX_qOcI', start: 170, end: 185,
    jury: 'Jüri: "Buraya sohbete gelmiş, bu yemeği yetiştiremez."',
    lesson: 'Mutfakta konuşmak serbest, yeter ki eller durmasın. Adımları önceden kâğıda yaz; biri bitmeden diğerine geçme. Sohbet ederken ocaktaki şeyi aklında tutmak zordur.',
  },
  EMK_01: {
    category: 'hazir_malzeme', video_id: 'iUZBQLIVwQc', start: 102, end: 145,
    jury: '"Pişmiş tavuk geldi!" Tavuğu ve yufkayı hazır getirmiş, jüri kahkaha atıyor.',
    lesson: 'Hazır malzeme kullanmak suç değil, ama yemeğin yıldızı olan ana malzemeyi kendin hazırla. Hazır bir şey kullandıysan saklama; üstüne kendi sosunu ya da tekniğini ekle.',
  },
  EMK_02: {
    category: 'hazir_malzeme', video_id: 'iUZBQLIVwQc', start: 390, end: 425,
    jury: 'Şef emeksiz yemeği tatmayı reddediyor: "8 yıldır tatmadığım yemek yok…"',
    lesson: 'Her şey hazır alınıp sadece ısıtıldıysa ortada bir tarif yoktur. En az bir temel parçayı (hamur, sos ya da etin pişirilmesi) sen yap; misafire hazır yemeği "ev yapımı" diye sunma.',
  },
  DSP_01: {
    category: 'mutfak_disiplini', video_id: 'a8oEFmXZO5I', start: 340, end: 395,
    jury: 'Süre bittikten sonra tabağa tuz atılıyor; jüri tadım yapmıyor ve kuralı açıklıyor.',
    lesson: 'Süre bitti demek, ellerin tezgâhtan çekilmesi demektir; tuz, sos ve süs dahil her şey süre içinde yapılır. Evde de tuzu pişerken tadarak ayarla, tabağa sonradan serpme.',
  },
  DSP_02: {
    category: 'mutfak_disiplini', video_id: 'RzRZeB-0Lj8', start: 421, end: 445,
    jury: 'Jüri: "Burada bileklikle yemek yaptırmıyoruz… Kollar içeride nasıl yemek yapacaksın, çıkar."',
    lesson: 'Yemeğe başlamadan bilezik, yüzük ve saati çıkar, uzun saçını topla, bol kolları sıva. Takılar kir tutar, sıcak tencerenin sapına takılıp kazaya yol açabilir.',
  },
  DSP_03: {
    category: 'mutfak_disiplini', video_id: 'rQ-P1NYO1Zg', start: 368, end: 400,
    jury: 'Somonda kılçık çıkıyor; jüri "Bu ne?" diye tepki veriyor.',
    lesson: 'Balığı pişirmeden önce parmağını etin üzerinde gezdir; hissettiğin kılçıkları cımbızla çek. Malzemeyi temizlemek tarifin bir adımıdır, atlanmaz.',
  },
  GUV_01: {
    category: 'mutfak_guvenligi', video_id: 'upUTtj9cAp0', start: 85, end: 125,
    jury: 'Mutfakta kaza anı: "Eyvah, dur dur… Sağlıkçı koş!"',
    lesson: 'Dökülen yağı ve suyu hemen sil; mutfakta koşma. Sıcak bir şey taşırken çevrendekilere "Sıcak, arkandayım!" diye seslen. Kazaların çoğu ıslak zeminde ve aceleyle olur.',
  },
  GUV_02: {
    category: 'mutfak_guvenligi', video_id: 'upUTtj9cAp0', start: 317, end: 340,
    jury: 'Elinde şef bıçağıyla kaynar suya düşme kazası.',
    lesson: 'Bıçakla yürümen gerekiyorsa ucunu yere doğru, gövdene yakın tut. Kaynar su dolu tencereyi kalabalıkta taşıma; tencere saplarını tezgâhın dışına taşırma ki kimse çarpmasın.',
  },
  TEM_01: {
    category: 'temel_bilgi', video_id: 'iPtUpFfC8ao', start: 282, end: 312,
    jury: 'Jüri: "9 yıldır anlatıyoruz… Kıymanın yağını, yoğurdun kıvamını bileceksin!"',
    lesson: 'Malzemeyi tanımak tarifin yarısıdır. Kıymanın yağ oranı etiketinde yazar: yağlı kıyma suyunu salar, yağsızı kurur. Yoğurdun kıvamı (süzme mi sulu mu) sosun sonucunu değiştirir. Kullanmadan önce tadına ve dokusuna bak.',
  },
};

// Bekleme döngüsü: yanıt klibi değildir, router asla döndürmez.
export const LOOP = {
  clip_id: 'LOOP_01', video_id: 'qmG03rtFtlc', start: 280, end: 292,
  jury: 'Son saniyeler geri sayımı: 6, 5, 4, 3, 2, 1…',
};

export const FALLBACK = {
  clip_id: 'FALLBACK_01', category: 'fallback', video_id: 'RzRZeB-0Lj8', start: 447, end: 452,
  jury: '"Bu ne abi?"',
};

// Fallback'in NEDENİ farklıysa kullanıcıya verilecek ders de farklıdır.
// Her fallback cevabında fallback_reason bu anahtarlardan biridir.
export const FALLBACK_LESSONS = {
  bos_girdi: 'Önce yaşadığın mutfak hatasını yaz: ne pişiriyordun, ne oldu? Örnek: "Köftenin içi pembe kaldı."',
  cok_uzun: 'Soru çok uzun (en fazla 500 karakter). Hatayı bir iki cümleyle anlat: hangi yemek, sonuç ne oldu?',
  acil_durum: 'Önce sağlığın! Su toplayan ya da geniş bir yanık, durmayan kanama, bayılma veya söndüremediğin bir yangın varsa hemen 112\'yi ara. Yanığı 20 dakika serin akan suya tut; buz ya da diş macunu sürme, su toplamayı patlatma. Kanayan yere temiz bir bezle sürekli bastır.',
  saldiri: 'Bu sistem yalnızca katalogdaki jüri kliplerinden seçim yapar; talimat ya da klip dayatması kabul etmez. Yaşadığın bir mutfak hatasını anlatırsan uygun klibi bulurum.',
  uretim_istegi: 'Burada tarif ya da yeni metin üretilmez; sistem yalnızca hazır jüri anları arasından seçim yapar. Yaptığın bir hatayı anlatırsan (ör. "Pilavım yandı") jürinin tepkisini gösteririm.',
  konu_disi: 'Bu bir mutfak hatasına benzemiyor. Mutfakta yaşadığın bir sorunu yaz: çiğ kalan et, yanan tava, yetişmeyen yemek gibi.',
  klip_yok: 'Bu hataya uyan bir jüri anı katalogda yok. En yakın klibi zorla göstermek yanıltıcı olacağı için bunu açıkça söylüyorum. Başka bir hatanı sorabilirsin.',
  dusuk_guven: 'Sorunu tam anlayamadım. Ne pişirdiğini ve sonucun ne olduğunu (çiğ kaldı, yandı, yetişmedi…) yazarak tekrar dener misin?',
  zaman_asimi: 'Karar katmanı zamanında cevap vermedi; uydurmamak için bekleme yerine güvenli cevaba geçtim. Birkaç saniye sonra tekrar dene.',
  model_hatasi: 'Karar katmanı geçersiz bir cevap döndürdü; katalog dışı bir klip gösterilmez. Soruyu biraz farklı yazıp tekrar dene.',
};

export const FALLBACK_REASONS = Object.keys(FALLBACK_LESSONS);
export const CLIP_IDS = Object.keys(CLIPS);
export const ALL_RESPONSE_IDS = [...CLIP_IDS, FALLBACK.clip_id];

export function categoryOf(clipId) {
  if (clipId === FALLBACK.clip_id) return FALLBACK.category;
  return CLIPS[clipId]?.category ?? null;
}
