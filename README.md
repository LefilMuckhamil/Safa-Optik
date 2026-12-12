# Safa Optik Gampa

Website informasi publik untuk Safa Optik, toko kacamata yang juga menyediakan
praktik dokter spesialis mata. Website ini bukan toko online: tidak ada
keranjang, checkout, akun, atau tombol pembelian.

## Fitur

- Informasi layanan optik, dokter, jadwal praktik, lokasi, dan kontak.
- Jadwal dokter interaktif dengan penanda hari ini.
- Galeri foto yang dapat diperbesar dan ditutup dengan tombol `Esc`.
- Navigasi responsif, tautan gulir halus, dan animasi ringan yang menghormati
  preferensi `prefers-reduced-motion`.
- Placeholder yang jelas untuk data dan foto yang belum tersedia.

## Teknologi

- React dengan JavaScript dan Vite.
- Tailwind CSS v4 melalui plugin `@tailwindcss/vite`.
- Tema warna dan font didefinisikan dengan `@theme` di `src/index.css`.
- Oxlint untuk pemeriksaan kode.

## Menjalankan secara lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan dari direktori proyek:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal.

## Perintah

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Membuat build produksi di `dist/` |
| `npm run preview` | Meninjau build produksi secara lokal |
| `npm run lint` | Menjalankan Oxlint |

## Struktur proyek

```text
src/
├── assets/                 # Aset foto dan media
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── Tentang.jsx
│   ├── LayananOptik.jsx
│   ├── DokterMata.jsx
│   ├── Koleksi.jsx
│   ├── AlurKunjungan.jsx
│   ├── Lokasi.jsx
│   ├── Footer.jsx
│   └── PhotoPlaceholder.jsx
├── data/
│   └── content.js          # Data kontak, layanan, jadwal, dan koleksi
├── App.jsx
├── index.css               # Tema, tata letak, dan responsivitas
└── main.jsx
```

## Mengisi informasi Safa Optik

Perbarui data yang relevan di `src/data/content.js`:

- `contact.address`: ganti `[ALAMAT]` dengan alamat lengkap.
- `contact.whatsapp`: ganti `[NOMOR WHATSAPP]` dengan nomor yang ditampilkan.
- `contact.whatsappUrl`: isi URL WhatsApp dengan format
  `https://wa.me/<kode-negara><nomor>` tanpa tanda `+`, spasi, atau tanda baca.
- `contact.openingHours`: ganti `[JAM BUKA]` dengan jam buka yang sudah
  dikonfirmasi.
- `doctor.name`, `doctor.expertise`, dan `doctor.schedule`: isi nama, keahlian,
  dan jadwal praktik yang telah dikonfirmasi.

Di `src/components/Lokasi.jsx`, perbarui alamat pada URL Google Maps di atribut
`src` iframe setelah alamat final tersedia. Pastikan pin dan hasil peta sesuai
dengan lokasi toko.

## Menambahkan foto

Foto yang belum tersedia saat ini ditampilkan sebagai placeholder. Simpan foto
yang telah disetujui di `src/assets/`, lalu ganti komponen
`PhotoPlaceholder` pada bagian yang sesuai dengan elemen gambar yang
menggunakan aset tersebut. Sertakan `alt` yang menggambarkan isi foto, dan
pertahankan ukuran foto responsif sesuai kelas bagian terkait.

## Catatan desain dan aksesibilitas

- Gunakan konten berbahasa Indonesia dan hindari menambahkan klaim, harga,
  testimoni, nama, atau jadwal yang belum diverifikasi.
- Pertahankan fokus keyboard yang terlihat dan teks placeholder yang mudah
  dibaca.
- Font Manrope dimuat dari Google Fonts; jika koneksi tidak tersedia, browser
  menggunakan font sans-serif pengganti.
- Hormati pengaturan gerak pengguna melalui `prefers-reduced-motion`.

Kabari Terlebih dahulu jika ingin konsultasi dengan dokter
