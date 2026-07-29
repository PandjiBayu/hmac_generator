# HMAC Generator

Script ini digunakan untuk menghasilkan HMAC berdasarkan timestamp saat ini dan credential hmac yg didapat

## Apa yang dilakukan script

File [index.js](index.js) akan:
- membuat timestamp Unix saat ini dengan Moment.js
- menghasilkan HMAC-SHA256 menggunakan key yang Anda tentukan
- mengirimkan request ke URL tujuan dengan header Authorization dan x-datetimes
- menampilkan token akses hasil respons API beserta nilai epoch yang dipakai

## Prasyarat

Pastikan Anda sudah memiliki:
- Node.js terinstall
- npm atau pnpm untuk menginstal dependency

## Instalasi

Jalankan perintah berikut di folder proyek:

```bash
npm install
```

## Konfigurasi

Buka file [index.js](index.js) lalu ubah nilai berikut sesuai kebutuhan Anda:

```js
const url = "your-url";
const credential = {
  hmac: "your-hmac-key",
  username: "your-username",
  password: "your-password"
};
```

Penjelasan:
- `url`: endpoint API tujuan
- `credential.hmac`: kunci rahasia untuk menghasilkan HMAC
- `credential.username`: username untuk dikirim dalam body request
- `credential.password`: password untuk dikirim dalam body request

## Menjalankan script

Jalankan perintah berikut:

```bash
node index.js
```

Jika berhasil, script akan mencetak output seperti:

```bash
token: Bearer <access_token>&<hmac>
epoch: <timestamp>
```

## Catatan

- Script menggunakan timestamp saat ini setiap kali dijalankan.
- HMAC yang dihasilkan menggunakan algoritma SHA-256.
- Header yang dikirim mencakup:
  - `accept: application/json`
  - `Authorization: Bearer &<hmac>`
  - `x-datetimes: <epoch>`
  - `Content-Type: application/json`
