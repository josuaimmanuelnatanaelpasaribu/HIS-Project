# ⚡ Quick Start Guide - HIS System

Panduan cepat untuk menginstalasi dan menjalankan **Hospital Information System (HIS)** di lingkungan lokal Anda.

---

## 🛠 Prerequisites

Pastikan perangkat Anda sudah memiliki:
- ✅ **Node.js 20+**
- ✅ **Docker Desktop** (untuk database)
- ✅ **npm** atau **yarn**

---

## 🚀 Langkah Instalasi

### 1. Persiapan Folder & Dependencies
Jalankan perintah berikut di folder root project:

```bash
# Gateway
cd gateway && npm install && npm run build && cd ..

# Pasien Service
cd pasien-service && npm install && npm run build && cd ..

# Doctor Service
cd doctor-service && npm install && npm run build && cd ..

# Visit Service
cd visit-service && npm install && npm run build && cd ..

# Auth Service
cd auth-service && npm install && npm run build && cd ..
```

### 2. Menjalankan Database Berbasis Docker
Sistem ini membutuhkan PostgreSQL dan MongoDB. Jalankan perintah:

```bash
# Menjalankan container database
docker start pasien_db medical_db
```

*Jika container belum pernah dibuat sebelumnya, jalankan:*
```bash
# PostgreSQL
docker run --name pasien_db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres123 -e POSTGRES_DB=pasien_db -p 5432:5432 -d postgres:15-alpine

# MongoDB
docker run --name medical_db --platform linux/amd64 -e MONGO_INITDB_ROOT_USERNAME=mongo -e MONGO_INITDB_ROOT_PASSWORD=mongo123 -p 27017:27017 -d mongo:7.0
```

### 3. Menjalankan Seluruh Sistem
Anda dapat menggunakan script otomatis yang telah disediakan:

```bash
.\start-services.bat
```

Script ini akan membuka 4 terminal baru untuk masing-masing service.

---

## ✅ Verifikasi Koneksi

Setelah semua service berjalan, buka browser dan akses:

1. **Gateway Playground**: [http://localhost:4000/graphql](http://localhost:4000/graphql)
2. Jalankan query ini untuk memastikan semua subgraph terhubung:

```graphql
query HealthCheck {
  pasiens { id }
  doctors { id }
  visits { id }
  authHealthCheck # Pastikan auth subgraph terhubung
}
```

---

## 🆘 Troubleshooting

### Port Berbenturan?
Jika muncul error `EADDRINUSE`, matikan proses yang menggunakan port tersebut:
```powershell
# Contoh port 3001
$pid_port = (Get-NetTCPConnection -LocalPort 3001).OwningProcess
Stop-Process -Id $pid_port -Force
```

### Database Tidak Konek?
Pastikan Docker Desktop dalam keadaan **Running** dan container tidak exit secara tiba-tiba:
```bash
docker ps -a
```

---

📖 **Kembali ke Dokumentasi Utama**: [README.md](./README.md)
