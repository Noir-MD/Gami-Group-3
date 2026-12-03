const CORRIDORS = {
  m1: {
    id: "m1",
    code: "M1",
    fleet: "Armada M1-04",
    badgeClass: "corridor-m1",
    name: "Koridor I Malang Raya",
    originStop: "Halte Landungsari",
    destStop: "Halte Veteran",
    route: "Landungsari - Veteran",
    durationMin: 32,
    distanceKm: 10,
    saveMoney: 7500,
    saveCo2: 0.4,
    totalStops: 6,
    exploredStops: 2,
    unlocked: true,
    nextStamp: "Stempel Halte Veteran"
  },
  k1: {
    id: "k1",
    code: "1",
    fleet: "Armada K1-12",
    badgeClass: "corridor-k1",
    name: "Koridor 1 Gerbangkertosusila",
    originStop: "Terminal Purabaya",
    destStop: "Halte Bunder Gresik",
    route: "Sidoarjo - Purabaya - Gresik",
    durationMin: 48,
    distanceKm: 22,
    saveMoney: 12000,
    saveCo2: 0.88,
    totalStops: 8,
    exploredStops: 0,
    unlocked: false,
    nextStamp: "Stempel Terminal Purabaya"
  },
  k5: {
    id: "k5",
    code: "5",
    fleet: "Armada K5-07",
    badgeClass: "corridor-k5",
    name: "Koridor 5 Suramadu",
    originStop: "Terminal Purabaya",
    destStop: "Halte Bangkalan",
    route: "Surabaya - Bangkalan",
    durationMin: 52,
    distanceKm: 26,
    saveMoney: 14000,
    saveCo2: 1.04,
    totalStops: 6,
    exploredStops: 0,
    unlocked: false,
    nextStamp: "Stempel Halte Bangkalan"
  },
  k2: {
    id: "k2",
    code: "2",
    fleet: "Armada K2-05",
    badgeClass: "corridor-k2",
    name: "Koridor 2 Gerbangkertosusila",
    originStop: "Halte Medaeng",
    destStop: "Terminal Kertajaya",
    route: "Surabaya - Mojokerto",
    durationMin: 55,
    distanceKm: 28,
    saveMoney: 14500,
    saveCo2: 1.12,
    totalStops: 7,
    exploredStops: 0,
    unlocked: false,
    nextStamp: "Stempel Terminal Kertajaya"
  },
  m2: {
    id: "m2",
    code: "M2",
    fleet: "Armada M2-03",
    badgeClass: "corridor-m2",
    name: "Koridor II Malang Raya",
    originStop: "Terminal Madyopuro",
    destStop: "Halte Kepanjen",
    route: "Arjosari - Madyopuro - Kepanjen",
    durationMin: 46,
    distanceKm: 20,
    saveMoney: 10500,
    saveCo2: 0.8,
    totalStops: 6,
    exploredStops: 0,
    unlocked: false,
    nextStamp: "Stempel Halte Kepanjen"
  }
};

const STAMPS = [
  {
    id: "veteran",
    code: "M1",
    date: "03 DES",
    name: "Halte Veteran",
    tip: "Gerbang kampus berjarak 2 menit jalan kaki; deretan kantin sarapan terjangkau di sisi utara halte.",
    spot: "Kantin Pagi Jl. Veteran (Rp8.000 - Rp12.000)",
    unlockHint: "Terbuka pada perjalanan ke-1",
    iconPath: `<path d="M22 40V26l10-6 10 6v14M26 40v-8h4v8M34 40v-8h4v8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
  },
  {
    id: "landungsari",
    code: "M1",
    date: "04 DES",
    name: "Halte Landungsari",
    tip: "Titik keberangkatan awal masih lengang sebelum pukul 06.50 dengan bangku tunggu teduh.",
    spot: "Warung Roti Bakar & Susu Segar Terminal",
    unlockHint: "Terbuka pada perjalanan hari ke-2",
    iconPath: `<path d="M20 40l8-14 6 9 4-6 6 11z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>`
  },
  {
    id: "purabaya",
    code: "K1",
    date: "BARU",
    name: "Terminal Purabaya",
    tip: "Simpul transit gratis antarkoridor di bawah 2 jam menuju Surabaya, Sidoarjo, dan Gresik.",
    spot: "Sentra Kuliner Shelter Keberangkatan",
    unlockHint: "Naik Koridor 1 untuk membuka stempel",
    iconPath: `<rect x="21" y="23" width="22" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M21 30h22" stroke="currentColor" stroke-width="2"/>`
  },
  {
    id: "bangkalan",
    code: "K5",
    date: "BARU",
    name: "Halte Bangkalan",
    tip: "Perjalanan melintasi Jembatan Suramadu dengan tarif pelajar tetap Rp2.500.",
    spot: "Nasi Bebek Sinjay & Kuliner Alun-Alun",
    unlockHint: "Naik Koridor 5 untuk membuka wilayah Madura",
    iconPath: `<path d="M20 39h24M26 39V22l-5 12M38 39V22l5 12M26 26h12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
  }
];

const STORY_SLIDES = [
  {
    step: "1 dari 3",
    duration: "0:10",
    title: "Siapkan tiket QRIS di tab Tiket",
    desc: "Pilih tarif Pelajar Rp2.500 (atau Umum Rp5.000), lalu pindai kode QR tepat saat naik dari pintu halte.",
    svg: `
      <svg class="story-art" viewBox="0 0 280 116" aria-hidden="true">
        <rect x="70" y="10" width="140" height="96" rx="14" fill="var(--color-primary)"/>
        <rect x="86" y="24" width="108" height="52" rx="8" fill="var(--color-surface)"/>
        <rect x="122" y="34" width="36" height="32" rx="4" fill="var(--color-ink)"/>
        <rect x="130" y="42" width="20" height="16" fill="var(--color-accent)"/>
        <text x="140" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="var(--color-surface)">TARIF PELAJAR Rp2.500</text>
      </svg>
    `
  },
  {
    step: "2 dari 3",
    duration: "0:20",
    title: "Cocokkan kode koridor di kaca depan",
    desc: "Setiap bus menampilkan kode seperti M1 (Malang Raya) atau K1 (Sda - Sby - Gresik) beserta arah tujuan.",
    svg: `
      <svg class="story-art" viewBox="0 0 280 116" aria-hidden="true">
        <rect x="48" y="22" width="184" height="72" rx="12" fill="var(--color-primary)"/>
        <rect x="62" y="34" width="44" height="28" rx="6" fill="var(--color-accent)"/>
        <text x="84" y="53" text-anchor="middle" font-size="14" font-weight="800" fill="var(--color-ink)">M1</text>
        <rect x="116" y="34" width="102" height="28" rx="6" fill="var(--color-surface)"/>
        <text x="167" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="var(--color-ink)">VETERAN - BATU</text>
      </svg>
    `
  },
  {
    step: "3 dari 3",
    duration: "0:30",
    title: "Berangkat 1 slot lebih awal agar lega",
    desc: "Pilih jadwal berlabel Lega di Rute Rutin supaya terhindar dari kepadatan jam sibuk dan tiba tenang.",
    svg: `
      <svg class="story-art" viewBox="0 0 280 116" aria-hidden="true">
        <rect x="44" y="26" width="192" height="64" rx="12" fill="var(--color-primary-soft)"/>
        <circle cx="80" cy="58" r="18" fill="var(--color-primary)"/>
        <path d="M73 58l5 5 9-10" fill="none" stroke="var(--color-surface)" stroke-width="2.5" stroke-linecap="round"/>
        <text x="110" y="54" font-size="13" font-weight="800" fill="var(--color-ink)">06.42 WIB (Lega)</text>
        <text x="110" y="72" font-size="11" font-weight="600" fill="var(--color-primary-dark)">88% tiba tepat waktu</text>
      </svg>
    `
  }
];

const CORE_DRIVES = ["CD1", "CD2", "CD3", "CD4", "CD5", "CD6", "CD7", "CD8"];

const state = {
  phase: "discovery",
  activeTab: "beranda",
  activeRutinSubtab: "planner",
  activeTicketTab: "reguler",
  payMethod: "qris",
  storyIndex: 0,
  selectedMapCorridor: "m1",
  corridorId: "m1",
  routineLabel: "Jadwal pagi",
  arrivalTime: "07:30",
  bufferMinutes: 25,
  selectedSlotIndex: 0,
  routeNote: "Tunggu di sisi teduh dekat pintu depan",
  optInReminder: true,
  reminderTriggered: false,
  routeSaved: false,
  routeCalibrated: false,
  dayNumber: 1,
  tripsCompleted: 0,
  differentDays: 0,
  daysLeft: 14,
  unlockedStamps: [],
  claimedStampToday: false,
  collectiveTrips: 142,
  crowdStatus: "Lega",
  crowdVoted: false,
  loyaltyQuota: 18,
  loyaltyClaimed: false,
  loyaltyPoints: 0,
  coveredCDs: new Set(["CD1", "CD5", "CD7"]),
  spotlightTitle: "CD1, CD5, CD7: Fase Discovery",
  spotlightDesc: "Pengguna melihat fitur Rute Rutin di dalam Beranda AJAIB dan ringkasan hemat dari teman."
};

function parseTimeToMinutes(hhmm) {
  const [h, m] = (hhmm || "07:30").split(":").map(Number);
  return (Number.isFinite(h) ? h : 7) * 60 + (Number.isFinite(m) ? m : 30);
}

function formatMinutes(totalMin) {
  const norm = ((totalMin % 1440) + 1440) % 1440;
  const h = String(Math.floor(norm / 60)).padStart(2, "0");
  const m = String(norm % 60).padStart(2, "0");
  return `${h}.${m}`;
}

function computeSlots() {
  const corridor = CORRIDORS[state.corridorId] || CORRIDORS.m1;
  const targetMin = parseTimeToMinutes(state.arrivalTime);
  const safeArrival = targetMin - state.bufferMinutes + 9;
  const tightArrival = targetMin - Math.max(4, Math.round(state.bufferMinutes * 0.2));
  const riskyArrival = targetMin + 9;

  return [
    {
      depart: formatMinutes(safeArrival - corridor.durationMin),
      arrive: formatMinutes(safeArrival),
      crowd: "Lega",
      onTime: "88% tepat waktu",
      badge: "Paling aman",
      badgeClass: "pill-tag"
    },
    {
      depart: formatMinutes(tightArrival - corridor.durationMin),
      arrive: formatMinutes(tightArrival),
      crowd: "Sedang",
      onTime: "74% tepat waktu",
      badge: "Cukup pas",
      badgeClass: "pill-tag warn"
    },
    {
      depart: formatMinutes(riskyArrival - corridor.durationMin),
      arrive: formatMinutes(riskyArrival),
      crowd: "Padat",
      onTime: "52% tepat waktu",
      badge: "Berisiko",
      badgeClass: "pill-tag danger"
    }
  ];
}

function setSpotlight(cds, title, desc) {
  cds.forEach(cd => state.coveredCDs.add(cd));
  state.spotlightTitle = title;
  state.spotlightDesc = desc;
}

function showToast(title, msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toastTitle").textContent = title;
  document.getElementById("toastMsg").textContent = msg;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 3200);
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll(".tab-panel").forEach(p => {
    p.classList.toggle("active", p.id === `tab-${tabName}`);
  });
  document.querySelectorAll(".nav-tab").forEach(b => {
    b.classList.toggle("active", b.dataset.tab === tabName);
  });
}

function switchRutinSubtab(subName) {
  state.activeRutinSubtab = subName;
  document.querySelectorAll("#tab-rutin .seg-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.subtab === subName);
  });
  document.querySelectorAll("#tab-rutin .subview").forEach(v => {
    v.classList.toggle("active", v.id === `subview-${subName}`);
  });
}

function syncPhoneOverlayBounds() {
  const shell = document.querySelector(".phone-shell");
  if (!shell) return;
  const r = shell.getBoundingClientRect();
  const root = document.documentElement.style;
  const rightInset = Math.max(0, window.innerWidth - r.right);
  const bottomInset = Math.max(0, window.innerHeight - r.bottom);
  root.setProperty("--phone-left", `${r.left}px`);
  root.setProperty("--phone-top", `${r.top}px`);
  root.setProperty("--phone-width", `${r.width}px`);
  root.setProperty("--phone-height", `${r.height}px`);
  root.setProperty("--phone-inset", `${Math.max(0, r.top)}px ${rightInset}px ${bottomInset}px ${Math.max(0, r.left)}px`);
}

function openPhoneDialog(dialogId) {
  syncPhoneOverlayBounds();
  const dialog = document.getElementById(dialogId);
  if (dialog && !dialog.open) {
    dialog.showModal();
  }
}

function openStoryGuide() {
  state.storyIndex = 0;
  renderStorySlide();
  setSpotlight(["CD5"], "CD5 (Mentorship #61): Panduan Penumpang Baru", "Panduan bergaya Story 30 detik membuat perjalanan pertama terasa akrab bagi pelajar.");
  openPhoneDialog("guideDialog");
  renderDemoPanel();
}

function renderStorySlide() {
  const slide = STORY_SLIDES[state.storyIndex] || STORY_SLIDES[0];
  [0, 1, 2].forEach(i => {
    const bar = document.getElementById(`storyBar${i}`);
    if (bar) bar.classList.toggle("is-done", i <= state.storyIndex);
  });
  const stage = document.getElementById("storyStage");
  stage.innerHTML = `
    <div style="display: flex; justify-content: space-between; font-size: 12px; color: var(--color-dock-muted);">
      <span>Langkah ${slide.step}</span>
      <span class="tabular">${slide.duration}</span>
    </div>
    ${slide.svg}
    <div>
      <h2 style="font-size: 16px; font-weight: 800; color: var(--color-surface);">${slide.title}</h2>
      <p style="font-size: 13px; color: var(--color-dock-muted); margin-top: 4px;">${slide.desc}</p>
    </div>
  `;
}

function renderHomeCard() {
  const card = document.getElementById("homeRoutineCard");
  const slots = computeSlots();
  const slot = slots[state.selectedSlotIndex] || slots[0];
  const corridor = CORRIDORS[state.corridorId] || CORRIDORS.m1;
  const bellCount = document.getElementById("bellCount");
  bellCount.hidden = !state.reminderTriggered;

  if (state.phase === "discovery" && !state.routeSaved) {
    card.className = "surface-card tinted";
    card.innerHTML = `
      <div class="card-head">
        <div>
          <h2 class="card-title">Mulai Rute Rutin di AJAIB</h2>
          <p class="card-sub">Atur jam tiba, cek kepadatan bus dari penumpang lain, dan buka stempel halte.</p>
        </div>
        <span class="pill-tag accent">Fitur Baru</span>
      </div>
      <div class="divider-row">
        <p class="card-sub" style="color: var(--color-ink); font-weight: 600;">Rata-rata penumpang Koridor I hemat Rp7.500 dan 0,40 kg CO2 per perjalanan.</p>
      </div>
      <div class="btn-row">
        <button type="button" class="btn-glow" id="homeStartOnboarding">Mulai rute pertama</button>
        <button type="button" class="btn-ghost" id="homeWatchGuide">Panduan 30 dtk</button>
      </div>
    `;
    document.getElementById("homeStartOnboarding").addEventListener("click", () => {
      state.phase = "onboarding";
      setSpotlight(["CD2", "CD3"], "CD2, CD3: Memulai Onboarding", "Pengguna masuk ke perencana Jadwal Tiba dengan pilihan cadangan waktu.");
      switchTab("rutin");
      switchRutinSubtab("planner");
      renderAll();
    });
    document.getElementById("homeWatchGuide").addEventListener("click", openStoryGuide);
    return;
  }

  card.className = "surface-card";

  if (state.phase === "endgame" || state.differentDays >= 3) {
    card.innerHTML = `
      <div class="card-head">
        <div>
          <h2 class="card-title">${state.routineLabel} (${corridor.code})</h2>
          <p class="card-sub">${corridor.fleet}, kondisi dilaporkan: <strong>${state.crowdStatus}</strong></p>
        </div>
        <span class="pill-tag">Penumpang Rutin</span>
      </div>
      <div class="route-timeline">
        <div class="tl-rail" aria-hidden="true">
          <span class="tl-dot-start"></span>
          <span class="tl-line"></span>
          <span class="tl-dot-end"></span>
        </div>
        <div>
          <div class="tl-stop">${corridor.originStop}</div>
          <div class="tl-stop-sub">Keberangkatan rutin</div>
        </div>
        <div class="tl-time tabular">${slot.depart}</div>
        <div>
          <div class="tl-stop">${corridor.destStop}</div>
          <div class="tl-stop-sub">Estimasi tiba terkalibrasi</div>
        </div>
        <div class="tl-time tabular">${slot.arrive}</div>
      </div>
      <div class="divider-row">
        <p class="card-sub" style="font-weight: 700; color: var(--color-ink);">Bagaimana kondisi bus barusan?</p>
        <div class="chip-row">
          <button type="button" class="chip-btn ${state.crowdStatus === "Lega" && state.crowdVoted ? "active" : ""}" data-crowd="Lega">Bus Lega</button>
          <button type="button" class="chip-btn ${state.crowdStatus === "Sedang" && state.crowdVoted ? "active" : ""}" data-crowd="Sedang">Sedang</button>
          <button type="button" class="chip-btn ${state.crowdStatus === "Padat" && state.crowdVoted ? "active" : ""}" data-crowd="Padat">Padat</button>
        </div>
      </div>
      <div class="btn-row">
        <button type="button" class="btn-primary" id="homeOpenMap">Buka Peta Koridor</button>
        <button type="button" class="btn-secondary" id="homeOpenPromo">Promo Mitra</button>
      </div>
    `;
    card.querySelectorAll("[data-crowd]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.crowdStatus = btn.dataset.crowd;
        state.crowdVoted = true;
        state.collectiveTrips += 1;
        state.loyaltyPoints += 20;
        setSpotlight(["CD1", "CD5"], "CD1, CD5: Kontributor Koridor", "Laporan 1 ketuk memperbarui informasi kepadatan bagi penumpang berikutnya.");
        showToast("Laporan terkirim", `Info kondisi ${state.crowdStatus} diteruskan ke penumpang sejalur.`);
        renderAll();
      });
    });
    document.getElementById("homeOpenMap").addEventListener("click", () => {
      switchTab("rutin");
      switchRutinSubtab("map");
      setSpotlight(["CD4", "CD6", "CD7"], "CD4, CD6, CD7: Peta Eksplorasi Koridor", "Pengguna rutin membuka wilayah koridor Trans Jatim baru di Jawa Timur.");
      renderAll();
    });
    document.getElementById("homeOpenPromo").addEventListener("click", () => {
      switchTab("profil");
      renderAll();
    });
    return;
  }

  const habitTarget = 2;
  const doneCount = Math.min(state.differentDays, habitTarget);
  const ratio = doneCount / habitTarget;
  const cd8Html = state.reminderTriggered ? `
    <div class="cd8-banner">
      <div class="cd8-banner-title">Cadangan waktu tinggal 8 menit</div>
      <p class="cd8-banner-copy">${corridor.fleet} (${slot.crowd}) tiba di halte pukul ${slot.depart} WIB. Geser jadwal kapan saja tanpa penalti.</p>
      <div class="cd8-actions">
        <button type="button" class="btn-glow" id="cd8GoBtn">Berangkat sekarang</button>
        <button type="button" class="btn-ghost" id="cd8ShiftBtn">Geser slot</button>
      </div>
    </div>
  ` : "";

  const statusTag = doneCount >= 2
    ? `<span class="pill-tag">Target 2/2 selesai</span>`
    : `<span class="pill-tag warn tabular">Sisa ${state.daysLeft} hari</span>`;

  card.innerHTML = `
    <div class="card-head">
      <div>
        <h2 class="card-title">${state.routineLabel} (${corridor.code})</h2>
        <p class="card-sub">${corridor.fleet}, kondisi ${slot.crowd}${state.routeCalibrated ? " (terkalibrasi)" : ""}</p>
      </div>
      ${statusTag}
    </div>
    <div class="route-timeline">
      <div class="tl-rail" aria-hidden="true">
        <span class="tl-dot-start"></span>
        <span class="tl-line"></span>
        <span class="tl-dot-end"></span>
      </div>
      <div>
        <div class="tl-stop">${corridor.originStop}</div>
        <div class="tl-stop-sub">${state.routeNote || "Siap di halte"}</div>
      </div>
      <div class="tl-time tabular">${slot.depart}</div>
      <div>
        <div class="tl-stop">${corridor.destStop}</div>
        <div class="tl-stop-sub">Target jadwal ${state.arrivalTime}</div>
      </div>
      <div class="tl-time tabular">${slot.arrive}</div>
    </div>
    <div class="progress-track" style="--progress-scale: ${ratio};" aria-label="Progres rutinitas 14 hari">
      <div class="progress-fill"></div>
    </div>
    <p class="card-sub tabular" style="margin-top: 8px;">Rutinitas 14 hari: <strong>${doneCount} dari 2 hari berbeda</strong></p>
    ${cd8Html}
    <div class="btn-row">
      <button type="button" class="btn-glow" id="homeCheckinBtn">${doneCount === 1 ? "Catat tiba hari ke-2" : "Catat tiba"}</button>
      <button type="button" class="btn-ghost" id="homeEditRouteBtn">Ubah jadwal</button>
    </div>
  `;

  if (state.reminderTriggered) {
    document.getElementById("cd8GoBtn").addEventListener("click", () => {
      state.reminderTriggered = false;
      openArrivalFlow();
    });
    document.getElementById("cd8ShiftBtn").addEventListener("click", () => {
      state.reminderTriggered = false;
      state.selectedSlotIndex = Math.min(state.selectedSlotIndex + 1, 2);
      showToast("Jadwal digeser", "Keberangkatan dialihkan ke jam berikutnya tanpa penalti.");
      renderAll();
    });
  }

  document.getElementById("homeCheckinBtn").addEventListener("click", openArrivalFlow);
  document.getElementById("homeEditRouteBtn").addEventListener("click", () => {
    switchTab("rutin");
    switchRutinSubtab("planner");
  });
}

function renderSlots() {
  const list = document.getElementById("slotList");
  const slots = computeSlots();
  list.innerHTML = slots.map((s, idx) => `
    <button type="button" class="slot-option ${state.selectedSlotIndex === idx ? "selected" : ""}" data-slot-idx="${idx}">
      <div>
        <div class="slot-time tabular">Berangkat ${s.depart} WIB</div>
        <div class="slot-meta tabular">Estimasi tiba ${s.arrive} WIB (${s.crowd}, ${s.onTime})</div>
      </div>
      <span class="${s.badgeClass}">${s.badge}</span>
    </button>
  `).join("");

  list.querySelectorAll(".slot-option").forEach(btn => {
    btn.addEventListener("click", () => {
      state.selectedSlotIndex = Number(btn.dataset.slotIdx);
      setSpotlight(["CD3", "CD5"], "CD3, CD5: Meaningful Choices & Conformity Anchor", "Pengguna membandingkan jam lega vs padat berdasarkan riwayat ketepatan waktu penumpang.");
      renderSlots();
      renderDemoPanel();
    });
  });
}

function buildStampSvg(st, unlocked) {
  if (!unlocked) {
    return `
      <svg class="stamp-crest" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="28" fill="var(--color-surface)" stroke="var(--color-border)" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="24" y="30" width="16" height="13" rx="3" fill="none" stroke="var(--color-muted)" stroke-width="2.2"/>
        <path d="M27 30v-4a5 5 0 0110 0v4" fill="none" stroke="var(--color-muted)" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    `;
  }
  return `
    <svg class="stamp-crest" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="var(--color-primary-soft)" stroke="var(--color-primary)" stroke-width="2"/>
      <circle cx="32" cy="32" r="24" fill="none" stroke="var(--color-primary)" stroke-width="1.2" stroke-dasharray="3 2"/>
      <g color="var(--color-primary-dark)">${st.iconPath}</g>
      <text x="32" y="18" text-anchor="middle" font-size="8.5" font-weight="800" fill="var(--color-primary-dark)">${st.code}</text>
      <text x="32" y="51" text-anchor="middle" font-size="7.5" font-weight="800" fill="var(--color-accent-dark)">${st.date}</text>
    </svg>
  `;
}

function renderStamps() {
  const grid = document.getElementById("stampGrid");
  const pill = document.getElementById("stampCounterPill");
  const banner = document.getElementById("stampCapBanner");
  pill.textContent = `${state.unlockedStamps.length}/${STAMPS.length} terbuka`;

  if (state.claimedStampToday) {
    banner.hidden = false;
    banner.textContent = "Batas 1 stempel halte baru per hari telah tercapai. Lanjutkan perjalanan di hari berbeda untuk membuka halte berikutnya.";
  } else {
    banner.hidden = true;
  }

  grid.innerHTML = STAMPS.map(st => {
    const unlocked = state.unlockedStamps.includes(st.id);
    return `
      <button type="button" class="stamp-card ${unlocked ? "" : "is-locked"}" data-stamp-id="${st.id}">
        ${buildStampSvg(st, unlocked)}
        <span class="stamp-name">${st.name}</span>
        <span class="stamp-tip">${unlocked ? "Ketuk untuk info sekitar halte" : st.unlockHint}</span>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".stamp-card").forEach(btn => {
    btn.addEventListener("click", () => openStampDetail(btn.dataset.stampId));
  });
}

function openStampDetail(stampId) {
  const st = STAMPS.find(item => item.id === stampId) || STAMPS[0];
  const unlocked = state.unlockedStamps.includes(st.id);
  const dialog = document.getElementById("stampDetailDialog");
  const body = document.getElementById("stampDetailBody");

  setSpotlight(["CD4", "CD6", "CD7"], "CD4, CD6, CD7: Detail Stempel Halte", unlocked
    ? "Kartu stempel menampilkan akses jalan kaki dan kuliner sekitar halte."
    : "Stempel terkunci memberi pratinjau hadiah (Dangling) dengan batas klaim 1 per hari.");

  body.innerHTML = `
    <form method="dialog">
      <div class="dialog-head">
        <h1 class="dialog-title" id="stampDetailTitle">${st.name}</h1>
        <button type="submit" class="dialog-close" aria-label="Tutup">×</button>
      </div>
      <div style="display: flex; align-items: center; gap: 16px;">
        ${buildStampSvg(st, unlocked)}
        <div>
          <span class="pill-tag ${unlocked ? "" : "warn"}">${unlocked ? "Stempel Terkumpul" : "Belum Terbuka"}</span>
          <p class="card-sub">${unlocked ? st.tip : st.unlockHint}</p>
        </div>
      </div>
      <div class="divider-row">
        <strong class="card-title">Rekomendasi sekitar halte</strong>
        <p class="card-sub">${unlocked ? st.spot : "Terbuka otomatis saat kamu tiba di halte koridor ini."}</p>
      </div>
      <div class="btn-row">
        <button type="submit" class="btn-primary" autofocus>Tutup</button>
      </div>
    </form>
  `;
  openPhoneDialog("stampDetailDialog");
  renderDemoPanel();
}

function renderMapDetail() {
  const c = CORRIDORS[state.selectedMapCorridor] || CORRIDORS.m1;
  const pill = document.getElementById("mapUnlockedPill");
  const unlockedCount = Object.values(CORRIDORS).filter(item => item.unlocked).length;
  pill.textContent = `${unlockedCount}/5 koridor`;

  ["m1", "k1", "k2", "k5", "m2"].forEach(id => {
    const p = document.getElementById(`path-${id}`);
    if (!p) return;
    p.setAttribute("stroke", CORRIDORS[id].unlocked ? `var(--corridor-${id})` : "var(--corridor-fog)");
  });

  const detail = document.getElementById("mapDetailCard");
  const canPlan = c.id === "m1" || c.id === "k1" || c.id === "k5";

  detail.innerHTML = `
    <div class="card-head">
      <div style="display: flex; align-items: center; gap: 12px;">
        <span class="corridor-badge ${c.badgeClass}">${c.code}</span>
        <div>
          <h3 class="card-title">${c.name}</h3>
          <p class="card-sub">${c.route}</p>
        </div>
      </div>
      <span class="pill-tag ${c.unlocked ? "" : "warn"}">${c.unlocked ? "Aktif" : "Belum dijelajahi"}</span>
    </div>
    <p class="card-sub divider-row">${c.unlocked
      ? `Kamu telah membuka ${c.exploredStops} dari ${c.totalStops} halte utama di koridor ini.`
      : `${c.nextStamp} akan terbuka otomatis setelah perjalanan pertamamu di koridor ini.`}</p>
    ${canPlan ? `
      <div class="btn-row">
        <button type="button" class="btn-secondary" id="planThisCorridorBtn">Atur jadwal di koridor ini</button>
      </div>
    ` : ""}
  `;

  const planBtn = document.getElementById("planThisCorridorBtn");
  if (planBtn) {
    planBtn.addEventListener("click", () => {
      state.corridorId = c.id;
      document.getElementById("corridorSelect").value = c.id;
      switchRutinSubtab("planner");
      renderAll();
    });
  }
}

function buildRealisticQrSvg() {
  const cells = [
    [1,1,1,1,1,1,1,0,1,0,1,1,0,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,1,0,1,0,1,0,0,0,0,0,0,1],
    [1,0,1,1,1,0,1,0,1,1,1,0,0,1,0,1,1,1,0,0,1],
    [1,0,1,1,1,0,1,0,0,0,1,1,0,1,0,1,1,1,0,0,1],
    [1,0,1,1,1,0,1,0,1,0,0,1,0,1,0,1,1,1,0,0,1],
    [1,0,0,0,0,0,1,0,1,1,0,0,0,1,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,1,1],
    [0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0],
    [1,1,0,1,0,1,1,1,1,0,1,1,0,1,1,0,1,0,1,1,0],
    [0,1,1,0,1,0,0,1,0,1,0,0,1,0,1,1,0,1,0,0,1],
    [1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,0,1,1,1,0,1],
    [0,1,0,0,1,1,0,1,0,0,1,1,0,1,0,1,0,0,1,1,0],
    [1,1,0,1,1,0,1,0,1,1,0,1,1,0,1,1,0,1,0,1,1],
    [0,0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,1,1,0,0,1],
    [1,1,1,1,1,1,1,0,0,1,1,1,0,1,1,0,0,1,1,0,1],
    [1,0,0,0,0,0,1,0,1,0,0,1,1,0,0,1,1,0,1,1,0],
    [1,0,1,1,1,0,1,0,1,1,0,0,1,1,1,0,1,1,0,0,1],
    [1,0,1,1,1,0,1,0,0,1,1,0,1,0,1,1,0,1,1,0,1],
    [1,0,1,1,1,0,1,0,1,0,1,1,0,1,0,0,1,0,1,1,0],
    [1,0,0,0,0,0,1,0,0,1,0,1,1,0,1,1,0,1,0,0,1],
    [1,1,1,1,1,1,1,0,1,1,1,0,1,1,0,1,1,0,1,1,1]
  ];
  let rects = "";
  for (let r = 0; r < 21; r++) {
    for (let c = 0; c < 21; c++) {
      if (cells[r][c]) {
        rects += `<rect x="${c * 2 + 1}" y="${r * 2 + 1}" width="2" height="2" fill="var(--color-ink)"/>`;
      }
    }
  }
  return `<svg class="qr-svg" viewBox="0 0 44 44" aria-label="Kode QR tiket aktif">${rects}</svg>`;
}

function renderTickets() {
  const container = document.getElementById("ticketContent");
  const corridor = CORRIDORS[state.corridorId] || CORRIDORS.m1;

  if (state.activeTicketTab === "luxury") {
    const luxRoutes = [
      { code: "LXI", route: "Sidoarjo - Surabaya - Gresik (Umum)", price: "Rp30.000" },
      { code: "LXI", route: "Surabaya - Sidoarjo (Umum)", price: "Rp15.000" },
      { code: "LXIV", route: "Gresik - Surabaya (Umum)", price: "Rp20.000" },
      { code: "LXIV", route: "Lamongan - Surabaya (Umum)", price: "Rp40.000" }
    ];
    container.innerHTML = luxRoutes.map(item => `
      <div class="ticket-pass" style="margin-bottom: 12px;">
        <div class="card-head">
          <div>
            <span style="font-size: 11px; font-weight: 800; opacity: 0.9;">KORIDOR ${item.code}</span>
            <h2 style="font-size: 15px; font-weight: 800; margin-top: 4px;">${item.route}</h2>
          </div>
          <span class="pill-tag tabular">${item.price}</span>
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; font-size: 12px; opacity: 0.92;">
          <span>Kursi terjamin dan port USB</span>
          <span class="pill-tag">Tersedia</span>
        </div>
      </div>
    `).join("");
    return;
  }

  if (state.activeTicketTab === "riwayat") {
    container.innerHTML = `
      <div class="surface-card">
        <div class="card-head">
          <h2 class="card-title">Riwayat Tiket (${state.tripsCompleted} perjalanan rutin)</h2>
          <span class="pill-tag">Lunas</span>
        </div>
        <div class="divider-row" style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong class="card-title">${corridor.name}</strong>
            <p class="card-sub">${corridor.originStop} ke ${corridor.destStop}</p>
          </div>
          <span class="pill-tag tabular">Rp2.500</span>
        </div>
        <div class="divider-row" style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong class="card-title">Struk Digital #INV-80419</strong>
            <p class="card-sub">Pembayaran QRIS Instan</p>
          </div>
          <span class="card-sub tabular">Selesai</span>
        </div>
        <div class="divider-row" style="display: flex; justify-content: space-between; align-items: center;">
          <div>
            <strong class="card-title">Transit Antarkoridor (&lt;2 jam)</strong>
            <p class="card-sub">Otomatis bebas biaya tambahan</p>
          </div>
          <span class="pill-tag">Rp0</span>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="ticket-pass">
      <div class="card-head">
        <div>
          <span style="font-size: 11px; font-weight: 700; opacity: 0.9;">KODE TIKET TJT-M1-0842</span>
          <h2 style="font-size: 17px; font-weight: 800; margin-top: 4px;">${corridor.name}</h2>
        </div>
        <span class="pill-tag tabular">Rp2.500</span>
      </div>
      <div class="ticket-qr-row">
        <div>
          <strong style="font-size: 13px;">Pelajar / Mahasiswa (Aktif)</strong>
          <p class="card-sub">${corridor.originStop} ke ${corridor.destStop}</p>
          <p class="card-sub tabular">Transit gratis berlaku 01:48:20</p>
        </div>
        ${buildRealisticQrSvg()}
      </div>
      <button type="button" class="btn-glow btn-full" id="ticketCheckinBtn">Pindai QR dan catat tiba</button>
    </div>

    <div class="surface-card">
      <h3 class="card-title"> Metode Pembayaran Tersimpan</h3>
      <button type="button" class="pay-method-row btn-full ${state.payMethod === "qris" ? "selected" : ""}" data-pay="qris">
        <strong>QRIS Instan</strong>
        <span class="pill-tag">Utama</span>
      </button>
      <button type="button" class="pay-method-row btn-full ${state.payMethod === "astrapay" ? "selected" : ""}" data-pay="astrapay">
        <strong>AstraPay</strong>
        <span class="card-sub" style="margin: 0;">Terhubung</span>
      </button>
    </div>
  `;

  document.getElementById("ticketCheckinBtn").addEventListener("click", openArrivalFlow);
  container.querySelectorAll("[data-pay]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.payMethod = btn.dataset.pay;
      renderTickets();
    });
  });
}

function renderProfile() {
  const container = document.getElementById("profileContent");
  const corridor = CORRIDORS[state.corridorId] || CORRIDORS.m1;
  const totalRp = (state.tripsCompleted * corridor.saveMoney).toLocaleString("id-ID");
  const totalMin = state.tripsCompleted * corridor.durationMin;
  const totalCo2 = (state.tripsCompleted * corridor.saveCo2).toFixed(2).replace(".", ",");
  const tierName = state.differentDays >= 3 ? "Penumpang Rutin" : state.differentDays >= 2 ? "Rute Teruji" : "Penumpang Baru";

  container.innerHTML = `
    <div class="surface-card">
      <div class="card-head">
        <div class="profile-hero-row">
          <div class="avatar-circle" aria-hidden="true">AV</div>
          <div>
            <h2 class="card-title">Avicenna</h2>
            <p class="card-sub">${tierName} (${state.tripsCompleted} perjalanan)</p>
          </div>
        </div>
        <span class="pill-tag tabular">${state.loyaltyPoints} poin</span>
      </div>
    </div>

    <div class="surface-card">
      <h2 class="card-title">Ringkasan Hemat</h2>
      <p class="card-sub">Estimasi penghematan dibanding sepeda motor pribadi (parameter IPCC, KLHK, ITDP).</p>
      <div class="stats-grid">
        <div class="stat-tile">
          <div class="stat-val tabular">Rp${totalRp}</div>
          <div class="stat-label">Hemat ongkos</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val tabular">${totalMin} mnt</div>
          <div class="stat-label">Waktu bebas menyetir</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val tabular">${totalCo2} kg</div>
          <div class="stat-label">Pengurangan CO2</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val tabular">${state.collectiveTrips}</div>
          <div class="stat-label">Perjalanan sekoridor</div>
        </div>
      </div>
    </div>

    <div class="surface-card">
      <h2 class="card-title">Lencana Pencapaian</h2>
      <div class="badge-grid">
        <div class="badge-item ${state.tripsCompleted >= 1 ? "" : "is-locked"}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.8 12.2l2.2 2.2 4.4-4.5"/></svg>
          <span>Perjalanan 1</span>
        </div>
        <div class="badge-item ${state.differentDays >= 2 ? "" : "is-locked"}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/></svg>
          <span>Rute Teruji</span>
        </div>
        <div class="badge-item ${state.crowdVoted ? "" : "is-locked"}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20V10M6 20v-4M18 20v-8"/></svg>
          <span>Kontributor</span>
        </div>
      </div>
    </div>

    <div class="surface-card">
      <div class="card-head">
        <div>
          <h2 class="card-title">Promo Loyalitas Mitra Halte</h2>
          <p class="card-sub">Potongan sarapan mitra UMKM di sekitar halte utama.</p>
        </div>
        <span class="pill-tag warn tabular">${state.loyaltyQuota}/20 kuota</span>
      </div>
      <div class="btn-row">
        <button type="button" class="btn-secondary" id="claimLoyaltyBtn" ${state.loyaltyClaimed ? "disabled" : ""}>${state.loyaltyClaimed ? "Kupon tersimpan di akun" : "Klaim kupon mingguan"}</button>
      </div>
    </div>

    <h2 class="section-title">Pengaturan Akun</h2>
    <div class="menu-list">
      <div class="menu-item">
        <div>
          <strong class="card-title">Status Tarif Khusus</strong>
          <p class="card-sub">Pelajar / Mahasiswa terverifikasi (Rp2.500)</p>
        </div>
        <span class="pill-tag">Aktif</span>
      </div>
      <div class="menu-item">
        <div>
          <strong class="card-title">Kartu Multi Trip dan Tradisi</strong>
          <p class="card-sub">Tersambung ke akun AJAIB</p>
        </div>
        <svg class="menu-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
      </div>
      <div class="menu-item">
        <div>
          <strong class="card-title">Bahasa dan Notifikasi</strong>
          <p class="card-sub">Bahasa Indonesia</p>
        </div>
        <svg class="menu-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
      </div>
    </div>
    <p class="app-version-note tabular">TRANSJATIM - AJAIB v2.4.0 (Dishub Provinsi Jawa Timur)</p>
  `;

  document.getElementById("claimLoyaltyBtn").addEventListener("click", () => {
    if (state.tripsCompleted < 2) {
      showToast("Selesaikan rute rutin", "Capai 2 perjalanan di hari berbeda untuk membuka kupon mitra.");
      return;
    }
    state.loyaltyClaimed = true;
    state.loyaltyQuota = Math.max(0, state.loyaltyQuota - 1);
    setSpotlight(["CD6", "CD2"], "CD6, CD2: Kupon Loyalitas Mitra", "Penawaran kuota mingguan sebagai apresiasi tambahan bagi penumpang rutin.");
    showToast("Kupon berhasil diklaim", "Tunjukkan kode kupon saat mampir di mitra halte.");
    renderAll();
  });
}

function openArrivalFlow() {
  const dialog = document.getElementById("arrivalDialog");
  const body = document.getElementById("arrivalDialogBody");
  const corridor = CORRIDORS[state.corridorId] || CORRIDORS.m1;
  const slots = computeSlots();
  const slot = slots[state.selectedSlotIndex] || slots[0];
  const plannedMin = parseTimeToMinutes(slot.arrive.replace(".", ":"));
  const actualTime = formatMinutes(plannedMin - 2);

  state.tripsCompleted += 1;
  state.collectiveTrips += 1;
  state.loyaltyPoints += 30;
  CORRIDORS[corridor.id].unlocked = true;
  if (state.differentDays < state.dayNumber) {
    state.differentDays = Math.min(state.differentDays + 1, 14);
  }
  state.daysLeft = Math.max(1, 14 - state.dayNumber + 1);

  let unlockedNow = null;
  if (!state.claimedStampToday) {
    const nextStamp = STAMPS.find(s => !state.unlockedStamps.includes(s.id));
    if (nextStamp) {
      state.unlockedStamps.push(nextStamp.id);
      state.claimedStampToday = true;
      unlockedNow = nextStamp;
    }
  }

  const reachedWinState = state.differentDays === 2 && state.dayNumber === 2;
  if (reachedWinState) {
    state.phase = "day2";
    setSpotlight(["CD2", "CD3", "CD1", "CD7"], "Win-State 2/2 Tercapai (CD2, CD3, CD1, CD7)", "Pengguna menuntaskan 2 hari berbeda dalam 14 hari dan membuka fitur Kontributor serta Peta Koridor.");
  } else {
    setSpotlight(["CD3", "CD4", "CD1", "CD7"], "Evaluasi Tiba dan Stempel Halte", "Membandingkan rencana vs aktual (Alfred Effect), menghitung penghematan, dan membuka stempel halte.");
  }

  body.innerHTML = `
    <form method="dialog">
      <div class="dialog-head">
        <h1 class="dialog-title" id="arrivalTitle">${reachedWinState ? "Win-State 2/2 Tercapai" : "Tiba di Halte Tujuan"}</h1>
        <button type="submit" class="dialog-close" aria-label="Tutup">×</button>
      </div>
      <div class="surface-card tinted">
        <strong class="card-title">Rencana ${slot.arrive} WIB vs Aktual ${actualTime} WIB</strong>
        <p class="card-sub">Tiba 2 menit lebih awal di ${corridor.destStop}. Perbarui perkiraan di Rute Rutinku?</p>
      </div>
      <div class="divider-row">
        <strong class="card-title">Dampak perjalanan ini</strong>
        <p class="card-sub tabular">Hemat Rp${corridor.saveMoney.toLocaleString("id-ID")}, ${corridor.durationMin} mnt bebas menyetir, ${corridor.saveCo2.toFixed(2).replace(".", ",")} kg CO2.</p>
      </div>
      ${unlockedNow ? `
        <div class="divider-row" style="display: flex; align-items: center; gap: 12px;">
          ${buildStampSvg(unlockedNow, true)}
          <div>
            <strong class="card-title">Stempel Baru: ${unlockedNow.name}</strong>
            <p class="card-sub">${unlockedNow.tip}</p>
          </div>
        </div>
      ` : ""}
      <div class="btn-row">
        <button type="button" class="btn-primary" id="calibrateRouteBtn" autofocus>Simpan kalibrasi</button>
        <button type="submit" class="btn-ghost">Selesai</button>
      </div>
    </form>
  `;

  document.getElementById("calibrateRouteBtn").addEventListener("click", () => {
    state.routeCalibrated = true;
    dialog.close("calibrated");
    showToast("Rute diperbarui", "Perkiraan waktu tempuh disesuaikan dengan catatan aktualmu.");
    renderAll();
  });

  openPhoneDialog("arrivalDialog");
  renderAll();
}

function renderDemoPanel() {
  document.querySelectorAll(".phase-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.phase === state.phase);
  });
  document.getElementById("spotlightTitle").textContent = state.spotlightTitle;
  document.getElementById("spotlightDesc").textContent = state.spotlightDesc;

  const cov = document.getElementById("cdCoverage");
  cov.innerHTML = CORE_DRIVES.map(cd => `
    <div class="cd-pill ${state.coveredCDs.has(cd) ? "is-hit" : ""}">${cd}</div>
  `).join("");
}

function applyPhasePreset(phase) {
  state.phase = phase;
  state.reminderTriggered = false;
  if (phase === "discovery") {
    state.routeSaved = false;
    state.routeCalibrated = false;
    state.dayNumber = 1;
    state.tripsCompleted = 0;
    state.differentDays = 0;
    state.daysLeft = 14;
    state.unlockedStamps = [];
    state.claimedStampToday = false;
    state.loyaltyPoints = 0;
    state.crowdVoted = false;
    state.coveredCDs = new Set(["CD1", "CD5", "CD7"]);
    setSpotlight(["CD1", "CD5", "CD7"], "CD1, CD5, CD7: Fase Discovery", "Pengguna melihat fitur Rute Rutin di Beranda AJAIB dan ringkasan hemat dari teman.");
    switchTab("beranda");
  } else if (phase === "onboarding") {
    state.routeSaved = false;
    state.dayNumber = 1;
    state.tripsCompleted = 0;
    state.differentDays = 0;
    setSpotlight(["CD2", "CD3", "CD4", "CD5"], "CD2, CD3, CD4, CD5: Fase Onboarding", "Pengguna mencoba slider cadangan waktu, panduan pemula, dan menyimpan Rute Rutinku.");
    switchTab("rutin");
    switchRutinSubtab("planner");
  } else if (phase === "day1") {
    state.routeSaved = true;
    state.dayNumber = 1;
    state.tripsCompleted = 0;
    state.differentDays = 0;
    state.daysLeft = 14;
    state.claimedStampToday = false;
    setSpotlight(["CD8", "CD3", "CD7"], "CD8, CD3, CD7: Hari ke-1 Berangkat", "Rute tersimpan dengan linimasa halte. Siap memicu pengingat 8 mnt sebelum bus dan konfirmasi tiba.");
    switchTab("beranda");
  } else if (phase === "day2") {
    state.routeSaved = true;
    state.routeCalibrated = true;
    state.dayNumber = 2;
    state.tripsCompleted = 1;
    state.differentDays = 1;
    state.daysLeft = 13;
    state.unlockedStamps = ["veteran"];
    state.claimedStampToday = false;
    state.loyaltyPoints = 30;
    setSpotlight(["CD2", "CD4", "CD6"], "CD2, CD4, CD6: Hari ke-2 (1 langkah ke Win-State)", "Progres 1/2 selesai. Ketuk Catat tiba hari ke-2 untuk mencapai Win-State 2/2 dan membuka stempel kedua.");
    switchTab("beranda");
  } else if (phase === "endgame") {
    state.routeSaved = true;
    state.routeCalibrated = true;
    state.dayNumber = 9;
    state.tripsCompleted = 6;
    state.differentDays = 5;
    state.daysLeft = 6;
    state.unlockedStamps = ["veteran", "landungsari"];
    state.claimedStampToday = false;
    state.loyaltyPoints = 180;
    setSpotlight(["CD1", "CD5", "CD4", "CD6"], "CD1, CD5, CD4, CD6: Fase Endgame", "Naik bus sudah menjadi kebiasaan. Pengguna mengirim laporan 1 ketuk, menjelajahi Peta Koridor, dan mengklaim kupon mitra.");
    switchTab("beranda");
  }
  renderAll();
}

function renderAll() {
  renderHomeCard();
  renderSlots();
  renderStamps();
  renderMapDetail();
  renderTickets();
  renderProfile();
  renderDemoPanel();
}

function syncSliderVars(slider) {
  slider.style.setProperty("--attr-min", slider.min || "10");
  slider.style.setProperty("--attr-max", slider.max || "40");
  slider.style.setProperty("--control-value", slider.value);
  slider.setAttribute("aria-valuetext", `${slider.value} menit`);
}

function initModernFallbacks() {
  const reminderSwitch = document.getElementById("optInReminder");
  if (!("switch" in HTMLInputElement.prototype)) {
    reminderSwitch.classList.add("switch-fallback");
  }

  document.querySelectorAll("dialog").forEach(dialog => {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
  });

  if (!("closedBy" in HTMLDialogElement.prototype)) {
    document.querySelectorAll('dialog[closedby="any"]').forEach(dialog => {
      dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside = rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      });
    });
  }
}

function bindEvents() {
  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("#tab-rutin .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => switchRutinSubtab(btn.dataset.subtab));
  });

  document.querySelectorAll("#tab-tiket .seg-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeTicketTab = btn.dataset.ticket;
      document.querySelectorAll("#tab-tiket .seg-btn").forEach(b => b.classList.toggle("active", b === btn));
      renderTickets();
    });
  });

  document.getElementById("homeSearchBtn").addEventListener("click", () => {
    switchTab("rutin");
    switchRutinSubtab("planner");
  });

  document.getElementById("homePromoBtn").addEventListener("click", () => switchTab("profil"));

  document.querySelectorAll(".ajaib-action").forEach(btn => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.action;
      if (act === "ticket") {
        state.activeTicketTab = "reguler";
        switchTab("tiket");
        renderTickets();
      } else if (act === "luxury") {
        state.activeTicketTab = "luxury";
        switchTab("tiket");
        renderTickets();
      } else if (act === "corridors") {
        openPhoneDialog("corridorInfoDialog");
      } else if (act === "map") {
        switchTab("rutin");
        switchRutinSubtab("map");
      } else if (act === "guide") {
        openStoryGuide();
      } else if (act === "stamps") {
        switchTab("rutin");
        switchRutinSubtab("stamps");
      } else if (act === "ar") {
        showToast("Halte AR", "Arahkan kamera untuk menemukan shelter Trans Jatim terdekat.");
      } else if (act === "urc") {
        showToast("Unit Reaksi Cepat", "Kanal resmi laporan layanan Dishub Jawa Timur.");
      }
    });
  });

  document.getElementById("openGuideInline").addEventListener("click", openStoryGuide);

  document.getElementById("storyNextBtn").addEventListener("click", () => {
    state.storyIndex = (state.storyIndex + 1) % STORY_SLIDES.length;
    renderStorySlide();
  });

  const slider = document.getElementById("bufferSlider");
  syncSliderVars(slider);
  slider.addEventListener("input", () => {
    state.bufferMinutes = Number(slider.value);
    document.getElementById("bufferLabel").textContent = `${state.bufferMinutes} menit`;
    syncSliderVars(slider);
    renderSlots();
  });

  document.getElementById("corridorSelect").addEventListener("change", e => {
    state.corridorId = e.target.value;
    renderSlots();
  });

  document.getElementById("arrivalTime").addEventListener("change", e => {
    state.arrivalTime = e.target.value || "07:30";
    renderSlots();
  });

  document.getElementById("optInReminder").addEventListener("change", e => {
    state.optInReminder = e.target.checked;
  });

  document.getElementById("saveRouteBtn").addEventListener("click", () => {
    state.routineLabel = document.getElementById("routineLabel").value.trim() || "Jadwal pagi";
    state.routeNote = document.getElementById("routeNote").value.trim();
    state.routeSaved = true;
    state.phase = "day1";
    setSpotlight(["CD2", "CD4"], "CD2, CD4: Rute Rutinku Tersimpan", "Glowing Choice menyimpan rute personal beserta catatan halte ke Beranda.");
    showToast("Rute tersimpan", `${state.routineLabel} ditampilkan di Beranda.`);
    switchTab("beranda");
    renderAll();
  });

  const openShare = () => {
    const corridor = CORRIDORS[state.corridorId] || CORRIDORS.m1;
    const slot = computeSlots()[state.selectedSlotIndex] || computeSlots()[0];
    document.getElementById("shareRoutePreview").textContent = `${corridor.name} (${corridor.route})`;
    document.getElementById("shareTimePreview").textContent = `Berangkat ${slot.depart} WIB, estimasi tiba ${slot.arrive} WIB.`;
    setSpotlight(["CD5"], "CD5 (Social Prods #62): Ajak Teman Sejalur", "Membagikan jadwal keberangkatan agar teman bisa naik di jam yang sama.");
    openPhoneDialog("shareDialog");
    renderDemoPanel();
  };

  document.getElementById("shareInviteBtn").addEventListener("click", openShare);
  document.getElementById("headerShareBtn").addEventListener("click", openShare);

  document.getElementById("copyInviteBtn").addEventListener("click", () => {
    document.getElementById("shareDialog").close();
    showToast("Tautan disalin", "Rencana keberangkatan siap dibagikan ke teman.");
  });

  document.querySelectorAll(".map-node").forEach(node => {
    const selectNode = () => {
      state.selectedMapCorridor = node.dataset.corridor;
      setSpotlight(["CD4", "CD6", "CD7"], "CD4, CD6, CD7: Peta Jaringan Koridor", "Memeriksa progres halte atau pratinjau stempel pada koridor Jawa Timur lainnya.");
      renderMapDetail();
      renderDemoPanel();
    };
    node.addEventListener("click", selectNode);
    node.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectNode();
      }
    });
  });

  document.querySelectorAll(".phase-btn").forEach(btn => {
    btn.addEventListener("click", () => applyPhasePreset(btn.dataset.phase));
  });

  const triggerCd8 = () => {
    if (!state.routeSaved) {
      state.routeSaved = true;
      state.phase = "day1";
    }
    state.reminderTriggered = true;
    setSpotlight(["CD8"], "CD8 (Countdown #65, Evanescent #86): Pengingat Keberangkatan", "Memberi tahu saat cadangan waktu tersisa 8 menit tanpa denda poin.");
    switchTab("beranda");
    renderAll();
  };

  document.getElementById("triggerCd8Btn").addEventListener("click", triggerCd8);
  document.getElementById("headerBellBtn").addEventListener("click", triggerCd8);
  document.getElementById("demoResetBtn").addEventListener("click", () => applyPhasePreset("discovery"));

  const toggleBtn = document.getElementById("toggleDemoPanel");
  const stage = document.getElementById("stageContainer");
  toggleBtn.addEventListener("click", () => {
    const hidden = stage.classList.toggle("is-panel-hidden");
    toggleBtn.textContent = hidden ? "Tampilkan panel demo" : "Sembunyikan panel demo";
    syncPhoneOverlayBounds();
  });

  window.addEventListener("resize", syncPhoneOverlayBounds);
  window.addEventListener("scroll", syncPhoneOverlayBounds, { passive: true });
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(syncPhoneOverlayBounds);
    ro.observe(stage);
  }
}

syncPhoneOverlayBounds();
initModernFallbacks();
bindEvents();
renderAll();
