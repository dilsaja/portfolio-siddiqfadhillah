/* ==========================================================================
   DATA.JS — Pusat Data Portofolio
   Edit file ini untuk mengubah pengalaman, keahlian, proyek, sertifikat,
   dan email yang disalin saat tombol "Salin email" diklik.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  // Email yang disalin saat tombol "Salin email" diklik
  email: 'nama@email.com',

  // Daftar tahun yang muncul di timeline Pengalaman
  years: [2022, 2023, 2024, 2025, 2026],

  // Project Tugas Akhir / Skripsi (tampil di bawah bagian Pendidikan)
  // Format sama dengan proyek: isi imgs dengan minimal 1 foto, dan boleh tambah 1 video (.mp4/.webm)
  thesis: {
    t: 'Sistem Perbandingan Kinerja Algoritma XGBoost dan Random Forest dalam memprediksi harga Bitcoin Menggunakan Indikator Teknikal',
    m: '2026 · Tugas Akhir',
    d: 'Penelitian ini merancang model prediksi harga penutupan Bitcoin (H+1) menggunakan algoritma XGBoost Regressor dan Random Forest Regressor berbasis indikator teknikal RSI14 dan MA7 pada data historis Yahoo! Finance (658 data awal, 644 data bersih). Setelah melalui normalisasi MinMaxScaler, pembagian data 85:15, dan tuning parameter (RandomizedSearchCV + TimeSeriesSplit), XGBoost terbukti lebih akurat (MAPE 1,99%, MAE 2.327,81, RMSE 2.978,93, R² 0,4571) dengan MA7 sebagai fitur paling dominan (bobot 91,00% di XGBoost dan 98,24% di Random Forest). Model ini diimplementasikan ke dalam aplikasi web Streamlit yang memungkinkan pengguna mengunggah CSV, memeriksa kualitas data, melihat visualisasi perbandingan model serta feature importance, dan memperoleh proyeksi harga hari berikutnya.',
    tags: ['Python','Pandas','scikit-learn','XGBoost','Random Forest','Streamlit','Indikator Teknikal'],
    imgs: ['assets/img/predik_1.png', 'assets/img/predik_6.png','assets/img/predik_3.png','assets/img/predik_4.png','assets/img/predik_4.png',]
  },

  // Pengalaman Kerja (y: [tahun_mulai, tahun_selesai], t: judul, o: tempat, d: deskripsi)
  kerja: [
    {
      y: [2025, 2026],
      t: 'Business Strategy & Analyst Intern ',
      o: 'PT Signature Arsi Vision',
      d: 'Melaksanakan analisis tren pasar dan profil terhadap lebih dari 30 vendor B2B menggunakan Power BI, MS Excel, serta kerangka kerja SWOT/BCG, menyederhanakan alur kerja Procure to Pay (P2P) melalui Google Sheets hingga mempercepat proses administratif menjadi 2–3 hari, serta mengaudit 3+ proyek besar menggunakan prinsip Three Way Matching dan rumus Excel.'
    },
  ],

  // Pengalaman Organisasi
  org: [
    {
      y: [2025,2025],
      t: 'Kordinator Komisi I (Regulasi dan Pengawasan)',
      o: 'Dewan Perwakilan Mahasiswa Fakultas Ilmu Komputer – Universitas Esa Unggul',
      d: 'Mengaudit realisasi anggaran sebesar Rp5.000.000+ per periode dengan prinsip Three Way Matching, memimpin tinjauan kepatuhan administrasi organisasi, serta mengawasi operasional dan logistik acara secara end-to-end dari tahap perencanaan hingga penutupan.'
    },
    {
      y: [2024, 2025],
      t: 'Anggota Komisi III (Aspirasi Publik)',
      o: 'Dewan Perwakilan Mahasiswa Fakultas Ilmu Komputer – Universitas Esa Unggul',
      d: 'Mengelola dan mencatat lebih dari 20 permintaan kebutuhan operasional antarbagian dalam satu tempat, serta memastikan pengumpulan dan tindak lanjut aspirasi mahasiswa di tingkat fakultas berjalan rapi dan tepat waktu.'
    },
  ],

  // Keahlian: [Nama Keahlian, Warna Ikon]
  skills: [
    ['Procurement', '#9A5012'],
    ['Supply Chain Analyst', '#1E3A5F'],
    ['Vendor Management', '#7A6220'],
    ['Forecasting', '#eb4c1fff'],
    ['Power BI', '#2C5E6B'],
    ['Laravel', '#4A4E69'],
    ['ReactJs', '#2E5945'],
    ['SQL', '#6B4E35'],
    ['Excel', '#7A3E2E'],
    ['Spreadsheet', '#359aa8ff']
  ],

  // Palet warna cadangan untuk kartu Proyek & Sertifikat jika belum pakai gambar
  palette: [
    ['#d7d2c6', '#b8c3cc', '#e7e2d8'],
    ['#c9d1d9', '#aebac6', '#e4e8ec'],
    ['#d4cfc3', '#b8c5be', '#e6e3da'],
    ['#cfd5da', '#c6bfb2', '#e8e5de']
  ],

  // Daftar Proyek
  // - imgs: isi minimal 2 path gambar persegi panjang (misal: ['assets/img/proyek-1a.jpg', 'assets/img/proyek-1b.jpg'])
  //         Jika kosong/tidak diisi, otomatis tampil 3 frame dummy persegi panjang yang bisa di-scroll.
  // - tags: software / tools yang dipakai
  // - url: link opsional jika ingin tombol "Lihat Proyek" muncul di pop-up
  projects: [
    {
      t: 'Vendor Performance & Procurement KPI Dashboard',
      m: '2026 · Power BI',
      d: 'Dashboard interaktif ini memantau total pengeluaran pengadaan sebesar $32,91M dan penghematan biaya $2,72M (periode 2022–2023) di berbagai kategori barang. Selain itu, dashboard ini menilai kinerja 5 pemasok utama berdasarkan rata-rata waktu kirim (10,58 hari) dan tingkat barang cacat (5,65%), serta dilengkapi filter interaktif untuk mempermudah pembacaan data.',
      tags: ['Power BI', 'Excel', 'Procerement Data Modeling','Vendor Performance Scoring'],
      imgs: ['assets/img/projek10.mp4','assets/img/projek_12.png','assets/img/projek_11.png'],
    },
    {
      t: 'Procurement & Logistics Performance Dashboard',
      m: '2026 · Power BI',
      d: 'Untuk mengatasi sulitnya memantau serapan anggaran dan efisiensi pengiriman dari data transaksi yang tersebar, data historis (2011–2014) diolah menggunakan Microsoft Power BI menjadi dashboard interaktif untuk memetakan distribusi belanja, tren pengeluaran, dan rasio ongkos kirim terhadap waktu tunggu. Hasilnya, dashboard ini merangkum total belanja $12,43M dan biaya logistik $1,33M (rasio ongkir 10,70%), mengidentifikasi Phones sebagai pengeluaran terbesar ($1,67M), serta membandingkan efisiensi tiap moda pengiriman untuk mendukung keputusan logistik yang lebih hemat biaya.',
      tags: ['HTML/CSS', 'JavaScript', 'QR Ticket'],
      imgs: ['assets/img/projek21.png']
    },
    {
      t: 'Aplikasi Manajemen Pengadaan & Pencocokan Dokumen (Three-Way Matching)',
      m: '2026 · Web App',
      d: 'Untuk mengatasi risiko keterlambatan proses pengadaan, sulitnya pelacakan dokumen, serta potensi selisih transaksi akibat pencatatan vendor, Purchase Order (PO), Goods Receipt (GR), dan Invoice yang masih terpisah, dibangun sebuah aplikasi web manajemen pengadaan terintegrasi yang mencakup pengelolaan data vendor dan katalog barang berkode otomatis, pembuatan serta unduh dokumen PO (PDF), hingga pencatatan penerimaan barang dan tagihan. Hasilnya, seluruh alur kerja pengadaan hingga verifikasi tagihan berjalan terpusat dan dilengkapi fitur Three-Way Matching yang otomatis membandingkan kuantitas serta harga antara PO, GR, dan Invoice untuk memastikan kesesuaian transaksi sekaligus memperbarui stok barang secara langsung.',
      tags: ['ReactJs', 'Laravel', 'Web','Antigravity','Procurement','Three Way Matching'],
      imgs: ['assets/img/projek 31.mp4','assets/img/projek31.png','assets/img/projek32.png','assets/img/projek33.png','assets/img/projek34.png','assets/img/projek35.png']
    }
  ],

  // Daftar Sertifikat
  // - img: isi path gambar (.jpg/.png/.webp) atau dokumen PDF (.pdf)
  //        (misal: 'assets/img/sertifikat-1.jpg' atau 'assets/img/sertifikat-1.pdf')
  //        Jika PDF berisi 1 halaman atau lebih dari 1 halaman, semuanya otomatis ditampilkan.
  // - url: link opsional jika ingin tombol "Lihat Kredensial" muncul di pop-up
  certificates: [
    {
      img: 'assets/img/agile.png',
      t: 'Agile & Scrum Project Management Course',
      m: 'Udemy · 2026'
    },
    {
      img: 'assets/img/excel.png',
      t: 'Introduction to Ms Excel',
      m: 'Simplilearn · 2026'
    },
    {
      img: 'assets/img/pm.png',
      t: 'The Project Management Course',
      m: 'Udemy · 2026'
    },
    {
      img: 'assets/img/scm.png',
      t: 'Supply Chain Management: Logistics, Inventory & Warehousing',
      m: 'Udemy · 2026'
    },
    {
      img: 'assets/img/scm_ioda.png',
      t: 'Sertifikat Penyelesaian Manajemen Logistik dan Gudang (Supply Chain)',
      m: 'Ioda Academy · 2026'
    },
     {
      img: 'assets/img/global_signature.png',
      t: 'How Computing Research help us Build Better Technology',
      m: 'Universitas Esa Unggul · 2026'
    }
  ]
};
