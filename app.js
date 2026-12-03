const CORRIDORS = {
  m1: {
    id: "m1",
    code: "M1",
    badgeClass: "corridor-m1",
    name: "Koridor I Malang Raya",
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
    badgeClass: "corridor-k1",
    name: "Koridor 1 Gerbangkertosusila",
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
    badgeClass: "corridor-k5",
    name: "Koridor 5 Suramadu",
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
    badgeClass: "corridor-k2",
    name: "Koridor 2 Gerbangkertosusila",
    route: "Surabaya - Mojokerto",
    durationMin: 55,
    distanceKm: 28,
    totalStops: 7,
    exploredStops: 0,
    unlocked: false,
    nextStamp: "Stempel Terminal Kertajaya"
  },
  m2: {
    id: "m2",
    code: "M2",
    badgeClass: "corridor-m2",
    name: "Koridor II Malang Raya",
    route: "Arjosari - Madyopuro - Kepanjen",
    durationMin: 46,
    distanceKm: 20,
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
    name: "Halte Veteran",
    tip: "Akses cepat gerbang kampus (2 mnt jalan kaki) dan warung sarapan di sisi utara.",
    unlockHint: "Terbuka setelah perjalanan ke-1"
  },
  {
    id: "landungsari",
    code: "M1",
    name: "Halte Landungsari",
    tip: "Area tunggu teduh di sebelah kiri shelter; kursi paling lega sebelum 06.50.",
    unlockHint: "Terbuka setelah perjalanan ke-2 (hari berbeda)"
  },
  {
    id: "purabaya",
    code: "K1",
    name: "Terminal Purabaya",
    tip: "Jalur transit terhubung langsung dengan feeder dan koridor Sidoarjo - Gresik.",
    unlockHint: "Coba Koridor 1 pada akhir pekan"
  },
  {
    id: "bangkalan",
    code: "K5",
    name: "Halte Bangkalan",
    tip: "Rute lintas Jembatan Suramadu dengan tarif pelajar tetap Rp2.500.",
    unlockHint: "Coba Koridor 5 untuk membuka wilayah Madura"
  }
];

const CORE_DRIVES = ["CD1", "CD2", "CD3", "CD4", "CD5", "CD6", "CD7", "CD8"];

const state = {
  phase: "discovery",
  activeTab: "beranda",
  activeRutinSubtab: "planner",
  activeTicketTab: "reguler",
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
  activeTicket: true,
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

function renderHomeCard() {
  const card = document.getElementById("homeRoutineCard");
  const slots = computeSlots();
  const slot = slots[state.selectedSlotIndex] || slots[0];
  const corridor = CORRIDORS[state.corridorId] || CORRIDORS.m1;
  const bellCount = document.getElementById("bellCount");
  bellCount.hidden = !state.reminderTriggered;

  if (state.phase === "discovery" && !state.routeSaved) {
    card.innerHTML = `
      <div class="card-head">
        <div>
          <h2 class="card-title">Mulai Rute Rutin di AJAIB</h2>
          <p class="card-sub">Atur jadwal tiba sekali, cek kepadatan bus, dan kumpulkan stempel halte.</p>
        </div>
        <span class="pill-tag accent">Baru</span>
      </div>
      <div class="guide-step" style="margin-top: 10px;">
        <strong>Bagikan contoh hemat teman sejalur</strong>
        <p class="card-sub">Koridor I Malang Raya: hemat sekitar Rp7.500 dan 0,40 kg CO2 per perjalanan.</p>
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
    document.getElementById("homeWatchGuide").addEventListener("click", () => {
      setSpotlight(["CD5"], "CD5 (Mentorship #61): Video Panduan Pemula", "Video singkat ramah membantu penumpang baru sebelum perjalanan pertama.");
      document.getElementById("guideDialog").showModal();
      renderDemoPanel();
    });
    return;
  }

  if (state.phase === "endgame" || state.differentDays >= 3) {
    card.innerHTML = `
      <div class="card-head">
        <div>
          <h2 class="card-title">${state.routineLabel} (${corridor.code})</h2>
          <p class="card-sub">${corridor.route} (Status bus: ${state.crowdStatus})</p>
        </div>
        <span class="pill-tag">Penumpang Rutin</span>
      </div>
      <div style="margin-top: 10px;">
        <p class="card-sub" style="font-weight: 700; color: var(--color-ink);">Bantu penumpang lain (1 ketuk setelah tiba)</p>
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
        setSpotlight(["CD1", "CD5"], "CD1, CD5: Kontributor Koridor", "Laporan 1 ketuk memperbarui status kepadatan bagi penumpang lain.");
        showToast("Terima kasih", `Status ${state.crowdStatus} membantu penumpang lain pagi ini.`);
        renderAll();
      });
    });
    document.getElementById("homeOpenMap").addEventListener("click", () => {
      switchTab("rutin");
      switchRutinSubtab("map");
      setSpotlight(["CD4", "CD6", "CD7"], "CD4, CD6, CD7: Peta Eksplorasi Koridor", "Pengguna rutin menjelajahi koridor Trans Jatim lain di Jawa Timur.");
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
      <p class="cd8-banner-copy">Bus ${slot.depart} WIB (${slot.crowd}) segera melintas. Tidak ada penalti jika memilih slot berikutnya.</p>
      <div class="cd8-actions">
        <button type="button" class="btn-glow" id="cd8GoBtn">Berangkat sekarang</button>
        <button type="button" class="btn-ghost" id="cd8ShiftBtn">Geser slot</button>
      </div>
    </div>
  ` : "";

  const statusTag = doneCount >= 2
    ? `<span class="pill-tag">Win-State 2/2 tercapai</span>`
    : `<span class="pill-tag warn tabular">Sisa ${state.daysLeft} hari</span>`;

  card.innerHTML = `
    <div class="card-head">
      <div>
        <h2 class="card-title">${state.routineLabel} (${corridor.code})</h2>
        <p class="card-sub">Berangkat ${slot.depart} WIB, tiba sekitar ${slot.arrive} WIB (${slot.crowd})</p>
      </div>
      ${statusTag}
    </div>
    <div class="progress-track" style="--progress-scale: ${ratio};" aria-label="Progres target 14 hari">
      <div class="progress-fill"></div>
    </div>
    <p class="card-sub tabular" style="margin-top: 6px;">Progres kebiasaan 14 hari: <strong>${doneCount} dari 2 hari berbeda</strong>${state.routeCalibrated ? " (rute terkalibrasi)" : ""}</p>
    ${cd8Html}
    <div class="btn-row">
      <button type="button" class="btn-glow" id="homeCheckinBtn">${doneCount === 1 ? "Catat tiba hari ke-2" : "Catat tiba (QRIS)"}</button>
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
      showToast("Jadwal digeser", "Berangkat dialihkan ke slot berikutnya tanpa penalti.");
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
      setSpotlight(["CD3", "CD5"], "CD3, CD5: Meaningful Choices & Conformity Anchor", "Pengguna membandingkan opsi lega vs padat menggunakan data ketepatan waktu penumpang lain.");
      renderSlots();
      renderDemoPanel();
    });
  });
}

function renderStamps() {
  const grid = document.getElementById("stampGrid");
  const pill = document.getElementById("stampCounterPill");
  const banner = document.getElementById("stampCapBanner");
  pill.textContent = `${state.unlockedStamps.length}/${STAMPS.length} terbuka`;

  if (state.claimedStampToday) {
    banner.hidden = false;
    banner.textContent = "Batas 1 stempel baru per hari sudah tercapai. Kembali di hari berbeda untuk membuka halte berikutnya.";
  } else {
    banner.hidden = true;
  }

  grid.innerHTML = STAMPS.map(st => {
    const unlocked = state.unlockedStamps.includes(st.id);
    return `
      <article class="stamp-card ${unlocked ? "" : "is-locked"}">
        <div class="card-head">
          <span class="stamp-seal">${unlocked ? st.code : "Kunci"}</span>
          <span class="pill-tag ${unlocked ? "" : "warn"}">${unlocked ? "Terbuka" : "Terkunci"}</span>
        </div>
        <h3 class="stamp-name">${st.name}</h3>
        <p class="stamp-tip">${unlocked ? st.tip : st.unlockHint}</p>
      </article>
    `;
  }).join("");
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
  detail.innerHTML = `
    <div class="card-head">
      <div style="display: flex; align-items: center; gap: 10px;">
        <span class="corridor-badge ${c.badgeClass}">${c.code}</span>
        <div>
          <h3 class="card-title">${c.name}</h3>
          <p class="card-sub">${c.route}</p>
        </div>
      </div>
      <span class="pill-tag ${c.unlocked ? "" : "warn"}">${c.unlocked ? "Terjelajahi" : "Belum dibuka"}</span>
    </div>
    <p class="card-sub" style="margin-top: 8px;">${c.unlocked
      ? `Progres halte koridor ini: ${c.exploredStops} dari ${c.totalStops} halte sudah dibuka.`
      : `Pratinjau hadiah: ${c.nextStamp} terbuka otomatis pada perjalanan pertama di koridor ini.`}</p>
  `;
}

function renderTickets() {
  const container = document.getElementById("ticketContent");
  const corridor = CORRIDORS[state.corridorId] || CORRIDORS.m1;

  if (state.activeTicketTab === "luxury") {
    container.innerHTML = `
      <div class="surface-card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Layanan Trans Jatim Luxury</h2>
            <p class="card-sub">Kursi pasti tanpa berdiri untuk rute Gerbangkertosusila.</p>
          </div>
          <span class="pill-tag tabular">Rp15.000 - Rp40.000</span>
        </div>
        <div class="guide-step">
          <strong>Koridor LXI (Sidoarjo - Surabaya - Gresik)</strong>
          <p class="card-sub">Tersedia di aplikasi AJAIB dengan pembayaran QRIS dan AstraPay.</p>
        </div>
      </div>
    `;
    return;
  }

  if (state.activeTicketTab === "riwayat") {
    container.innerHTML = `
      <div class="surface-card">
        <h2 class="card-title">Riwayat Perjalanan (${state.tripsCompleted} tercatat)</h2>
        <p class="card-sub">Setiap tiket QRIS yang dipindai otomatis memperbarui progres kebiasaan 14 hari.</p>
        <div class="guide-step">
          <strong>${corridor.name}</strong>
          <p class="card-sub">Tarif Pelajar Rp2.500 (terverifikasi AJAIB QRIS)</p>
        </div>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="ticket-pass">
      <div class="card-head">
        <div>
          <span style="font-size: 12px; opacity: 0.9;">Tiket Aktif Pelajar / Mahasiswa</span>
          <h2 style="font-size: 18px; font-weight: 800; margin-top: 2px;">${corridor.name}</h2>
        </div>
        <span class="pill-tag tabular">Rp2.500</span>
      </div>
      <div class="ticket-qr-row">
        <div>
          <strong style="font-size: 14px;">Transit gratis di bawah 2 jam</strong>
          <p class="card-sub">${corridor.route}</p>
          <p class="card-sub">Pembayaran: QRIS AJAIB</p>
        </div>
        <svg class="qr-svg" viewBox="0 0 36 36" aria-label="Kode QR tiket">
          <rect x="2" y="2" width="10" height="10" fill="none" stroke="var(--color-ink)" stroke-width="2"/>
          <rect x="5" y="5" width="4" height="4" fill="var(--color-ink)"/>
          <rect x="24" y="2" width="10" height="10" fill="none" stroke="var(--color-ink)" stroke-width="2"/>
          <rect x="27" y="5" width="4" height="4" fill="var(--color-ink)"/>
          <rect x="2" y="24" width="10" height="10" fill="none" stroke="var(--color-ink)" stroke-width="2"/>
          <rect x="5" y="27" width="4" height="4" fill="var(--color-ink)"/>
          <rect x="15" y="4" width="4" height="4" fill="var(--color-ink)"/>
          <rect x="15" y="14" width="6" height="6" fill="var(--color-primary)"/>
          <rect x="24" y="16" width="8" height="4" fill="var(--color-ink)"/>
          <rect x="16" y="24" width="5" height="8" fill="var(--color-ink)"/>
          <rect x="25" y="25" width="7" height="7" fill="var(--color-ink)"/>
        </svg>
      </div>
      <button type="button" class="btn-glow btn-full" id="ticketCheckinBtn">Simulasi scan dan catat tiba</button>
    </div>
  `;

  document.getElementById("ticketCheckinBtn").addEventListener("click", openArrivalFlow);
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
        <div>
          <h2 class="card-title">Avicenna</h2>
          <p class="card-sub">${tierName} (${state.tripsCompleted} perjalanan tercatat)</p>
        </div>
        <span class="pill-tag tabular">${state.loyaltyPoints} poin</span>
      </div>
    </div>

    <div class="surface-card">
      <div class="card-head">
        <div>
          <h2 class="card-title">Ringkasan Hemat</h2>
          <p class="card-sub">Estimasi dibanding motor pribadi (basis IPCC, KLHK, ITDP).</p>
        </div>
      </div>
      <div class="stats-grid">
        <div class="stat-tile">
          <div class="stat-val tabular">Rp${totalRp}</div>
          <div class="stat-label">Estimasi hemat biaya</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val tabular">${totalMin} mnt</div>
          <div class="stat-label">Waktu bebas menyetir</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val tabular">${totalCo2} kg</div>
          <div class="stat-label">Estimasi hemat CO2</div>
        </div>
        <div class="stat-tile">
          <div class="stat-val tabular">${state.collectiveTrips}</div>
          <div class="stat-label">Aksi kolektif koridor</div>
        </div>
      </div>
    </div>

    <div class="surface-card">
      <h2 class="card-title">Lencana Pencapaian</h2>
      <div class="badge-grid">
        <div class="badge-item ${state.tripsCompleted >= 1 ? "" : "is-locked"}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>
          <span>Perjalanan 1</span>
        </div>
        <div class="badge-item ${state.differentDays >= 2 ? "" : "is-locked"}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L3 10l6-1z"/></svg>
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
          <p class="card-sub">Kupon sarapan hemat mitra pemerintah sekitar halte utama.</p>
        </div>
        <span class="pill-tag warn tabular">${state.loyaltyQuota}/20 kuota</span>
      </div>
      <div class="btn-row">
        <button type="button" class="btn-secondary" id="claimLoyaltyBtn" ${state.loyaltyClaimed ? "disabled" : ""}>${state.loyaltyClaimed ? "Kupon sudah diklaim" : "Klaim kupon mingguan"}</button>
      </div>
    </div>
  `;

  document.getElementById("claimLoyaltyBtn").addEventListener("click", () => {
    if (state.tripsCompleted < 2) {
      showToast("Belum memenuhi syarat", "Selesaikan target 2 hari berbeda untuk membuka kupon mitra.");
      return;
    }
    state.loyaltyClaimed = true;
    state.loyaltyQuota = Math.max(0, state.loyaltyQuota - 1);
    setSpotlight(["CD6", "CD2"], "CD6, CD2: Kupon Loyalitas Mitra", "Penawaran terbatas sebagai pelengkap loyalitas setelah rutinitas terbentuk.");
    showToast("Kupon diklaim", "Kupon mitra tersimpan dan kuota mingguan berkurang.");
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
    setSpotlight(["CD2", "CD3", "CD1", "CD7"], "Win-State 2/2 Tercapai (CD2, CD3, CD1, CD7)", "Pengguna menuntaskan 2 hari berbeda dalam 14 hari dan membuka mode Kontributor serta Peta Koridor.");
  } else {
    setSpotlight(["CD3", "CD4", "CD1", "CD7"], "Evaluasi Tiba dan Stempel Halte", "Membandingkan rencana vs aktual (Alfred Effect), menghitung hemat CO2, dan membuka 1 stempel halte.");
  }

  body.innerHTML = `
    <form method="dialog">
      <div class="dialog-head">
        <h1 class="dialog-title" id="arrivalTitle">${reachedWinState ? "Win-State 2/2 Tercapai" : "Perjalanan Tercatat"}</h1>
        <button type="submit" class="dialog-close" aria-label="Tutup">×</button>
      </div>
      <div class="guide-step">
        <strong>Rencana ${slot.arrive} WIB vs Aktual ${actualTime} WIB</strong>
        <p class="card-sub">Kamu tiba 2 menit lebih awal dari perkiraan. Simpan kalibrasi ini ke Rute Rutinku?</p>
      </div>
      <div class="guide-step">
        <strong>Ringkasan Hemat Perjalanan Ini</strong>
        <p class="card-sub tabular">Hemat Rp${corridor.saveMoney.toLocaleString("id-ID")}, ${corridor.durationMin} mnt bebas menyetir, ${corridor.saveCo2.toFixed(2).replace(".", ",")} kg CO2.</p>
      </div>
      ${unlockedNow ? `
        <div class="guide-step" style="background: var(--color-primary-soft); border-color: var(--color-primary);">
          <strong>Stempel Terbuka: ${unlockedNow.name}</strong>
          <p class="card-sub">${unlockedNow.tip}</p>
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
    showToast("Rute terkalibrasi", "Rute Rutinku menyesuaikan perkiraan waktu tempuh aktualmu.");
    renderAll();
  });

  dialog.showModal();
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
    setSpotlight(["CD8", "CD3", "CD7"], "CD8, CD3, CD7: Hari ke-1 Berangkat", "Rute sudah tersimpan. Siap memicu pengingat opsional 8 mnt sebelum bus dan check-in pertama.");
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
    setSpotlight(["CD2", "CD4", "CD6"], "CD2, CD4, CD6: Hari ke-2 (1 langkah ke Win-State)", "Progres 1/2 selesai. Ketuk Catat tiba hari ke-2 untuk mencapai Win-State 2/2 dan buka stempel kedua.");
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
    setSpotlight(["CD1", "CD5", "CD4", "CD6"], "CD1, CD5, CD4, CD6: Fase Endgame", "Naik bus sudah jadi rutinitas. Pengguna berbagi info kepadatan, menjelajahi Peta Koridor, dan memakai promo mitra.");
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
        document.getElementById("corridorInfoDialog").showModal();
      } else if (act === "map") {
        switchTab("rutin");
        switchRutinSubtab("map");
      } else if (act === "guide") {
        setSpotlight(["CD5"], "CD5 (Mentorship #61): Video Panduan Pemula", "Panduan singkat ramah membantu penumpang baru sebelum berangkat.");
        document.getElementById("guideDialog").showModal();
        renderDemoPanel();
      } else if (act === "stamps") {
        switchTab("rutin");
        switchRutinSubtab("stamps");
      } else if (act === "ar") {
        showToast("Halte AR", "Fitur bawaan AJAIB 2.0 untuk mencari halte terdekat lewat kamera.");
      } else if (act === "urc") {
        showToast("Layanan URC", "Unit Reaksi Cepat AJAIB 2.0 siap menerima aduan layanan.");
      }
    });
  });

  document.getElementById("openGuideInline").addEventListener("click", () => {
    setSpotlight(["CD5"], "CD5 (Mentorship #61): Video Panduan Pemula", "Panduan singkat ramah membantu penumpang baru sebelum berangkat.");
    document.getElementById("guideDialog").showModal();
    renderDemoPanel();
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
    setSpotlight(["CD2", "CD4"], "CD2, CD4: Rute Rutinku Tersimpan", "Glowing Choice menyimpan jadwal personal pengguna sebagai aset rute milik sendiri.");
    showToast("Rute tersimpan", `${state.routineLabel} siap dipakai pada perjalanan pertamamu.`);
    switchTab("beranda");
    renderAll();
  });

  const openShare = () => {
    const corridor = CORRIDORS[state.corridorId] || CORRIDORS.m1;
    const slot = computeSlots()[state.selectedSlotIndex] || computeSlots()[0];
    document.getElementById("shareRoutePreview").textContent = `${corridor.name} (${corridor.route})`;
    document.getElementById("shareTimePreview").textContent = `Berangkat ${slot.depart} WIB, estimasi tiba ${slot.arrive} WIB.`;
    setSpotlight(["CD5"], "CD5 (Social Prods #62): Ajak Teman Sejalur", "Mengirim rencana berangkat ke teman untuk mengurangi ragu saat naik pertama kali.");
    document.getElementById("shareDialog").showModal();
    renderDemoPanel();
  };

  document.getElementById("shareInviteBtn").addEventListener("click", openShare);
  document.getElementById("headerShareBtn").addEventListener("click", openShare);

  document.getElementById("copyInviteBtn").addEventListener("click", () => {
    document.getElementById("shareDialog").close();
    showToast("Tautan disalin", "Ajakan naik bus sejalur siap dikirim ke teman.");
  });

  document.querySelectorAll(".map-node").forEach(node => {
    const selectNode = () => {
      state.selectedMapCorridor = node.dataset.corridor;
      setSpotlight(["CD4", "CD6", "CD7"], "CD4, CD6, CD7: Peta Eksplorasi Koridor", "Pratinjau area koridor yang terbuka maupun masih terkunci di Jawa Timur.");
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
    setSpotlight(["CD8"], "CD8 (Countdown #65, Evanescent #86): Pengingat Opt-In", "Mengingatkan saat cadangan waktu tinggal 8 menit tanpa ancaman pengurangan poin.");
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
  });
}

initModernFallbacks();
bindEvents();
renderAll();
