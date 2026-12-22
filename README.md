# TukarBisa — Web App Barter Skill Mahasiswa (v2)

Aplikasi web interaktif **TukarBisa** dengan estetika **Soft Neo-Brutalism** (palet warm off-white `#FAF8F3`, lime `#D9F85A`, lavender `#DDD4FF`, coral `#FF7851`, border tegas `#111111`, dan hard offset shadow), lengkap dengan tata letak responsif untuk **Desktop Web**, toggle **Preview HP**, serta **sistem ganti profil & save update profil** langsung di browser.

## Struktur Folder (Siap Dibuka di VS Code)

```text
tukarbisa-web/
├── .vscode/
│   ├── extensions.json      # Rekomendasi ekstensi (Live Server, Prettier)
│   └── settings.json        # Konfigurasi port & format-on-save
├── assets/
│   └── avatars/             # 9 avatar ilustrasi SVG lokal (tanpa link mati)
├── css/
│   ├── variables.css        # Design tokens (warna, border, shadow, radius)
│   ├── base.css             # Reset, layout sidebar/topbar/bottom-nav, switcher, Mode HP
│   ├── components.css       # Tombol, badge, modal, chat drawer, switcher, live preview editor
│   └── pages.css            # Styling khusus 5 halaman utama
├── js/
│   ├── icons.js             # Pustaka ikon SVG inline
│   ├── data.js              # Data awal + 3 profil akun bawaan (Zaki, Nadia, Raka)
│   ├── store.js             # State management, multi-profil, canvas avatar, JSON backup, localStorage
│   ├── components.js        # Builder modal, booking, rating, chat, switcher & editor profil
│   ├── views.js             # Renderer 5 layar utama
│   └── app.js               # Router, keyboard shortcuts & event handler
├── index.html               # Halaman utama HTML5
└── README.md
```

## Cara Menjalankan di VS Code

1. Ekstrak file `tukarbisa-web-v2.zip`.
2. Buka **VS Code**, lalu klik **File → Open Folder…** dan pilih folder `tukarbisa-web`.
3. Install ekstensi **Live Server** (otomatis direkomendasikan dari `.vscode/extensions.json`).
4. Klik kanan pada `index.html` → pilih **Open with Live Server**.
   *(Bisa juga langsung double-click `index.html` di browser karena seluruh aset & ikon bersifat lokal.)*

## Fitur Baru di v2 (Terintegrasi ke UI Asli)

- **Sistem Ganti Profil (Multi-Akun):** Tersedia 3 akun demo bawaan (**Zaki Irsyada**, **Nadia Putri**, **Raka Wijaya**) yang masing-masing punya data terisolasi (saldo *Time Pass*, jadwal sesi, skill, lencana, chat, ulasan, portofolio, dan notifikasi). Bisa diganti dari **Topbar**, tombol swap di **Sidebar User Card**, maupun halaman **Profil Kamu**.
- **Buat & Hapus Profil:** Tambah akun baru lewat **+ Buat Profil Baru** (otomatis mendapat bonus **+1 Jam Time Pass**), dan hapus profil yang tidak dipakai (minimal tersisa 1 profil).
- **Edit & Simpan Update Profil Sendiri:**
  - **Live Preview** real-time (nama, jurusan, kampus, semester, bio, dan avatar).
  - Pilih dari **9 avatar SVG lokal** atau **Upload Foto sendiri** (otomatis dikompresi ke JPEG 240×240 via HTML5 Canvas agar hemat kuota `localStorage`).
  - **Validasi real-time** untuk nama, format email opsional, jurusan, kampus, dan batas 180 karakter bio.
  - **Proteksi *Unsaved Changes*** dengan badge `Belum disimpan` / `Tersimpan` dan konfirmasi inline sebelum menutup modal.
  - Timestamp **Terakhir disimpan** dan sinkronisasi otomatis ke kartu partner & migrasi otomatis dari penyimpanan `v1`.
- **Backup & Impor File Profil (`.json`):** Unduh 1 profil aktif atau semua profil ke file `.json`, lalu pulihkan kembali dengan mode **Gabungkan (Aman)** atau **Timpa Semua**.
- **Keamanan:** Semua input dirender lewat `escapeHtml()` dan sumber avatar divalidasi (`assets/avatars/*.svg` atau `data:image/*;base64,...`).

## Fitur Utama Sebelumnya (Tetap Sama)

- **Eksplor Partner (`Ctrl+K` untuk cari cepat):** Filter kategori, filter lanjutan, urutan match, dan favorit. Profil yang sedang aktif otomatis disembunyikan agar tidak booking diri sendiri.
- **Detail Partner & Booking:** Kartu barter lime 2 kolom, mockup portofolio interaktif, dan konfirmasi booking.
- **Sesi Saya:** Tab `Akan Datang`, `Menunggu`, dan `Selesai` lengkap dengan modal rating & pembaruan saldo.
- **Dompet Waktu:** Tiket *Time Pass*, grafik mingguan, filter `Masuk/Keluar`, dan **Export CSV**.
- **Chat Drawer & Notifikasi:** Balasan otomatis interaktif yang otomatis menyapa sesuai nama profil yang sedang aktif.
- **Mode Preview HP:** Klik tombol **Preview HP** di kanan atas untuk melihat tampilan bingkai mobile 1:1.

## Shortcut Keyboard

- `Ctrl + K` (Windows/Linux) / `Cmd + K` (Mac): Fokus ke kolom pencarian partner
- `Esc`: Menutup modal (dengan proteksi perubahan belum disimpan), drawer chat, atau dropdown notifikasi
