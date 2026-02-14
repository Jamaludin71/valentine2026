# 📸 Panduan Menggunakan Foto untuk Memory Timeline

## Struktur Folder

Aplikasi ini sudah dikonfigurasi untuk membaca foto dari folder `picture/` yang sudah kamu buat.

## Format Penamaan File

Foto harus diberi nama dengan format:

```
01.jpg
02.jpg
03.jpg
...
20.jpg
```

**Catatan Penting:**

- Gunakan 2 digit (01, 02, 03, dst.) BUKAN 1 digit (1, 2, 3)
- Ekstensi file bisa `.jpg`, `.jpeg`, atau `.png`
- Jika menggunakan PNG, kamu perlu mengubah ekstensi di file `index.html`

## Cara Memasukkan Foto

### Opsi 1: Foto dengan Format JPG

1. Rename semua foto kamu menjadi `01.jpg`, `02.jpg`, `03.jpg`, ... sampai `20.jpg`
2. Copy semua foto tersebut ke folder `picture/`
3. Selesai! Buka `index.html` untuk melihat hasilnya

### Opsi 2: Foto dengan Format PNG

1. Rename semua foto kamu menjadi `01.png`, `02.png`, `03.png`, ... sampai `20.png`
2. Copy semua foto tersebut ke folder `picture/`
3. Buka file `index.html` dengan text editor
4. Find & Replace semua `.jpg` menjadi `.png`
5. Save dan buka di browser

## Mengedit Teks dan Caption

Setiap memory item di `index.html` memiliki 3 bagian yang bisa kamu edit:

### 1. Memory Date (Label/Tanggal)

```html
<div class="memory-date">First Meeting</div>
```

Ubah "First Meeting" menjadi tanggal atau momen seperti:

- "14 Februari 2024"
- "Hari Pertama Kita"
- "Anniversary Ke-1"

### 2. Memory Title (Judul)

```html
<h3>The Day Everything Changed</h3>
```

Ubah judul sesuai keinginan kamu

### 3. Memory Description (Cerita)

```html
<p>
  When our eyes met for the first time, I knew my life would never be the
  same...
</p>
```

Tulis cerita atau caption untuk foto tersebut

## Tips

### Ukuran Foto yang Optimal

- **Lebar:** Min. 800px, ideal 1200-1920px
- **Tinggi:** Min. 600px, ideal 900-1080px
- **Rasio:** 16:9 atau 4:3 lebih bagus
- **Format:** JPG untuk foto biasa, PNG jika ada transparansi

### Urutan Foto

- Foto 1-6: Sudah ada contoh teks yang bisa kamu edit
- Foto 7-20: Placeholder teks yang bisa kamu ganti
- Urutkan foto berdasarkan kronologis waktu untuk cerita yang lebih menanis

### Kompres Foto

Agar website loading lebih cepat:

- Kompres foto menggunakan https://tinypng.com atau https://squoosh.app
- Target ukuran file: 100-500KB per foto
- Kualitas: 80-90% sudah cukup bagus

## Struktur File Project

```
valentine/
├── index.html          (File utama - edit teks disini)
├── style.css           (Styling - jangan diubah kecuali tahu CSS)
├── script.js           (JavaScript - jangan diubah)
├── picture/            (Folder foto kamu)
│   ├── 01.jpg
│   ├── 02.jpg
│   ├── ...
│   └── 20.jpg
└── README.md           (File ini)
```

## Troubleshooting

### Foto tidak muncul?

1. Cek nama file sudah benar (01.jpg, bukan 1.jpg)
2. Cek ekstensi file (.jpg atau .png)
3. Cek semua foto ada di folder `picture/`
4. Coba refresh browser (Ctrl + F5)

### Foto terlalu besar/kecil?

Foto akan otomatis di-crop untuk fit di card. Pastikan rasio foto 16:9 atau 4:3 untuk hasil terbaik.

### Ingin mengubah urutan foto?

Rename saja file fotonya. Misal foto yang tadinya `05.jpg` ingin jadi foto pertama, rename jadi `01.jpg` (dan yang lama pindahkan dulu).

## Selamat Valentine's Day! 💝

Jangan lupa personalisasi teks dan cerita di setiap memory item untuk membuat hadiah ini lebih spesial!
