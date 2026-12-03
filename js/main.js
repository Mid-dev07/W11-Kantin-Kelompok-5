// CanteenQ - Interaksi 1:1 Sesuai Prototype Figma (Desktop & Mobile-First)

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initVideoSlots();
  initHomeCarousel();
  initMenuStanPage();
  initContactForms();
});

/* 1. Navbar mobile toggle & Dropdown Panduan Kantin */
function initNavbar() {
  const toggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const dropdown = document.getElementById("panduanDropdown");
  const dropdownBtn = document.getElementById("panduanBtn");

  if (toggle && navLinks) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "✕" : "☰";
    });

    // Tutup menu mobile saat link navigasi diklik
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      });
    });
  }

  if (dropdown && dropdownBtn) {
    dropdownBtn.setAttribute("aria-expanded", "false");
    dropdownBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = dropdown.classList.toggle("open");
      dropdownBtn.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("open");
        dropdownBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
}

/* 2. Universal Video Slot (Support MP4/WebM lokal & link YouTube via VIDEO_CONFIG) */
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
    const key = slot.getAttribute("data-video-slot");
    const cfg = VIDEO_CONFIG[key];
    if (!cfg || !cfg.src || !cfg.src.trim()) return;

    const src = cfg.src.trim();
    const fallbackHtml = slot.innerHTML;
    const ytId = extractYouTubeId(src);

    if (ytId) {
      slot.innerHTML = `
        <div class="video-player-wrap">
          <iframe
            class="video-embed-frame"
            src="https://www.youtube.com/embed/${ytId}?rel=0"
            title="${cfg.title || "Video CanteenQ"}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      `;
      return;
    }

    const wrap = document.createElement("div");
    wrap.className = "video-player-wrap";

    const video = document.createElement("video");
    video.className = "video-player-el";
    video.controls = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.preload = "none";
    if (cfg.poster) video.poster = cfg.poster;
    video.setAttribute("aria-label", cfg.title || "Video CanteenQ");

    const shouldAutoplay = Boolean(cfg.autoplay);
    if (shouldAutoplay) {
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
      video.loop = true;
      video.setAttribute("loop", "");
    }

    let sourceAttached = false;
    let userPaused = false;
    let programmaticPause = false;

    const attachSource = () => {
      if (sourceAttached) return;
      sourceAttached = true;
      const source = document.createElement("source");
      source.src = src;
      source.type = src.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";
      source.addEventListener("error", () => {
        slot.innerHTML = fallbackHtml;
      });
      video.appendChild(source);
      video.load();
    };

    const tryAutoplay = () => {
      if (!shouldAutoplay || userPaused) return;
      attachSource();
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Browser policy blocked autoplay; user can start via native controls
        });
      }
    };

    video.addEventListener("pause", () => {
      if (programmaticPause) {
        programmaticPause = false;
        return;
      }
      if (!video.ended) {
        userPaused = true;
      }
    });

    video.addEventListener("play", () => {
      userPaused = false;
    });

    wrap.appendChild(video);
    slot.innerHTML = "";
    slot.appendChild(wrap);

    const startObserver = () => {
      if (!("IntersectionObserver" in window)) {
        attachSource();
        tryAutoplay();
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              attachSource();
              if (shouldAutoplay && !userPaused) {
                tryAutoplay();
              }
            } else if (!video.paused) {
              programmaticPause = true;
              video.pause();
            }
          });
        },
        { rootMargin: "120px 0px", threshold: 0.2 }
      );
      io.observe(wrap);
    };

    // Tunda muat video hingga halaman utama (LCP) selesai dimuat
    if (document.readyState === "complete") {
      startObserver();
    } else {
      window.addEventListener("load", startObserver, { once: true });
    }
  });
}

/* Helper swipe sentuh untuk mobile */
function attachSwipe(el, onLeft, onRight) {
  if (!el) return;
  let startX = 0;
  let startY = 0;
  el.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].clientX;
    startY = e.changedTouches[0].clientY;
  }, { passive: true });
  el.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) onLeft();
      else onRight();
    }
  }, { passive: true });
}

/* 3. Karusel 12 Stan di Halaman Home (Kantin 1-11 -> Kantin DWP Polije) */
function initHomeCarousel() {
  const photoImg = document.getElementById("homeCarouselImg");
  if (!photoImg || typeof STALLS === "undefined") return;

  const slideLink = document.getElementById("homeCarouselLink");
  const badgeEl = document.getElementById("homeCarouselBadge");
  const prevBtn = document.getElementById("homeCarouselPrev");
  const nextBtn = document.getElementById("homeCarouselNext");
  const dotsWrap = document.getElementById("homeCarouselDots");
  const stallListWrap = document.getElementById("homeStallList");
  const stallTitleEl = document.getElementById("homeStallTitle");
  const stallSubEl = document.getElementById("homeStallSub");
  const stallChipsEl = document.getElementById("homeStallChips");
  const stallCtaEl = document.getElementById("homeStallCta");
  const stageBox = photoImg.closest(".stall-photo-box");

  let currentIndex = 0;

  dotsWrap.innerHTML = "";
  if (stallListWrap) stallListWrap.innerHTML = "";
  STALLS.forEach((stall, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Pilih ${stall.name}`);
    dot.addEventListener("click", () => {
      currentIndex = idx;
      renderSlide();
      resetTimer();
    });
    dotsWrap.appendChild(dot);

    if (stallListWrap) {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "stan-sidebar-item";
      item.innerHTML = `
        <span class="stan-sidebar-num">${idx < 11 ? idx + 1 : "DWP"}</span>
        <span class="stan-sidebar-name">${stall.name}</span>
      `;
      item.addEventListener("click", () => {
        currentIndex = idx;
        renderSlide();
        resetTimer();
      });
      stallListWrap.appendChild(item);
    }
  });

  function renderSlide() {
    const stall = STALLS[currentIndex];
    const targetHref = `menu-stan.html?stan=${stall.slug}`;
    photoImg.src = stall.photo;
    photoImg.alt = `Foto ${stall.name}`;
    badgeEl.textContent = stall.name;
    slideLink.href = targetHref;

    if (stallTitleEl) stallTitleEl.textContent = stall.name;
    if (stallSubEl) stallSubEl.textContent = stall.subtitle;
    if (stallCtaEl) stallCtaEl.href = targetHref;
    if (stallChipsEl) {
      stallChipsEl.innerHTML = stall.makanan
        .slice(0, 3)
        .map((m) => `<span class="stan-menu-chip">${m.name} · <strong>${m.price}</strong></span>`)
        .join("");
    }

    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, idx) => {
      d.classList.toggle("active", idx === currentIndex);
    });
    if (stallListWrap) {
      stallListWrap.querySelectorAll(".stan-sidebar-item").forEach((el, idx) => {
        el.classList.toggle("active", idx === currentIndex);
      });
    }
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

  prevBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    goPrev();
  });

  nextBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    goNext();
  });

  attachSwipe(stageBox, goNext, goPrev);

  let timer = setInterval(() => {
    currentIndex = (currentIndex + 1) % STALLS.length;
    renderSlide();
  }, 4500);

  function resetTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      currentIndex = (currentIndex + 1) % STALLS.length;
      renderSlide();
    }, 4500);
  }

  renderSlide();
}

/* 4. Halaman Menu & Stan (1:1 Layout + Touch Swipe Mobile) */
function initMenuStanPage() {
  const photoImg = document.getElementById("stanDetailImg");
  if (!photoImg || typeof STALLS === "undefined") return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("stan") || "k1";
  let currentIndex = STALLS.findIndex((s) => s.slug === slug);
  if (currentIndex === -1) currentIndex = 0;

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

  dotsWrap.innerHTML = "";
  if (quickPillsWrap) quickPillsWrap.innerHTML = "";
  STALLS.forEach((stall, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Lihat ${stall.name}`);
    dot.addEventListener("click", () => renderStall(idx));
    dotsWrap.appendChild(dot);

    if (quickPillsWrap) {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "stall-quick-pill";
      pill.textContent = stall.name;
      pill.addEventListener("click", () => renderStall(idx));
      quickPillsWrap.appendChild(pill);
    }
  });

  function getMenuDescription(item, category) {
    if (item.desc) return item.desc;
    const n = item.name.toLowerCase();
    if (n.includes("lalapan")) return "Nasi hangat, lauk goreng gurih, lalapan segar & sambal.";
    if (n.includes("soto")) return "Kuah soto hangat kaya rempah disajikan dengan nasi.";
    if (n.includes("rawon")) return "Kuah kluwek gurih khas Jawa Timur dengan potongan daging.";
    if (n.includes("bakso")) return "Bakso daging kenyal dengan kuah kaldu gurih hangat.";
    if (n.includes("cui mie") || n.includes("mie ayam") || n.includes("bakmie")) return "Mie lembut dengan topping ayam gurih dan pelengkap.";
    if (n.includes("mie instan")) return "Mie instan hangat dimasak sesuai selera, cocok untuk jeda kuliah.";
    if (n.includes("nasi goreng")) return "Nasi goreng bumbu gurih dimasak segar saat dipesan.";
    if (n.includes("bihun")) return "Bihun goreng lembut dengan bumbu gurih dan sayuran.";
    if (n.includes("nasi kuning")) return "Nasi kuning harum rempah lengkap dengan lauk pilihan.";
    if (n.includes("nasi uduk")) return "Nasi uduk gurih santan dengan lauk ayam suwir & kering tempe.";
    if (n.includes("nasi daun jeruk")) return "Nasi wangi daun jeruk dipadukan ayam krispi renyah.";
    if (n.includes("nasi rames")) return "Nasi rames rumahan lengkap dengan lauk dan sambal.";
    if (n.includes("nasi kotak")) return "Paket nasi kotak praktis dengan lauk lengkap untuk makan siang.";
    if (n.includes("nasi sterofoam")) return "Porsi praktis siap bawa dengan lauk pilihan.";
    if (n.includes("pecel")) return "Sayuran rebus segar disiram bumbu kacang gurih pedas.";
    if (n.includes("lodeh") || n.includes("sayur")) return "Masakan sayur rumahan hangat dengan lauk pilihan.";
    if (n.includes("kare")) return "Kuah kare ayam gurih berbumbu rempah hangat.";
    if (n.includes("empal")) return "Empal daging empuk bumbu manis gurih khas rumahan.";
    if (n.includes("ayam geprek") || n.includes("ayam kremes") || n.includes("ayam pandan") || n.includes("ayam pedas")) return "Ayam goreng berbumbu gurih disajikan dengan nasi hangat.";
    if (n.includes("tahu tek")) return "Tahu goreng, lontong/nasi, tauge & siraman bumbu petis.";
    if (n.includes("tahu gejrot")) return "Tahu goreng renyah disiram kuah bawang pedas manis.";
    if (n.includes("tahu kocek") || n.includes("tahu walik") || n.includes("tahu kress")) return "Camilan tahu goreng renyah gurih disajikan hangat.";
    if (n.includes("sosis")) return "Aneka sosis & bakaran gurih dengan saus pilihan.";
    if (n.includes("corndog")) return "Corndog renyah dengan isian keju mozzarella lumer.";
    if (n.includes("chikuro")) return "Camilan gurih renyah cocok untuk teman santai.";
    if (n.includes("sempol") || n.includes("cilok") || n.includes("cilor") || n.includes("maklor") || n.includes("pentol")) return "Jajanan kampus gurih hangat dengan pilihan bumbu & saus.";
    if (n.includes("tela")) return "Singkong goreng renyah dengan taburan aneka rasa.";
    if (n.includes("piscok")) return "Pisang cokelat lumer dibalut kulit renyah manis.";
    if (n.includes("gado")) return "Sayuran segar, tahu, tempe & siraman bumbu kacang.";
    if (n.includes("sop kikil")) return "Kuah sop hangat segar dengan potongan kikil empuk.";
    if (n.includes("sego cokot")) return "Nasi kepal isi lauk praktis, pas untuk sarapan cepat.";
    if (n.includes("omlet") || n.includes("telur")) return "Olahan telur hangat bergizi untuk lauk pendamping.";
    if (n.includes("wader")) return "Ikan wader goreng renyah gurih cocok untuk lauk.";
    if (n.includes("nugget")) return "Nugget goreng renyah disajikan hangat dengan saus.";
    if (n.includes("kerupuk")) return "Kerupuk renyah pelengkap makan siang.";
    if (n.includes("buah potong")) return "Potongan buah segar siap santap yang menyegarkan.";
    if (n.includes("jus")) return "Jus buah segar diblender dingin saat dipesan.";
    if (n.includes("matcha") || n.includes("chocolate") || n.includes("kopi susu")) return "Minuman dingin kekinian creamy dan menyegarkan.";
    if (n.includes("es teh") || n.includes("teh hangat")) return "Seduhan teh wangi pilihan, segar dinikmati kapan saja.";
    if (n.includes("es jeruk") || n.includes("jeruk hangat")) return "Perasan jeruk asli kaya vitamin C, segar alami.";
    if (n.includes("kopi") || n.includes("good day")) return "Kopi nikmat untuk menemani aktivitas kuliah.";
    if (n.includes("wedang jahe")) return "Minuman jahe hangat tradisional yang melegakan.";
    if (n === "nasi") return "Nasi putih pulen hangat sebagai tambahan porsi.";
    return category.toLowerCase().includes("minum")
      ? "Minuman segar disajikan langsung di stan."
      : "Hidangan lezat disajikan hangat langsung di stan.";
  }

  function renderCards(items, stallName, category) {
    return items
      .map(
        (m) => `
        <article class="menu-photo-card">
          <img src="${m.img}" alt="${m.name}" class="menu-photo-thumb" loading="lazy" />
          <div class="menu-photo-body">
            <h4>${m.name}</h4>
            <p class="menu-photo-meta">${getMenuDescription(m, category)}</p>
            <p class="menu-photo-price">${m.price}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderStall(idx) {
    currentIndex = idx;
    const stall = STALLS[idx];
    document.title = `${stall.name} - Menu & Stan - CanteenQ`;
    window.history.replaceState({}, "", `${window.location.pathname}?stan=${stall.slug}`);

    photoImg.src = stall.photo;
    photoImg.alt = `Foto ${stall.name}`;
    badgeEl.textContent = stall.name;
    subEl.textContent = stall.subtitle;
    descEl.textContent = stall.description;
    noteEl.textContent = stall.note;

    hoursEl.innerHTML = stall.hours
      .map((h) => {
        const isClosed = /tutup/i.test(h.time);
        const badgeCls = isClosed ? "hours-time-badge closed" : "hours-time-badge open";
        const label = isClosed ? h.time : `${h.time} WIB`;
        return `<li class="hours-row"><span class="hours-day">${h.day}</span><span class="${badgeCls}">${label}</span></li>`;
      })
      .join("");

    const g1 = stall.group1Title || "Makanan";
    const g2 = stall.group2Title || "Minuman";
    foodLabel.textContent = g1;
    drinkLabel.textContent = g2;

    foodGrid.innerHTML = renderCards(stall.makanan, stall.name, g1);
    drinkGrid.innerHTML = renderCards(stall.minuman, stall.name, g2);

    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, i) => {
      d.classList.toggle("active", i === idx);
    });
    if (quickPillsWrap) {
      quickPillsWrap.querySelectorAll(".stall-quick-pill").forEach((p, i) => {
        p.classList.toggle("active", i === idx);
      });
    }
  }

  // Pencarian menu lintas 12 stan
  if (searchInput && searchBox && searchGrid && searchTitle) {
    const allItems = [];
    STALLS.forEach((stall, stallIdx) => {
      const g1 = stall.group1Title || "Makanan";
      const g2 = stall.group2Title || "Minuman";
      stall.makanan.forEach((m) => allItems.push({ ...m, stallName: stall.name, stallIdx, cat: g1 }));
      stall.minuman.forEach((m) => allItems.push({ ...m, stallName: stall.name, stallIdx, cat: g2 }));
    });

    function runSearch() {
      const q = searchInput.value.trim().toLowerCase();
      if (searchClear) searchClear.hidden = q.length === 0;
      if (!q) {
        searchBox.hidden = true;
        return;
      }
      const hits = allItems.filter(
        (item) => item.name.toLowerCase().includes(q) || item.stallName.toLowerCase().includes(q)
      );
      searchBox.hidden = false;
      searchTitle.textContent =
        hits.length > 0
          ? `Ditemukan ${hits.length} menu untuk "${searchInput.value.trim()}"`
          : `Menu "${searchInput.value.trim()}" tidak ditemukan di 12 stan.`;

      searchGrid.innerHTML = hits
        .slice(0, 15)
        .map(
          (m) => `
          <button type="button" class="menu-photo-card menu-search-card" data-stall-idx="${m.stallIdx}">
            <img src="${m.img}" alt="${m.name}" class="menu-photo-thumb" loading="lazy" />
            <div class="menu-photo-body">
              <h4>${m.name}</h4>
              <p class="menu-photo-meta">${m.stallName} · ${m.cat}</p>
              <p class="menu-photo-price">${m.price}</p>
            </div>
          </button>
        `
        )
        .join("");

      searchGrid.querySelectorAll("[data-stall-idx]").forEach((card) => {
        card.addEventListener("click", () => {
          const targetIdx = Number(card.getAttribute("data-stall-idx"));
          renderStall(targetIdx);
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

  const goPrev = () => renderStall((currentIndex - 1 + STALLS.length) % STALLS.length);
  const goNext = () => renderStall((currentIndex + 1) % STALLS.length);

  prevBtn.addEventListener("click", goPrev);
  nextBtn.addEventListener("click", goNext);
  attachSwipe(stageBox, goNext, goPrev);

  renderStall(currentIndex);
}

/* 5. Validasi Ketat & Spesifik Per-Kolom untuk Form Kontak (Home & Kontak & Bantuan) */
function validateContactField(name, rawValue) {
  const val = rawValue.trim();

  if (name === "nama") {
    if (!val) return "Nama wajib diisi.";
    if (!/^[A-Za-z\s'.]+$/.test(val)) {
      return "Nama tidak boleh mengandung angka atau karakter khusus selain koma atas (') dan titik (.).";
    }
    if ((val.match(/[A-Za-z]/g) || []).length < 2) {
      return "Masukkan nama yang valid (minimal 2 huruf).";
    }
    return "";
  }

  if (name === "email") {
    if (!val) return "Email wajib diisi.";
    if (!/^[A-Za-z0-9._%+-]+@(gmail\.com|student\.polije\.ac\.id|polije\.ac\.id)$/i.test(val)) {
      return "Email hanya menerima domain @gmail.com, @student.polije.ac.id, atau @polije.ac.id.";
    }
    return "";
  }

  if (name === "hp") {
    if (!val) return "No HP wajib diisi.";
    if (!/^\d+$/.test(val)) {
      return "No HP hanya boleh berisi angka tanpa spasi atau simbol.";
    }
    if (!val.startsWith("08")) {
      return "No HP harus diawali dengan format 08 (contoh: 087861448372).";
    }
    if (val.length < 10 || val.length > 13) {
      return "No HP harus terdiri dari 10 hingga 13 digit (diawali 08).";
    }
    return "";
  }

  if (name === "subject") {
    if (!val) return "Subject wajib diisi.";
    if (val.length < 3) return "Subject minimal 3 karakter.";
    return "";
  }

  if (name === "pesan") {
    if (!val) return "Pesan Anda wajib diisi.";
    if (val.length < 5) return "Pesan terlalu singkat (minimal 5 karakter).";
    return "";
  }

  return "";
}

function initContactForms() {
  const forms = document.querySelectorAll(".js-contact-form");
  const fieldDefs = [
    { name: "nama", label: "Nama" },
    { name: "email", label: "Email" },
    { name: "hp", label: "No HP" },
    { name: "subject", label: "Subject" },
    { name: "pesan", label: "Pesan Anda" }
  ];

  forms.forEach((form) => {
    const errBox = form.parentElement.querySelector(".js-form-error");
    const okBox = form.parentElement.querySelector(".js-form-success");

    // Pastikan setiap kolom punya elemen pesan error inline sendiri + inputmode numeric utk No HP
    const errorEls = {};
    fieldDefs.forEach(({ name }) => {
      const input = form.elements[name];
      if (!input) return;
      if (name === "hp") input.setAttribute("inputmode", "numeric");

      let errEl = input.parentElement.querySelector(".field-error");
      if (!errEl) {
        errEl = document.createElement("span");
        errEl.className = "field-error";
        errEl.setAttribute("role", "alert");
        input.insertAdjacentElement("afterend", errEl);
      }
      errorEls[name] = errEl;

      // Hapus / perbarui pesan error secara real-time saat user mengetik
      input.addEventListener("input", () => {
        if (!input.classList.contains("is-invalid")) return;
        const msg = validateContactField(name, input.value);
        if (!msg) {
          input.classList.remove("is-invalid");
          input.removeAttribute("aria-invalid");
          errEl.textContent = "";
          errEl.classList.remove("show");
        } else {
          errEl.textContent = msg;
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errBox.classList.remove("show");
      okBox.classList.remove("show");

      const invalidFields = [];
      let firstInvalidInput = null;

      fieldDefs.forEach(({ name, label }) => {
        const input = form.elements[name];
        const errEl = errorEls[name];
        if (!input || !errEl) return;

        const msg = validateContactField(name, input.value);
        if (msg) {
          input.classList.add("is-invalid");
          input.setAttribute("aria-invalid", "true");
          errEl.textContent = msg;
          errEl.classList.add("show");
          invalidFields.push(label);
          if (!firstInvalidInput) firstInvalidInput = input;
        } else {
          input.classList.remove("is-invalid");
          input.removeAttribute("aria-invalid");
          errEl.textContent = "";
          errEl.classList.remove("show");
        }
      });

      if (invalidFields.length > 0) {
        errBox.textContent = `Periksa kembali pengisian pada kolom: ${invalidFields.join(", ")}.`;
        errBox.classList.add("show");
        if (firstInvalidInput) firstInvalidInput.focus();
        return;
      }

      okBox.textContent =
        "Pesan simulasi berhasil dikirim! Terima kasih telah menghubungi CanteenQ (halaman ini merupakan simulasi).";
      okBox.classList.add("show");
      form.reset();
    });
  });
}
