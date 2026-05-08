# 🌍 Gempa BMKG — Real-time Earthquake Monitor

Aplikasi web sederhana untuk memantau data gempa bumi terkini di Indonesia secara real-time, bersumber langsung dari **API resmi BMKG**.

---

## 📸 Fitur

- **Gempa Terbaru** — Menampilkan 1 gempa terbaru dengan highlight khusus
- **15 Gempa Terakhir** — Menampilkan daftar 15 gempa yang baru terjadi
- **Indikator Warna Magnitude** — Warna berbeda sesuai tingkat kekuatan gempa
- **Deteksi Potensi Tsunami** — Otomatis menampilkan peringatan jika gempa berpotensi tsunami

---

## 🎨 Indikator Warna

| Warna     | Magnitude | Keterangan   |
| --------- | --------- | ------------ |
| 🟢 Hijau  | < 5.0     | Gempa kecil  |
| 🟠 Oranye | 5.0 – 6.9 | Gempa sedang |
| 🔴 Merah  | ≥ 7.0     | Gempa besar  |

---

## 🛠️ Teknologi

- **HTML** — Struktur halaman
- **CSS** — Tampilan & styling
- **JavaScript (Vanilla)** — Logika aplikasi & fetch data
- **BMKG API** — Sumber data gempa resmi pemerintah Indonesia
- **AllOrigins Proxy** — Mengatasi batasan CORS saat mengakses API BMKG dari browser

---

## ⚙️ Cara Kerja

```
Browser
  └── Request ke AllOrigins Proxy (hindari CORS)
        └── Proxy ambil data dari API BMKG
              └── Data JSON dikembalikan ke browser
                    └── Ditampilkan ke halaman HTML
```

1. Halaman dibuka → dua fungsi otomatis berjalan
2. Data diambil dari BMKG melalui proxy
3. Data di-parse dan ditampilkan ke HTML
4. Warna magnitude & status tsunami ditentukan secara otomatis

---

## 📁 Struktur File

```
Pantau-Gempa-API/
├── index.html
├── app.js
├── style.css
└── README.md
```

---

## 🚀 Cara Menjalankan

1. Clone repository ini:

   ```bash
   git clone https://github.com/musaddam00/Pantau-Gempa-API.git
   ```

2. Buka file `index.html` langsung di browser, atau gunakan **Live Server** di VS Code.

> ⚠️ Tidak memerlukan backend atau instalasi tambahan.

---

## 📡 Sumber Data

Data gempa diambil dari API resmi BMKG:

| Endpoint            | Keterangan             |
| ------------------- | ---------------------- |
| `autogempa.json`    | Data 1 gempa terbaru   |
| `gempaterkini.json` | Data 15 gempa terakhir |

---

## 👨‍💻 Author

Dibuat oleh **Musaddam** — Web Developer

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=flat&logo=github&logoColor=white)](https://github.com/musaddam00)
