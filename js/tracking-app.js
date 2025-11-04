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
    
    mounted() {
        // Set tanggal hari ini sebagai default
        const today = new Date();
        this.formData.tanggalKirim = today.toISOString().split('T')[0];
    },
    
    methods: {
        // Generate nomor DO otomatis
        generateDONumber() {
            const year = new Date().getFullYear();
            const sequence = this.doCounter.toString().padStart(3, '0');
            return `DO${year}-${sequence}`;
        },
        
        // Update info paket ketika dipilih
        updatePaketInfo() {
            this.selectedPaket = this.paket.find(p => p.kode === this.formData.paketKode);
        },
        
        // Format currency
        formatCurrency(amount) {
            return new Intl.NumberFormat('id-ID').format(amount);
        },
        
        // Format date
        formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('id-ID');
        },
        
        // Format datetime
        formatDateTime(dateTimeString) {
            const date = new Date(dateTimeString);
            return date.toLocaleString('id-ID');
        },
        
        // Validate form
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
        
        // Submit DO
        submitDO() {
            if (!this.validateForm()) return;
            
            const doNumber = this.generateDONumber();
            const paketInfo = this.paket.find(p => p.kode === this.formData.paketKode);
            
            // Create new DO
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
            
            // Add to tracking
            this.$set(this.tracking, doNumber, newDO);
            
            // Increment counter
            this.doCounter++;
            
            alert(`DO berhasil dibuat dengan nomor: ${doNumber}`);
            this.resetForm();
        },
        
        // Reset form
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
        
        // Show tracking detail
        showTracking(doNumber) {
            this.selectedDO = doNumber;
            this.showTrackingModal = true;
        },
        
        // Close tracking modal
        closeTracking() {
            this.showTrackingModal = false;
            this.selectedDO = '';
        }
    }
});