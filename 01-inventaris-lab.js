// Soal 1 — Sistem Pengelolaan Inventaris Laboratorium Komputer

const barangLab = [
  "Keyboard",
  "Mouse",
  "Monitor",
  "Kabel HDMI"
];

// Tahap 1 — Menampilkan seluruh barang
function tampilkanBarang(daftar) {
  if (daftar.length === 0) {
    console.log("Daftar barang kosong");
    return;
  }

  for (let i = 0; i < daftar.length; i++) {
    console.log((i + 1) + ". " + daftar[i]);
  }
  console.log("Jumlah Barang: " + daftar.length);
}

// Tahap 2 — Menambahkan barang baru
function tambahBarang(daftar, namaBarang) {
  if (typeof namaBarang !== "string" || namaBarang.trim() === "") {
    return false;
  }
  if (daftar.includes(namaBarang)) {
    return false;
  }
  daftar.push(namaBarang);
  return true;
}

// Tahap 3 — Mencari barang (mengembalikan indeks, -1 jika tidak ada)
function cariBarang(daftar, namaBarang) {
  return daftar.indexOf(namaBarang);
}

// Tahap 4 — Menghapus barang
function hapusBarang(daftar, namaBarang) {
  const indeks = cariBarang(daftar, namaBarang);

  if (indeks === -1) {
    return false;
  }
  daftar.splice(indeks, 1);
  return true;
}

// Tahap 5 — Mengintegrasikan seluruh function
console.log("=== INVENTARIS LABORATORIUM ===");

console.log("\nDaftar Barang Awal:");
tampilkanBarang(barangLab);

console.log("\n[Tambah Barang]");
if (tambahBarang(barangLab, "Webcam")) {
  console.log("Webcam berhasil ditambahkan.");
} else {
  console.log("Webcam gagal ditambahkan.");
}

console.log("\n[Cari Barang]");
const hasilCari = cariBarang(barangLab, "Monitor");
if (hasilCari !== -1) {
  console.log("Monitor ditemukan pada indeks " + hasilCari + ".");
} else {
  console.log("Monitor tidak ditemukan.");
}

console.log("\n[Hapus Barang]");
if (hapusBarang(barangLab, "Mouse")) {
  console.log("Mouse berhasil dihapus.");
} else {
  console.log("Mouse tidak ditemukan.");
}

console.log("\nDaftar Barang Terbaru:");
tampilkanBarang(barangLab);

// Tahap 6 — Pengujian (hanya mengubah argumen, function tidak diubah)
console.log("\n=== PENGUJIAN ===");

console.log("\n1. Menambahkan \"Printer\" (harus berhasil)");
console.log("Hasil:", tambahBarang(barangLab, "Printer"));

console.log("\n2. Menambahkan \"Monitor\" yang sudah ada (harus ditolak)");
console.log("Hasil:", tambahBarang(barangLab, "Monitor"));

console.log("\n3. Menambahkan \"\" (harus ditolak)");
console.log("Hasil:", tambahBarang(barangLab, ""));

console.log("\n4. Mencari \"Scanner\" (harus -1)");
console.log("Hasil:", cariBarang(barangLab, "Scanner"));

console.log("\n5. Menghapus \"Scanner\" (harus gagal, data tidak berubah)");
const jumlahSebelum = barangLab.length;
console.log("Hasil:", hapusBarang(barangLab, "Scanner"));
console.log("Jumlah sebelum: " + jumlahSebelum + ", sesudah: " + barangLab.length);

console.log("\n6. Menampilkan Array kosong []");
tampilkanBarang([]);
