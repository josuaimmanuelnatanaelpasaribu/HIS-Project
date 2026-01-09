# 🏥 System A: Hospital Information System (HIS)

## (Sistem Informasi Rumah Sakit)

Sistem microservices berbasis **NestJS** dan **Apollo Federation** untuk mengelola data pasien, dokter, dan kunjungan rumah sakit dengan integrasi antar-sistem.

📖 **[→ Quick Start Guide](./QUICK-START.md)**

---

## 🎯 Fungsi Utama

- ✅ **Manajemen Data Pasien** (Single Source of Truth)
- ✅ **Manajemen Data Dokter & Jadwal Praktek**
- ✅ **Pencatatan Kunjungan (Visit) Pasien**
- ✅ **GraphQL Federation** untuk penggabungan data otomatis
- ✅ **Integrasi Lintas Kelompok (MedPay)** untuk validasi pembayaran

## 🔧 Layanan (Microservices)

### 1. GraphQL Gateway (Port 4000) 🌐

- Apollo Federation Gateway
- Entry point tunggal untuk seluruh sistem
- Menggabungkan data dari 3 subgraph services secara real-time

### 2. Pasien Service (Port 3001) 👤

- Manajemen data master pasien (Nama, NIK, Alamat)
- Database: **PostgreSQL** (pasien_db)
- Assigned: **Ghazi**

### 3. Doctor Service (Port 3002) 👨‍⚕️

- Manajemen data dokter dan spesialisasi
- Pengaturan jadwal praktek mingguan
- Database: **MongoDB** (medical_db)
- Assigned: **Josua**

### 4. Visit Service (Port 3003) 📋

- Pencatatan riwayat kunjungan pasien
- Integrasi pengecekan status bayar ke MedPay
- Database: **MongoDB** (medical_db)
- Assigned: **Josua**

### 5. Auth Service (Port 4003) 🔐

- Manajemen autentikasi dan otorisasi
- Database: **MongoDB** (auth_db)
- Assigned: **Josua / Team**

## 🗄️ Database

**PostgreSQL & MongoDB**

Databases:

- `pasien_db` (PostgreSQL) - Data master identitas pasien
- `medical_db` (MongoDB) - Katalog dokter & riwayat kunjungan

## 📡 GraphQL API

### Pasien Type

```graphql
type Pasien @key(fields: "id") {
  id: ID!
  nama: String!
  nik: String!
  alamat: String
}

type Query {
  pasienById(id: ID!): Pasien
}
```

### Visit Type

```graphql
type Visit {
  id: ID!
  pasienId: ID!
  doctorId: ID!
  keluhan: String!
  statusBayar: String
  pasien: Pasien  # Federated dari Pasien Service
  doctor: Doctor  # Federated dari Doctor Service
}
```

## 🔗 Integrasi Antar Sistem

### HIS (Visit) → MedPay (Payment)

```graphql
# HIS memanggil MedPay sebelum menyimpan kunjungan baru
query {
  checkPayment(nim: $pasienId) {
    status # Jika UNPAID, kembalikan error "Pasien memiliki tunggakan"
  }
}
```

### MedPay (Billing) → HIS (Data)

```graphql
# MedPay mengambil data pasien & riwayat kunjungan dari HIS
query {
  pasienById(id: "uuid") { nama nik }
  visitByPatientId(pasienId: "uuid") { keluhan statusBayar }
}
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Menjalankan build untuk semua service
cd gateway && npm install && npm run build && cd ..
cd pasien-service && npm install && npm run build && cd ..
cd doctor-service && npm install && npm run build && cd ..
cd visit-service && npm install && npm run build && cd ..
```

### 2. Start Databases

```bash
# Mengaktifkan PostgreSQL & MongoDB via Docker
docker start pasien_db medical_db
```

### 3. Start All Services

```bash
# Menjalankan seluruh sistem secara bersamaan (Windows)
.\start-services.bat
```

### 4. Akses Services

- 🌐 **Gateway (Main)**: http://localhost:4000/graphql
- 👤 **Pasien API**: http://localhost:3001/graphql
- 👨‍⚕️ **Doctor API**: http://localhost:3002/graphql
- 📋 **Visit API**: http://localhost:3003/graphql
- 🔐 **Auth API**: http://localhost:4003/graphql

## 📊 Access Points

### GraphQL Playground (Recommended)

**🌐 Main Gateway**: http://localhost:4000/graphql

Features:
- Query federated data (gabungan Pasien, Dokter, Visit)
- Inter-service cross queries
- Mutation untuk input data master

## 🔄 Alur Integrasi Nyata

1. **Pendaftaran Pasien**: Data pasien diinput melalui `Pasien Service`.
2. **Pendaftaran Dokter**: Data dokter & jadwal diinput melalui `Doctor Service`.
3. **Pencatatan Kunjungan**:
   - Operator menginput kunjungan di `Visit Service`.
   - **Visit Service** secara otomatis memanggil **MedPay API** untuk cek tunggakan.
   - Jika pembayaran lancar, data disimpan.
4. **Billing System (System B)**: Mengambil data pasien dan kunjungan dari HIS untuk diproses menjadi tagihan akhir.

## 📝 Example Usage

### Create Pasien

```graphql
mutation {
  createPasien(input: {
    nama: "Budi Santoso",
    nik: "3201234567890001",
    alamat: "Jl. Merdeka No. 10"
  }) {
    id
    nama
  }
}
```

### Create Visit (with Payment Validation)

```graphql
mutation {
  createVisit(input: {
    pasienId: "uuid-pasien",
    doctorId: "id-doctor",
    keluhan: "Sakit kepala dan demam"
  }) {
    id
    keluhan
    statusBayar
  }
}
```

### Get Detailed Visit (Federated Query)

```graphql
query {
  visits {
    keluhan
    pasien {
      nama
      alamat
    }
    doctor {
      nama
      spesialisasi
    }
  }
}
```

## 🏗️ Architecture

```
HIS-Project/
├── gateway/                 # Apollo Federation Gateway
├── pasien-service/          # Microservice Pasien (Postgres)
├── doctor-service/          # Microservice Dokter (MongoDB)
├── visit-service/           # Microservice Visit (MongoDB)
├── auth-service/            # Microservice Auth (MongoDB)
├── start-services.bat       # Orchestration script
└── docker-compose.yml       # Database orchestration
```

## 📦 Technologies

- **Framework**: NestJS (Node.js)
- **GraphQL**: Apollo Federation v2
- **Databases**: PostgreSQL (TypeORM), MongoDB (Mongoose)
- **Communication**: HTTP (Axios) for MedPay integration
- **Containerization**: Docker for databases

## 👥 Team

**Now You See Me - Enterprise Application Integration**

- **Ghazi**: System Architect, Gateway, Pasien Service
- **Josua**: Doctor Service, Visit Service, Integration Logic

## 📄 License

MIT