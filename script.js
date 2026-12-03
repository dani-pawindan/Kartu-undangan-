
document.addEventListener("DOMContentLoaded", function () {

  const $ = id => document.getElementById(id);

  const themes = [
    {id:"gold",name:"Eternal Gold",bg:"#eee1c9",paper:"#fbf6eb",ink:"#59452f",border:"#b58a4b"},
    {id:"white",name:"Pure White",bg:"#e8e8e5",paper:"#fff",ink:"#343434",border:"#aaa"},
    {id:"sage",name:"Garden Romance",bg:"#b9c9b4",paper:"#f3f6ed",ink:"#405443",border:"#718b70"},
    {id:"black",name:"Royal Black",bg:"#272321",paper:"#272321",ink:"#f5e9d0",border:"#c9a45e"},
    {id:"blush",name:"Blush Romance",bg:"#e8c4cc",paper:"#fff1f2",ink:"#754e58",border:"#bd7f91"},
    {id:"nusantara",name:"Nusantara",bg:"#a78b62",paper:"#f5ead7",ink:"#503a2a",border:"#a36c35"}
  ];

  const grid = $("templateGrid");
  const preview = $("invitation");
  const overlay = $("envelopeScreen");
  const envelope = $("envelope");

  if (!grid || !preview || !overlay || !envelope) {
    alert("Ada bagian HTML yang belum ditemukan. Periksa kembali index.html.");
    return;
  }

  // Membuat katalog desain
  themes.forEach(t => {
    const card = document.createElement("div");
    card.className = "template";

    card.innerHTML = `
      <div class="sample" style="background:${t.bg};color:${t.ink};border-color:${t.border}">
        <p>THE WEDDING OF</p>
        <strong>Andi & Sarah</strong>
        <p>20 · 06 · 2027</p>
      </div>
      <h3>${t.name}</h3>
      <button class="button" data-theme="${t.id}">Pilih Desain</button>
    `;

    grid.appendChild(card);
  });

  // Memperbarui preview
  function updatePreview() {
    const a = $("name1").value || "Nama Pria";
    const b = $("name2").value || "Nama Wanita";
    const d = $("date").value;
    const time = $("time").value;
    const place = $("place").value;
    const message = $("message").value;

    $("couple").textContent = a + " & " + b;
    $("envelopeNames").textContent = a + " & " + b;

    $("datePreview").textContent = d
      ? new Date(d + "T00:00:00").toLocaleDateString("id-ID", {
          day:"numeric",
          month:"long",
          year:"numeric"
        }) + " · " + time
      : "Tanggal Pernikahan";

    $("placePreview").textContent = place;
    $("messagePreview").textContent = message;
  }

  // Mengganti tema
  function applyTheme(id) {
    const t = themes.find(x => x.id === id);
    if (!t) return;

    preview.style.background = t.paper;
    preview.style.color = t.ink;
    preview.style.borderColor = t.border;
  }

  grid.addEventListener("click", function(e) {
    const button = e.target.closest("[data-theme]");
    if (!button) return;

    $("theme").value = button.dataset.theme;
    applyTheme(button.dataset.theme);
  });

  $("theme").addEventListener("change", function() {
    applyTheme(this.value);
  });

  // Input nama dan detail acara
  ["name1","name2","date","time","place","message"].forEach(id => {
    $(id).addEventListener("input", updatePreview);
  });

  // Upload foto
  $("photo").addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Silakan pilih file gambar.");
      return;
    }

    const reader = new FileReader();

    reader.onload = function() {
      const area = $("photoPreview");
      area.innerHTML = "";

      const img = document.createElement("img");
      img.src = reader.result;
      img.alt = "Foto pasangan";

      area.appendChild(img);
    };

    reader.readAsDataURL(file);
  });

  // TOMBOL BUKA UNDANGAN - PERBAIKAN UTAMA
  $("previewButton").addEventListener("click", function(e) {
    e.preventDefault();

    updatePreview();

    overlay.classList.add("show");
    envelope.classList.remove("open");

    overlay.style.display = "flex";
  });

  // Animasi amplop
  envelope.addEventListener("click", function() {
    envelope.classList.add("open");
  });

  // Tutup undangan
  $("closeButton").addEventListener("click", function() {
    overlay.classList.remove("show");
    overlay.style.display = "none";
  });

  // Bagikan preview
  $("shareButton").addEventListener("click", async function() {
    const text = "Undangan " + $("couple").textContent;

    if (navigator.share) {
      try {
        await navigator.share({
          title:"Undangan Pernikahan",
          text:text,
          url:location.href
        });
      } catch(e) {}
    } else {
      alert(text + "\n" + location.href);
    }
  });

  // Inisialisasi
  updatePreview();
  applyTheme("gold");

  console.log("DANI INVITATION STUDIO berhasil dijalankan.");

});
