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
const envelopeScreen = document.getElementById("envelopeScreen");
const envelope = document.getElementById("envelope");
const envelopeNames = document.getElementById("envelopeNames");
const closeButton = document.getElementById("closeButton");

// Render kartu template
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

// Format tanggal Indonesia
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

// Sinkronisasi live preview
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
  } else if (formattedDate) {
    datePreview.textContent = formattedDate;
  } else if (timeText) {
    datePreview.textContent = timeText;
  } else {
    datePreview.textContent = "Tanggal Pernikahan";
  }

  messagePreview.textContent =
    messageInput.value.trim() || "Dengan penuh rasa syukur, kami mengundang Anda.";
  placePreview.textContent = placeInput.value.trim() || "Lokasi Acara";
}

// Upload foto pasangan
photoInput.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    photoPreview.innerHTML = `<img src="${reader.result}" alt="Foto Pasangan">`;
  };
  reader.readAsDataURL(file);
});

// Event listener input
[name1Input, name2Input, dateInput, timeInput, placeInput, messageInput].forEach((el) => {
  el.addEventListener("input", updatePreview);
});

themeSelect.addEventListener("change", () => {
  applyTheme(themeSelect.value);
  updateActiveCard(themeSelect.value);
});

// Buka & tutup amplop undangan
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

// Bagikan preview
shareButton.addEventListener("click", async () => {
  const n1 = name1Input.value.trim() || "Andi";
  const n2 = name2Input.value.trim() || "Sarah";
  const tgl = formatTanggal(dateInput.value) || "Segera hadir";
  const wkt = timeInput.value.trim();
  const lok = placeInput.value.trim() || "Jakarta";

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
        url: window.location.href,
      });
      return;
    } catch {
      // Fallback ke clipboard jika dibatalkan atau tidak didukung
    }
  }

  try {
    await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
    alert("Ringkasan & tautan preview undangan berhasil disalin ke clipboard!");
  } catch {
    alert(shareText);
  }
});

// Inisialisasi awal
renderTemplates();
applyTheme(themeSelect.value);
updatePreview();
