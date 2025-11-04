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
        // Dependent options - kategori berdasarkan upbjj yang dipilih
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
        
        // Filtered dan sorted data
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
                filtered = filtered.filter(item => item.qty < item.safety || item.qty === 0);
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
        // Update kategori options ketika upbjj berubah
        updateKategoriOptions() {
            this.selectedKategori = '';
        },
        
        // Reset semua filter
        resetFilters() {
            this.selectedUpbjj = '';
            this.selectedKategori = '';
            this.sortBy = '';
            this.showLowStock = false;
        },
        
        // Get status class untuk styling
        getStatusClass(item) {
            if (item.qty === 0) return 'status status-kosong';
            if (item.qty < item.safety) return 'status status-menipis';
            return 'status status-aman';
        },
        
        // Get status text
        getStatusText(item) {
            if (item.qty === 0) return '🔴 Kosong';
            if (item.qty < item.safety) return '🟡 Menipis';
            return '🟢 Aman';
        },
        
        // Edit item
        editItem(item) {
            this.editMode = true;
            this.editIndex = this.stok.findIndex(s => s.kode === item.kode);
            this.formData = { ...item };
            this.errors = {};
        },
        
        // Cancel edit
        cancelEdit() {
            this.editMode = false;
            this.editIndex = -1;
            this.resetForm();
        },
        
        // Reset form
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
        
        // Validate form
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
            
            // Check duplicate kode untuk tambah data baru
            if (!this.editMode) {
                const exists = this.stok.find(item => item.kode === this.formData.kode);
                if (exists) {
                    this.errors.kode = 'Kode MK sudah ada';
                }
            }
            
            return Object.keys(this.errors).length === 0;
        },
        
        // Submit form
        submitForm() {
            if (!this.validateForm()) return;
            
            if (this.editMode) {
                // Update existing item
                this.$set(this.stok, this.editIndex, { ...this.formData });
                alert('Data berhasil diupdate!');
                this.cancelEdit();
            } else {
                // Add new item
                this.stok.push({ ...this.formData });
                alert('Data berhasil ditambahkan!');
                this.resetForm();
            }
        }
    }
});