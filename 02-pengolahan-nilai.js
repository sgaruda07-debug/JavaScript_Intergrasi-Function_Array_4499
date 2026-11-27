// Soal 2 — Pengolahan Nilai Praktik Siswa

const nilaiPraktik = [80, 70, 90, 65, 75, 85];
const batasTuntas = 75;

// Tahap 1 — Menampilkan nilai
function tampilkanNilai(daftarNilai) {
  for (let i = 0; i < daftarNilai.length; i++) {
    console.log("Siswa " + (i + 1) + ": " + daftarNilai[i]);
  }
}

// Tahap 2 — Menghitung rata-rata
function hitungRataRata(daftarNilai) {
  if (daftarNilai.length === 0) {
    return 0; // mencegah pembagian dengan nol
  }

  let total = 0;
  for (let i = 0; i < daftarNilai.length; i++) {
    total += daftarNilai[i];
  }
  return total / daftarNilai.length;
}

// Tahap 3 — Menghitung jumlah siswa tuntas
function hitungJumlahTuntas(daftarNilai, batas) {
  let jumlah = 0;
  for (let i = 0; i < daftarNilai.length; i++) {
    if (daftarNilai[i] >= batas) {
      jumlah++;
    }
  }
  return jumlah;
}

// Tahap 4 — Rekapitulasi
console.log("=== NILAI PRAKTIK SISWA ===");
tampilkanNilai(nilaiPraktik);

const jumlahSiswa = nilaiPraktik.length;
const rataRata = hitungRataRata(nilaiPraktik);
const jumlahTuntas = hitungJumlahTuntas(nilaiPraktik, batasTuntas);
const jumlahBelumTuntas = jumlahSiswa - jumlahTuntas;

console.log("\n=== REKAPITULASI ===");
console.log("Jumlah Siswa: " + jumlahSiswa);
console.log("Nilai Rata-rata: " + rataRata);
console.log("Jumlah Tuntas: " + jumlahTuntas);
console.log("Jumlah Belum Tuntas: " + jumlahBelumTuntas);

// Tahap 5 — Pengujian dengan Array berbeda (function tidak diubah)
const nilaiUji = [60, 65, 70, 80, 90];

console.log("\n=== PENGUJIAN ===");
console.log("Jumlah Siswa: " + nilaiUji.length);
console.log("Nilai Rata-rata: " + hitungRataRata(nilaiUji));
console.log("Jumlah Tuntas: " + hitungJumlahTuntas(nilaiUji, batasTuntas));
console.log("Jumlah Belum Tuntas: " + (nilaiUji.length - hitungJumlahTuntas(nilaiUji, batasTuntas)));
