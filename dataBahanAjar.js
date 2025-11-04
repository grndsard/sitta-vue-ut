// Data dummy untuk aplikasi Bahan Ajar UT
// File ini berisi data yang akan digunakan oleh stok-app.js dan tracking-app.js

const dataBahanAjar = {
    // Daftar UT Daerah yang tersedia untuk filter dan form input
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    
    // Daftar kategori mata kuliah untuk klasifikasi bahan ajar
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    // Daftar jenis pengiriman yang tersedia untuk DO
    pengirimanList: [
        { kode: "REG", nama: "JNE Regular" },
        { kode: "EXP", nama: "JNE Express" }
    ],
    // Daftar paket bahan ajar yang tersedia untuk pemesanan
    // Setiap paket berisi kode, nama, isi (array kode MK), dan harga
    paket: [
        { kode: "PAKET-UT-001", nama: "PAKET IPS Dasar", isi: ["EKMA4116","EKMA4115"], harga: 120000 },
        { kode: "PAKET-UT-002", nama: "PAKET IPA Dasar", isi: ["BIOL4201","FISIP4001"], harga: 140000 },
        { kode: "PAKET-UT-003", nama: "PAKET Ekonomi Lanjut", isi: ["EKMA4116","FISIP4001"], harga: 110000 }
    ],
    // Data stok bahan ajar dengan berbagai status (Aman, Menipis, Kosong)
    // Digunakan untuk demonstrasi fitur filter dan status indicator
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
        },
        {
            kode: "MATH4101",
            judul: "Matematika Dasar",
            kategori: "MK Wajib",
            upbjj: "Padang",
            lokasiRak: "R2-A1",
            harga: 70000,
            qty: 0,
            safety: 12,
            catatanHTML: "<strong style='color:red'>Stok habis!</strong>"
        },
        {
            kode: "PROB4201",
            judul: "Analisis Masalah Bisnis",
            kategori: "Problem-Based",
            upbjj: "Denpasar",
            lokasiRak: "R4-C3",
            harga: 85000,
            qty: 25,
            safety: 15,
            catatanHTML: "<em>Stok aman</em>"
        }
    ],
    // Data simulasi tracking Delivery Order
    // Berisi contoh DO dengan timeline perjalanan untuk demonstrasi fitur tracking
    tracking: {
        "DO2025-0001": {
            nim: "123456789",
            nama: "Rina Wulandari",
            status: "Dalam Perjalanan",
            ekspedisi: "JNE Regular",
            tanggalKirim: "2025-01-25",
            paket: "PAKET-UT-001",
            total: 120000,
            perjalanan: [
                { waktu: "2025-01-25 10:12:20", keterangan: "Penerimaan di Loket: TANGSEL" },
                { waktu: "2025-01-25 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
                { waktu: "2025-01-26 08:44:01", keterangan: "Diteruskan ke Kantor Tujuan" }
            ]
        }
    }
};