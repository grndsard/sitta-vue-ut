# Sistem Pemesanan Bahan Ajar Universitas Terbuka

Aplikasi website sederhana untuk pemesanan Bahan Ajar di Universitas Terbuka menggunakan Vue.js framework.

## Struktur Proyek

```
sitta-vue/
├── index.html          # Halaman utama dengan navigasi
├── stok.html          # Halaman Stok Bahan Ajar
├── tracking.html      # Halaman Tracking Delivery Order
├── dataBahanAjar.js   # File dummy data
├── css/
│   └── style.css      # Styling aplikasi
├── js/
│   ├── stok-app.js    # Logika Vue untuk halaman stok
│   └── tracking-app.js # Logika Vue untuk halaman tracking
└── README.md          # Dokumentasi proyek
```

## Fitur Aplikasi

### 1. Halaman Stok Bahan Ajar (stok.html)

**Fitur Utama:**
- ✅ Menampilkan daftar stok bahan ajar dalam bentuk tabel
- ✅ Filter berdasarkan UT Daerah dan Kategori (dependent options)
- ✅ Filter stok menipis/kosong
- ✅ Sorting berdasarkan judul, stok, dan harga
- ✅ Status stok dengan indikator visual (Aman/Menipis/Kosong)
- ✅ Form tambah/edit bahan ajar dengan validasi
- ✅ Reset filter

**Data Fields:**
- Kode/Nama Mata Kuliah
- Kategori Mata Kuliah
- UT Daerah
- Lokasi Rak
- Jumlah Stok
- Safety Stock
- Status (dengan indikator warna)
- Catatan HTML

**Status Indikator:**
- 🟢 **Aman**: Stok >= Safety Stock (hijau)
- 🟡 **Menipis**: Stok < Safety Stock (orange)
- 🔴 **Kosong**: Stok = 0 (merah)

### 2. Halaman Tracking Delivery Order (tracking.html)

**Fitur Utama:**
- ✅ Form input DO baru dengan auto-generate nomor DO
- ✅ Validasi form input
- ✅ Daftar semua DO dalam tabel
- ✅ Detail tracking dengan timeline perjalanan
- ✅ Informasi detail paket setelah dipilih

**Format Nomor DO:**
- Format: `DO[TAHUN]-[SEQUENCE]`
- Contoh: `DO2025-001`, `DO2025-002`, dst.

**Data Fields DO:**
- Nomor DO (auto-generate)
- NIM (9 digit)
- Nama
- Ekspedisi (JNE Regular/Express)
- Paket Bahan Ajar
- Tanggal Kirim
- Total Harga

## Teknologi yang Digunakan

- **Vue.js 2.6.14** - Framework JavaScript
- **HTML5** - Struktur halaman
- **CSS3** - Styling dan layout responsif
- **JavaScript ES6** - Logika aplikasi

## Cara Menjalankan

1. Buka file `index.html` di browser
2. Navigasi ke halaman yang diinginkan:
   - **Stok Bahan Ajar**: Kelola dan pantau stok
   - **Tracking DO**: Buat dan lacak delivery order

## Fitur Vue.js yang Diimplementasi

### Reactive Data Binding
- Two-way data binding dengan `v-model`
- Computed properties untuk filtering dan sorting
- Reactive updates tanpa reload halaman

### Event Handling
- Form submission dengan `@submit.prevent`
- Click events untuk edit, delete, dan modal
- Change events untuk dependent dropdowns

### Conditional Rendering
- `v-if` dan `v-show` untuk modal dan form states
- Dynamic class binding untuk status indicators
- Conditional form validation messages

### List Rendering
- `v-for` untuk menampilkan data dalam tabel
- Dynamic options dalam dropdown
- Timeline tracking items

### Component Lifecycle
- `mounted()` hook untuk inisialisasi data
- Reactive data updates

## Validasi Form

### Halaman Stok:
- Kode MK: Required, unique untuk data baru
- Judul MK: Required
- Kategori: Required selection
- UT Daerah: Required selection
- Lokasi Rak: Required
- Harga: Required, > 0
- Stok: Required, >= 0
- Safety Stock: Required, >= 0

### Halaman Tracking:
- NIM: Required, 9 digit angka
- Nama: Required
- Ekspedisi: Required selection
- Paket: Required selection
- Tanggal Kirim: Required

## Data Dummy

File `dataBahanAjar.js` berisi:
- 6 data stok bahan ajar dengan berbagai status
- 3 paket bahan ajar
- 1 data tracking DO sebagai contoh
- Master data UT Daerah dan Kategori

## Browser Support

Aplikasi ini kompatibel dengan browser modern yang mendukung:
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Responsive Design

Aplikasi menggunakan CSS Grid dan Flexbox untuk layout responsif yang bekerja baik di:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)