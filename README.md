# One In A Million Chicken

Website pemesanan sederhana untuk One In A Million Chicken. Dibuat menggunakan HTML, CSS, dan JavaScript tanpa backend.

## Fitur
- Beranda dan navigasi antarhalaman.
- Katalog produk dengan harga dan stok.
- Tambah, ubah jumlah, dan hapus produk dari keranjang.
- Penyimpanan keranjang dan stok menggunakan `localStorage`.
- Diskon bertingkat, biaya layanan 2%, ongkir, dan cetak struk.
- Tampilan responsif untuk desktop dan ponsel.

## Cara menjalankan
1. Ekstrak folder project.
2. Buka `index.html` di browser, atau jalankan menggunakan ekstensi Live Server di VS Code.
3. Buka halaman Produk untuk menambahkan menu ke keranjang.

## Struktur folder
```text
 one-in-a-million-chicken/
 ├── index.html
 ├── produk.html
 ├── keranjang.html
 ├── README.md
 ├── .gitignore
 ├── css/
 │   ├── style.css
 │   ├── ayam.css
 │   └── pesan.css
 ├── js/
 │   ├── pesanan-one-in-a-million-chicken.js
 │   └── lab1-dom.js
 └── images/
```

## Catatan
- Data disimpan di browser yang digunakan. `localStorage` bukan database online dan data tidak otomatis tersinkron antarperangkat.
- Ini merupakan project frontend statis; belum memiliki login, backend, atau database server.
- `ayam.css`, `pesan.css`, dan `lab1-dom.js` dipertahankan sebagai file pendukung latihan sebelumnya dan tidak dipakai oleh halaman utama.
