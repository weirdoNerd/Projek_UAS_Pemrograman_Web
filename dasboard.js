 const paketDipilih = localStorage.getItem('user_paket');
 let dataProgres = JSON.parse(localStorage.getItem('user_progres')) || { matematika: 0, bahasa: 0, sains: 0 };


 if (!paketDipilih) {
     alert("Silakan pilih paket terlebih dahulu!");
     window.location.href = 'index.html';
 }

 // Update Teks UI
 document.getElementById('displayPaket').innerText = paketDipilih;
 document.getElementById('welcomeText').innerText = `Dashboard Belajar - ${paketDipilih}`;

 // 2. Setup Chart.js (Diagram Pie)
 const ctx = document.getElementById('progressChart').getContext('2d');
 const totalSoal = 120; // 40 x 3 mapel

 let myChart = new Chart(ctx, {
     type: 'doughnut', // Tipe Donat/Pie
     data: {
         labels: ['Sudah Dikuasai', 'Belum Dikuasai'],
         datasets: [{
             data: [0, 100], // Data awal dummy
             backgroundColor: ['#5444bc', '#e0e0e0'],
             borderWidth: 0
         }]
     },
     options: {
         responsive: true,
         cutout: '70%', // Membuat lubang tengah (style modern)
         plugins: {
             legend: { position: 'bottom' }
         }
     }
 });

 // 3. Fungsi Update UI & Cek Kelulusan
 function updateUI() {
     const skorMat = dataProgres.matematika;
     const skorBhs = dataProgres.bahasa;
     const skorSai = dataProgres.sains;
     const totalBenar = skorMat + skorBhs + skorSai;
     
     // Hitung Persentase
     const persentase = Math.round((totalBenar / totalSoal) * 100);

     // Update Teks
     document.getElementById('score-matematika').innerText = `Progres: ${skorMat} / 40 Soal`;
     document.getElementById('score-bahasa').innerText = `Progres: ${skorBhs} / 40 Soal`;
     document.getElementById('score-sains').innerText = `Progres: ${skorSai} / 40 Soal`;
     document.getElementById('totalBenar').innerText = totalBenar;

     // Update Chart
     myChart.data.datasets[0].data = [persentase, 100 - persentase];
     myChart.update();

     // Cek KELULUSAN (80% = 96 soal benar)
     if (persentase >= 80) {
         setTimeout(() => {
             alert(`SELAMAT! Anda telah menyelesaikan ${paketDipilih} dengan nilai ${persentase}%! Anda siap ujian.`);
             window.location.href = 'index.html'; // Redirect ke laman utama sesuai request
         }, 500);
     }
 }

 // Jalankan Update UI saat halaman dimuat
 updateUI();

 // 4. Fungsi Simulasi (Dipanggil saat tombol diklik)
 function simulasiJawab(mapel) {
     // Tambah skor 5 poin biar cepat demonya (bisa diganti 1)
     if (dataProgres[mapel] < 40) {
         dataProgres[mapel] += 5; 
         
         // Mentok di 40
         if (dataProgres[mapel] > 40) dataProgres[mapel] = 40;

         // Simpan ke database browser
         localStorage.setItem('user_progres', JSON.stringify(dataProgres));
         
         // Refresh tampilan
         updateUI();
     } else {
         alert("Materi ini sudah selesai sempurna!");
     }

     // Tambahkan ini di dalam script dashboard.html menggantikan simulasiJawab
 function mulaiUjian(mapel) {
     // Beritahu sistem mapel apa yang mau dikerjakan
     localStorage.setItem('current_mapel', mapel);
     
     // Pindah ke halaman ujian
     window.location.href = 'ujian.html';
 }
 }