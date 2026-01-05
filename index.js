function pilihPaket(namaPaket) {
    // 1. Simpan pilihan ke LocalStorage
    localStorage.setItem('user_paket', namaPaket);
    
    // 2. Reset progres belajar jika user baru memilih paket
    // Kita set default score 0 untuk 3 mata pelajaran (total soal 120)
    const inisialProgres = {
        matematika: 0, // max 40
        bahasa: 0,     // max 40
        sains: 0       // max 40
    };
    localStorage.setItem('user_progres', JSON.stringify(inisialProgres));

    // 3. Arahkan ke Dashboard
    window.location.href = 'dashboard.html';
}