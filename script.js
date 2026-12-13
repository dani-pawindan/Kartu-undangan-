const STORAGE_KEY = "dani_invitation_data_v1";
const WISHES_KEY = "dani_invitation_wishes_v1";

const TEMPLATES = [
  {
    id: "gold",
    name: "Eternal Gold",
    desc: "Hangat, klasik, dan elegan dengan aksen emas.",
    gradient: "linear-gradient(135deg, #fbf8f2 0%, #e5c47b 100%)",
  },
  {
    id: "white",
    name: "Pure White",
    desc: "Minimalis modern dengan nuansa bersih.",
    gradient: "linear-gradient(135deg, #ffffff 0%, #cbd5e1 100%)",
  },
  {
    id: "sage",
    name: "Garden Romance",
    desc: "Lembut dan natural terinspirasi taman hijau.",
    gradient: "linear-gradient(135deg, #eef4ef 0%, #8fb098 100%)",
  },
  {
    id: "black",
    name: "Royal Black",
    desc: "Mewah dan dramatis untuk acara malam hari.",
    gradient: "linear-gradient(135deg, #1b1b1f 0%, #d4af37 100%)",
  },
  {
    id: "blush",
    name: "Blush Romance",
    desc: "Romantis dan manis dengan sentuhan rose blush.",
    gradient: "linear-gradient(135deg, #fff5f7 0%, #e598ab 100%)",
  },
  {
    id: "nusantara",
    name: "Nusantara",
    desc: "Etnik berwibawa dengan nuansa kayu & terakota.",
    gradient: "linear-gradient(135deg, #f8efe4 0%, #9c4231 100%)",
  },
];

const DEFAULT_WISHES = [
  {
    name: "Raka & Nadia",
    status: "Hadir",
    wish: "Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.",
  },
];

// Elemen DOM
const templateGrid = document.getElementById("templateGrid");
const name1Input = document.getElementById("name1");
const name2Input = document.getElementById("name2");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const placeInput = document.getElementById("place");
const photoInput = document.getElementById("photo");
const messageInput = document.getElementById("message");
const themeSelect = document.getElementById("theme");

const photoPreview = document.getElementById("photoPreview");
const couplePreview = document.getElementById("couple");
const datePreview = document.getElementById("datePreview");
const messagePreview = document.getElementById("messagePreview");
const placePreview = document.getElementById("placePreview");

const previewButton = document.getElementById("previewButton");
const shareButton = document.getElementById("shareButton");
const resetButton = document.getElementById("resetButton");
const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.getElementById("envelope");
const envelopeNames = document.getElementById("envelopeNames");
const envelopeDate = document.getElementById("envelopeDate");
const closeButton = document.getElementById("closeButton");

const rsvpForm = document.getElementById("rsvpForm");
const guestNameInput = document.getElementById("guestName");
const guestStatusInput = document.getElementById("guestStatus");
const guestWishInput = document.getElementById("guestWish");
const wishList = document.getElementById("wishList");
const wishCount = document.getElementById("wishCount");

let currentPhotoDataUrl = "";
let wishes = [];

// 1. Muat data dari URL parameter atau localStorage
function loadInitialState() {
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    saved = {};
  }

  const params = new URLSearchParams(window.location.search);
  const validThemes = new Set(TEMPLATES.map((t) => t.id));

  name1Input.value = params.get("n1") ?? saved.name1 ?? "Andi";
  name2Input.value = params.get("n2") ?? saved.name2 ?? "Sarah";
  dateInput.value = params.get("date") ?? saved.date ?? "";
  timeInput.value = params.get("time") ?? saved.time ?? "10.00 WIB";
  placeInput.value = params.get("place") ?? saved.place ?? "Jakarta";
  messageInput.value =
    params.get("msg") ??
    saved.message ??
    "Dengan penuh rasa syukur, kami mengundang Anda ke hari bahagia kami.";

  const candidateTheme = params.get("theme") ?? saved.theme ?? "gold";
  themeSelect.value = validThemes.has(candidateTheme) ? candidateTheme : "gold";

  if (saved.photo) {
    currentPhotoDataUrl = saved.photo;
    renderPhoto(currentPhotoDataUrl);
  }

  // Jika dibuka dari tautan undangan (?open=1), langsung tampilkan amplop
  if (params.get("open") === "1") {
    envelopeScreen.classList.add("open");
  }

  // Muat ucapan tamu
  try {
    const storedWishes = JSON.parse(localStorage.getItem(WISHES_KEY) || "null");
    wishes = Array.isArray(storedWishes) ? storedWishes : [...DEFAULT_WISHES];
  } catch {
    wishes = [...DEFAULT_WISHES];
  }
}

function saveState() {
  const payload = {
    name1: name1Input.value,
    name2: name2Input.value,
    date: dateInput.value,
    time: timeInput.value,
    place: placeInput.value,
    message: messageInput.value,
    theme: themeSelect.value,
    photo: currentPhotoDataUrl,
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Abaikan jika kuota penyimpanan penuh akibat ukuran foto besar
  }
}

function renderPhoto(dataUrl) {
  if (dataUrl) {
    photoPreview.innerHTML = `<img src="${dataUrl}" alt="Foto Pasangan">`;
  } else {
    photoPreview.textContent = "♡";
  }
}

// 2. Render kartu template
function renderTemplates() {
  templateGrid.innerHTML = "";
  TEMPLATES.forEach((tpl) => {
    const card = document.createElement("div");
    card.className = "template-card" + (themeSelect.value === tpl.id ? " active" : "");
    card.dataset.theme = tpl.id;
    card.innerHTML = `
      <div class="swatch" style="background: ${tpl.gradient};"></div>
      <h3>${tpl.name}</h3>
      <p>${tpl.desc}</p>
    `;
    card.addEventListener("click", () => {
      themeSelect.value = tpl.id;
      applyTheme(tpl.id);
      updateActiveCard(tpl.id);
      saveState();
    });
    templateGrid.appendChild(card);
  });
}

function applyTheme(themeId) {
  document.body.dataset.theme = themeId;
}

function updateActiveCard(themeId) {
  document.querySelectorAll(".template-card").forEach((card) => {
    card.classList.toggle("active", card.dataset.theme === themeId);
  });
}

function formatTanggal(isoDate) {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(dateObj.getTime())) return isoDate;
  return dateObj.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function updatePreview() {
  const n1 = name1Input.value.trim() || "Mempelai Pria";
  const n2 = name2Input.value.trim() || "Mempelai Wanita";
  const coupleText = `${n1} & ${n2}`;

  couplePreview.textContent = coupleText;
  envelopeNames.textContent = coupleText;

  const formattedDate = formatTanggal(dateInput.value);
  const timeText = timeInput.value.trim();

  if (formattedDate && timeText) {
    datePreview.textContent = `${formattedDate} • ${timeText}`;
    envelopeDate.textContent = `${formattedDate} • Ketuk untuk membuka`;
  } else if (formattedDate) {
    datePreview.textContent = formattedDate;
    envelopeDate.textContent = `${formattedDate} • Ketuk untuk membuka`;
  } else if (timeText) {
    datePreview.textContent = timeText;
    envelopeDate.textContent = "Ketuk amplop untuk membuka";
  } else {
    datePreview.textContent = "Tanggal Pernikahan";
    envelopeDate.textContent = "Ketuk amplop untuk membuka";
  }

  messagePreview.textContent =
    messageInput.value.trim() || "Dengan penuh rasa syukur, kami mengundang Anda.";
  placePreview.textContent = placeInput.value.trim() || "Lokasi Acara";
}

// Kompres foto sebelum disimpan agar aman di localStorage
photoInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxSize = 400;
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      currentPhotoDataUrl = canvas.toDataURL("image/jpeg", 0.82);
      renderPhoto(currentPhotoDataUrl);
      saveState();
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});

[name1Input, name2Input, dateInput, timeInput, placeInput, messageInput].forEach((el) => {
  el.addEventListener("input", () => {
    updatePreview();
    saveState();
  });
});

themeSelect.addEventListener("change", () => {
  applyTheme(themeSelect.value);
  updateActiveCard(themeSelect.value);
  saveState();
});

// 3. Amplop undangan
previewButton.addEventListener("click", () => {
  updatePreview();
  envelope.classList.remove("opened");
  envelopeScreen.classList.add("open");
});

envelope.addEventListener("click", () => {
  envelope.classList.toggle("opened");
});

closeButton.addEventListener("click", () => {
  envelopeScreen.classList.remove("open");
});

envelopeScreen.addEventListener("click", (event) => {
  if (event.target === envelopeScreen) {
    envelopeScreen.classList.remove("open");
  }
});

// 4. Buat URL undangan dinamis dengan parameter & bagikan
function buildShareUrl() {
  const url = new URL(window.location.href.split("?")[0]);
  url.searchParams.set("n1", name1Input.value.trim() || "Andi");
  url.searchParams.set("n2", name2Input.value.trim() || "Sarah");
  if (dateInput.value) url.searchParams.set("date", dateInput.value);
  if (timeInput.value.trim()) url.searchParams.set("time", timeInput.value.trim());
  if (placeInput.value.trim()) url.searchParams.set("place", placeInput.value.trim());
  if (messageInput.value.trim()) url.searchParams.set("msg", messageInput.value.trim());
  url.searchParams.set("theme", themeSelect.value);
  url.searchParams.set("open", "1");
  return url.toString();
}

shareButton.addEventListener("click", async () => {
  const n1 = name1Input.value.trim() || "Andi";
  const n2 = name2Input.value.trim() || "Sarah";
  const tgl = formatTanggal(dateInput.value) || "Segera hadir";
  const wkt = timeInput.value.trim();
  const lok = placeInput.value.trim() || "Jakarta";
  const shareUrl = buildShareUrl();

  const shareText = [
    `Undangan Pernikahan ${n1} & ${n2}`,
    `Tanggal: ${tgl}${wkt ? ` (${wkt})` : ""}`,
    `Lokasi: ${lok}`,
  ].join("\n");

  if (navigator.share) {
    try {
      await navigator.share({
        title: `Undangan ${n1} & ${n2} — Dani Invitation Studio`,
        text: shareText,
        url: shareUrl,
      });
      return;
    } catch {
      // Fallback ke clipboard
    }
  }

  try {
    await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
    alert("Tautan undangan siap kirim berhasil disalin ke clipboard!");
  } catch {
    alert(`${shareText}\n\n${shareUrl}`);
  }
});

// Reset data ke default
resetButton.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  window.history.replaceState({}, "", window.location.pathname);
  currentPhotoDataUrl = "";
  photoInput.value = "";
  renderPhoto("");
  loadInitialState();
  applyTheme(themeSelect.value);
  updateActiveCard(themeSelect.value);
  updatePreview();
});

// 5. Render & simpan RSVP + Ucapan Tamu
function renderWishes() {
  wishCount.textContent = `${wishes.length} ucapan`;
  wishList.innerHTML = "";

  wishes.forEach((item) => {
    const card = document.createElement("div");
    card.className = "wish-item";

    const top = document.createElement("div");
    top.className = "wish-top";

    const nameEl = document.createElement("span");
    nameEl.className = "wish-name";
    nameEl.textContent = item.name;

    const badgeEl = document.createElement("span");
    badgeEl.className = "wish-badge";
    badgeEl.textContent = item.status;

    const textEl = document.createElement("p");
    textEl.className = "wish-text";
    textEl.textContent = item.wish;

    top.append(nameEl, badgeEl);
    card.append(top, textEl);
    wishList.appendChild(card);
  });
}

rsvpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = guestNameInput.value.trim();
  const status = guestStatusInput.value;
  const wish = guestWishInput.value.trim();
  if (!name || !wish) return;

  wishes.unshift({ name, status, wish });
  try {
    localStorage.setItem(WISHES_KEY, JSON.stringify(wishes));
  } catch {
    // Abaikan jika storage penuh
  }

  rsvpForm.reset();
  renderWishes();
});

// Inisialisasi
loadInitialState();
renderTemplates();
applyTheme(themeSelect.value);
updatePreview();
renderWishes();
