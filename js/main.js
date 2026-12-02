// CanteenQ — Interaksi 1:1 Sesuai Prototype Figma (Desktop & Mobile-First)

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
    video.preload = "metadata";
    if (cfg.poster) video.poster = cfg.poster;
    video.setAttribute("aria-label", cfg.title || "Video CanteenQ");

    const source = document.createElement("source");
    source.src = src;
    source.type = src.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";
    video.appendChild(source);

    // Jika file lokal belum diletakkan, kembalikan placeholder dengan aman
    source.addEventListener("error", () => {
      slot.innerHTML = fallbackHtml;
    });

    wrap.appendChild(video);
    slot.innerHTML = "";
    slot.appendChild(wrap);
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
  const stageBox = photoImg.closest(".stall-photo-box");

  let currentIndex = 0;

  dotsWrap.innerHTML = "";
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
  });

  function renderSlide() {
    const stall = STALLS[currentIndex];
    photoImg.src = stall.photo;
    photoImg.alt = `Foto ${stall.name}`;
    photoImg.style.objectPosition = stall.photoPosition || "50% 50%";
    badgeEl.textContent = stall.name;
    slideLink.href = `menu-stan.html?stan=${stall.slug}`;

    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, idx) => {
      d.classList.toggle("active", idx === currentIndex);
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

  dotsWrap.innerHTML = "";
  STALLS.forEach((stall, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Lihat ${stall.name}`);
    dot.addEventListener("click", () => renderStall(idx));
    dotsWrap.appendChild(dot);
  });

  function renderCards(items, stallName, category) {
    return items
      .map(
        (m) => `
        <article class="menu-photo-card">
          <img src="${m.img}" alt="${m.name}" class="menu-photo-thumb" loading="lazy" />
          <div class="menu-photo-body">
            <h4>${m.name}</h4>
            <p class="menu-photo-meta">${stallName} · ${category}</p>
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
    document.title = `Menu ${stall.name} - CanteenQ`;
    window.history.replaceState({}, "", `${window.location.pathname}?stan=${stall.slug}`);

    photoImg.src = stall.photo;
    photoImg.alt = `Foto ${stall.name}`;
    photoImg.style.objectPosition = stall.photoPosition || "50% 50%";
    badgeEl.textContent = stall.name;
    subEl.textContent = stall.subtitle;
    descEl.textContent = stall.description;
    noteEl.textContent = stall.note;

    hoursEl.innerHTML = stall.hours
      .map((h) => `<li class="hours-row"><span>${h.day}</span><span>${h.time}</span></li>`)
      .join("");

    const foodGroup = foodGrid.closest(".menu-group");
    const drinkGroup = drinkGrid.closest(".menu-group");
    const makananList = Array.isArray(stall.makanan) ? stall.makanan : [];
    const minumanList = Array.isArray(stall.minuman) ? stall.minuman : [];

    foodLabel.textContent = "Makanan";
    drinkLabel.textContent = "Minuman";

    if (foodGroup) foodGroup.style.display = makananList.length ? "" : "none";
    if (drinkGroup) drinkGroup.style.display = minumanList.length ? "" : "none";

    foodGrid.innerHTML = renderCards(makananList, stall.name, "Makanan");
    drinkGrid.innerHTML = renderCards(minumanList, stall.name, "Minuman");

    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, i) => {
      d.classList.toggle("active", i === idx);
    });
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
