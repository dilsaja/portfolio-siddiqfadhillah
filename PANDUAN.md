# Panduan Kustomisasi Portofolio

Dokumen ini menjelaskan struktur folder, arsitektur kode (HTML, CSS, JS), dan cara mengganti atau memindahkan nama, foto, data, warna, maupun urutan bagian di portofolio ini.

---

## 1. Struktur Folder & Arsitektur

```text
portofolio/
├── index.html          # Kerangka utama halaman (teks profil, pendidikan, kontak, & struktur section)
├── PANDUAN.md          # File panduan ini
├── assets/
│   └── img/            # Tempat menaruh semua foto (profil, kampus, proyek, sertifikat)
├── css/
│   ├── base.css        # Variabel warna, font, animasi dasar, tombol, & navigasi dock
│   ├── sections.css    # Tampilan tiap section (Hero, Pendidikan, Pengalaman, dll.) & modal
│   └── responsive.css  # Penyesuaian tampilan di HP/tablet & mode reduced-motion
└── js/
    ├── data.js         # PUSAT DATA (pengalaman, keahlian, proyek, sertifikat, email)
    ├── main.js         # Logika tampilan & interaksi (filter tahun, slider, copy email, nav pill)
    └── animations.js   # Animasi GSAP & efek 3D/parallax saat scroll atau gerak kursor
```

**Prinsip pemisahan kode:**
- **HTML (`index.html`)**: Menyimpan teks statis utama (Nama, Bio, Pendidikan, Kontak) dan wadah kosong untuk bagian dinamis.
- **CSS (`css/`)**: Dipisah menjadi dasar (`base.css`), per-bagian (`sections.css`), dan responsif (`responsive.css`).
- **JS (`js/`)**: Data dipisah ke `data.js` agar kamu **tidak perlu menyentuh kode logika** di `main.js` atau `animations.js` saat cuma mau ganti isi portofolio.

> **Tips:** Kamu bisa langsung buka `index.html` dengan double-click di browser tanpa perlu server khusus.

---

## 2. Cara Mengganti Nama, Bio, & Info Dasar

Buka **`index.html`**, lalu cari dan ubah bagian berikut:

1. **Judul Tab Browser** (baris 6):
   ```html
   <title>Portofolio — Nama Kamu</title>
   ```
2. **Nama & Perkenalan di Hero** (sekitar baris 26–35):
   ```html
   <h1>Halo, saya<br><em>Nama Kamu</em>.</h1>
   <p class="role">
     Mahasiswa Teknik Informatika<br>
     <b>Fakultas Teknik, Universitas Contoh</b>
   </p>
   <p class="bio">
     Tulis deskripsi singkat tentang dirimu di sini...
   </p>
   ```
3. **Kartu Status Magang/Kerja** (sekitar baris 54–58):
   ```html
   <aside class="infocard">
     <span class="st"><i></i>Terbuka untuk magang</span>
     <p>Lulus 2026, berdomisili di Bekasi, siap mulai <b>Januari 2027</b>.</p>
     <a href="#info">Hubungi saya</a>
   </aside>
   ```
4. **Pendidikan** (sekitar baris 81–94):
   Ubah jurusan, nama kampus, deskripsi skripsi, serta angka IPK / masa studi / tahun lulus di dalam `<div class="stats">`.
5. **Footer** (sekitar baris 182):
   ```html
   <footer>© 2026 Nama Kamu</footer>
   ```

---

## 3. Cara Mengganti Foto Profil & Foto Kampus

1. Siapkan foto kamu dan taruh di folder **`assets/img/`**, misalnya:
   - `assets/img/foto-profil.jpg`
   - `assets/img/foto-kampus.jpg`

2. Buka **`index.html`**:
   - **Untuk Foto Profil** (sekitar baris 40–46), hapus `<small>` dan `<svg>...</svg>` di dalam `<div class="photo">`, lalu ganti menjadi:
     ```html
     <div class="photo">
       <img src="assets/img/foto-profil.jpg" alt="Foto Profil Nama Kamu">
     </div>
     ```
   - **Untuk Foto Kampus** (sekitar baris 69–76), hapus `<svg>...</svg>` dan `<small>` di dalam `<div class="campus">`, lalu ganti menjadi:
     ```html
     <div class="campus">
       <img src="assets/img/foto-kampus.jpg" alt="Foto Kampus">
     </div>
     ```

CSS sudah otomatis mengatur `object-fit: cover` agar foto rapi mengisi bingkai lingkaran/kartu tanpa gepeng.

---

## 4. Cara Mengubah / Menambah Pengalaman, Keahlian, Proyek, & Sertifikat

Semua data ini ada di satu file: **`js/data.js`**.

### A. Pengalaman Kerja & Organisasi
Edit array `kerja` atau `org`:
```js
{
  y: [2025, 2026], // [tahun mulai, tahun selesai]. Kalau 1 tahun saja: [2024, 2024]
  t: 'Frontend Developer Magang', // Jabatan / Peran
  o: 'PT Contoh Digital',         // Nama Perusahaan / Organisasi
  d: 'Deskripsi singkat apa yang kamu kerjakan.'
}
```
> Jika kamu menambah tahun baru (misal `2027`), jangan lupa tambahkan juga `2027` ke daftar `years: [2022, 2023, 2024, 2025, 2026, 2027]`.

### B. Keahlian (Skills)
Edit array `skills` dengan format `['Nama Skill', '#KodeWarnaHex']`:
```js
skills: [
  ['HTML', '#B5603A'],
  ['TypeScript', '#3178C6'],
  // tambah baris baru di sini...
]
```

### C. Proyek & Foto / Video Proyek (Minimal 1 Foto, Video Opsional)
Edit array `projects`. Saat kartu proyek diklik, pop-up menampilkan galeri vertikal yang bisa di-scroll ke bawah di sebelah kiri, dan detail + software/tools di sebelah kanan:
1. Taruh minimal **1 gambar** (rasio persegi panjang, misal `16:10` atau `16:9`) dan **1 video opsional** (`.mp4` / `.webm`) di folder **`assets/img/`**.
2. Isi `imgs` (minimal 1 foto) dan opsional `video` (atau masukkan `.mp4` langsung ke `imgs`) di **`js/data.js`**:
   ```js
   {
     t: 'Vendor Performance Dashboard',
     m: '2026 · Power BI',
     d: 'Deskripsi singkat proyek.',
     tags: ['Power BI', 'Excel'],
     video: 'assets/img/projek10.mp4', // opsional
     imgs: ['assets/img/projek11.png']  // minimal 1 foto (boleh lebih)
   }
   ```
   > Kartu coverflow di halaman utama otomatis memakai foto pertama sebagai thumbnail, dan video bisa langsung diputar di dalam pop-up. Jika `imgs: []` masih kosong, sistem otomatis menampilkan frame dummy persegi panjang.

### C2. Project Tugas Akhir / Skripsi (di bawah Pendidikan)
Edit objek `thesis` di `js/data.js`. Formatnya sama persis dengan proyek: isi `imgs` dengan **minimal 1 foto**, dan opsional tambahkan **1 video** (`.mp4`/`.webm`). Saat card disentuh muncul label **"Project Tugas Akhir"**, dan saat diklik tampil dalam galeri **horizontal**:
```js
thesis: {
  t: 'Sistem Rekomendasi Topik Skripsi',
  m: '2026 · Tugas Akhir',
  d: 'Deskripsi singkat tugas akhir.',
  tags: ['Recommendation System', 'Web App'],
  imgs: ['assets/img/thesis-demo.mp4', 'assets/img/thesis-1.png']
}
```

### D. Sertifikat (Gambar atau PDF 1 / Banyak Halaman)
Edit array `certificates`. Taruh gambar (`.jpg`/`.png`/`.webp`) atau file **`.pdf`** sertifikat di **`assets/img/`** lalu isi properti `img`:
```js
{
  t: 'Meta Front-End Developer',
  m: 'Coursera · 2025',
  d: 'Sertifikat profesional 9 kursus mencakup React, UX, dan pengujian.',
  img: 'assets/img/sertifikat-meta.pdf' // bisa gambar atau .pdf (1 atau banyak halaman)
}
```
> Jika diisi `.pdf`: halaman pertama otomatis tampil sebagai thumbnail kartu, dan di dalam pop-up akan tampil 1 halaman penuh (menyesuaikan rasio landscape/portrait) atau seluruh halaman secara vertikal jika PDF berisi lebih dari 1 halaman.

---

## 5. Cara Mengganti Email & Link Sosial Media

1. **Email untuk tombol "Salin email"**:
   Buka **`js/data.js`**, ubah bagian paling atas:
   ```js
   email: 'emailkamu@gmail.com',
   ```
2. **Email yang tampil di halaman & Link Sosmed**:
   Buka **`index.html`**, cari `<section id="info">` (sekitar baris 150–178), lalu ganti:
   - `href="mailto:nama@email.com"` dan teks `nama@email.com`
   - `href="#"` pada tile LinkedIn, Instagram, dan GitHub dengan URL profilmu (misal `https://linkedin.com/in/username`), serta teks `<span>...</span>` di dalamnya.
   - Domisili pada tile keempat.

---

## 6. Cara Memindah Urutan Bagian (Section) & Menu Navigasi

- **Memindah urutan section**:
  Di **`index.html`**, setiap bagian dibungkus komentar yang jelas (`<!-- Section: Pendidikan -->`, `<!-- Section: Pengalaman -->`, dll.). Kamu cukup cut-and-paste satu blok section tersebut ke posisi yang diinginkan.
- **Memindah/mengubah menu di Dock atas**:
  Edit link `<a>` di dalam `<nav><div class="dock">...</div></nav>` di **`index.html`**:
  ```html
  <a href="#proyek" data-c="#7A55B8">Proyek</a>
  ```
  - `href="#id-section"` harus cocok dengan `id="..."` pada section tujuan.
  - `data-c="#kodewarna"` adalah warna pill saat menu tersebut aktif.

---

## 7. Cara Mengganti Palet Warna Utama

Buka **`css/base.css`** bagian paling atas (`:root`):
```css
:root {
  --cream: #F2EBDC;   /* Warna latar belakang utama */
  --white: #FFFDF8;   /* Warna kartu / permukaan terang */
  --sand: #E4D8BF;    /* Warna garis pemisah & border halus */
  --ink: #26231D;     /* Warna teks utama */
  --mute: #6F685A;    /* Warna teks sekunder / deskripsi */
  --accent: #3B4B3F;  /* Warna aksen utama */
}
```
Ubah kode warna hex di atas sesuai seleramu, dan seluruh halaman akan ikut menyesuaikan.
