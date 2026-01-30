# Website SMP PGRI 3 Bogor

Website sekolah untuk SMP PGRI 3 Bogor yang dibangun menggunakan HTML5, Tailwind CSS, dan JavaScript murni.

## Fitur

### Public Homepage
- **Navbar** dengan menu: Berita Terbaru, Galeri Sekolah, Program (Kurikulum & Ekskul), Tentang Kami (Sejarah, Visi Misi, Struktur Organisasi), Kontak, dan Login
- **Berita Terbaru**: Menampilkan 3 berita dummy dengan gambar dan konten
- **Galeri Sekolah**: Menampilkan 6 foto dummy fasilitas sekolah
- **Program**: 
  - Penjelasan Kurikulum Merdeka
  - List 9 Ekstrakurikuler yang tersedia
- **Tentang Kami**:
  - Sejarah sekolah
  - Visi dan Misi
  - Struktur Organisasi
- **Kontak**: Form kontak dan informasi lengkap sekolah

### Sistem Login
- Modal login dengan 2 pilihan: **Admin Login** dan **User Login**
- Setelah login sebagai admin, akan masuk ke Admin Dashboard

### Admin Dashboard
Setelah login sebagai admin, tersedia sidebar navigasi dengan fitur:

1. **Kelola Galeri**
   - Upload foto baru dengan judul dan file
   - Edit judul foto
   - Hapus foto
   - Toggle publish/draft status

2. **Update Berita**
   - Buat berita baru (judul, konten, gambar)
   - Edit berita yang sudah ada
   - Preview berita sebelum publish
   - Publish berita atau simpan sebagai draft
   - Arsip berita yang sudah dipublish
   - Hapus berita

3. **Kalender Acara**
   - Tambah acara baru dengan tanggal mulai dan selesai
   - Edit acara yang sudah ada
   - Hapus acara

4. **Peran Pengguna**
   - Tabel daftar pengguna dengan peran (Admin, Guru, Siswa)
   - Fitur edit dan hapus (UI ready)

5. **Pengaturan**
   - Update informasi sekolah (nama, alamat, telepon, email)
   - Pengaturan tema website

## Cara Menggunakan

1. Buka file `index.html` di browser
2. Untuk melihat fitur admin:
   - Klik tombol **Login** di navbar
   - Pilih **Admin Login**
   - Dashboard admin akan muncul dengan sidebar navigasi
   - Klik menu di sidebar untuk mengakses fitur-fitur admin

## Teknologi

- **HTML5**: Struktur halaman
- **Tailwind CSS**: Styling (via CDN)
- **JavaScript Vanilla**: Logika aplikasi dan navigasi SPA
- **Lucide Icons**: Icon library (via CDN)

## Skema Warna

- **Primary**: Biru Tua (#1e3a8a) - untuk navbar dan elemen utama
- **Accent**: Kuning (#fbbf24) - untuk tombol dan highlight
- **Background**: Putih (#ffffff) - untuk background utama

## Catatan

- Website menggunakan navigasi SPA (Single Page Application) tanpa reload halaman
- Data disimpan di memori browser (tidak persist setelah refresh)
- Semua fitur admin sudah dapat diklik dan berfungsi dengan baik
- Dummy data sudah disertakan untuk demo layout
