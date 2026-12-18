# Website Undangan Pernikahan

Template undangan digital statis, siap diunggah ke GitHub Pages.

## Cara mengganti data
1. Buka `script.js`.
2. Ubah bagian `EDIT DATA DI SINI`: nama mempelai, tanggal, jam, tempat, alamat, dan tautan Google Maps.
3. Untuk tanggal, gunakan format ISO, misalnya `2027-06-20T09:00:00+07:00`.
4. Ubah teks `dateText` agar sesuai dengan hari dan tanggal acara.
5. Untuk nama tamu, gunakan tautan seperti `https://username.github.io/nama-repo/?to=Budi`.

## Mengganti foto galeri
Buka `index.html`, cari bagian `photo-grid`. Ganti elemen `<div class="photo ...">` dengan gambar, misalnya:
`<div class="photo"><img src="assets/foto-1.jpg" alt="Foto pasangan"></div>`
Lalu tambahkan aturan CSS:
`.photo img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}`

## Publikasikan dengan GitHub Pages
1. Buat repository baru di GitHub.
2. Unggah `index.html`, `style.css`, `script.js`, dan folder `assets`.
3. Buka **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu beberapa menit. GitHub akan menampilkan alamat website di halaman Pages.

Musik piano sederhana dibuat menggunakan Web Audio API setelah tombol “Buka Undangan” ditekan, sehingga tidak memerlukan file musik terpisah.
