/*
 * Mer-Vet Veteriner Kliniği – site ayarları
 * Telefon, Instagram, Google gibi bilgiler sadece buradan değiştirilir;
 * tüm sayfalar bu dosyayı okur.
 */
window.SITE = {
  name: "Mer-Vet Veteriner Kliniği",

  // Veteriner hekimin adı. Boş bırakılırsa "Veteriner hekimimiz" yazılır.
  vetName: "Veteriner Hekim İlhan Onur Ünübol",

  // WhatsApp numarası: ülke kodu ile, boşluksuz (ör. "905321234567")
  whatsapp: "905528400130",
  // Telefon: arama linki için ülke kodlu hâli ve ekranda görünecek hâli
  phone: "905528400130",
  phoneDisplay: "0552 840 01 30",

  // Instagram kullanıcı adı (@ olmadan)
  instagram: "mervetveteriner",

  address: "Yücetepe Mah. İlk Sok. No: 30/A, 06570 Çankaya / Ankara",
  // Harita ve yol tarifi için arama metni
  mapQuery: "MerVet Veteriner Kliniği, İlk Sokak No:30/A, Çankaya, Ankara",

  // Google yorumları
  // placeId: Google Haritalar'daki işletme kimliği (ChIJ... ile başlar).
  // Doluysa "Yorum Yap" butonu doğrudan yorum penceresini açar.
  googlePlaceId: "",
  // İşletmenin Google Haritalar sayfası (yorumları oku / yorum yap buraya gider)
  googleMapsUrl: "https://www.google.com/maps?cid=7409612077206660449",
  // Google puanı ve yorum sayısı (Google Haritalar, 8 Aralık 2026). Boş bırakılırsa puan gösterilmez.
  googleRating: 4.9,
  googleReviewCount: 266,
  // Puan kutusunun altında gösterilen yorumlar (Google'daki yorumlardan kısaltılmış alıntılar)
  googleReviews: [
    { name: "Özgün A.", text: "Kedimiz Eylül'ün kısırlaştırılması, aşı takibi ve kilo kontrolü İlhan hocamız tarafından yapılıyor. Kesinlikle gönül rahatlığıyla dostlarımızı götürebileceğimiz bir klinik." },
    { name: "Elif K.", text: "Daha önce birden fazla yere gittik ama iletişim ve şeffaflık konusunda İlhan hocamda içimiz çok rahat etti." },
    { name: "Burak K.", text: "Can dostlarımızı emanet edebileceğimiz, onlara gerçekten sevgiyle yaklaşan bir ekip bulmak çok kıymetli." },
  ],

  // Ankara Veteriner Hekimleri Odası asgari ücret tarifeleri sayfası
  priceListUrl: "https://www.avho.org.tr/asgari-ucret-tarifeleri/",

  // Çalışma saatleri (0 = Pazar … 6 = Cumartesi)
  hours: {
    0: ["09:30", "21:00"],
    1: ["09:00", "19:00"],
    2: ["09:00", "21:00"],
    3: ["09:00", "21:00"],
    4: ["09:00", "21:00"],
    5: ["09:00", "21:00"],
    6: ["09:00", "21:00"],
  },

  // Galeri fotoğrafları: assets/img klasörüne koyup buraya ekleyin.
  // ör. { src: "assets/img/muayene-odasi.jpg", alt: "Muayene odamız" }
  // Galeri: Instagram'daki öne çıkanlar gibi kategoriler; her kategori kaydırmalı bir kutu.
  // cover = yuvarlak simgede görünen fotoğraf, pos = kırpma odağı (object-position).
  galleryCategories: [
    { id: "klinigimiz", title: "Kliniğimiz", caption: "Kliniğimiz ve ekibimiz", cover: "assets/img/klinik-on-cephe.jpg", coverPos: "center 70%", photos: [
      { src: "assets/img/klinik-on-cephe.jpg", alt: "Mer-Vet Veteriner Kliniği ön cephesi ve ekibimiz", pos: "center 62%" },
      { src: "assets/img/hekim-ve-hasta.jpg", alt: "Veteriner hekimimiz muayene sırasında", pos: "center" },
      { src: "assets/img/galeri/hekim-husky.jpg", alt: "Veteriner hekimimiz bir husky yavrusuyla", pos: "center 40%" },
      { src: "assets/img/galeri/hekim-labrador.jpg", alt: "Veteriner hekimimiz bir labradorla", pos: "center 45%" },
      { src: "assets/img/galeri/hekim-beyaz-kopek.jpg", alt: "Veteriner hekimimiz minik bir dostumuzla", pos: "center" },
    ] },
    { id: "kedi-mezunlar", title: "Mezun 🐱", caption: "Kedi mezunlarımız", cover: "assets/img/sari-kedi.jpg", coverPos: "center 15%", photos: [
      { src: "assets/img/sari-kedi.jpg", alt: "Sarı kedi dostumuz", pos: "center 20%" },
      { src: "assets/img/galeri/tekir-kedi.jpg", alt: "Tekir kedi dostumuz", pos: "center 35%" },
      { src: "assets/img/kardes-kediler.jpg", alt: "Kardeş kediler", pos: "center" },
      { src: "assets/img/galeri/beyaz-kedi.jpg", alt: "Beyaz kedi dostumuz", pos: "center" },
      { src: "assets/img/galeri/iki-kedi.jpg", alt: "Taşıma çantasında iki kedi", pos: "center" },
      { src: "assets/img/galeri/kedi-tasima.jpg", alt: "Taşıma çantasında dinlenen kedi", pos: "center 60%" },
      { src: "assets/img/galeri/yavru-kediler.jpg", alt: "Yavru kedi dostlarımız", pos: "center" },
    ] },
    { id: "kopek-mezunlar", title: "Mezun 🐶", caption: "Köpek mezunlarımız", cover: "assets/img/kara-kopek.jpg", coverPos: "45% 35%", photos: [
      { src: "assets/img/kara-kopek.jpg", alt: "Çimenlerde dinlenen köpek dostumuz", pos: "center 60%" },
      { src: "assets/img/galeri/beyaz-kopek.jpg", alt: "Gülümseyen beyaz köpek dostumuz", pos: "center 40%" },
      { src: "assets/img/yorkshire.jpg", alt: "Kontrole gelen yorkshire dostumuz", pos: "center 88%" },
      { src: "assets/img/galeri/cocker.jpg", alt: "Cocker spaniel dostumuz", pos: "center 30%" },
      { src: "assets/img/galeri/chow-chow.jpg", alt: "Chow chow dostumuz", pos: "75% center" },
      { src: "assets/img/galeri/beyaz-kopek-portre.jpg", alt: "Beyaz köpek dostumuzun portresi", pos: "center 30%" },
    ] },
    { id: "pet-kuafor", title: "Pet Kuaför", caption: "Pet kuaför: bakım ve tıraş", cover: "assets/img/galeri/kedi-tiras.jpg", coverPos: "center 25%", photos: [
      { src: "assets/img/galeri/kedi-tiras.jpg", alt: "Tıraş sonrası beyaz kedi dostumuz", pos: "center 30%" },
      { src: "assets/img/galeri/pomeranian-bakim.jpg", alt: "Bakımı yapılan pomeranian dostumuz", pos: "center" },
      { src: "assets/img/galeri/cocker-bakim.jpg", alt: "Bakım sonrası cocker spaniel dostumuz", pos: "center 40%" },
    ] },
    { id: "goz", title: "Göz Tedavileri", caption: "Göz tedavilerimiz", cover: "assets/img/galeri/goz-1-1.jpg", coverPos: "center", photos: [
      { src: "assets/img/galeri/goz-1-1.jpg", alt: "Göz tedavisi öncesi ve sonrası yavru kedi", pos: "center" },
    ] },
    { id: "cilt", title: "Cilt Tedavileri", caption: "Cilt tedavilerimiz", cover: "assets/img/galeri/cilt-1-1.jpg", coverPos: "center", photos: [
      { src: "assets/img/galeri/cilt-1-1.jpg", alt: "Cilt tedavisi öncesi ve sonrası", pos: "center" },
      { src: "assets/img/galeri/cilt-2-1.jpg", alt: "Cilt tedavisi öncesi ve sonrası", pos: "center" },
      { src: "assets/img/galeri/cilt-3-1.jpg", alt: "Cilt tedavisi öncesi ve sonrası", pos: "center" },
      { src: "assets/img/galeri/cilt-4-1.jpg", alt: "Cilt tedavisi süreci", pos: "center" },
    ] },
    { id: "yara", title: "Yara Tedavileri", caption: "Yara tedavilerimiz", cover: "assets/img/galeri/yara-1-1.jpg", coverPos: "center", photos: [
      { src: "assets/img/galeri/yara-1-1.jpg", alt: "Yara tedavisi öncesi ve sonrası", pos: "center" },
      { src: "assets/img/galeri/yara-2-2.jpg", alt: "Yara tedavisi: ilk gün", pos: "center" },
      { src: "assets/img/galeri/yara-2-3.jpg", alt: "Yara tedavisi: iyileşme süreci", pos: "center" },
      { src: "assets/img/galeri/yara-2-4.jpg", alt: "Yara tedavisi: iyileşme süreci", pos: "center" },
    ] },
    { id: "operasyonlar", title: "Operasyonlar", caption: "Operasyonlarımız", cover: "assets/img/galeri/op-1-1.jpg", coverPos: "center", photos: [
      { src: "assets/img/galeri/op-1-1.jpg", alt: "Operasyon öncesi görüntüleme ve hastamız", pos: "center" },
      { src: "assets/img/galeri/op-2-1.jpg", alt: "Operasyon sonrası hastamız", pos: "center" },
      { src: "assets/img/galeri/op-2-2.jpg", alt: "Operasyon", pos: "center" },
      { src: "assets/img/galeri/op-2-3.jpg", alt: "Kalp ultrasonu (ekokardiyografi) görüntüleri", pos: "center" },
      { src: "assets/img/galeri/op-2-4.jpg", alt: "Operasyon sonrası iyileşen hastamız", pos: "center" },
      { src: "assets/img/galeri/op-3-1.jpg", alt: "Kısırlaştırma sonrası kardeş kediler", pos: "center" },
      { src: "assets/img/galeri/op-3-2.jpg", alt: "Kısırlaştırma operasyonu", pos: "center" },
      { src: "assets/img/galeri/op-3-3.jpg", alt: "Yoğun bakım ünitesinde dinlenen hastalarımız", pos: "center" },
      { src: "assets/img/galeri/op-3-4.jpg", alt: "Yoğun bakım ünitesinde dinlenen hastalarımız", pos: "center" },
    ] },
    { id: "dis", title: "Diş Tedavileri", caption: "Diş tedavilerimiz", cover: "assets/img/galeri/dis-1-1.jpg", coverPos: "center", photos: [
      { src: "assets/img/galeri/dis-1-1.jpg", alt: "Diş tedavisi öncesi ve sonrası", pos: "center" },
    ] },
  ],
  // Ana sayfadaki "Sizin için ufak bilgiler" kartları (assets/img/bilgi/)
  tips: [
    { src: "assets/img/bilgi/kum-kabi.jpg", alt: "Kediniz kum kabında zorlanıyor mu?" },
    { src: "assets/img/bilgi/kisirlastirma-zamani.jpg", alt: "Kısırlaştırma için en uygun zaman nedir?" },
    { src: "assets/img/bilgi/asi-takvimi.jpg", alt: "Yavrularda aşı takvimi ne zaman başlar?" },
    { src: "assets/img/bilgi/agiz-dis-sagligi.jpg", alt: "Ağız ve diş sağlığı neden önemlidir?" },
    { src: "assets/img/bilgi/anestezi-aclik.jpg", alt: "Anestezi öncesi neden açlık süresi istenir?" },
    { src: "assets/img/bilgi/kulak-hematomu.jpg", alt: "Köpeğinizin kulağında şişlik mi oluştu?" },
    { src: "assets/img/bilgi/kisirlastirma-beslenme.jpg", alt: "Kısırlaştırma sonrası beslenme nasıl değişmeli?" },
    { src: "assets/img/bilgi/mama-degisimi.jpg", alt: "Mama değiştirirken nelere dikkat edilmeli?" },
    { src: "assets/img/bilgi/acil-durumlar.jpg", alt: "Hangi durumlarda vakit kaybetmeden gelmelisiniz?" },
    { src: "assets/img/bilgi/zehirli-bitkiler.jpg", alt: "Hangi ev bitkileri zehirlidir?" },
    { src: "assets/img/bilgi/candida.jpg", alt: "Candida mantarı idrar yolunu nasıl etkiler?" },
    { src: "assets/img/bilgi/yasli-dostlar.jpg", alt: "Yaşlı dostlarda kontroller ne sıklıkla yapılmalı?" },
    { src: "assets/img/bilgi/dis-eti.jpg", alt: "Köpeğinizin ağzında kötü koku var mı?" },
    { src: "assets/img/bilgi/parazit.jpg", alt: "İç-dış parazit uygulamaları neden düzenli yapılmalı?" },
    { src: "assets/img/bilgi/kiraz-goz.jpg", alt: "Kedinizin gözünde pembe bir şişlik mi var?" },
  ],
};
