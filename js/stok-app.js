// Aplikasi Vue.js untuk halaman Stok Bahan Ajar
// Mengelola data stok, filter, sorting, dan CRUD operations
var stokApp = new Vue({
    el: '#app',
    data: {
        // Data dari dataBahanAjar.js
        upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
        kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
        stok: [
            {
                kode: "EKMA4116",
                judul: "Pengantar Manajemen",
                kategori: "MK Wajib",
                upbjj: "Jakarta",
                lokasiRak: "R1-A3",
                harga: 65000,
                qty: 28,
                safety: 20,
                catatanHTML: "<em>Edisi 2024, cetak ulang</em>"
            },
            {
                kode: "EKMA4115",
                judul: "Pengantar Akuntansi",
                kategori: "MK Wajib",
                upbjj: "Jakarta",
                lokasiRak: "R1-A4",
                harga: 60000,
                qty: 7,
                safety: 15,
                catatanHTML: "<strong>Cover baru</strong>"
            },
            {
                kode: "BIOL4201",
                judul: "Biologi Umum (Praktikum)",
                kategori: "Praktikum",
                upbjj: "Surabaya",
                lokasiRak: "R3-B2",
                harga: 80000,
                qty: 12,
                safety: 10,
                catatanHTML: "Butuh <u>pendingin</u> untuk kit basah"
            },
            {
                kode: "FISIP4001",
                judul: "Dasar-Dasar Sosiologi",
                kategori: "MK Pilihan",
                upbjj: "Makassar",
                lokasiRak: "R2-C1",
                harga: 55000,
                qty: 2,
                safety: 8,
                catatanHTML: "Stok <i>menipis</i>, prioritaskan reorder"
            }
        ],
        
        // Filter states
        selectedUpbjj: '',
        selectedKategori: '',
        sortBy: '',
        showLowStock: false,
        
        // Form states
        showModal: false,
        editMode: false,
        editIndex: -1,
        formData: {
            kode: '',
            judul: '',
            kategori: '',
            upbjj: '',
            lokasiRak: '',
            harga: 0,
            qty: 0,
            safety: 0,
            catatanHTML: ''
        },
        errors: {}
    },
    
    computed: {
        // Fungsi untuk menampilkan kategori yang tersedia berdasarkan UT Daerah yang dipilih
        // Implementasi dependent dropdown - kategori muncul setelah pilih UT Daerah
        availableKategori() {
            if (!this.selectedUpbjj) return [];
            
            const kategoriSet = new Set();
            this.stok.forEach(item => {
                if (item.upbjj === this.selectedUpbjj) {
                    kategoriSet.add(item.kategori);
                }
            });
            return Array.from(kategoriSet);
        },
        
        // Fungsi untuk memfilter dan mengurutkan data stok berdasarkan kriteria yang dipilih
        // Menggabungkan filter UT Daerah, Kategori, stok menipis, dan sorting
        filteredStok() {
            let filtered = this.stok;
            
            // Filter berdasarkan UT Daerah
            if (this.selectedUpbjj) {
                filtered = filtered.filter(item => item.upbjj === this.selectedUpbjj);
            }
            
            // Filter berdasarkan Kategori
            if (this.selectedKategori) {
                filtered = filtered.filter(item => item.kategori === this.selectedKategori);
            }
            
            // Filter stok menipis/kosong
            if (this.showLowStock) {
                filtered = filtered.filter(item => {
                    const qty = Number(item.qty);
                    const safety = Number(item.safety);
                    return qty < safety || qty === 0;
                });
            }
            
            // Sorting
            if (this.sortBy) {
                filtered = filtered.slice().sort((a, b) => {
                    if (this.sortBy === 'judul') {
                        return a.judul.localeCompare(b.judul);
                    } else if (this.sortBy === 'qty') {
                        return b.qty - a.qty;
                    } else if (this.sortBy === 'harga') {
                        return b.harga - a.harga;
                    }
                    return 0;
                });
            }
            
            return filtered;
        }
    },
    
    methods: {
        // Fungsi untuk mengupdate pilihan kategori ketika UT Daerah berubah
        // Reset kategori yang dipilih agar user memilih ulang
        updateKategoriOptions() {
            this.selectedKategori = '';
        },
        
        // Fungsi untuk mereset semua filter ke kondisi awal
        // Mengembalikan semua filter ke nilai default
        resetFilters() {
            this.selectedUpbjj = '';
            this.selectedKategori = '';
            this.sortBy = '';
            this.showLowStock = false;
        },
        
        // Fungsi untuk menentukan class CSS berdasarkan status stok
        // Memberikan warna yang berbeda untuk setiap status (Aman/Menipis/Kosong)
        getStatusClass(item) {
            const qty = Number(item.qty);
            const safety = Number(item.safety);
            if (qty === 0) return 'status status-kosong';
            if (qty < safety) return 'status status-menipis';
            return 'status status-aman';
        },
        
        // Fungsi untuk menentukan teks status berdasarkan jumlah stok
        // Menampilkan emoji dan teks status yang sesuai
        getStatusText(item) {
            const qty = Number(item.qty);
            const safety = Number(item.safety);
            if (qty === 0) return '🔴 Kosong';
            if (qty < safety) return '🟡 Menipis';
            return '🟢 Aman';
        },
        
        // Fungsi untuk membuka modal tambah data bahan ajar baru
        openAddModal() {
            this.editMode = false;
            this.resetForm();
            this.showModal = true;
        },
        
        // Fungsi untuk memulai proses edit data bahan ajar
        // Mengisi form dengan data yang akan diedit dan mengaktifkan mode edit
        editItem(item) {
            this.editMode = true;
            this.editIndex = this.stok.findIndex(s => s.kode === item.kode);
            this.formData = { ...item };
            this.errors = {};
            this.showModal = true;
        },
        
        // Fungsi untuk membatalkan proses edit dan menutup modal
        // Kembali ke mode tambah data dan reset form
        cancelEdit() {
            this.editMode = false;
            this.editIndex = -1;
            this.showModal = false;
            this.resetForm();
        },
        
        // Fungsi untuk mengosongkan semua field form
        // Mengembalikan form ke kondisi awal untuk input data baru
        resetForm() {
            this.formData = {
                kode: '',
                judul: '',
                kategori: '',
                upbjj: '',
                lokasiRak: '',
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ''
            };
            this.errors = {};
        },
        
        // Fungsi untuk memvalidasi semua input form sebelum submit
        // Mengecek kelengkapan dan kebenaran data yang diinput
        validateForm() {
            this.errors = {};
            
            if (!this.formData.kode.trim()) {
                this.errors.kode = 'Kode MK harus diisi';
            }
            
            if (!this.formData.judul.trim()) {
                this.errors.judul = 'Judul MK harus diisi';
            }
            
            if (!this.formData.kategori) {
                this.errors.kategori = 'Kategori harus dipilih';
            }
            
            if (!this.formData.upbjj) {
                this.errors.upbjj = 'UT Daerah harus dipilih';
            }
            
            if (!this.formData.lokasiRak.trim()) {
                this.errors.lokasiRak = 'Lokasi Rak harus diisi';
            }
            
            if (this.formData.harga <= 0) {
                this.errors.harga = 'Harga harus lebih dari 0';
            }
            
            if (this.formData.qty < 0) {
                this.errors.qty = 'Stok tidak boleh negatif';
            }
            
            if (this.formData.safety < 0) {
                this.errors.safety = 'Safety stock tidak boleh negatif';
            }
            
            // Mengecek duplikasi kode MK untuk data baru (tidak berlaku saat edit)
            if (!this.editMode) {
                const exists = this.stok.find(item => item.kode === this.formData.kode);
                if (exists) {
                    this.errors.kode = 'Kode MK sudah ada';
                }
            }
            
            return Object.keys(this.errors).length === 0;
        },
        
        // Fungsi untuk memformat teks dengan tag HTML
        formatText(format) {
            const textarea = document.querySelector('.html-textarea');
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const selectedText = textarea.value.substring(start, end);
            
            if (selectedText) {
                let formattedText = '';
                switch(format) {
                    case 'bold':
                        formattedText = `<strong>${selectedText}</strong>`;
                        break;
                    case 'italic':
                        formattedText = `<em>${selectedText}</em>`;
                        break;
                    case 'underline':
                        formattedText = `<u>${selectedText}</u>`;
                        break;
                }
                
                const newValue = textarea.value.substring(0, start) + formattedText + textarea.value.substring(end);
                this.formData.catatanHTML = newValue;
            }
        },
        
        // Fungsi untuk menyisipkan tag HTML
        insertTag(tag) {
            const textarea = document.querySelector('.html-textarea');
            const start = textarea.selectionStart;
            const end = textarea.selectionEnd;
            const selectedText = textarea.value.substring(start, end);
            
            const taggedText = selectedText ? `<${tag}>${selectedText}</${tag}>` : `<${tag}></${tag}>`;
            const newValue = textarea.value.substring(0, start) + taggedText + textarea.value.substring(end);
            this.formData.catatanHTML = newValue;
        },
        
        // Fungsi untuk memproses submit form (tambah atau update data)
        // Melakukan validasi terlebih dahulu sebelum menyimpan data
        submitForm() {
            if (!this.validateForm()) return;
            
            if (this.editMode) {
                // Mode edit: update data yang sudah ada
                this.$set(this.stok, this.editIndex, { ...this.formData });
                alert('Data berhasil diupdate!');
                this.cancelEdit();
            } else {
                // Mode tambah: menambahkan data baru ke array stok
                this.stok.push({ ...this.formData });
                alert('Data berhasil ditambahkan!');
                this.showModal = false;
                this.resetForm();
            }
        }
    }
});