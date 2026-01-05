// --- 1. AMBIL DATA DARI LOCAL STORAGE ---
// Kita butuh DUA kunci sekarang: Paket apa? dan Mapel apa?
const paketAktif = localStorage.getItem('user_paket'); // Contoh: "Paket A (Setara SD)"
const mapelAktif = localStorage.getItem('current_mapel'); // Contoh: "matematika"

// Cek data (Debugging)
console.log("Paket:", paketAktif);
console.log("Mapel:", mapelAktif);

// Validasi: Jika data tidak lengkap, kembalikan ke dashboard
if (!paketAktif || !mapelAktif) {
    alert("Data sesi tidak valid! Harap pilih paket dari halaman awal.");
    window.location.href = 'dashboard.html';
}

// Update Judul Halaman
document.getElementById('judulMapel').innerText = `${paketAktif} - ${mapelAktif.toUpperCase()}`;


// --- 2. DATABASE SOAL (STRUKTUR BERTINGKAT) ---
// Perhatikan: Kuncinya harus SAMA PERSIS dengan yang ada di index.html
const databaseSoal = {
    // === PAKET A (SD) ===
    "Paket A (Setara SD)": {
        'matematika': [
            { q: "Paket A: Berapa hasil dari 5 x 5?", options: ["10", "20", "25", "30"], answer: 2 },
            { q: "Paket A: Bangun datar yang punya 3 sisi adalah?", options: ["Persegi", "Lingkaran", "Segitiga", "Kubus"], answer: 2 },
            { q: "Paket A: 100 - 25 = ?", options: ["50", "65", "75", "85"], answer: 2 }
        ],
        'bahasa': [
            { q: "Paket A: Antonim 'Besar' adalah?", options: ["Kecil", "Luas", "Tinggi", "Raksasa"], answer: 0 },
            { q: "Paket A: Ibu pergi ... pasar.", options: ["di", "ke", "dari", "pada"], answer: 1 },
            { q: "Paket A: Hewan yang berkokok adalah?", options: ["Kucing", "Ayam", "Sapi", "Kambing"], answer: 1 }
        ],
        'sains': [
            { q: "Paket A: Matahari terbit dari sebelah?", options: ["Barat", "Selatan", "Timur", "Utara"], answer: 2 },
            { q: "Paket A: Sapi memakan?", options: ["Daging", "Rumput", "Nasi", "Batu"], answer: 1 },
            { q: "Paket A: Air mendidih jika dipanaskan di atas?", options: ["Api", "Es", "Angin", "Tanah"], answer: 0 }
        ]
    },

    // === PAKET B (SMP) ===
    "Paket B (Setara SMP)": {
        'matematika': [
            { q: "Paket B: Rumus luas persegi panjang?", options: ["p x l", "s x s", "a x t", "phi x r"], answer: 0 },
            { q: "Paket B: -5 + 10 = ?", options: ["-5", "5", "15", "-15"], answer: 1 },
            { q: "Paket B: Sudut siku-siku besarnya?", options: ["45", "90", "180", "360"], answer: 1 }
        ],
        'bahasa': [
            { q: "Paket B: Majas yang melebih-lebihkan disebut?", options: ["Hiperbola", "Litotes", "Personifikasi", "Metafora"], answer: 0 },
            { q: "Paket B: Unsur intrinsik cerpen, kecuali?", options: ["Tema", "Alur", "Latar", "Biografi"], answer: 3 },
            { q: "Paket B: Sinonim 'Ekskavasi'?", options: ["Penggalian", "Penimbunan", "Pencurian", "Pembangunan"], answer: 0 }
        ],
        'sains': [
            { q: "Paket B: Satuan kuat arus listrik?", options: ["Volt", "Ampere", "Watt", "Ohm"], answer: 1 },
            { q: "Paket B: Simbiosis mutualisme artinya?", options: ["Saling untung", "Satu rugi", "Satu untung", "Semua rugi"], answer: 0 },
            { q: "Paket B: Rumus kimia air?", options: ["CO2", "H2O", "O2", "NaCl"], answer: 1 }
        ]
    },

    // === PAKET C (SMA) ===
    "Paket C (Setara SMA)": {
        'matematika': [
            { q: "Hasil dari 2x + 5 = 15 adalah …", options: ["3", "5", "7", "10"], answer: 1 },
            { q: "Nilai dari 3² + 4² adalah …", options: ["7", "12", "25", "49"], answer: 2 },
            { q: "Bentuk sederhana dari 6x² : 3x adalah …", options: ["2x", "2x²", "3x", "3x²"], answer: 0 },
            { q: "Akar dari 144 adalah …", options: ["10", "11", "12", "13"], answer: 2 },
            { q: "Jika f(x) = 2x + 3, maka f(4) = …", options: ["8", "10", "11", "14"], answer: 2 },
            { q: "Hasil dari 5! adalah …", options: ["20", "60", "100", "120"], answer: 3 },
            { q: "Persamaan garis dengan gradien 2 dan melalui titik (0,3) adalah …", options: ["y = 2x + 3", "y = 3x + 2", "y = 2x - 3", "y = x + 3"], answer: 0 },
            { q: "Nilai dari log 100 adalah …", options: ["1", "2", "10", "100"], answer: 1 },
            { q: "Jika a = 3 dan b = 5, maka nilai 2a + b adalah …", options: ["8", "9", "10", "11"], answer: 3 },
            { q: "Rata-rata dari data 2, 4, 6, 8 adalah …", options: ["4", "5", "6", "7"], answer: 1 },
          
            { q: "Luas persegi dengan sisi 10 cm adalah …", options: ["40", "80", "100", "200"], answer: 2 },
            { q: "Keliling lingkaran berjari-jari 7 cm adalah … (π = 22/7)", options: ["22", "44", "88", "154"], answer: 2 },
            { q: "Volume kubus dengan rusuk 4 cm adalah …", options: ["16", "48", "64", "256"], answer: 2 },
            { q: "Besar sudut segitiga sama sisi adalah …", options: ["45°", "60°", "90°", "120°"], answer: 1 },
            { q: "Luas segitiga dengan alas 10 cm dan tinggi 8 cm adalah …", options: ["40", "60", "80", "100"], answer: 0 },
          
            { q: "Himpunan bilangan prima antara 1 dan 10 berjumlah …", options: ["2", "3", "4", "5"], answer: 2 },
            { q: "Nilai median dari data 3, 5, 7, 9, 11 adalah …", options: ["5", "7", "9", "11"], answer: 1 },
            { q: "Peluang muncul angka pada pelemparan sebuah koin adalah …", options: ["0", "1/4", "1/2", "1"], answer: 2 },
            { q: "Modus dari data 2, 3, 3, 4, 5 adalah …", options: ["2", "3", "4", "5"], answer: 1 },
            { q: "Jika peluang suatu kejadian 0,25 maka peluang komplemennya adalah …", options: ["0,25", "0,5", "0,75", "1"], answer: 2 },
          
            { q: "Bentuk faktorisasi dari x² − 9 adalah …", options: ["(x − 3)(x − 3)", "(x + 3)(x + 3)", "(x − 3)(x + 3)", "(x − 9)(x + 1)"], answer: 2 },
            { q: "Hasil dari (x + 2)(x + 3) adalah …", options: ["x² + 5x + 6", "x² + 6x + 5", "x² + 5x", "x² + 6"], answer: 0 },
            { q: "Nilai x dari 2x − 4 = 10 adalah …", options: ["5", "6", "7", "8"], answer: 1 },
            { q: "Jika 3x = 27, maka x = …", options: ["6", "7", "8", "9"], answer: 3 },
            { q: "Hasil dari 4⁻¹ adalah …", options: ["-4", "1/4", "4", "-1/4"], answer: 1 },
          
            { q: "Jarak pada garis bilangan antara −3 dan 5 adalah …", options: ["2", "5", "8", "10"], answer: 2 },
            { q: "Hasil dari |−7| adalah …", options: ["−7", "0", "7", "14"], answer: 2 },
            { q: "Bentuk desimal dari 1/8 adalah …", options: ["0,125", "0,25", "0,5", "1,25"], answer: 0 },
            { q: "Jika x : y = 2 : 3 dan x = 10, maka y = …", options: ["12", "15", "18", "20"], answer: 1 },
            { q: "Nilai dari 20% × 150 adalah …", options: ["20", "25", "30", "35"], answer: 2 },
          
            { q: "Barisan aritmetika dengan suku pertama 2 dan beda 3, suku ke-4 adalah …", options: ["8", "9", "11", "14"], answer: 1 },
            { q: "Jumlah sudut dalam segi lima adalah …", options: ["360°", "450°", "540°", "720°"], answer: 2 },
            { q: "Jika sin θ = 1/2, maka θ = …", options: ["30°", "45°", "60°", "90°"], answer: 0 },
            { q: "Hasil dari cos 60° adalah …", options: ["0", "1/2", "√2/2", "1"], answer: 1 },
            { q: "Nilai dari tan 45° adalah …", options: ["0", "1/2", "1", "√3"], answer: 2 }
          ],
        'bahasa': [
            { q: "Gagasan utama dalam suatu paragraf disebut juga …", options: ["Kalimat penjelas", "Kalimat utama", "Kalimat penutup", "Kalimat pembuka"], answer: 1 },
            { q: "Kalimat yang berfungsi menjelaskan kalimat utama disebut …", options: ["Kalimat utama", "Kalimat simpulan", "Kalimat penjelas", "Kalimat efektif"], answer: 2 },
            { q: "Paragraf yang ide pokoknya terletak di awal paragraf disebut paragraf …", options: ["Deduktif", "Induktif", "Campuran", "Naratif"], answer: 0 },
            { q: "Paragraf yang ide pokoknya terletak di akhir paragraf disebut paragraf …", options: ["Deduktif", "Induktif", "Campuran", "Deskriptif"], answer: 1 },
            { q: "Tujuan utama teks eksposisi adalah …", options: ["Menghibur pembaca", "Menceritakan peristiwa", "Memberikan informasi", "Mempengaruhi pembaca"], answer: 2 },
          
            { q: "Struktur teks eksposisi yang tepat adalah …", options: ["Orientasi – komplikasi – resolusi", "Tesis – argumentasi – penegasan ulang", "Abstrak – orientasi – krisis", "Pendahuluan – konflik – amanat"], answer: 1 },
            { q: "Teks yang berisi langkah-langkah melakukan sesuatu disebut teks …", options: ["Narasi", "Deskripsi", "Prosedur", "Eksposisi"], answer: 2 },
            { q: "Ciri utama teks prosedur adalah penggunaan …", options: ["Kalimat persuasif", "Kalimat imperatif", "Kalimat majas", "Kalimat retoris"], answer: 1 },
            { q: "Teks yang menceritakan kejadian atau peristiwa secara runtut disebut teks …", options: ["Eksposisi", "Argumentasi", "Narasi", "Persuasi"], answer: 2 },
            { q: "Tokoh, latar, dan alur merupakan unsur …", options: ["Kebahasaan", "Ekstrinsik", "Struktur", "Intrinsik"], answer: 3 },
          
            { q: "Pesan moral yang ingin disampaikan pengarang dalam cerita disebut …", options: ["Tema", "Amanat", "Sudut pandang", "Latar"], answer: 1 },
            { q: "Sudut pandang orang pertama ditandai dengan penggunaan kata ganti …", options: ["Dia", "Mereka", "Ia", "Aku"], answer: 3 },
            { q: "Cerita yang isinya tidak benar-benar terjadi disebut cerita …", options: ["Nonfiksi", "Biografi", "Fiksi", "Laporan"], answer: 2 },
            { q: "Teks biografi berisi tentang …", options: ["Pendapat penulis", "Riwayat hidup seseorang", "Kisah rekaan", "Laporan penelitian"], answer: 1 },
            { q: "Ciri kebahasaan teks biografi adalah penggunaan …", options: ["Kalimat imperatif", "Kata kiasan", "Kata kerja tindakan", "Kalimat perintah"], answer: 2 },
          
            { q: "Teks yang bertujuan memengaruhi pembaca agar melakukan sesuatu disebut teks …", options: ["Narasi", "Persuasi", "Eksposisi", "Deskripsi"], answer: 1 },
            { q: "Kalimat yang mengandung ajakan disebut kalimat …", options: ["Deklaratif", "Interogatif", "Imperatif", "Persuasif"], answer: 3 },
            { q: "Berikut yang termasuk kata baku adalah …", options: ["Aktip", "Ijin", "Praktik", "Resiko"], answer: 2 },
            { q: "Penulisan kata depan yang benar adalah …", options: ["Dirumah", "Kepasar", "Disekolah", "Di rumah"], answer: 3 },
            { q: "Kata serapan yang penulisannya benar adalah …", options: ["Aktifitas", "Qualitas", "Organisasi", "Apotik"], answer: 2 },
          
            { q: "Kalimat efektif adalah kalimat yang …", options: ["Panjang dan rinci", "Singkat dan jelas", "Mengandung majas", "Menggunakan bahasa daerah"], answer: 1 },
            { q: "Kesalahan dalam kalimat \"Para siswa-siswa sedang belajar\" adalah …", options: ["Kata tidak baku", "Pleonasme", "Salah ejaan", "Salah tanda baca"], answer: 1 },
            { q: "Penggunaan tanda koma yang tepat terdapat pada kalimat …", options: ["Saya membeli buku pensil dan penghapus", "Ayah ibu dan adik pergi", "Kami belajar, membaca dan menulis", "Saya membeli buku, pensil, dan penghapus"], answer: 3 },
            { q: "Tanda petik (\" \") digunakan untuk …", options: ["Memberi jeda", "Mengapit judul", "Mengapit kalimat langsung", "Menunjukkan singkatan"], answer: 2 },
            { q: "Kata yang memiliki makna sama disebut …", options: ["Antonim", "Sinonim", "Homofon", "Hiponim"], answer: 1 },
          
            { q: "Lawan kata dari \"optimis\" adalah …", options: ["Aktif", "Pesimis", "Realistis", "Dinamis"], answer: 1 },
            { q: "Makna kias dalam kalimat \"Ia menjadi kambing hitam\" adalah …", options: ["Orang yang jahat", "Orang yang dihukum", "Orang yang disalahkan", "Orang yang licik"], answer: 2 },
            { q: "Majas yang membandingkan dua hal secara langsung disebut …", options: ["Metafora", "Personifikasi", "Hiperbola", "Ironi"], answer: 0 },
            { q: "Majas yang melebih-lebihkan sesuatu disebut …", options: ["Metonimia", "Hiperbola", "Simile", "Litotes"], answer: 1 },
            { q: "Kalimat \"Apakah kamu sudah belajar?\" termasuk kalimat …", options: ["Imperatif", "Deklaratif", "Interogatif", "Eksklamatif"], answer: 2 },
          
            { q: "Ringkasan dibuat dengan cara …", options: ["Menyalin seluruh teks", "Mengambil ide pokok saja", "Menambah pendapat penulis", "Mengubah isi teks"], answer: 1 },
            { q: "Teks laporan hasil observasi bersifat …", options: ["Subjektif", "Imajinatif", "Fiktif", "Objektif"], answer: 3 },
            { q: "Kata hubung yang menyatakan sebab-akibat adalah …", options: ["Dan", "Atau", "Karena", "Tetapi"], answer: 2 },
            { q: "Kata hubung yang menyatakan pertentangan adalah …", options: ["Dan", "Karena", "Sehingga", "Namun"], answer: 3 },
            { q: "Bagian penutup dalam teks pidato berisi …", options: ["Salam pembuka", "Isi pidato", "Kesimpulan dan salam penutup", "Argumentasi"], answer: 2 }
          ],
        'sains': [
            { q: "Satuan internasional (SI) untuk massa adalah …", options: ["Gram", "Kilogram", "Newton", "Liter"], answer: 1 },
            { q: "Perubahan wujud dari padat menjadi gas disebut …", options: ["Mencair", "Menguap", "Menyublim", "Mengembun"], answer: 2 },
            { q: "Alat yang digunakan untuk mengukur kuat arus listrik adalah …", options: ["Voltmeter", "Amperemeter", "Ohmmeter", "Termometer"], answer: 1 },
            { q: "Hukum Newton I menyatakan bahwa …", options: ["Gaya sebanding dengan percepatan", "Setiap aksi memiliki reaksi", "Benda akan diam atau bergerak lurus beraturan jika resultan gaya nol", "Gaya berbanding terbalik dengan massa"], answer: 2 },
            { q: "Bagian sel yang berfungsi sebagai pusat pengendali aktivitas sel adalah …", options: ["Mitokondria", "Ribosom", "Nukleus", "Lisosom"], answer: 2 },
          
            { q: "Proses fotosintesis membutuhkan bahan utama berupa …", options: ["Oksigen dan air", "Karbon dioksida dan air", "Nitrogen dan air", "Karbon dioksida dan oksigen"], answer: 1 },
            { q: "Organ pernapasan utama pada manusia adalah …", options: ["Hidung", "Trakea", "Paru-paru", "Diafragma"], answer: 2 },
            { q: "Peredaran darah kecil dimulai dari jantung menuju …", options: ["Seluruh tubuh", "Paru-paru", "Otak", "Ginjal"], answer: 1 },
            { q: "Zat yang berfungsi mempercepat reaksi kimia dalam tubuh disebut …", options: ["Hormon", "Vitamin", "Enzim", "Mineral"], answer: 2 },
            { q: "Penyakit yang disebabkan oleh kekurangan vitamin C adalah …", options: ["Anemia", "Rakitis", "Skorbut", "Beri-beri"], answer: 2 },
          
            { q: "Lapisan atmosfer yang berfungsi melindungi bumi dari sinar ultraviolet adalah …", options: ["Troposfer", "Stratosfer", "Mesosfer", "Termosfer"], answer: 1 },
            { q: "Gempa bumi yang disebabkan oleh pergeseran lempeng disebut gempa …", options: ["Vulkanik", "Tektonik", "Runtuhan", "Buatan"], answer: 1 },
            { q: "Sumber energi yang tidak dapat diperbarui adalah …", options: ["Air", "Angin", "Matahari", "Batu bara"], answer: 3 },
            { q: "Alat optik yang digunakan untuk melihat benda sangat kecil adalah …", options: ["Teleskop", "Periskop", "Mikroskop", "Kamera"], answer: 2 },
            { q: "Sistem tata surya memiliki pusat berupa …", options: ["Bulan", "Bumi", "Matahari", "Planet Mars"], answer: 2 },
          
            { q: "Ilmu yang mempelajari tentang hubungan manusia dengan lingkungannya disebut …", options: ["Ekonomi", "Geografi", "Sosiologi", "Antropologi"], answer: 1 },
            { q: "Kegiatan ekonomi yang bertujuan menghasilkan barang disebut …", options: ["Distribusi", "Konsumsi", "Produksi", "Investasi"], answer: 2 },
            { q: "Pelaku ekonomi yang berperan sebagai pengatur kegiatan ekonomi adalah …", options: ["Rumah tangga", "Perusahaan", "Pemerintah", "Masyarakat"], answer: 2 },
            { q: "Permintaan suatu barang akan naik jika …", options: ["Harga naik", "Harga turun", "Pendapatan turun", "Biaya produksi naik"], answer: 1 },
            { q: "Pasar yang mempertemukan penjual dan pembeli tanpa tatap muka disebut …", options: ["Pasar tradisional", "Pasar modern", "Pasar konkret", "Pasar abstrak"], answer: 3 },
          
            { q: "Ilmu yang mempelajari interaksi sosial dalam masyarakat adalah …", options: ["Ekonomi", "Sejarah", "Sosiologi", "Geografi"], answer: 2 },
            { q: "Proses masuknya budaya asing ke suatu daerah disebut …", options: ["Asimilasi", "Akulturasi", "Difusi", "Modernisasi"], answer: 2 },
            { q: "Contoh interaksi sosial asosiatif adalah …", options: ["Persaingan", "Konflik", "Kerja sama", "Pertentangan"], answer: 2 },
            { q: "Lembaga sosial yang berfungsi mengatur hubungan kekerabatan adalah …", options: ["Pendidikan", "Ekonomi", "Keluarga", "Politik"], answer: 2 },
            { q: "Norma yang sanksinya paling tegas adalah norma …", options: ["Kesopanan", "Kebiasaan", "Kesusilaan", "Hukum"], answer: 3 },
          
            { q: "Peristiwa sejarah disusun berdasarkan urutan waktu disebut …", options: ["Periodisasi", "Kronologi", "Interpretasi", "Rekonstruksi"], answer: 1 },
            { q: "Tujuan utama mempelajari sejarah adalah …", options: ["Menghafal tahun", "Mengetahui masa depan", "Mengambil pelajaran dari masa lalu", "Mengetahui tokoh terkenal"], answer: 2 },
            { q: "Proklamasi Kemerdekaan Indonesia terjadi pada tanggal …", options: ["17 Juli 1945", "17 Agustus 1945", "18 Agustus 1945", "20 Agustus 1945"], answer: 1 },
            { q: "Tokoh yang membacakan teks Proklamasi adalah …", options: ["Moh. Hatta", "Sutan Sjahrir", "Soekarno", "Ahmad Soebardjo"], answer: 2 },
            { q: "BPUPKI dibentuk dengan tujuan …", options: ["Melawan penjajah", "Menyusun dasar negara", "Mengatur pemerintahan", "Membentuk kabinet"], answer: 1 },
          
            { q: "Kegiatan ekspor bertujuan untuk …", options: ["Memasukkan barang dari luar negeri", "Mengirim barang ke luar negeri", "Menyimpan barang", "Mengolah bahan baku"], answer: 1 },
            { q: "Globalisasi di bidang ekonomi ditandai dengan …", options: ["Pembatasan perdagangan", "Perdagangan bebas", "Penutupan pasar", "Produksi lokal saja"], answer: 1 },
            { q: "Contoh dampak negatif globalisasi adalah …", options: ["Kemajuan teknologi", "Akses informasi cepat", "Lunturnya budaya lokal", "Kerja sama internasional"], answer: 2 },
            { q: "Mobilitas sosial vertikal naik contohnya adalah …", options: ["Petani menjadi buruh", "Guru menjadi kepala sekolah", "Pindah rumah", "Berganti pakaian"], answer: 1 },
            { q: "Stratifikasi sosial didasarkan pada …", options: ["Perbedaan status dan peran", "Perbedaan cuaca", "Perbedaan usia saja", "Perbedaan hobi"], answer: 0 }
          ]
          
    }
};

// --- 3. AMBIL SOAL BERDASARKAN PAKET & MAPEL ---
let soalList = [];

// Coba ambil soal dari struktur bertingkat
// Logikanya: Buka Lemari (Paket) -> Buka Laci (Mapel)
if (databaseSoal[paketAktif] && databaseSoal[paketAktif][mapelAktif]) {
    soalList = databaseSoal[paketAktif][mapelAktif];
} else {
    soalList = []; // Kosongkan jika tidak ketemu
}

// Cek apakah soal ada isinya
if (soalList.length === 0) {
    const container = document.getElementById('soalContainer');
    container.innerHTML = `<h3 style='text-align:center; color:red; margin-top:50px;'>Maaf, soal untuk ${paketAktif} - ${mapelAktif} belum tersedia.</h3>`;
    // Sembunyikan tombol submit
    document.querySelector('.btn-submit').style.display = 'none';
} else {
    // --- 4. RENDER SOAL KE HTML ---
    const container = document.getElementById('soalContainer');
    container.innerHTML = ""; // Bersihkan container

    soalList.forEach((item, index) => {
        let html = `
        <div class="soal-card">
            <span class="nomor-soal">Soal No. ${index + 1}</span>
            <p class="pertanyaan">${item.q}</p>
            <div class="pilihan-container">
        `;
        
        // Render Pilihan Ganda
        item.options.forEach((opt, i) => {
            html += `
            <label class="pilihan-label">
                <input type="radio" name="soal${index}" value="${i}">
                ${opt}
            </label>`;
        });

        html += `</div></div>`;
        container.innerHTML += html;
    });
}

// --- 5. LOGIKA HITUNG NILAI (TETAP SAMA) ---
function selesaiUjian() {
    if(!confirm("Yakin ingin mengumpulkan jawaban?")) return;

    let jawabanBenar = 0;
    const totalSoal = soalList.length;

    // Cek Jawaban
    soalList.forEach((item, index) => {
        const opsiTerpilih = document.querySelector(`input[name="soal${index}"]:checked`);
        // Pastikan ada yang dipilih, lalu cek jawabannya
        if (opsiTerpilih && parseInt(opsiTerpilih.value) === item.answer) {
            jawabanBenar++;
        }
    });

    // Konversi Nilai ke Skala 40 Poin
    // Rumus: (Benar / TotalSoal) * 40
    const skorAkhir = Math.round((jawabanBenar / totalSoal) * 40);

    // Simpan ke LocalStorage
    // Ambil data lama dulu
    let progresUser = JSON.parse(localStorage.getItem('user_progres')) || {};
    
    // Update mapel yang sedang dikerjakan
    progresUser[mapelAktif] = skorAkhir;
    
    // Simpan balik ke browser
    localStorage.setItem('user_progres', JSON.stringify(progresUser));

    alert(`Ujian Selesai! Anda benar ${jawabanBenar} dari ${totalSoal} soal.\nSkor tersimpan: ${skorAkhir}`);
    
    // Kembali ke Dashboard
    window.location.href = 'dashboard.html';
}