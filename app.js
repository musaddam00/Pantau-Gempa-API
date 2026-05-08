const PROXY = "https://api.allorigins.win/get?url=";
//Ambil data gempa terbaru dari BMKG, untuk ditampilkan sebagai higlight utama
const URL_TERBARU = "https://data.bmkg.go.id/DataMKG/TEWS/autogempa.json";
// Ambil data 15 gempa terkniri dari BMKG, dipakai untuk nampilin daftar gempa
const URL_LIST = "https://data.bmkg.go.id/DataMKG/TEWS/gempaterkini.json";

// Ambil data dari BMKG lewat proxy (hindari CORS)
async function fetchBMKG(url) {
  const res = await fetch(PROXY + encodeURIComponent(url));
  const json = await res.json();
  return JSON.parse(json.contents);
}

// Warna magnitude
function warnaM(m) {
  if (m >= 7) return "#c0392b";
  if (m >= 5) return "#e67e22";
  return "#27ae60";
}

// Tampilkan gempa terbaru (card utama)
async function tampilTerbaru() {
  const el = document.getElementById("gempa-terbaru");
  try {
    const data = await fetchBMKG(URL_TERBARU);
    const gempa = data.Infogempa.gempa;
    const mag = parseFloat(gempa.Magnitude);
    const isTsunami = gempa.Potensi.toLowerCase().includes("tsunami");

    el.innerHTML = `
      <div class="magnitude" style="color:${warnaM(mag)}">M ${gempa.Magnitude}</div>
      <div class="lokasi">${gempa.Wilayah}</div>
      <div class="detail">
        📅 ${gempa.Tanggal} — ${gempa.Jam}<br>
        📍 Koordinat: ${gempa.Lintang}, ${gempa.Bujur}<br>
        🔽 Kedalaman: ${gempa.Kedalaman}
      </div>
      <span class="potensi ${isTsunami ? "tsunami" : "aman"}">
        ${isTsunami ? "⚠️ " : "✅ "}${gempa.Potensi}
      </span>
    `;
  } catch (err) {
    el.textContent = "Gagal memuat data.";
  }
}

// Tampilkan 15 gempa terakhir
async function tampilList() {
  const loader = document.getElementById("loader");
  const grid = document.getElementById("gempa-list");
  loader.style.display = "block";
  grid.innerHTML = "";

  try {
    const data = await fetchBMKG(URL_LIST);
    const gempaArr = data.Infogempa.gempa;
    loader.style.display = "none";

    gempaArr.forEach((g) => {
      const mag = parseFloat(g.Magnitude);
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="mag" style="color:${warnaM(mag)}">
          M ${g.Magnitude} <span>— ${g.Kedalaman}</span>
        </div>
        <div class="lok">${g.Wilayah}</div>
        <div class="info">
          📅 ${g.Tanggal} ${g.Jam}<br>
          📍 ${g.Lintang}, ${g.Bujur}
        </div>
      `;
      grid.appendChild(card);
    });
  } catch (err) {
    loader.textContent = "Gagal memuat data.";
  }
}

// Tombol refresh
document.getElementById("btnRefresh").addEventListener("click", () => {
  tampilTerbaru();
  tampilList();
});

// Inisialisasi
tampilTerbaru();
tampilList();
