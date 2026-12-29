# WNR Central Report Relay

WNR Central Report Relay adalah satu pintu penerima laporan untuk aplikasi dan
website WNR-CODE. Relay menentukan repository tujuan dari registry di server;
aplikasi pengirim tidak bisa memilih repository sendiri.

## Fitur

- Dashboard responsif untuk ponsel dan desktop.
- Login admin melalui Cloudflare Access; API admin memverifikasi JWT Access
  secara langsung dan menolak permintaan jika Access belum dikonfigurasi.
- Pendaftaran aplikasi ke repository `wnr-code`, pengaktifan/nonaktifkan
  aplikasi, dan rotasi `app_key`.
- `app_key` acak ditampilkan satu kali; D1 hanya menyimpan hash SHA-256.
- Ringkasan laporan, filter aplikasi/kategori, detail laporan, dan tautan GitHub
  Issue.
- Laporan disimpan di D1 selama 30 hari, lalu dibersihkan oleh jadwal harian.
- Idempotency key menghindari pembuatan Issue ganda saat aplikasi mengulang
  pengiriman.

## Alamat layanan

- Halaman masuk berlogo WNR Relay: `https://bug.zevo.biz.id/` (domain publik utama)
- Domain Workers.dev alternatif: `https://laporan.appwnr.workers.dev/`
- Keduanya terhubung ke Worker dan D1 yang sama; setelah domain dikonfigurasi
  di Worker dan Cloudflare Access, keduanya bisa digunakan bergantian.
- Dashboard: `https://bug.zevo.biz.id/dashboard`
- Pemeriksaan layanan: `GET /health`
- API kirim laporan: `POST /api/v1/report`
- API admin: `/api/v1/admin/*` (wajib melalui Cloudflare Access)

## Konfigurasi Cloudflare

Worker bernama `laporan` menggunakan D1 bernama `laporan` dengan binding `DB`.
Tambahkan Worker secrets berikut:

| Secret | Isi |
| --- | --- |
| `GITHUB_TOKEN` | Fine-grained token untuk repository tujuan, dengan Issues read/write dan Metadata read-only. |
| `ACCESS_AUD` | Audience tag dari aplikasi Access yang melindungi dashboard. Jika kedua hostname memakai aplikasi Access terpisah, masukkan kedua AUD dipisahkan koma. |

Tambahkan variable Worker:

| Variable | Contoh |
| --- | --- |
| `ACCESS_TEAM_DOMAIN` | `https://topingku.cloudflareaccess.com` |

`ACCESS_AUD` adalah nilai publik untuk validasi JWT, tetapi konfigurasi sebagai
secret menjaga konsistensi pengaturan. Jangan mengirim `GITHUB_TOKEN`, OAuth
client secret, atau `app_key` di chat maupun menyimpannya di browser.
`REGISTRY_ADMIN_TOKEN` tidak lagi dipakai; setelah dashboard siap, hapus secret
tersebut dari Worker.

Konfigurasi deployment ada di `wrangler.toml`, termasuk binding D1 dan jadwal
retensi harian. Untuk pertama kali, pasang Wrangler dengan
`npm install --save-dev wrangler`; setelah secrets dan Cloudflare Access siap,
deploy dari folder repository dengan `npx wrangler deploy`. Jalankan
`npm test` untuk pengujian lokal.

### Deploy otomatis melalui GitHub Actions

Workflow `.github/workflows/deploy.yml` menjalankan pengujian pada pull request
ke `main`, lalu mendeploy Worker setiap ada push ke `main` (termasuk setelah
pull request di-merge). Sebelum deploy pertama, tambahkan secrets berikut di
GitHub → **Settings → Secrets and variables → Actions → New repository secret**:

- `CLOUDFLARE_API_TOKEN`: token Cloudflare dengan izin yang diperlukan untuk
  deploy Worker `laporan` dan membaca binding D1.
- `CLOUDFLARE_ACCOUNT_ID`: ID akun Cloudflare yang memiliki Worker dan database
  D1 tersebut.

Jangan menaruh nilai secret di file repository atau chat. Workflow juga bisa
dijalankan manual dari tab **Actions**, tetapi job deploy hanya berjalan untuk
branch `main`. Tanpa kedua secrets itu, pengujian PR tetap berjalan namun deploy
akan gagal.

### Migrasi D1

Tambahkan kolom monitoring berikut satu kali pada D1 Console jika belum ada.
Worker yang sudah dimigrasikan tidak memerlukan perubahan skema lagi.

```sql
ALTER TABLE reports ADD COLUMN report_type TEXT;
ALTER TABLE reports ADD COLUMN title TEXT;
ALTER TABLE reports ADD COLUMN description TEXT;
ALTER TABLE reports ADD COLUMN app_version TEXT;
ALTER TABLE reports ADD COLUMN platform TEXT;
ALTER TABLE reports ADD COLUMN metadata_json TEXT;
```

Jalankan setiap `ALTER TABLE` hanya sekali; D1 akan menolak kolom yang sudah
ada. Laporan lama tetap tersimpan sebagai data idempotency, tetapi tidak punya
judul atau deskripsi untuk ditampilkan.

### Login GitHub melalui Cloudflare Access

Saat dokumentasi ini ditulis, akun Cloudflare memiliki Google, Google Workspace,
dan One-time PIN sebagai penyedia login; GitHub belum ditambahkan. Untuk
mengaktifkan login GitHub:

1. Buat **GitHub OAuth App** di GitHub Developer settings.
2. Set homepage URL ke `https://bug.zevo.biz.id/dashboard`.
3. Set callback URL ke `https://topingku.cloudflareaccess.com/cdn-cgi/access/callback`.
4. Di Cloudflare Zero Trust → **Settings → Authentication → Login methods**,
   tambahkan GitHub dengan Client ID dan Client Secret dari OAuth App. Masukkan
   Client Secret langsung ke dashboard Cloudflare, bukan ke chat atau repository.
5. Di Workers & Pages → Worker `laporan` → Settings → Domains & Routes,
   pastikan `bug.zevo.biz.id` terpasang sebagai Custom Domain. File
   `wrangler.toml` juga mendeklarasikan domain tersebut; deploy workflow menjaga
   konfigurasi repo tetap sinkron. `workers.dev` tetap aktif sebagai domain
   alternatif.
6. Di Cloudflare Access, lindungi `/dashboard*` untuk kedua hostname:
   `bug.zevo.biz.id` dan `laporan.appwnr.workers.dev`. Tambahkan hostname baru
   ke aplikasi Access yang sudah ada atau buat aplikasi kedua. Dashboard dan API
   admin browser berada di bawah prefix `/dashboard`, jadi keduanya memakai
   sesi Access untuk hostname yang sedang dibuka. Pola `*` hanya untuk cakupan aplikasi Access;
   jangan masukkan tanda bintang ke URL redirect/login. URL dashboard yang
   benar selalu `https://bug.zevo.biz.id/dashboard` atau
   `https://laporan.appwnr.workers.dev/dashboard` (tanpa `*`). Jangan lindungi
   `/api/v1/report`, karena aplikasi pengirim memakai app key.
7. Buat kebijakan **Allow** yang hanya mengizinkan akun admin dan pilih
   identity provider yang Anda gunakan (misalnya Google atau GitHub). Jangan
   menambahkan kebijakan Bypass atau Allow untuk semua orang.
8. Salin **AUD (Application Audience)** aplikasi Access untuk setiap hostname
   ke `ACCESS_AUD`, dipisahkan koma jika memakai dua aplikasi Access dengan AUD
   berbeda. Simpan sebagai Worker secret. Isi `ACCESS_TEAM_DOMAIN` dengan
   domain Access organisasi Cloudflare. Jika kedua hostname memakai satu aplikasi
   Access, satu AUD saja cukup.

Worker memeriksa signature RS256, issuer, audience, masa berlaku, dan waktu
mulai JWT pada setiap panggilan API admin. Membuka halaman dashboard saja tidak
memberi akses ke data; API akan menolak akses sampai variabel Access dan
kebijakan aplikasi di atas terpasang. Halaman masuk berlogo di `/` adalah layar
pembuka WNR Relay; pemilihan akun Google/GitHub berikutnya tetap ditampilkan
oleh Cloudflare Access.

## Mendaftarkan aplikasi

1. Masuk ke dashboard melalui Cloudflare Access.
2. Buka **Aplikasi → Daftarkan aplikasi**.
3. Isi ID unik huruf kecil (misalnya `toko-online`), nama tampilan, dan nama
   repository GitHub. Repository harus sudah ada, Issues aktif, dan token
   GitHub relay harus memiliki akses Issues.
4. Simpan `app_key` yang muncul. Kunci hanya ditampilkan sekali.
5. Simpan `app_key` di secret backend aplikasi, misalnya Cloudflare Worker
   `APP_KEY`. Jangan menaruhnya di JavaScript browser atau aplikasi mobile.

Untuk mengganti kunci, pilih **Buat app_key**. Kunci lama langsung tidak berlaku;
perbarui secret backend aplikasi sesegera mungkin. Menonaktifkan aplikasi juga
langsung menghentikan pengiriman laporan dari app tersebut.

## Mengirim laporan

Kirim permintaan dari backend aplikasi ke:

```http
POST https://bug.zevo.biz.id/api/v1/report
# Alternatif: https://laporan.appwnr.workers.dev/api/v1/report
Content-Type: application/json
X-App-ID: toko-online
X-App-Key: <app_key>
Idempotency-Key: <id-unik-untuk-laporan-ini>
```

```json
{
  "type": "bug",
  "title": "Gagal menyimpan data",
  "description": "Data tidak tersimpan setelah tombol diklik.",
  "app_version": "1.2.0",
  "platform": "web",
  "metadata": {}
}
```

Jenis laporan yang didukung: `bug`, `error`, `crash`, `feature_request`,
`security`, `performance`, dan `other`. Gunakan kembali `Idempotency-Key` yang
sama saat mengulang pengiriman laporan yang sama. Jangan sertakan password,
token, data pribadi, atau isi database pengguna di laporan.

### Contoh backend Cloudflare Worker

```js
const relayBaseUrl = env.LAPORAN_RELAY_URL || "https://bug.zevo.biz.id";
const response = await fetch(`${relayBaseUrl}/api/v1/report`, {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "x-app-id": "toko-online",
    "x-app-key": env.LAPORAN_APP_KEY,
    "idempotency-key": crypto.randomUUID()
  },
  body: JSON.stringify({
    type: "bug",
    title: "Gagal menyimpan data",
    description: "Data tidak tersimpan setelah tombol diklik.",
    app_version: "1.2.0",
    platform: "web",
    metadata: {}
  })
});
```

## Pengelolaan dan retensi data

Dashboard menampilkan laporan terbaru, aplikasi asal, kategori, waktu, status
pengiriman, serta Issue tujuan. Deskripsi dan metadata laporan disimpan di D1
agar bisa dipantau; semua itu akan dihapus setelah 30 hari oleh jadwal harian.
Issue yang dibuat di GitHub tetap mengikuti kebijakan retensi repository.

Endpoint admin yang tersedia (dashboard memanggil endpoint ini di bawah prefix
`/dashboard`, sehingga tetap berada di aplikasi Access yang sama; route tanpa
prefix tetap tersedia untuk kompatibilitas):

- `GET /api/v1/admin/session`
- `GET /api/v1/admin/overview`
- `GET /api/v1/admin/apps`
- `POST /api/v1/admin/apps`
- `PATCH /api/v1/admin/apps/{app_id}`
- `POST /api/v1/admin/apps/{app_id}/key`
- `GET /api/v1/admin/reports?page=1&app_id=...&type=bug`

Semua endpoint admin memerlukan JWT Cloudflare Access yang valid. Endpoint
pengiriman laporan memakai `X-App-ID` dan `X-App-Key` dari aplikasi terdaftar.
