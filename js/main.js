// =====================================================================
// FILE LOGIKA UTAMA CANTEENQ (js/main.js)
// =====================================================================
// File ini mengatur seluruh fitur interaktif di 6 halaman CanteenQ:
//   1. initNavbar()       -> Menu hamburger (HP) & dropdown Panduan Kantin
//   2. initVideoSlots()   -> Pemutar video (lokal/YouTube) + smart autoplay
//   3. attachSwipe()      -> Geser (swipe) foto karusel di layar sentuh HP
//   4. initHomeCarousel() -> Karusel 12 stan di halaman Home (index.html)
//   5. initMenuStanPage() -> Detail stan, kartu menu, & pencarian lintas stan
//   6. initContactForms() -> Validasi per-kolom form Kontak & Bantuan
// =====================================================================

// Jalankan semua fungsi inisialisasi setelah struktur HTML selesai dimuat
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initVideoSlots();
  initHomeCarousel();
  initMenuStanPage();
  initContactForms();
});

/* =====================================================================
   1. NAVBAR MOBILE & DROPDOWN PANDUAN KANTIN
   ===================================================================== */
function initNavbar() {
  const toggleBtn = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const dropdown = document.getElementById("panduanDropdown");
  const dropdownBtn = document.getElementById("panduanBtn");

  // Tombol menu hamburger untuk layar HP (<= 820px)
  if (toggleBtn && navLinks) {
    toggleBtn.setAttribute("aria-expanded", "false");

    toggleBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.textContent = isOpen ? "\u2715" : "\u2630";
    });

    // Tutup menu otomatis saat pengguna mengklik salah satu tautan
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.textContent = "\u2630";
      });
    });
  }

  // Dropdown "Panduan Kantin" (Transaksi & Ulasan)
  if (dropdown && dropdownBtn) {
    dropdownBtn.setAttribute("aria-expanded", "false");

    dropdownBtn.addEventListener("click", (event) => {
      event.preventDefault();
      const isOpen = dropdown.classList.toggle("open");
      dropdownBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Tutup dropdown jika pengguna mengklik area luar dropdown
    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
        dropdownBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
}

/* =====================================================================
   2. PEMUTAR VIDEO & SMART AUTOPLAY (Mendukung WebM/MP4 Lokal & YouTube)
   ===================================================================== */

// Ambil ID video (11 karakter) jika alamat yang diisi adalah tautan YouTube
function extractYouTubeId(url) {
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

function initVideoSlots() {
  const slots = document.querySelectorAll("[data-video-slot]");
  if (!slots.length || typeof VIDEO_CONFIG === "undefined") return;

  slots.forEach((slot) => {
    const slotKey = slot.getAttribute("data-video-slot");
    const config = VIDEO_CONFIG[slotKey];
    if (!config || !config.src || !config.src.trim()) return;

    const src = config.src.trim();
    const fallbackHtml = slot.innerHTML; // Simpan tampilan cadangan jika video gagal dimuat
    const youtubeId = extractYouTubeId(src);

    // Opsi A: Jika sumber berupa link YouTube, tampilkan iframe embed
    if (youtubeId) {
      slot.innerHTML = `
        <div class="video-player-wrap">
          <iframe
            class="video-embed-frame"
            src="https://www.youtube.com/embed/${youtubeId}?rel=0"
            title="${config.title || "Video CanteenQ"}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `;
      return;
    }

    // Opsi B: Jika sumber berupa file video lokal (.webm / .mp4)
    const wrap = document.createElement("div");
    wrap.className = "video-player-wrap";

    const video = document.createElement("video");
    video.className = "video-player-el";
    video.controls = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.preload = "none"; // Jangan unduh video sebelum terlihat agar halaman cepat terbuka
    if (config.poster) video.poster = config.poster;
    video.setAttribute("aria-label", config.title || "Video CanteenQ");

    // Browser modern mewajibkan "muted" agar video boleh autoplay otomatis
    const shouldAutoplay = Boolean(config.autoplay);
    if (shouldAutoplay) {
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
      video.loop = true;
      video.setAttribute("loop", "");
    }

    let sourceAttached = false;    // Penanda agar tag <source> hanya dipasang sekali
    let userPaused = false;        // True jika pengguna sengaja menekan tombol Pause
    let programmaticPause = false; // True jika video dijeda otomatis saat keluar layar

    // Pasang file video hanya saat dibutuhkan (lazy load)
    function attachSource() {
      if (sourceAttached) return;
      sourceAttached = true;

      const source = document.createElement("source");
      source.src = src;
      source.type = src.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";

      // Jika file video tidak ditemukan, kembalikan banner cadangan
      source.addEventListener("error", () => {
        slot.innerHTML = fallbackHtml;
      });

      video.appendChild(source);
      video.load();
    }

    // Putar video otomatis selama pengguna belum menekan Pause
    function tryAutoplay() {
      if (!shouldAutoplay || userPaused) return;
      attachSource();

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Jika browser tetap memblokir autoplay, pengguna bisa play lewat tombol kontrol
        });
      }
    }

    // Catat apakah jeda dilakukan manual oleh pengguna atau otomatis oleh sistem
    video.addEventListener("pause", () => {
      if (programmaticPause) {
        programmaticPause = false;
        return;
      }
      if (!video.ended) {
        userPaused = true;
      }
    });

    // Jika pengguna menekan Play lagi, hapus status jeda manual
    video.addEventListener("play", () => {
      userPaused = false;
    });

    wrap.appendChild(video);
    slot.innerHTML = "";
    slot.appendChild(wrap);

    // Pantau apakah kotak video sedang terlihat di layar pengguna
    function startObserver() {
      if (!("IntersectionObserver" in window)) {
        attachSource();
        tryAutoplay();
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              attachSource();
              if (shouldAutoplay && !userPaused) {
                tryAutoplay();
              }
            } else if (!video.paused) {
              // Hemat baterai/CPU: jeda sementara saat video tidak terlihat di layar
              programmaticPause = true;
              video.pause();
            }
          });
        },
        { rootMargin: "120px 0px", threshold: 0.2 }
      );

      observer.observe(wrap);
    }

    // Tunggu halaman utama (Hero) selesai dimuat dulu baru mulai memantau video
    if (document.readyState === "complete") {
      startObserver();
    } else {
      window.addEventListener("load", startObserver, { once: true });
    }
  });
}

/* =====================================================================
   3. HELPER GESER LAYAR SENTUH (SWIPE MOBILE UNTUK KARUSEL)
   ===================================================================== */
function attachSwipe(element, onSwipeLeft, onSwipeRight) {
  if (!element) return;

  let startX = 0;
  let startY = 0;

  element.addEventListener(
    "touchstart",
    (event) => {
      startX = event.changedTouches[0].clientX;
      startY = event.changedTouches[0].clientY;
    },
    { passive: true }
  );

  element.addEventListener(
    "touchend",
    (event) => {
      const diffX = event.changedTouches[0].clientX - startX;
      const diffY = event.changedTouches[0].clientY - startY;

      // Hanya dianggap swipe jika geseran horizontal > 45px dan lebih besar dari vertikal
      if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY)) {
        if (diffX < 0) onSwipeLeft();
        else onSwipeRight();
      }
    },
    { passive: true }
  );
}

/* =====================================================================
   4. KARUSEL 12 STAN DI HALAMAN HOME (index.html)
   ===================================================================== */
function initHomeCarousel() {
  const photoImg = document.getElementById("homeCarouselImg");
  if (!photoImg || typeof STALLS === "undefined") return;

  const slideLink = document.getElementById("homeCarouselLink");
  const badgeEl = document.getElementById("homeCarouselBadge");
  const prevBtn = document.getElementById("homeCarouselPrev");
  const nextBtn = document.getElementById("homeCarouselNext");
  const dotsWrap = document.getElementById("homeCarouselDots");
  const stallCtaEl = document.getElementById("homeStallCta");
  const stageBox = photoImg.closest(".stall-photo-box");

  let currentIndex = 0;
  const AUTO_SLIDE_MS = 4500; // Berganti stan otomatis setiap 4,5 detik

  // Buat 12 tombol titik indikator sesuai jumlah stan di STALLS
  dotsWrap.innerHTML = "";
  STALLS.forEach((stall, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Pilih ${stall.name}`);
    dot.addEventListener("click", () => {
      currentIndex = index;
      renderSlide();
      resetTimer();
    });
    dotsWrap.appendChild(dot);
  });

  // Perbarui foto, badge nama stan, tautan detail, dan titik indikator aktif
  function renderSlide() {
    const stall = STALLS[currentIndex];
    const targetHref = `menu-stan.html?stan=${stall.slug}`;

    photoImg.src = stall.photo;
    photoImg.alt = `Foto ${stall.name}`;
    photoImg.style.objectPosition = stall.photoPosition || "50% 50%";
    badgeEl.textContent = stall.name;
    slideLink.href = targetHref;
    if (stallCtaEl) stallCtaEl.href = targetHref;

    dotsWrap.querySelectorAll(".carousel-dot").forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  function goPrev() {
    currentIndex = (currentIndex - 1 + STALLS.length) % STALLS.length;
    renderSlide();
    resetTimer();
  }

  function goNext() {
    currentIndex = (currentIndex + 1) % STALLS.length;
    renderSlide();
    resetTimer();
  }

  prevBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    goPrev();
  });

  nextBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    goNext();
  });

  attachSwipe(stageBox, goNext, goPrev);

  // Timer otomatis untuk berpindah slide setiap 4,5 detik
  let autoSlideTimer = setInterval(() => {
    currentIndex = (currentIndex + 1) % STALLS.length;
    renderSlide();
  }, AUTO_SLIDE_MS);

  function resetTimer() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(() => {
      currentIndex = (currentIndex + 1) % STALLS.length;
      renderSlide();
    }, AUTO_SLIDE_MS);
  }

  renderSlide();
}

/* =====================================================================
   5. HALAMAN MENU & STAN (menu-stan.html)
   ===================================================================== */

// Kamus deskripsi singkat otomatis berdasarkan kata kunci nama menu
const MENU_DESC_RULES = [
  { keywords: ["lalapan"], desc: "Nasi hangat, lauk goreng gurih, lalapan segar & sambal." },
  { keywords: ["soto"], desc: "Kuah soto hangat kaya rempah disajikan dengan nasi." },
  { keywords: ["rawon"], desc: "Kuah kluwek gurih khas Jawa Timur dengan potongan daging." },
  { keywords: ["bakso"], desc: "Bakso daging kenyal dengan kuah kaldu gurih hangat." },
  { keywords: ["cui mie", "mie ayam", "bakmie"], desc: "Mie lembut dengan topping ayam gurih dan pelengkap." },
  { keywords: ["mie instan"], desc: "Mie instan hangat dimasak sesuai selera, cocok untuk jeda kuliah." },
  { keywords: ["nasi goreng"], desc: "Nasi goreng bumbu gurih dimasak segar saat dipesan." },
  { keywords: ["bihun"], desc: "Bihun goreng lembut dengan bumbu gurih dan sayuran." },
  { keywords: ["nasi kuning"], desc: "Nasi kuning harum rempah lengkap dengan lauk pilihan." },
  { keywords: ["nasi uduk"], desc: "Nasi uduk gurih santan dengan lauk ayam suwir & kering tempe." },
  { keywords: ["nasi daun jeruk"], desc: "Nasi wangi daun jeruk dipadukan ayam krispi renyah." },
  { keywords: ["nasi rames"], desc: "Nasi rames rumahan lengkap dengan lauk dan sambal." },
  { keywords: ["nasi kotak"], desc: "Paket nasi kotak praktis dengan lauk lengkap untuk makan siang." },
  { keywords: ["nasi sterofoam"], desc: "Porsi praktis siap bawa dengan lauk pilihan." },
  { keywords: ["pecel"], desc: "Sayuran rebus segar disiram bumbu kacang gurih pedas." },
  { keywords: ["lodeh", "sayur"], desc: "Masakan sayur rumahan hangat dengan lauk pilihan." },
  { keywords: ["kare"], desc: "Kuah kare ayam gurih berbumbu rempah hangat." },
  { keywords: ["empal"], desc: "Empal daging empuk bumbu manis gurih khas rumahan." },
  { keywords: ["ayam geprek", "ayam kremes", "ayam pandan", "ayam pedas"], desc: "Ayam goreng berbumbu gurih disajikan dengan nasi hangat." },
  { keywords: ["tahu tek"], desc: "Tahu goreng, lontong/nasi, tauge & siraman bumbu petis." },
  { keywords: ["tahu gejrot"], desc: "Tahu goreng renyah disiram kuah bawang pedas manis." },
  { keywords: ["tahu kocek", "tahu walik", "tahu kress"], desc: "Camilan tahu goreng renyah gurih disajikan hangat." },
  { keywords: ["sosis"], desc: "Aneka sosis & bakaran gurih dengan saus pilihan." },
  { keywords: ["corndog"], desc: "Corndog renyah dengan isian keju mozzarella lumer." },
  { keywords: ["chikuro"], desc: "Camilan gurih renyah cocok untuk teman santai." },
  { keywords: ["sempol", "cilok", "cilor", "maklor", "pentol"], desc: "Jajanan kampus gurih hangat dengan pilihan bumbu & saus." },
  { keywords: ["tela"], desc: "Singkong goreng renyah dengan taburan aneka rasa." },
  { keywords: ["piscok"], desc: "Pisang cokelat lumer dibalut kulit renyah manis." },
  { keywords: ["gado"], desc: "Sayuran segar, tahu, tempe & siraman bumbu kacang." },
  { keywords: ["sop kikil"], desc: "Kuah sop hangat segar dengan potongan kikil empuk." },
  { keywords: ["sego cokot"], desc: "Nasi kepal isi lauk praktis, pas untuk sarapan cepat." },
  { keywords: ["omlet", "telur"], desc: "Olahan telur hangat bergizi untuk lauk pendamping." },
  { keywords: ["wader"], desc: "Ikan wader goreng renyah gurih cocok untuk lauk." },
  { keywords: ["nugget"], desc: "Nugget goreng renyah disajikan hangat dengan saus." },
  { keywords: ["kerupuk"], desc: "Kerupuk renyah pelengkap makan siang." },
  { keywords: ["buah potong"], desc: "Potongan buah segar siap santap yang menyegarkan." },
  { keywords: ["jus"], desc: "Jus buah segar diblender dingin saat dipesan." },
  { keywords: ["matcha", "chocolate", "kopi susu"], desc: "Minuman dingin kekinian creamy dan menyegarkan." },
  { keywords: ["es teh", "teh hangat"], desc: "Seduhan teh wangi pilihan, segar dinikmati kapan saja." },
  { keywords: ["es jeruk", "jeruk hangat"], desc: "Perasan jeruk asli kaya vitamin C, segar alami." },
  { keywords: ["kopi", "good day"], desc: "Kopi nikmat untuk menemani aktivitas kuliah." },
  { keywords: ["wedang jahe"], desc: "Minuman jahe hangat tradisional yang melegakan." }
];

// Cari deskripsi menu: pakai item.desc jika diisi manual, atau cocokkan dengan MENU_DESC_RULES
function getMenuDescription(item, category) {
  if (item.desc) return item.desc;

  const lowerName = item.name.toLowerCase();
  if (lowerName === "nasi") {
    return "Nasi putih pulen hangat sebagai tambahan porsi.";
  }

  for (const rule of MENU_DESC_RULES) {
    if (rule.keywords.some((word) => lowerName.includes(word))) {
      return rule.desc;
    }
  }

  return category.toLowerCase().includes("minum")
    ? "Minuman segar disajikan langsung di stan."
    : "Hidangan lezat disajikan hangat langsung di stan.";
}

function initMenuStanPage() {
  const photoImg = document.getElementById("stanDetailImg");
  if (!photoImg || typeof STALLS === "undefined") return;

  // Baca parameter URL (contoh: menu-stan.html?stan=k5) untuk memilih stan awal
  const params = new URLSearchParams(window.location.search);
  const slug = params.get("stan") || "k1";
  let currentIndex = STALLS.findIndex((stall) => stall.slug === slug);
  if (currentIndex === -1) currentIndex = 0;

  // Ambil elemen-elemen HTML yang akan diisi datanya secara dinamis
  const badgeEl = document.getElementById("stanDetailBadge");
  const prevBtn = document.getElementById("stanDetailPrev");
  const nextBtn = document.getElementById("stanDetailNext");
  const dotsWrap = document.getElementById("stanDetailDots");
  const stageBox = photoImg.closest(".stall-photo-box");
  const subEl = document.getElementById("stanSubtitle");
  const descEl = document.getElementById("stanDesc");
  const hoursEl = document.getElementById("stanHours");
  const noteEl = document.getElementById("stanNote");
  const foodGrid = document.getElementById("makananGrid");
  const drinkGrid = document.getElementById("minumanGrid");
  const foodLabel = document.getElementById("makananGroupTitle");
  const drinkLabel = document.getElementById("minumanGroupTitle");
  const quickPillsWrap = document.getElementById("stallQuickPills");
  const searchInput = document.getElementById("menuSearchInput");
  const searchClear = document.getElementById("menuSearchClear");
  const searchBox = document.getElementById("searchResultsBox");
  const searchTitle = document.getElementById("searchResultsTitle");
  const searchGrid = document.getElementById("searchResultsGrid");

  // Buat tombol titik indikator karusel & tombol pilih cepat (Kantin 1 - DWP)
  dotsWrap.innerHTML = "";
  if (quickPillsWrap) quickPillsWrap.innerHTML = "";

  STALLS.forEach((stall, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Lihat ${stall.name}`);
    dot.addEventListener("click", () => renderStall(index));
    dotsWrap.appendChild(dot);

    if (quickPillsWrap) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "stall-quick-pill";
      pill.textContent = stall.name;
      pill.addEventListener("click", () => renderStall(index));
      quickPillsWrap.appendChild(pill);
    }
  });

  // Susun kumpulan HTML kartu menu untuk satu kategori (Makanan / Minuman)
  function renderCards(items, category) {
    if (!Array.isArray(items)) return "";
    return items
      .map(
        (menu) => `
        <article class="menu-photo-card">
          <img src="${menu.img}" alt="${menu.name}" class="menu-photo-thumb" loading="lazy" />
          <div class="menu-photo-body">
            <h4>${menu.name}</h4>
            <p class="menu-photo-meta">${getMenuDescription(menu, category)}</p>
            <p class="menu-photo-price">${menu.price}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Tampilkan informasi lengkap satu stan ke dalam halaman
  function renderStall(index) {
    currentIndex = index;
    const stall = STALLS[index];

    document.title = `${stall.name} - Menu & Stan - CanteenQ`;
    window.history.replaceState({}, "", `${window.location.pathname}?stan=${stall.slug}`);

    photoImg.src = stall.photo;
    photoImg.alt = `Foto ${stall.name}`;
    photoImg.style.objectPosition = stall.photoPosition || "50% 50%";
    badgeEl.textContent = stall.name;
    subEl.textContent = stall.subtitle;
    descEl.textContent = stall.description;
    noteEl.textContent = stall.note;

    // Tampilkan daftar jam buka dengan badge warna hijau (buka) / merah (tutup)
    hoursEl.innerHTML = (stall.hours || [])
      .map((item) => {
        const isClosed = /tutup/i.test(item.time);
        const badgeClass = isClosed ? "hours-time-badge closed" : "hours-time-badge open";
        const timeLabel = isClosed ? item.time : `${item.time} WIB`;
        return `<li class="hours-row"><span class="hours-day">${item.day}</span><span class="${badgeClass}">${timeLabel}</span></li>`;
      })
      .join("");

    const group1 = stall.group1Title || "Makanan";
    const group2 = stall.group2Title || "Minuman";
    const foodItems = Array.isArray(stall.makanan) ? stall.makanan : [];
    const drinkItems = Array.isArray(stall.minuman) ? stall.minuman : [];

    foodLabel.textContent = group1;
    drinkLabel.textContent = group2;

    foodGrid.innerHTML = renderCards(foodItems, group1);
    drinkGrid.innerHTML = renderCards(drinkItems, group2);

    const foodGroup = foodGrid.closest(".menu-group");
    const drinkGroup = drinkGrid.closest(".menu-group");
    if (foodGroup) foodGroup.hidden = foodItems.length === 0;
    if (drinkGroup) drinkGroup.hidden = drinkItems.length === 0;

    // Tandai dot & tombol pilih cepat yang sedang aktif
    dotsWrap.querySelectorAll(".carousel-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
    if (quickPillsWrap) {
      quickPillsWrap.querySelectorAll(".stall-quick-pill").forEach((pill, i) => {
        pill.classList.toggle("active", i === index);
      });
    }
  }

  // Fitur pencarian menu lintas seluruh 12 stan secara real-time
  if (searchInput && searchBox && searchGrid && searchTitle) {
    const allItems = [];
    STALLS.forEach((stall, stallIndex) => {
      const group1 = stall.group1Title || "Makanan";
      const group2 = stall.group2Title || "Minuman";
      (stall.makanan || []).forEach((m) => allItems.push({ ...m, stallName: stall.name, stallIdx: stallIndex, cat: group1 }));
      (stall.minuman || []).forEach((m) => allItems.push({ ...m, stallName: stall.name, stallIdx: stallIndex, cat: group2 }));
    });

    function runSearch() {
      const query = searchInput.value.trim().toLowerCase();
      if (searchClear) searchClear.hidden = query.length === 0;

      if (!query) {
        searchBox.hidden = true;
        return;
      }

      const matches = allItems.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.stallName.toLowerCase().includes(query)
      );

      searchBox.hidden = false;
      searchTitle.textContent =
        matches.length > 0
          ? `Ditemukan ${matches.length} menu untuk "${searchInput.value.trim()}"`
          : `Menu "${searchInput.value.trim()}" tidak ditemukan di 12 stan.`;

      // Tampilkan maksimal 15 hasil pencarian teratas
      searchGrid.innerHTML = matches
        .slice(0, 15)
        .map(
          (item) => `
          <button type="button" class="menu-photo-card menu-search-card" data-stall-idx="${item.stallIdx}">
            <img src="${item.img}" alt="${item.name}" class="menu-photo-thumb" loading="lazy" />
            <div class="menu-photo-body">
              <h4>${item.name}</h4>
              <p class="menu-photo-meta">${item.stallName} &middot; ${item.cat}</p>
              <p class="menu-photo-price">${item.price}</p>
            </div>
          </button>
        `
        )
        .join("");

      // Klik kartu hasil pencarian -> langsung pindah ke stan penjualnya
      searchGrid.querySelectorAll("[data-stall-idx]").forEach((card) => {
        card.addEventListener("click", () => {
          const targetIndex = Number(card.getAttribute("data-stall-idx"));
          renderStall(targetIndex);
          searchInput.value = "";
          if (searchClear) searchClear.hidden = true;
          searchBox.hidden = true;
          photoImg.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
    }

    searchInput.addEventListener("input", runSearch);
    if (searchClear) {
      searchClear.addEventListener("click", () => {
        searchInput.value = "";
        runSearch();
        searchInput.focus();
      });
    }
  }

  // Navigasi tombol panah kiri/kanan dan swipe layar sentuh
  const goPrev = () => renderStall((currentIndex - 1 + STALLS.length) % STALLS.length);
  const goNext = () => renderStall((currentIndex + 1) % STALLS.length);

  prevBtn.addEventListener("click", goPrev);
  nextBtn.addEventListener("click", goNext);
  attachSwipe(stageBox, goNext, goPrev);

  renderStall(currentIndex);
}

/* =====================================================================
   6. VALIDASI FORM KONTAK & PENGIRIMAN KE GMAIL (index.html & kontak.html)
   ===================================================================== */

const CONTACT_RECIPIENT_EMAIL = "fdssas771@gmail.com";

// Susun tautan Compose Gmail & mailto berdasarkan isi form yang sudah valid
function buildContactEmailLinks(data) {
  const emailSubject = `[CanteenQ] ${data.subject}`;
  const emailBody = [
    "Halo Tim CanteenQ,",
    "",
    `Nama   : ${data.nama}`,
    `Email  : ${data.email}`,
    `No HP  : ${data.hp}`,
    `Topik  : ${data.subject}`,
    "",
    "Pesan / Keluhan:",
    data.pesan
  ].join("\n");

  const gmailUrl =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${encodeURIComponent(CONTACT_RECIPIENT_EMAIL)}` +
    `&su=${encodeURIComponent(emailSubject)}` +
    `&body=${encodeURIComponent(emailBody)}`;

  const mailtoUrl =
    `mailto:${CONTACT_RECIPIENT_EMAIL}` +
    `?subject=${encodeURIComponent(emailSubject)}` +
    `&body=${encodeURIComponent(emailBody)}`;

  return { gmailUrl, mailtoUrl };
}

// Fungsi murni untuk memeriksa 1 kolom form; mengembalikan "" jika valid
function validateContactField(name, rawValue) {
  const value = rawValue.trim();

  if (name === "nama") {
    if (!value) return "Nama wajib diisi.";
    // Hanya boleh huruf A-Z, spasi, tanda petik satu ('), dan titik (.)
    if (!/^[A-Za-z\s'.]+$/.test(value)) {
      return "Nama tidak boleh mengandung angka atau karakter khusus selain koma atas (') dan titik (.).";
    }
    if ((value.match(/[A-Za-z]/g) || []).length < 2) {
      return "Masukkan nama yang valid (minimal 2 huruf).";
    }
    return "";
  }

  if (name === "email") {
    if (!value) return "Email wajib diisi.";
    // Hanya menerima domain Gmail atau email resmi Politeknik Negeri Jember
    if (!/^[A-Za-z0-9._%+-]+@(gmail\.com|student\.polije\.ac\.id|polije\.ac\.id)$/i.test(value)) {
      return "Email hanya menerima domain @gmail.com, @student.polije.ac.id, atau @polije.ac.id.";
    }
    return "";
  }

  if (name === "hp") {
    if (!value) return "No HP wajib diisi.";
    if (!/^\d+$/.test(value)) {
      return "No HP hanya boleh berisi angka tanpa spasi atau simbol.";
    }
    if (!value.startsWith("08")) {
      return "No HP harus diawali dengan format 08 (contoh: 087861448372).";
    }
    if (value.length < 10 || value.length > 13) {
      return "No HP harus terdiri dari 10 hingga 13 digit (diawali 08).";
    }
    return "";
  }

  if (name === "subject") {
    if (!value) return "Subject wajib diisi.";
    if (value.length < 3) return "Subject minimal 3 karakter.";
    return "";
  }

  if (name === "pesan") {
    if (!value) return "Pesan Anda wajib diisi.";
    if (value.length < 5) return "Pesan terlalu singkat (minimal 5 karakter).";
    return "";
  }

  return "";
}

function initContactForms() {
  const forms = document.querySelectorAll(".js-contact-form");
  const fields = [
    { name: "nama", label: "Nama" },
    { name: "email", label: "Email" },
    { name: "hp", label: "No HP" },
    { name: "subject", label: "Subject" },
    { name: "pesan", label: "Pesan Anda" }
  ];

  forms.forEach((form) => {
    const errorBanner = form.parentElement.querySelector(".js-form-error");
    const successBanner = form.parentElement.querySelector(".js-form-success");
    const fieldErrorEls = {};

    // Siapkan tempat pesan error di bawah setiap input
    fields.forEach(({ name }) => {
      const input = form.elements[name];
      if (!input) return;

      // Munculkan keyboard angka di HP saat mengisi No HP
      if (name === "hp") input.setAttribute("inputmode", "numeric");

      let errEl = input.parentElement.querySelector(".field-error");
      if (!errEl) {
        errEl = document.createElement("span");
        errEl.className = "field-error";
        errEl.setAttribute("role", "alert");
        input.insertAdjacentElement("afterend", errEl);
      }
      fieldErrorEls[name] = errEl;

      // Perbarui status error secara langsung saat pengguna memperbaiki ketikannya
      input.addEventListener("input", () => {
        if (!input.classList.contains("is-invalid")) return;
        const message = validateContactField(name, input.value);
        if (!message) {
          input.classList.remove("is-invalid");
          input.removeAttribute("aria-invalid");
          errEl.textContent = "";
          errEl.classList.remove("show");
        } else {
          errEl.textContent = message;
        }
      });
    });

    // Validasi seluruh kolom saat tombol Kirim ditekan
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      errorBanner.classList.remove("show");
      successBanner.classList.remove("show");

      const invalidLabels = [];
      let firstInvalidInput = null;

      fields.forEach(({ name, label }) => {
        const input = form.elements[name];
        const errEl = fieldErrorEls[name];
        if (!input || !errEl) return;

        const message = validateContactField(name, input.value);
        if (message) {
          input.classList.add("is-invalid");
          input.setAttribute("aria-invalid", "true");
          errEl.textContent = message;
          errEl.classList.add("show");
          invalidLabels.push(label);
          if (!firstInvalidInput) firstInvalidInput = input;
        } else {
          input.classList.remove("is-invalid");
          input.removeAttribute("aria-invalid");
          errEl.textContent = "";
          errEl.classList.remove("show");
        }
      });

      if (invalidLabels.length > 0) {
        errorBanner.textContent = `Periksa kembali pengisian pada kolom: ${invalidLabels.join(", ")}.`;
        errorBanner.classList.add("show");
        if (firstInvalidInput) firstInvalidInput.focus();
        return;
      }

      // Ambil seluruh isi form sebelum di-reset
      const formData = {
        nama: form.elements.nama.value.trim(),
        email: form.elements.email.value.trim(),
        hp: form.elements.hp.value.trim(),
        subject: form.elements.subject.value.trim(),
        pesan: form.elements.pesan.value.trim()
      };

      const { gmailUrl, mailtoUrl } = buildContactEmailLinks(formData);

      // Langsung buka tab Gmail Compose dengan tujuan, subjek, dan isi pesan terisi otomatis
      window.open(gmailUrl, "_blank", "noopener,noreferrer");

      successBanner.innerHTML =
        `Draft email telah disiapkan ke <strong>${CONTACT_RECIPIENT_EMAIL}</strong>. ` +
        `Jika Gmail tidak terbuka otomatis, ` +
        `<a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">buka Gmail di sini</a> ` +
        `atau <a href="${mailtoUrl}" style="text-decoration:underline;font-weight:700;">buka aplikasi Email</a>.`;
      successBanner.classList.add("show");
      form.reset();
    });
  });
}
