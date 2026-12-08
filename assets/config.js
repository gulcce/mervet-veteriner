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
  // Google puanı ve yorum sayısı. Boş bırakılırsa puan kutusu gösterilmez.
  googleRating: null,      // ör. 4.9
  googleReviewCount: null, // ör. 128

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
  gallery: [
    { src: "assets/img/klinik-on-cephe.jpg", alt: "Mer-Vet Veteriner Kliniği ön cephesi ve ekibimiz", pos: "center 62%" },
    { src: "assets/img/hekim-ve-hasta.jpg", alt: "Veteriner hekimimiz muayene sırasında", pos: "center" },
    { src: "assets/img/sari-kedi.jpg", alt: "Kliniğimizin sevimli misafiri", pos: "center 10%" },
    { src: "assets/img/kara-kopek.jpg", alt: "Mutlu dostlarımızdan biri", pos: "center" },
    { src: "assets/img/kardes-kediler.jpg", alt: "Kardeş kedilerimiz", pos: "center" },
    { src: "assets/img/yorkshire.jpg", alt: "Kontrole gelen minik dostumuz", pos: "center 88%" },
  ],
};
