# Bombskuy

Game browser dengan tiga pilihan level. Masukkan nama pemain, pilih level, lalu gunakan bom untuk membuka jalan dan mengenai musuh.

## Menjalankan

Jalankan server file statis dari folder proyek.

```sh
python3 -m http.server 8000
```

Buka [localhost:8000](http://localhost:8000) dan pilih **Play Game**. Gunakan tombol panah untuk bergerak dan Spasi untuk memasang bom.

## Struktur

- `index.html` memuat menu, petunjuk, dan papan permainan.
- `src/js/` memuat kontrol, logika level, dan rendering.
- `src/css/style.css` mengatur tampilan.
- `assets/images/` menyimpan gambar permainan.

## Lisensi

Kode asli tersedia dengan [lisensi MIT](LICENSE). Hak penggunaan gambar, logo, dan aset pihak ketiga mengikuti ketentuan masing-masing.
