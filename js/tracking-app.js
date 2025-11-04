// Aplikasi Vue.js untuk halaman Tracking Delivery Order
// Mengelola pembuatan DO baru, tracking, dan validasi form
var trackingApp = new Vue({
    el: '#app',
    data: {
        // Data dari dataBahanAjar.js
        pengirimanList: [
            { kode: "REG", nama: "JNE Regular" },
            { kode: "EXP", nama: "JNE Express" }
        ],
        paket: [
            { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
            { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 }
        ],
        tracking: {
            "DO2025-0001": {
                nim: "123456789",
                nama: "Rina Wulandari",
                status: "Dalam Perjalanan",
                ekspedisi: "JNE Regular",
                tanggalKirim: "2025-08-25",
                paket: "PAKET-UT-001",
                total: 120000,
                perjalanan: [
                    { waktu: "2025-08-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                    { waktu: "2025-08-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
                    { waktu: "2025-08-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
                ]
            }
        },
        
        // Form states
        formData: {
            nim: '',
            nama: '',
            ekspedisi: '',
            paketKode: '',
            tanggalKirim: '',
        },
        errors: {},
        selectedPaket: null,
        
        // Modal states
        showTrackingModal: false,
        selectedDO: '',
        
        // Counter untuk generate DO number
        doCounter: 2
    },
    
    // Lifecycle hook yang dijalankan setelah komponen Vue dimount
    mounted() {
        // Fungsi untuk mengatur tanggal hari ini sebagai default di form
        const today = new Date();
        this.formData.tanggalKirim = today.toISOString().split('T')[0];
    },
    
    methods: {
        // Fungsi untuk membuat nomor DO secara otomatis
        // Format: DO[TAHUN]-[SEQUENCE] contoh: DO2025-001
        generateDONumber() {
            const year = new Date().getFullYear();
            const sequence = this.doCounter.toString().padStart(3, '0');
            return `DO${year}-${sequence}`;
        },
        
        // Fungsi untuk menampilkan detail paket setelah user memilih paket
        // Menampilkan informasi isi paket dan harga total
        updatePaketInfo() {
            this.selectedPaket = this.paket.find(p => p.kode === this.formData.paketKode);
        },
        
        // Fungsi untuk memformat angka menjadi format mata uang Indonesia
        // Menampilkan angka dengan pemisah ribuan
        formatCurrency(amount) {
            return new Intl.NumberFormat('id-ID').format(amount);
        },
        
        // Fungsi untuk memformat tanggal ke format Indonesia (dd/mm/yyyy)
        // Mengubah format tanggal dari input menjadi format yang mudah dibaca
        formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('id-ID');
        },
        
        // Fungsi untuk memformat tanggal dan waktu ke format Indonesia
        // Digunakan untuk menampilkan timeline tracking
        formatDateTime(dateTimeString) {
            const date = new Date(dateTimeString);
            return date.toLocaleString('id-ID');
        },
        
        // Fungsi untuk memvalidasi semua input form DO sebelum submit
        // Mengecek kelengkapan data dan format yang benar (terutama NIM 9 digit)
        validateForm() {
            this.errors = {};
            
            if (!this.formData.nim.trim()) {
                this.errors.nim = 'NIM harus diisi';
            } else if (!/^\d{9}$/.test(this.formData.nim)) {
                this.errors.nim = 'NIM harus 9 digit angka';
            }
            
            if (!this.formData.nama.trim()) {
                this.errors.nama = 'Nama harus diisi';
            }
            
            if (!this.formData.ekspedisi) {
                this.errors.ekspedisi = 'Ekspedisi harus dipilih';
            }
            
            if (!this.formData.paketKode) {
                this.errors.paketKode = 'Paket harus dipilih';
            }
            
            if (!this.formData.tanggalKirim) {
                this.errors.tanggalKirim = 'Tanggal kirim harus diisi';
            }
            
            return Object.keys(this.errors).length === 0;
        },
        
        // Fungsi untuk memproses pembuatan Delivery Order baru
        // Melakukan validasi, generate nomor DO, dan menyimpan data
        submitDO() {
            if (!this.validateForm()) return;
            
            const doNumber = this.generateDONumber();
            const paketInfo = this.paket.find(p => p.kode === this.formData.paketKode);
            
            // Membuat objek DO baru dengan data dari form
            const newDO = {
                nim: this.formData.nim,
                nama: this.formData.nama,
                status: "Diproses",
                ekspedisi: this.formData.ekspedisi,
                tanggalKirim: this.formData.tanggalKirim,
                paket: this.formData.paketKode,
                total: paketInfo.harga,
                perjalanan: [
                    { 
                        waktu: new Date().toISOString().replace('T', ' ').substring(0, 19), 
                        keterangan: "DO dibuat dan sedang diproses" 
                    }
                ]
            };
            
            // Menambahkan DO baru ke data tracking menggunakan Vue reactivity
            this.$set(this.tracking, doNumber, newDO);
            
            // Menambah counter untuk nomor DO berikutnya
            this.doCounter++;
            
            alert(`DO berhasil dibuat dengan nomor: ${doNumber}`);
            this.resetForm();
        },
        
        // Fungsi untuk mengosongkan semua field form DO
        // Mengembalikan form ke kondisi awal dengan tanggal hari ini
        resetForm() {
            this.formData = {
                nim: '',
                nama: '',
                ekspedisi: '',
                paketKode: '',
                tanggalKirim: new Date().toISOString().split('T')[0]
            };
            this.selectedPaket = null;
            this.errors = {};
        },
        
        // Fungsi untuk menampilkan modal detail tracking DO
        // Menampilkan timeline perjalanan paket
        showTracking(doNumber) {
            this.selectedDO = doNumber;
            this.showTrackingModal = true;
        },
        
        // Fungsi untuk menutup modal detail tracking
        // Menyembunyikan modal dan reset data yang dipilih
        closeTracking() {
            this.showTrackingModal = false;
            this.selectedDO = '';
        }
    }
});