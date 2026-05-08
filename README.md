#🌍 Gempa BMKG — Real-time Earthquake Monitor
Aplikasi web sederhana untuk memantau data gempa bumi terkini di Indonesia secara real-time, bersumber langsung dari API resmi BMKG.

##📸 Fitur

Gempa Terbaru — Menampilkan 1 gempa terbaru dengan highlight khusus
15 Gempa Terakhir — Menampilkan daftar 15 gempa yang baru terjadi
Indikator Warna Magnitude — Warna berbeda sesuai tingkat kekuatan gempa
Deteksi Potensi Tsunami — Otomatis menampilkan peringatan jika gempa berpotensi tsunami

##🎨 Indikator Warna
WarnaMagnitudeKeterangan🟢 Hijau< 5.0Gempa kecil🟠 Oranye5.0 – 6.9Gempa sedang🔴 Merah≥ 7.0Gempa besar

##🛠️ Teknologi

HTML — Struktur halaman
CSS — Tampilan & styling
JavaScript (Vanilla) — Logika aplikasi & fetch data
BMKG API — Sumber data gempa resmi pemerintah Indonesia
AllOrigins Proxy — Mengatasi batasan CORS saat mengakses API BMKG dari browser

##⚙️ Cara Kerja
Browser
└── Request ke AllOrigins Proxy (hindari CORS)
└── Proxy ambil data dari API BMKG
└── Data JSON dikembalikan ke browser
└── Ditampilkan ke halaman HTML

Halaman dibuka → dua fungsi otomatis berjalan
Data diambil dari BMKG melalui proxy
Data di-parse dan ditampilkan ke HTML
Warna magnitude & status tsunami ditentukan secara otomatis

##📁 Struktur File
gempa-bmkg/
├── index.html
├── script.js
└── README.md

##🚀 Cara Menjalankan

Clone repository ini:

bash git clone https://github.com/musaddam00/Pantau-Gempa-API.git

Buka file index.html langsung di browser, atau gunakan Live Server di VS Code.

⚠️ Tidak memerlukan backend atau instalasi tambahan.

##📡 Sumber Data
Data gempa diambil dari API resmi BMKG:
EndpointKeteranganautogempa.jsonData 1 gempa terbarugempaterkini.jsonData 15 gempa terakhir
