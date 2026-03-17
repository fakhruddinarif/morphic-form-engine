# Deployment via Cloudflare Pages

## Prasyarat

- Akun Cloudflare (gratis)
- Repository Git (GitHub / GitLab)

## Langkah-langkah

### 1. Push Ke Repository

Pastikan kode sudah dipush ke GitHub atau GitLab.

### 2. Buat Project di Cloudflare Pages

1. Login ke [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Navigasi ke **Workers & Pages** > **Create**
3. Pilih tab **Pages** > **Connect to Git**
4. Pilih repository `morphic-form-engine`

### 3. Konfigurasi Build

| Setting                | Value           |
| ---------------------- | --------------- |
| Framework preset       | Vue             |
| Build command          | `npm run build` |
| Build output directory | `dist`          |

### 4. Environment Variables

Tambahkan environment variable berikut:

| Variable       | Value |
| -------------- | ----- |
| `NODE_VERSION` | `20`  |

### 5. Deploy

Klik **Save and Deploy**. Cloudflare Pages akan:

- Clone repository
- Menjalankan `npm install` dan `npm run build`
- Deploy folder `dist` ke CDN global Cloudflare

### 6. SPA Routing

Cloudflare Pages secara otomatis menangani SPA routing (fallback ke `index.html`) untuk framework Vue. Tidak perlu konfigurasi tambahan.

### 7. Custom Domain (Opsional)

1. Di dashboard project, buka **Custom domains**
2. Tambahkan domain Anda
3. Update DNS records sesuai instruksi Cloudflare

## Auto-Deploy

Setiap push ke branch utama akan memicu deployment otomatis. Preview deployments dibuat untuk setiap pull request.

## Rollback

Jika ada masalah, buka tab **Deployments** dan klik **Rollback** pada deployment sebelumnya.
