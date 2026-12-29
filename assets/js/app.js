(function () {
  const cfg = window.AMP_CONFIG || {};
  const waNum = String(cfg.whatsappNumber || "6281315953328").replace(/\D/g, "");
  const formatRp = (n) => "Rp " + Math.round(Number(n) || 0).toLocaleString("id-ID");
  const buildWa = (msg) => `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;

  // 1. Hydrate config text & links
  document.querySelectorAll("[data-cfg]").forEach((el) => {
    const k = el.dataset.cfg;
    if (cfg[k]) el.textContent = cfg[k];
  });
  document.querySelectorAll("[data-cfg-href]").forEach((el) => {
    const k = el.dataset.cfgHref;
    if (cfg[k]) el.href = cfg[k];
  });
  document.querySelectorAll("[data-cfg-wa-link]").forEach((el) => {
    el.href = buildWa(`Halo Tim ${cfg.companyName} (${cfg.roleLabel}), saya ingin informasi lengkap mengenai proyek villa (Serenity - Sukabumi / Sila House - Cilegon), pricelist, dan jadwal survey.`);
  });
  const yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  // 1b. Render Koleksi Proyek Villa (Serenity - Sukabumi, Sila House - Cilegon, Upcoming)
  const projectsGrid = document.getElementById("projectsGrid");
  const projects = Array.isArray(cfg.villaProjects) ? cfg.villaProjects : [];
  if (projectsGrid && projects.length) {
    projects.forEach((p) => {
      const card = document.createElement("article");
      card.className = "project-card reveal visible";
      card.dataset.region = p.filterKey || "all";
      const tagsHtml = (p.highlights || []).map((t) => `<span>${t}</span>`).join("");
      const waMsg = p.statusType === "upcoming"
        ? `Halo Tim ${cfg.companyName}, saya ingin mendaftar *Priority List* untuk proyek villa terbaru yang akan datang.`
        : `Halo Tim ${cfg.companyName}, saya tertarik dengan proyek villa *${p.name} - ${p.location}* (${p.region}). Mohon informasi detail unit, pricelist, dan jadwal survey.`;
      card.innerHTML = `
        <div class="project-media">
          <img src="${p.image}" alt="${p.name} - ${p.location}" loading="lazy" />
          <span class="project-status-badge${p.statusType === "upcoming" ? " is-upcoming" : ""}">${p.status}</span>
        </div>
        <div class="project-body">
          <span class="project-loc">${p.region}</span>
          <h3>${p.name} <span>— ${p.location}</span></h3>
          <p>${p.summary}</p>
          <div class="project-tags">${tagsHtml}</div>
          <div class="project-actions">
            ${p.statusType === "upcoming"
              ? `<a href="${buildWa(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Daftar Priority List ↗</a>`
              : `<button type="button" class="btn btn-outline-dark btn-select-project" data-project="${p.name} - ${p.location}">Jadwal Survey</button>
                 <a href="${buildWa(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-wa">Tanya via WA ↗</a>`
            }
          </div>
        </div>
      `;
      projectsGrid.appendChild(card);
    });

    projectsGrid.querySelectorAll(".btn-select-project").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sfProject = document.getElementById("sfProject");
        if (sfProject) sfProject.value = btn.dataset.project;
        document.getElementById("survey")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll("#projectFilters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const f = pill.dataset.pfilter;
        document.querySelectorAll("#projectFilters .filter-pill").forEach((x) => x.classList.toggle("is-active", x === pill));
        projectsGrid.querySelectorAll(".project-card").forEach((c) => {
          c.classList.toggle("is-hidden", f !== "all" && c.dataset.region !== f);
        });
      });
    });
  }

  // 2. Sticky Navbar & Mobile Menu
  const header = document.getElementById("siteHeader");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.textContent = open ? "×" : "☰";
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";
      })
    );
  }

  // 3. Scroll Reveal
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // 4. Interactive Floorplan Switcher + Hotspot Pins
  const ROOMS = [
    { id: 1, name: "Bedroom", img: "assets/master-1.webp", desc: "4 kamar tidur nyaman (1 di lantai 1 untuk tamu/orang tua & 3 di lantai 2 termasuk Master Bedroom)." },
    { id: 2, name: "Bathroom", img: "assets/bath-1.webp", desc: "3 kamar mandi modern (1 di lantai 1 & 2 di lantai 2) dengan keramik motif marmer & sanitair Toto/setara." },
    { id: 3, name: "Living Room", img: "assets/living-1.webp", desc: "Ruang keluarga hangat berkonsep open-plan terhubung langsung dengan area makan dan innercourt." },
    { id: 4, name: "Kitchen & Dining Area", img: "assets/living-2.webp", desc: "Dapur fungsional & meja makan keluarga yang terang berkat sirkulasi udara belakang." },
    { id: 5, name: "Carport", img: "assets/hero-facade.webp", desc: "Carport luas muat hingga 2 mobil dengan taman depan hijau di sisi kanan." },
    { id: 6, name: "Stairs", img: "assets/living-2.webp", desc: "Tangga kayu bernuansa hangat yang menghubungkan zona sosial lantai 1 ke area privat lantai 2." },
    { id: 7, name: "Open Space", img: "assets/innercourt-3.webp", desc: "Innercourt belakang serbaguna untuk pencahayaan alami, ventilasi silang, taman, atau kolam ikan." },
    { id: 8, name: "Balcony", img: "assets/master-1.webp", desc: "Balkon lantai 2 yang menghadap fasad depan, ideal untuk menikmati udara pagi & sore." }
  ];

  const PINS = {
    1: [
      { id: 1, x: 67, y: 54 },
      { id: 2, x: 70, y: 37 },
      { id: 3, x: 37, y: 50 },
      { id: 4, x: 37, y: 35 },
      { id: 5, x: 40, y: 74 },
      { id: 6, x: 66, y: 45 },
      { id: 7, x: 44, y: 24 }
    ],
    2: [
      { id: 1, x: 68, y: 57 },
      { id: 1, x: 34, y: 31 },
      { id: 2, x: 29, y: 54 },
      { id: 6, x: 68, y: 42 },
      { id: 8, x: 52, y: 69 }
    ]
  };

  let currentFloor = 1;
  let activeRoomId = 3;
  const legendEl = document.getElementById("floorLegend");
  const pinsEl = document.getElementById("floorPins");
  const floorImg = document.getElementById("floorplanImg");
  const floorNote = document.getElementById("floorNote");
  const previewImg = document.getElementById("roomPreviewImg");
  const previewTitle = document.getElementById("roomPreviewTitle");
  const previewDesc = document.getElementById("roomPreviewDesc");

  function setRoom(id) {
    activeRoomId = id;
    const room = ROOMS.find((r) => r.id === id) || ROOMS[0];
    previewImg.src = room.img;
    previewImg.alt = room.name;
    previewTitle.textContent = `${room.id}. ${room.name}`;
    previewDesc.textContent = room.desc;
    document.querySelectorAll(".legend-btn").forEach((b) =>
      b.classList.toggle("is-active", Number(b.dataset.room) === id)
    );
    document.querySelectorAll(".floor-pin").forEach((p) =>
      p.classList.toggle("is-active", Number(p.dataset.room) === id)
    );
  }

  function renderFloor(floor) {
    currentFloor = floor;
    floorImg.src = floor === 1 ? "assets/floorplan-lt1.webp" : "assets/floorplan-lt2.webp";
    floorImg.alt = `Denah Lantai ${floor} Type 115`;
    floorNote.textContent = `Menampilkan Denah Lantai ${floor} — Klik pin bernomor untuk melihat detail & foto ruangan.`;
    pinsEl.innerHTML = "";
    (PINS[floor] || []).forEach((pin) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "floor-pin" + (pin.id === activeRoomId ? " is-active" : "");
      b.style.left = `${pin.x}%`;
      b.style.top = `${pin.y}%`;
      b.dataset.room = pin.id;
      const room = ROOMS.find((r) => r.id === pin.id);
      b.textContent = String(pin.id);
      b.title = room ? room.name : "";
      b.setAttribute("aria-label", room ? room.name : `Ruang ${pin.id}`);
      b.addEventListener("click", () => setRoom(pin.id));
      pinsEl.appendChild(b);
    });
    document.querySelectorAll(".floor-tab").forEach((t) => {
      const act = Number(t.dataset.floor) === floor;
      t.classList.toggle("is-active", act);
      t.setAttribute("aria-selected", String(act));
    });
  }

  if (legendEl && pinsEl) {
    ROOMS.forEach((r) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "legend-btn" + (r.id === activeRoomId ? " is-active" : "");
      btn.dataset.room = r.id;
      btn.innerHTML = `<b>${r.id}</b><span>${r.name}</span>`;
      btn.addEventListener("click", () => {
        setRoom(r.id);
        if (r.id === 8 && currentFloor !== 2) renderFloor(2);
        if ((r.id === 3 || r.id === 4 || r.id === 5 || r.id === 7) && currentFloor !== 1) renderFloor(1);
      });
      legendEl.appendChild(btn);
    });
    document.querySelectorAll(".floor-tab").forEach((tab) =>
      tab.addEventListener("click", () => renderFloor(Number(tab.dataset.floor)))
    );
    renderFloor(1);
    setRoom(3);
  }

  // 5. Gallery Filters & Lightbox
  const galleryItems = Array.from(document.querySelectorAll("#galleryGrid .gallery-item"));
  const innerTriggers = Array.from(document.querySelectorAll(".gallery-trigger"));
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbTitle = document.getElementById("lbTitle");
  const lbCounter = document.getElementById("lbCounter");
  let lbList = [];
  let lbIdx = 0;

  function buildLbList() {
    const g = galleryItems.map((el) => ({
      src: el.querySelector("img").src,
      title: el.dataset.title || el.querySelector("strong").textContent
    }));
    const ic = innerTriggers.map((el) => ({
      src: el.dataset.src || el.querySelector("img").src,
      title: el.dataset.title || "Innercourt"
    }));
    return g.concat(ic);
  }
  function openLb(src, title) {
    lbList = buildLbList();
    lbIdx = Math.max(0, lbList.findIndex((i) => i.src === src));
    showLb();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function showLb() {
    const item = lbList[lbIdx];
    if (!item) return;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbCounter.textContent = `${lbIdx + 1} / ${lbList.length}`;
  }
  function closeLb() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  galleryItems.forEach((el) =>
    el.addEventListener("click", () => openLb(el.querySelector("img").src, el.dataset.title))
  );
  innerTriggers.forEach((el) =>
    el.addEventListener("click", () => openLb(el.querySelector("img").src, el.dataset.title))
  );
  if (lb) {
    document.getElementById("lbClose").addEventListener("click", closeLb);
    document.getElementById("lbPrev").addEventListener("click", () => {
      lbIdx = (lbIdx - 1 + lbList.length) % lbList.length;
      showLb();
    });
    document.getElementById("lbNext").addEventListener("click", () => {
      lbIdx = (lbIdx + 1) % lbList.length;
      showLb();
    });
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") { lbIdx = (lbIdx - 1 + lbList.length) % lbList.length; showLb(); }
      if (e.key === "ArrowRight") { lbIdx = (lbIdx + 1) % lbList.length; showLb(); }
    });
  }

  document.querySelectorAll("#galleryFilters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const f = pill.dataset.gfilter;
      document.querySelectorAll("#galleryFilters .filter-pill").forEach((p) => p.classList.toggle("is-active", p === pill));
      if (f === "innercourt") {
        document.querySelector(".innercourt-band")?.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      galleryItems.forEach((item) => {
        item.classList.toggle("is-hidden", f !== "all" && item.dataset.cat !== f);
      });
    });
  });

  // 6. Siteplan Interaktif (33 Unit Rumah + 5 Ruko)
  const STATUS_LABEL = { available: "Tersedia", booked: "Booking", sold: "Terjual" };
  const overrides = cfg.unitOverrides || {};
  const bmeta = cfg.blockMeta || {};
  const UNITS = [];

  for (let i = 1; i <= 13; i++) {
    const code = `A-${String(i).padStart(2, "0")}`;
    const o = overrides[code] || {};
    UNITS.push({ code, block: "A", area: o.area || 98, status: o.status || "available", note: o.note || "" });
  }
  for (let i = 1; i <= 13; i++) {
    const code = `B-${String(i).padStart(2, "0")}`;
    const o = overrides[code] || {};
    UNITS.push({ code, block: "B", area: o.area || (i === 13 ? 89 : 98), status: o.status || "available", note: o.note || "" });
  }
  for (let i = 1; i <= 7; i++) {
    const code = `C-${String(i).padStart(2, "0")}`;
    const o = overrides[code] || {};
    UNITS.push({ code, block: "C", area: o.area || (i === 1 ? 87 : 72), status: o.status || "available", note: o.note || "" });
  }
  for (let i = 5; i >= 1; i--) {
    const code = `RUKO-${i}`;
    const o = overrides[code] || {};
    UNITS.push({ code, block: "R", label: `Ruko ${i}`, area: o.area || null, status: o.status || "available", note: o.note || "Unit komersial menghadap jalan poros utama kawasan." });
  }

  let selectedUnit = UNITS.find((u) => u.code === "A-03") || UNITS[0];

  function updateCounts() {
    const avail = UNITS.filter((u) => u.status === "available").length;
    const booked = UNITS.filter((u) => u.status === "booked").length;
    const sold = UNITS.filter((u) => u.status === "sold").length;
    const ca = document.getElementById("cntAvailable");
    const cb = document.getElementById("cntBooked");
    const cs = document.getElementById("cntSold");
    if (ca) ca.textContent = String(avail);
    if (cb) cb.textContent = String(booked);
    if (cs) cs.textContent = String(sold);
  }

  function renderDetail(u) {
    selectedUnit = u;
    const meta = bmeta[u.block] || { label: `Blok ${u.block}`, type: "-", spec: "-", indicativePrice: 750000000 };
    const st = document.getElementById("udStatus");
    st.className = `status-pill is-${u.status}`;
    st.textContent = STATUS_LABEL[u.status] || u.status;
    document.getElementById("udTitle").textContent = u.label || u.code;
    document.getElementById("udBlock").textContent = meta.label;
    document.getElementById("udType").textContent = meta.type;
    document.getElementById("udArea").textContent = u.area ? `${u.area} m²` : "Konfirmasi marketing";
    document.getElementById("udSpec").textContent = meta.spec;
    document.getElementById("udPrice").textContent = cfg.showIndicativePrices
      ? formatRp(meta.indicativePrice)
      : "Hubungi Marketing";
    document.getElementById("udNote").textContent =
      u.note || (u.status === "sold"
        ? "Unit ini telah terjual. Silakan pilih kavling lain yang masih tersedia."
        : "Tersedia untuk survey lokasi & konsultasi skema pembayaran bersama tim marketing.");

    const waBtn = document.getElementById("udWaBtn");
    waBtn.href = buildWa(
      `Halo Marketing ${cfg.companyName} (${cfg.roleLabel}),\nSaya tertarik dengan unit *${u.label || u.code}* (${meta.label}${u.area ? `, LT ${u.area} m²` : ""}).\nMohon info ketersediaan terbaru, pricelist, dan promo DP. Terima kasih!`
    );
    document.querySelectorAll(".sp-lot").forEach((el) =>
      el.classList.toggle("is-selected", el.dataset.code === u.code)
    );
  }

  function makeLotBtn(u, extraClass) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `sp-lot is-${u.status}` + (extraClass ? ` ${extraClass}` : "") + (u.code === selectedUnit.code ? " is-selected" : "");
    btn.dataset.code = u.code;
    btn.dataset.block = u.block;
    btn.innerHTML = u.block === "R"
      ? `<span>${u.label}</span>`
      : `<span>${u.code.replace("-", "")}</span><small>${u.area}m²</small>`;
    btn.title = `${u.label || u.code} — ${STATUS_LABEL[u.status]}${u.area ? ` (${u.area} m²)` : ""}`;
    btn.addEventListener("click", () => renderDetail(u));
    return btn;
  }

  const rowA = document.getElementById("spRowA");
  const rowB = document.getElementById("spRowB");
  const rowC = document.getElementById("spRowC");
  const rukoList = document.getElementById("spRukoList");
  if (rowA && rowB && rowC && rukoList) {
    const su = document.createElement("div");
    su.className = "sp-facility-box";
    su.innerHTML = `<span>SARANA UMUM</span><small>250 m²</small>`;
    rowA.appendChild(su);
    UNITS.filter((u) => u.block === "A").forEach((u) => rowA.appendChild(makeLotBtn(u)));
    UNITS.filter((u) => u.block === "B").forEach((u) => rowB.appendChild(makeLotBtn(u)));
    UNITS.filter((u) => u.block === "C").forEach((u) => rowC.appendChild(makeLotBtn(u)));
    const rth = document.createElement("div");
    rth.className = "sp-rth-box";
    rth.textContent = "RTH & TAMAN";
    rowC.appendChild(rth);
    UNITS.filter((u) => u.block === "R").forEach((u) => rukoList.appendChild(makeLotBtn(u, "ruko")));
    updateCounts();
    renderDetail(selectedUnit);
  }

  const spBoard = document.getElementById("siteplanBoard");
  const toggleRawBtn = document.getElementById("toggleRawMapBtn");
  if (toggleRawBtn && spBoard) {
    toggleRawBtn.addEventListener("click", () => {
      const raw = spBoard.classList.toggle("show-raw");
      toggleRawBtn.classList.toggle("is-active", raw);
      toggleRawBtn.textContent = raw ? "Kembali ke Peta Interaktif" : "Lihat Peta Asli PDF";
    });
  }

  document.querySelectorAll("#spBlockFilters .sp-tab[data-block]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const b = tab.dataset.block;
      spBoard.classList.remove("show-raw");
      if (toggleRawBtn) {
        toggleRawBtn.classList.remove("is-active");
        toggleRawBtn.textContent = "Lihat Peta Asli PDF";
      }
      document.querySelectorAll("#spBlockFilters .sp-tab[data-block]").forEach((t) =>
        t.classList.toggle("is-active", t === tab)
      );
      document.querySelectorAll(".sp-lot").forEach((el) => {
        el.classList.toggle("is-dimmed", b !== "all" && el.dataset.block !== b);
      });
    });
  });

  // 7. Surrounding Areas Filter
  document.querySelectorAll("#distanceFilters .filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const min = pill.dataset.dfilter;
      document.querySelectorAll("#distanceFilters .filter-pill").forEach((p) => p.classList.toggle("is-active", p === pill));
      document.querySelectorAll("#distanceList .distance-group").forEach((g) => {
        g.classList.toggle("is-hidden", min !== "all" && g.dataset.min !== min);
      });
    });
  });

  // 8. KPR Calculator
  const kprPrice = document.getElementById("kprPrice");
  const kprDp = document.getElementById("kprDp");
  const kprTenor = document.getElementById("kprTenor");
  const kprRate = document.getElementById("kprRate");

  function calcKpr() {
    if (!kprPrice) return;
    const price = Number(kprPrice.value);
    const dpPct = Number(kprDp.value);
    const years = Number(kprTenor.value);
    const annualRate = Number(kprRate.value);
    const dpAmt = price * (dpPct / 100);
    const loan = Math.max(0, price - dpAmt);
    const n = years * 12;
    const r = annualRate / 100 / 12;
    const monthly = r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    document.getElementById("kprPriceLbl").textContent = formatRp(price);
    document.getElementById("kprDpLbl").textContent = `${dpPct}%`;
    document.getElementById("kprTenorLbl").textContent = `${years} Tahun`;
    document.getElementById("kprRateLbl").textContent = `${annualRate}%`;
    document.getElementById("kprMonthly").textContent = formatRp(monthly);
    document.getElementById("kprDpAmt").textContent = formatRp(dpAmt);
    document.getElementById("kprLoanAmt").textContent = formatRp(loan);
  }
  [kprPrice, kprDp, kprTenor, kprRate].forEach((el) => el && el.addEventListener("input", calcKpr));
  if (kprPrice && cfg.defaultKprPrice) {
    kprPrice.value = String(cfg.defaultKprPrice);
  }
  calcKpr();

  const udKprBtn = document.getElementById("udKprBtn");
  if (udKprBtn) {
    udKprBtn.addEventListener("click", () => {
      const meta = bmeta[selectedUnit.block];
      if (meta && meta.indicativePrice && kprPrice) {
        kprPrice.value = String(meta.indicativePrice);
        calcKpr();
      }
      const sfUnit = document.getElementById("sfUnit");
      if (sfUnit) sfUnit.value = selectedUnit.label || selectedUnit.code;
      document.getElementById("survey")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // 9. Survey Form -> WhatsApp
  const sf = document.getElementById("surveyForm");
  if (sf) {
    sf.addEventListener("submit", (e) => {
      e.preventDefault();
      const project = (document.getElementById("sfProject") ? document.getElementById("sfProject").value : "Konsultasi Villa");
      const name = document.getElementById("sfName").value.trim();
      const phone = document.getElementById("sfPhone").value.trim();
      const unit = document.getElementById("sfUnit").value.trim();
      const date = document.getElementById("sfDate").value;
      const note = document.getElementById("sfNote").value.trim();
      const lines = [
        `Halo Marketing ${cfg.companyName} (${cfg.roleLabel}),`,
        `Saya ingin menjadwalkan *Survey Lokasi*:`,
        `• Proyek Villa: ${project}`,
        `• Nama: ${name}`,
        `• No. WA: ${phone}`,
        unit ? `• Minat Unit: ${unit}` : null,
        date ? `• Tanggal Survey: ${date}` : null,
        note ? `• Catatan: ${note}` : null
      ].filter(Boolean);
      window.open(buildWa(lines.join("\n")), "_blank", "noopener,noreferrer");
    });
  }
})();
