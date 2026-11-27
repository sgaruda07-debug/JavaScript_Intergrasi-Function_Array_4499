# Tugas Mandiri Pemrograman Web — Integrasi Array dan Function dalam JavaScript

**Nama:** [ISI NAMA LENGKAP]
**Kelas:** XI RPL 2
**NIS:** [ISI NIS]

## Deskripsi Program

### 01-inventaris-lab.js
Program pengelolaan inventaris laboratorium komputer. Program dapat menampilkan, menambahkan, mencari, dan menghapus barang dari sebuah Array dengan setiap proses dipisahkan ke dalam Function.

### 02-pengolahan-nilai.js
Program pengolahan nilai praktik siswa. Program menampilkan nilai, menghitung rata-rata, serta menghitung jumlah siswa yang tuntas dan belum tuntas berdasarkan batas ketuntasan 75.

## Daftar Function

### Soal 1
| Function | Kegunaan |
|---|---|
| `tampilkanBarang(daftar)` | Menampilkan barang beserta nomor urut dan jumlahnya; menampilkan "Daftar barang kosong" jika Array kosong |
| `tambahBarang(daftar, namaBarang)` | Menambah barang baru; `true` jika berhasil, `false` jika nama kosong atau sudah terdaftar |
| `cariBarang(daftar, namaBarang)` | Mengembalikan indeks barang, atau `-1` jika tidak ditemukan |
| `hapusBarang(daftar, namaBarang)` | Menghapus barang dengan `splice()`; `true` jika berhasil, `false` jika tidak ditemukan |

### Soal 2
| Function | Kegunaan |
|---|---|
| `tampilkanNilai(daftarNilai)` | Menampilkan nomor urut siswa dan nilainya |
| `hitungRataRata(daftarNilai)` | Mengembalikan rata-rata nilai (mengembalikan 0 jika Array kosong) |
| `hitungJumlahTuntas(daftarNilai, batas)` | Mengembalikan jumlah siswa dengan nilai ≥ batas ketuntasan |

## Cara Menjalankan

Pastikan Node.js sudah terpasang, lalu jalankan di terminal:

```bash
node 01-inventaris-lab.js
node 02-pengolahan-nilai.js
```

## Hasil Pengujian

### Soal 1
| Pengujian | Hasil |
|---|---|
| Menambahkan "Printer" | `true` (berhasil) |
| Menambahkan "Monitor" (sudah ada) | `false` (ditolak) |
| Menambahkan "" | `false` (ditolak) |
| Mencari "Scanner" | `-1` |
| Menghapus "Scanner" | `false`, data tidak berubah |
| Menampilkan `[]` | "Daftar barang kosong" |

### Soal 2
Data awal `[80, 70, 90, 65, 75, 85]`, batas 75: jumlah siswa 6, rata-rata 77.5, tuntas 4, belum tuntas 2.

Data uji `[60, 65, 70, 80, 90]`, batas 75: jumlah siswa 5, rata-rata 73, tuntas 2, belum tuntas 3.
