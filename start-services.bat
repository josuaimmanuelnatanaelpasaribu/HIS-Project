@echo off
setlocal enabledelayedexpansion

echo ================================================
echo   Hospital Information System (HIS) - Startup
echo   Team: Now You See Me (Enhanced System)
echo ================================================
echo.

echo [1/6] Checking Docker containers...
echo (Jika langkah ini macet lama, silakan restart Docker Desktop manual)
docker start pasien_db medical_db >nul 2>&1
if !ERRORLEVEL! NEQ 0 (
    echo.
    echo Warning: Database containers not ready. 
    echo Mencoba menjalankan database...
    docker run --name pasien_db -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres123 -e POSTGRES_DB=pasien_db -p 5432:5432 -d postgres:15-alpine >nul 2>&1
    docker run --name medical_db --platform linux/amd64 -e MONGO_INITDB_ROOT_USERNAME=mongo -e MONGO_INITDB_ROOT_PASSWORD=mongo123 -p 27017:27017 -d mongo:7.0 >nul 2>&1
)
echo ✅ Docker check passed (or skipped if running).
echo.

echo [2/6] Starting Auth Service (Port 4003)...
start "Auth Service [4003]" cmd /k "cd /d %~dp0auth-service && set PORT=4003 && node dist/main.js"

echo [3/6] Starting Pasien Service (Port 3001)...
start "Pasien Service [3001]" cmd /k "cd /d %~dp0pasien-service && set DATABASE_HOST=localhost && set PORT=3001 && node dist/main.js"

echo [4/6] Starting Doctor & Visit Services...
start "Doctor Service [3002]" cmd /k "cd /d %~dp0doctor-service && set PORT=3002 && node dist/main.js"
start "Visit Service [3003]" cmd /k "cd /d %~dp0visit-service && set PORT=3003 && node dist/main.js"

echo [5/6] Starting Gateway (Port 4000)...
echo Menunggu services siap...
timeout /t 5 /nobreak >nul
start "HIS Gateway [4000]" cmd /k "cd /d %~dp0gateway && set PORT=4000 && node dist/index.js"

echo [6/6] Starting Web Dashboard (Port 3000)...
start "Web Client [3000]" cmd /k "cd /d %~dp0web-client && node index.js"

echo.
echo ================================================
echo   Sistem Berhasil Dijalankan!
echo   Dashboard: http://localhost:3000
echo ================================================
echo.
echo Jika ada jendela yang langsung tertutup, cek log di jendela tersebut.
echo Pastikan Docker Desktop sudah RUNNING (Warna Hijau).
echo.
pause
