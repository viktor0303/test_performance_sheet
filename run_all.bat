@echo off
chcp 65001 >nul
title XLSX Benchmark - Python vs Node.js
color 0A

echo.
echo ╔══════════════════════════════════════╗
echo ║  🏁 XLSX READ BENCHMARK (Windows)  ║
echo ║  File: 100k rows x 10 columns  ║
echo ╚══════════════════════════════════════╝
echo.

REM 1. KIỂM TRA PYTHON
echo 🔍 Kiểm tra Python...
python --version >nul 2>&1
if %errorlevel% neq 0 (
  echo ❌ LỖI: Cài Python trước! https://python.org
  pause
  exit /b 1
)
echo ✅ Python OK

REM 2. KIỂM TRA NODEJS
echo 🔍 Kiểm tra Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
  echo ❌ LỖI: Cài Node.js trước! https://nodejs.org
  pause
  exit /b 1
)
echo ✅ Node.js OK

REM 3. TẠO FILE TEST
echo.
echo 1️⃣ TẠO FILE TEST (100k rows)...
python create_test_file.py
if %errorlevel% neq 0 (
  echo ❌ Lỗi tạo file test!
  pause
  exit /b 1
)
echo ✅ File test_100k.xlsx OK!

REM 4. PYTHON BENCHMARK
echo.
echo 2️⃣ PYTHON - PANDAS BENCHMARK
echo ======================================
cd python
python benchmark.py
cd ..

REM 5. NODEJS BENCHMARK
echo.
echo 3️⃣ NODEJS - XLSX BENCHMARK
echo ======================================
cd nodejs
if not exist "node_modules" (
  echo 📦 Cài đặt xlsx...
  npm install
)
npm run bench
cd ..

REM 6. HOÀN THÀNH
echo.
echo ╔══════════════════════════════════════╗
echo ║  🎉 HOÀN THÀNH!  ║
echo ║  Kiểm tra kết quả phía trên 👆  ║
echo ╚══════════════════════════════════════╝
echo.
echo 💡 Mẹo: Chạy 3 lần lấy trung bình chính xác hơn
pause
