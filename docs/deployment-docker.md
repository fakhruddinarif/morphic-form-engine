# Deployment via Docker

## Prasyarat

- Docker Engine terinstall
- (Opsional) Docker Compose

## Build Image

```bash
docker build -t morphic-form-engine .
```

## Menjalankan Container

```bash
docker run -d -p 8080:80 --name morphic morphic-form-engine
```

Akses aplikasi di `http://localhost:8080`

## Docker Compose

Buat file `docker-compose.yml` di root project:

```yaml
services:
  morphic:
    build: .
    ports:
      - "8080:80"
    restart: unless-stopped
```

Jalankan:

```bash
docker compose up -d
```

## Konfigurasi Production

### Dengan Reverse Proxy (Nginx/Traefik)

Jika menggunakan reverse proxy, ubah port mapping sesuai kebutuhan:

```bash
docker run -d -p 127.0.0.1:3000:80 --name morphic morphic-form-engine
```

Kemudian konfigurasi reverse proxy untuk meneruskan ke port `3000`.

### Environment Variables

Aplikasi ini murni frontend (tidak ada backend), sehingga tidak memerlukan environment variables khusus.

### Health Check

Tambahkan health check pada Docker Compose:

```yaml
services:
  morphic:
    build: .
    ports:
      - "8080:80"
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:80"]
      interval: 30s
      timeout: 10s
      retries: 3
```

## Update Deployment

```bash
docker compose down
docker compose build --no-cache
docker compose up -d
```

## Monitoring

Lihat logs:

```bash
docker logs -f morphic
```

## Catatan

- Image menggunakan multi-stage build (Node.js untuk build, Nginx Alpine untuk serve)
- Nginx sudah dikonfigurasi untuk SPA routing (fallback ke `index.html`)
- Static assets di-cache selama 1 tahun oleh Nginx
- Ukuran image final sangat kecil (~30MB) karena menggunakan Alpine
