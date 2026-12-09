(function () {
  var S = window.SITE;

  // Adres çubuğunda ".html" uzantısı görünmesin (/index.html → /, /galeri.html → /galeri).
  if (/\.html$/.test(location.pathname) && location.protocol !== "file:") {
    history.replaceState(null, "", location.pathname.replace(/index\.html$/, "").replace(/\.html$/, "") + location.search + location.hash);
  }

  var ICONS = {
    paw: '<svg viewBox="0 0 24 24"><path d="M12 13c-2.8 0-6 3.1-6 5.6 0 1.4 1 2.4 2.5 2.4 1.2 0 2.2-.6 3.5-.6s2.3.6 3.5.6c1.5 0 2.5-1 2.5-2.4 0-2.5-3.2-5.6-6-5.6zM6.3 11.6c1.2-.4 1.7-2 1.2-3.5S5.7 5.7 4.5 6.1s-1.7 2-1.2 3.5 1.8 2.4 3 2zM9.4 7.9c1.4 0 2.4-1.5 2.4-3.3S10.8 1.3 9.4 1.3 7 2.8 7 4.6s1 3.3 2.4 3.3zm5.2 0c1.4 0 2.4-1.5 2.4-3.3s-1-3.3-2.4-3.3-2.4 1.5-2.4 3.3 1 3.3 2.4 3.3zm5.9-1.8c-1.2-.4-2.5.5-3 2s0 3.1 1.2 3.5 2.5-.5 3-2 0-3.1-1.2-3.5z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.5 3.5 0 0 0-1.1 2.6 6 6 0 0 0 1.3 3.2 13.9 13.9 0 0 0 5.3 4.7c2 .8 2.7.9 3.7.8.6-.1 1.8-.8 2.1-1.5s.3-1.4.2-1.5-.3-.2-.6-.3zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.8 17.9L.2 24l6.3-1.6A11.8 11.8 0 0 0 24 12.2a11.7 11.7 0 0 0-3.6-8.6z"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16zm.5-13H11v6l5.2 3.2.8-1.3-4.5-2.7V7z"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path fill="#fbbc04" d="M12 17.3 18.2 21l-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7 2 9.3l5.4 4.7-1.6 7z"/></svg>',
    google: '<svg class="g-logo" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3A12 12 0 1 1 24 12c3 0 5.8 1.2 7.9 3l5.7-5.7A20 20 0 1 0 44 24c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8A12 12 0 0 1 24 12c3 0 5.8 1.2 7.9 3l5.7-5.7A20 20 0 0 0 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>',
  };
  window.ICONS = ICONS;

  var DAYS = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];

  function waLink(text) {
    var msg = text || "Merhaba, " + S.name + " ile iletişime geçmek istiyorum.";
    return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg);
  }
  var igLink = "https://www.instagram.com/" + S.instagram + "/";
  var mapsLink = S.googleMapsUrl || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(S.mapQuery) +
    (S.googlePlaceId ? "&query_place_id=" + S.googlePlaceId : ""));
  var reviewLink = S.googlePlaceId
    ? "https://search.google.com/local/writereview?placeid=" + S.googlePlaceId
    : mapsLink;

  // ---------- Header & footer ----------
  var page = document.body.getAttribute("data-page");
  var NAV = [
    ["./", "Ana Sayfa", "home"],
    ["hakkimizda", "Hakkımızda", "about"],
    ["hizmetler", "Hizmetler", "services"],
    ["galeri", "Galeri", "gallery"],
    ["iletisim", "İletişim", "contact"],
  ];

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<nav class="wrap nav" aria-label="Ana menü">' +
      '<a class="brand" href="./"><img class="brand-mark" src="assets/img/logo-mark.png" alt="" width="48" height="48">' +
      "<span>Mer-Vet<small>Veteriner Kliniği</small></span></a>" +
      '<ul class="nav-links" id="nav-links">' +
      NAV.map(function (n) {
        return '<li><a href="' + n[0] + '"' + (n[2] === page ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a></li>";
      }).join("") +
      "</ul>" +
      '<button class="menu-toggle" aria-label="Menüyü aç" aria-controls="nav-links" aria-expanded="false">' + ICONS.menu + "</button>" +
      "</nav>";
    var toggle = header.querySelector(".menu-toggle");
    var links = header.querySelector(".nav-links");
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="wrap"><div class="footer-grid">' +
      "<div><h3>" + S.name + "</h3><p>Dostlarınızın sağlığı için güler yüzlü, şeffaf ve hekimle birebir iletişime dayalı veteriner hizmeti.</p>" +
      '<div class="social"><a data-wa href="#" aria-label="WhatsApp">' + ICONS.wa + '</a><a data-ig href="#" aria-label="Instagram">' + ICONS.ig + "</a></div></div>" +
      "<div><h3>Sayfalar</h3><ul>" + NAV.map(function (n) { return '<li><a href="' + n[0] + '">' + n[1] + "</a></li>"; }).join("") + "</ul></div>" +
      "<div><h3>Çalışma Saatleri</h3><ul>" +
      "<li>Pazartesi: 09:00 – 19:00</li><li>Salıdan Cumartesiye: 09:00 – 21:00</li><li>Pazar: 09:30 – 21:00</li></ul>" +
      '<p style="margin-top:12px"><a data-maps href="#">' + S.address + "</a></p></div>" +
      "</div>" +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " " + S.name + ". Tüm hakları saklıdır.</span>" +
      '<span>Fiyatlarımız <a data-price href="#">Ankara Veteriner Hekimleri Odası</a> tarifesine uygundur.</span></div></div>';
  }

  if (!document.querySelector(".wa-float")) {
    var f = document.createElement("a");
    f.className = "wa-float";
    f.setAttribute("data-wa", "");
    f.setAttribute("aria-label", "WhatsApp ile yazın");
    f.innerHTML = ICONS.wa;
    document.body.appendChild(f);
  }

  // ---------- Links ----------
  function setExternal(el, href) {
    el.href = href;
    el.target = "_blank";
    el.rel = "noopener";
  }
  document.querySelectorAll("[data-wa]").forEach(function (el) { setExternal(el, waLink(el.getAttribute("data-wa"))); });
  document.querySelectorAll("[data-ig]").forEach(function (el) { setExternal(el, igLink); });
  document.querySelectorAll("[data-maps]").forEach(function (el) { setExternal(el, mapsLink); });
  document.querySelectorAll("[data-review]").forEach(function (el) { setExternal(el, reviewLink); });
  document.querySelectorAll("[data-price]").forEach(function (el) { setExternal(el, S.priceListUrl); });
  document.querySelectorAll("[data-tel]").forEach(function (el) { el.href = "tel:+" + S.phone; el.textContent = S.phoneDisplay; });
  document.querySelectorAll("[data-ig-handle]").forEach(function (el) { el.textContent = "@" + S.instagram; });
  document.querySelectorAll("[data-address]").forEach(function (el) { el.textContent = S.address; });
  document.querySelectorAll("[data-vet]").forEach(function (el) { el.textContent = S.vetName ? S.vetName : el.getAttribute("data-vet"); });
  document.querySelectorAll("[data-icon]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", ICONS[el.getAttribute("data-icon")] || ""); });

  // ---------- Opening hours ----------
  function istanbulNow() {
    var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Istanbul", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
    var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return { day: day, mins: parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10) };
  }
  function toMins(s) { var p = s.split(":"); return +p[0] * 60 + +p[1]; }
  var now = istanbulNow();

  document.querySelectorAll("[data-hours]").forEach(function (table) {
    var order = [1, 2, 3, 4, 5, 6, 0];
    table.innerHTML = order.map(function (d) {
      var h = S.hours[d];
      return '<tr class="' + (d === now.day ? "today" : "") + '"><td>' + DAYS[d] + "</td><td>" + (h ? h[0] + " – " + h[1] : "Kapalı") + "</td></tr>";
    }).join("");
  });

  document.querySelectorAll("[data-open-badge]").forEach(function (el) {
    var h = S.hours[now.day];
    var open = h && now.mins >= toMins(h[0]) && now.mins < toMins(h[1]);
    el.classList.add(open ? "is-open" : "is-closed");
    var text;
    if (open) {
      text = "Şu an açığız · Kapanış " + h[1];
    } else if (h && now.mins < toMins(h[0])) {
      text = "Şu an kapalı · Bugün açılış " + h[0];
    } else {
      var next = S.hours[(now.day + 1) % 7];
      text = "Şu an kapalı · Yarın açılış " + next[0];
    }
    el.innerHTML = '<span class="dot"></span>' + text;
  });

  // ---------- Hero: Google puanı rozeti ----------
  document.querySelectorAll("[data-hero-rating]").forEach(function (el) {
    if (!S.googleRating) return;
    el.innerHTML = ICONS.star + "<b>" + S.googleRating.toLocaleString("tr-TR", { minimumFractionDigits: 1 }) + "</b>" +
      "<span>Google" + (S.googleReviewCount ? " · " + S.googleReviewCount + " yorum" : "") + "</span>";
    el.hidden = false;
  });

  // ---------- Google rating ----------
  document.querySelectorAll("[data-rating]").forEach(function (el) {
    var left;
    if (S.googleRating) {
      var full = Math.round(S.googleRating);
      var stars = "";
      for (var i = 0; i < 5; i++) stars += i < full ? ICONS.star : ICONS.star.replace("#fbbc04", "#dfe5e4");
      left = ICONS.google + '<div><h3 style="margin:0 0 6px">Google yorumlarımız</h3>' +
        '<div class="rating-line"><span class="rating-score">' + S.googleRating.toLocaleString("tr-TR", { minimumFractionDigits: 1 }) + "</span>" +
        '<span class="stars">' + stars + '</span></div><div class="rating-meta">' + (S.googleReviewCount ? S.googleReviewCount + " Google yorumu" : "Google") + "</div></div>";
    } else {
      left = ICONS.google + '<div><h3 style="margin:0 0 4px">Google yorumlarımız</h3><div class="rating-meta">Deneyiminizi paylaşın, başka hayvan dostlarına yol gösterin.</div></div>';
    }
    el.innerHTML =
      '<div class="rating-left">' + left + "</div>" +
      '<div class="btn-row"><a class="btn btn-ghost" style="color:var(--teal-dark)" data-maps-x href="#">Yorumları Oku</a>' +
      '<a class="btn btn-primary" data-review-x href="#">' + ICONS.star.replace("#fbbc04", "#fff") + "Yorum Yap</a></div>" +
      ((S.googleReviews || []).length ? '<div class="review-list">' + S.googleReviews.map(function (r) {
        return '<figure class="review"><div class="stars">' + ICONS.star.repeat(5) + "</div>" +
          "<blockquote>“" + r.text + "”</blockquote><figcaption>" + r.name + " · Google yorumu</figcaption></figure>";
      }).join("") + "</div>" : "");
    setExternal(el.querySelector("[data-maps-x]"), mapsLink);
    setExternal(el.querySelector("[data-review-x]"), reviewLink);
  });

  // ---------- Map ----------
  document.querySelectorAll("[data-map]").forEach(function (el) {
    el.src = "https://www.google.com/maps?q=" + encodeURIComponent(S.mapQuery) + "&output=embed";
  });

  // ---------- Gallery ----------
  // ---------- Galeri: öne çıkanlar + kaydırmalı kutular ----------
  // Fotoğrafa basınca büyüt (lightbox): aynı kategorinin fotoğrafları arasında gezilebilir.
  var box, lbTrack, lbCat = null, lbLast = null, lbT;
  function lbInit() {
    box = document.createElement("div");
    box.className = "lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Fotoğraf görüntüleyici");
    box.innerHTML = '<button class="lb-close" aria-label="Kapat">&times;</button>' +
      '<button class="lb-nav lb-prev" aria-label="Önceki fotoğraf">&#8249;</button>' +
      '<div class="lb-track"></div>' +
      '<button class="lb-nav lb-next" aria-label="Sonraki fotoğraf">&#8250;</button>' +
      '<div class="lb-bar"><span class="lb-title"></span><span class="lb-count"></span></div>';
    document.body.appendChild(box);
    lbTrack = box.querySelector(".lb-track");
    box.querySelector(".lb-close").addEventListener("click", lbClose);
    box.querySelector(".lb-prev").addEventListener("click", function () { lbGo(-1); });
    box.querySelector(".lb-next").addEventListener("click", function () { lbGo(1); });
    box.addEventListener("click", function (e) { if (e.target.classList.contains("lb-slide")) lbClose(); });
    lbTrack.addEventListener("scroll", function () { clearTimeout(lbT); lbT = setTimeout(lbUpdate, 60); });
    document.addEventListener("keydown", function (e) {
      if (box.hidden) return;
      if (e.key === "Escape") lbClose();
      if (e.key === "ArrowRight") lbGo(1);
      if (e.key === "ArrowLeft") lbGo(-1);
    });
  }
  function lbIdx() { return Math.round(lbTrack.scrollLeft / lbTrack.clientWidth); }
  function lbUpdate() {
    var i = lbIdx(), n = lbCat.photos.length;
    box.querySelector(".lb-count").textContent = i + 1 + " / " + n;
    box.querySelector(".lb-prev").hidden = i === 0;
    box.querySelector(".lb-next").hidden = i === n - 1;
  }
  function lbGo(d) { lbTrack.scrollTo({ left: (lbIdx() + d) * lbTrack.clientWidth, behavior: "smooth" }); }
  function lbOpen(cat, i) {
    if (!box) lbInit();
    lbCat = cat; lbLast = document.activeElement;
    lbTrack.innerHTML = cat.photos.map(function (p) {
      return '<figure class="lb-slide"><img src="' + p.src + '" alt="' + p.alt + '"></figure>';
    }).join("");
    box.querySelector(".lb-title").textContent = cat.caption;
    box.hidden = false;
    document.documentElement.classList.add("lb-open");
    lbTrack.scrollLeft = i * lbTrack.clientWidth;
    lbUpdate();
    box.querySelector(".lb-close").focus();
  }
  function lbClose() {
    box.hidden = true;
    document.documentElement.classList.remove("lb-open");
    if (lbLast) lbLast.focus();
  }

  var gal = document.querySelector("[data-gallery]");
  var cats = S.galleryCategories || [];
  if (gal && cats.length) {
    var hl = document.querySelector("[data-gallery-highlights]");
    if (hl) {
      hl.innerHTML = cats.map(function (c) {
        return '<a class="hl-item" href="#' + c.id + '"><span class="hl-ring"><img src="' + c.cover + '" alt="" style="object-position:' + (c.coverPos || "center") + '"></span><span class="hl-name">' + c.title + "</span></a>";
      }).join("");
    }
    gal.innerHTML = cats.map(function (c) {
      var n = c.photos.length;
      return '<article class="post" id="' + c.id + '">' +
        '<header class="post-head"><span class="post-avatar">' + ICONS.paw + '</span><div><b>mervetveteriner</b><small>' + c.title + "</small></div></header>" +
        '<div class="post-media">' +
          '<div class="post-track" tabindex="0" aria-label="' + c.caption + ' fotoğrafları, kaydırın">' +
            c.photos.map(function (p, i) {
              return '<figure class="post-slide"><img src="' + p.src + '" alt="' + p.alt + '"' + (i ? ' loading="lazy"' : "") + ' style="object-position:' + (p.pos || "center") + '"></figure>';
            }).join("") +
          "</div>" +
          (n > 1 ? '<span class="post-count">1/' + n + "</span>" +
            '<button class="post-nav prev" aria-label="Önceki fotoğraf" hidden>&#8249;</button><button class="post-nav next" aria-label="Sonraki fotoğraf">&#8250;</button>' : "") +
        "</div>" +
        (n > 1 ? '<div class="post-dots">' + c.photos.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : "") +
        '<p class="post-caption"><b>mervetveteriner</b> ' + c.caption + "</p>" +
        "</article>";
    }).join("");

    gal.querySelectorAll(".post").forEach(function (post) {
      var track = post.querySelector(".post-track");
      var n = track.children.length;
      if (n < 2) return;
      var dots = post.querySelectorAll(".post-dots i");
      var count = post.querySelector(".post-count");
      var prev = post.querySelector(".prev"), next = post.querySelector(".next");
      function idx() { return Math.round(track.scrollLeft / track.clientWidth); }
      function update() {
        var i = idx();
        dots.forEach(function (d, k) { d.classList.toggle("on", k === i); });
        count.textContent = i + 1 + "/" + n;
        prev.hidden = i === 0; next.hidden = i === n - 1;
      }
      function go(d) { track.scrollTo({ left: (idx() + d) * track.clientWidth, behavior: "smooth" }); }
      prev.addEventListener("click", function () { go(-1); });
      next.addEventListener("click", function () { go(1); });
      track.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      });
      var t; track.addEventListener("scroll", function () { clearTimeout(t); t = setTimeout(update, 60); });
    });

    gal.querySelectorAll(".post").forEach(function (post, ci) {
      post.querySelectorAll(".post-slide img").forEach(function (img, i) {
        img.setAttribute("role", "button");
        img.setAttribute("tabindex", "0");
        img.addEventListener("click", function () { lbOpen(cats[ci], i); });
        img.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lbOpen(cats[ci], i); } });
      });
    });

    document.querySelectorAll(".hl-item").forEach(function (a) {
      a.addEventListener("click", function () {
        var el = document.getElementById(a.getAttribute("href").slice(1));
        if (!el) return;
        el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
      });
    });
  }

  // ---------- Sizin için ufak bilgiler (kaydırmalı kartlar) ----------
  var tipsEl = document.querySelector("[data-tips]");
  if (tipsEl && S.tips && S.tips.length) {
    var tipCat = { caption: "Sizin için ufak bilgiler", photos: S.tips };
    tipsEl.innerHTML = '<button class="tips-nav tips-prev" aria-label="Önceki kartlar">&#8249;</button>' +
      '<div class="tips-track">' + S.tips.map(function (t, i) {
        var thumb = t.src.replace("/bilgi/", "/bilgi/kucuk/");
        return '<button class="tip-card" data-i="' + i + '" aria-label="' + t.alt + ' (büyüt)"><img src="' + thumb + '" alt="' + t.alt + '" decoding="async" draggable="false"></button>';
      }).join("") + '</div>' +
      '<button class="tips-nav tips-next" aria-label="Sonraki kartlar">&#8250;</button>';
    var tTrack = tipsEl.querySelector(".tips-track");
    var tCards = tTrack.querySelectorAll(".tip-card");
    // Bir kart + boşluk genişliği; oklar her seferinde ekrandaki kart sayısı kadar kaydırır.
    function tipStep() { return tCards.length > 1 ? tCards[1].offsetLeft - tCards[0].offsetLeft : tTrack.clientWidth; }
    function tipMax() { return tTrack.scrollWidth - tTrack.clientWidth; }
    function tipsUpdate() {
      tipsEl.querySelector(".tips-prev").hidden = tTrack.scrollLeft < 8;
    }
    function tipsGo(d) {
      var step = tipStep(), per = Math.max(1, Math.round(tTrack.clientWidth / step));
      var idx = Math.round(tTrack.scrollLeft / step);
      var atEnd = tTrack.scrollLeft >= tipMax() - 8;
      // Sondayken ileri ok başa döner.
      var target = d > 0 && atEnd ? 0 : Math.min(Math.max(0, (idx + d * per) * step), tipMax());
      tTrack.scrollTo({ left: target, behavior: "smooth" });
    }
    tipsEl.querySelector(".tips-prev").addEventListener("click", function () { tipsGo(-1); });
    tipsEl.querySelector(".tips-next").addEventListener("click", function () { tipsGo(1); });
    var tt; tTrack.addEventListener("scroll", function () { clearTimeout(tt); tt = setTimeout(tipsUpdate, 60); }, { passive: true });
    window.addEventListener("resize", tipsUpdate);
    tipsUpdate();

    // Fareyle sürükleyerek kaydırma (dokunmatik ekran zaten kendi kaydırır).
    var drag = null, moved = false;
    tTrack.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      drag = { x: e.clientX, left: tTrack.scrollLeft }; moved = false;
    });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) > 5) { moved = true; tTrack.classList.add("dragging"); }
      if (moved) tTrack.scrollLeft = drag.left - dx;
    });
    window.addEventListener("pointerup", function () {
      if (!drag) return;
      drag = null;
      if (moved) {
        tTrack.classList.remove("dragging");
        var step = tipStep();
        tTrack.scrollTo({ left: Math.min(Math.round(tTrack.scrollLeft / step) * step, tipMax()), behavior: "smooth" });
      }
    });

    tCards.forEach(function (c) {
      c.addEventListener("click", function (e) {
        if (moved) { e.preventDefault(); moved = false; return; }
        lbOpen(tipCat, +c.getAttribute("data-i"));
      });
    });
  }

  // Süreç kartları: kapak + arkasındaki fotoğraf, kaydırmalı
  document.querySelectorAll("[data-pc]").forEach(function (box) {
    var track = box.querySelector(".pc-track"), n = track.children.length;
    if (n < 2) return;
    var prev = document.createElement("button"), next = document.createElement("button"), dots = document.createElement("div");
    prev.className = "pc-btn prev"; prev.setAttribute("aria-label", "Önceki fotoğraf"); prev.innerHTML = "&#8249;";
    next.className = "pc-btn next"; next.setAttribute("aria-label", "Sonraki fotoğraf"); next.innerHTML = "&#8250;";
    dots.className = "pc-dots";
    for (var k = 0; k < n; k++) dots.appendChild(document.createElement("i"));
    box.append(prev, next, dots);
    function idx() { return Math.round(track.scrollLeft / track.clientWidth); }
    function upd() { var i = idx(); prev.hidden = i === 0; next.hidden = i === n - 1;
      [].forEach.call(dots.children, function (d, j) { d.classList.toggle("on", j === i); }); }
    function go(d) { track.scrollTo({ left: (idx() + d) * track.clientWidth, behavior: "smooth" }); }
    prev.onclick = function () { go(-1); }; next.onclick = function () { go(1); };
    track.addEventListener("scroll", upd, { passive: true }); upd();
  });
})();
