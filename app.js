const navItems = document.querySelectorAll("[data-view]");
const views = document.querySelectorAll(".view");
const navButtons = document.querySelectorAll(".nav-item");
const sidebar = document.querySelector(".sidebar");
const menuButton = document.getElementById("menuButton");

function showView(viewName) {
  views.forEach(view => view.classList.toggle("active", view.id === `view-${viewName}`));
  navButtons.forEach(button => button.classList.toggle("active", button.dataset.view === viewName));
  sidebar.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navItems.forEach(element => {
  element.addEventListener("click", event => {
    event.preventDefault();
    showView(element.dataset.view);
  });
});

menuButton.addEventListener("click", () => sidebar.classList.toggle("open"));

document.querySelectorAll(".origin-option").forEach(option => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".origin-option").forEach(item => item.classList.remove("active"));
    option.classList.add("active");
  });
});

document.querySelectorAll(".plan-option").forEach(option => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".plan-option").forEach(item => item.classList.remove("selected"));
    option.classList.add("selected");
  });
});

document.querySelectorAll(".slot").forEach(slot => {
  slot.addEventListener("click", () => {
    document.querySelectorAll(".slot").forEach(item => item.classList.remove("selected"));
    slot.classList.add("selected");
  });
});

function showToast(title, message) {
  document.getElementById("toastTitle").textContent = title;
  document.getElementById("toastMessage").textContent = message;
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 3000);
}

document.getElementById("compareButton").addEventListener("click", () => {
  showToast("Rencana dibandingkan", "Pilihan 06.48 memiliki cadangan waktu paling aman.");
});

document.getElementById("saveRouteButton").addEventListener("click", () => {
  const selected = document.querySelector(".plan-option.selected");
  showToast("Rute tersimpan", `Perjalanan ${selected.dataset.plan} WIB berhasil disimpan.`);
});

document.getElementById("startTripButton").addEventListener("click", () => {
  document.getElementById("modalBackdrop").classList.add("open");
  document.getElementById("modalBackdrop").setAttribute("aria-hidden", "false");
});

function closeModal() {
  document.getElementById("modalClose").blur();
  document.getElementById("modalBackdrop").classList.remove("open");
  document.getElementById("modalBackdrop").setAttribute("aria-hidden", "true");
}

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", event => {
  if (event.target === event.currentTarget) closeModal();
});

document.getElementById("confirmTripButton").addEventListener("click", () => {
  closeModal();
  showToast("Perjalanan dimulai", "Kami akan mengingatkanmu saat cadangan waktu menipis.");
});

document.getElementById("companionButton").addEventListener("click", () => {
  showToast("Permintaan dikirim", "Dakenza akan mengonfirmasi jadwal pendampinganmu.");
});
