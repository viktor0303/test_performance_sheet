import pandas as pd
import time
import os

file_path = "./data/test_100k.csv"

print("PYTHON - PANDAS BENCHMARK")
print("=" * 50)

# Test 1: Đọc toàn bộ file CSV
print("📖 Test 1: Đọc toàn bộ file")
start = time.time()
df = pd.read_csv(file_path)
end = time.time()
print(f"   Thời gian: {end-start:.3f}s")
print(f"   Shape: {df.shape}")

# Test 2: Đọc chỉ 10 columns đầu
print("\n📖 Test 2: Đọc 10 columns đầu")
start = time.time()
df_cols = pd.read_csv(file_path, usecols=range(10))
end = time.time()
print(f"   Thời gian: {end-start:.3f}s")

# Test 3: Đọc 1000 rows đầu (nhanh nhất)
print("\n📖 Test 3: Đọc 1000 rows đầu")
start = time.time()
df_head = pd.read_csv(file_path, nrows=1000)
end = time.time()
print(f"   Thời gian: {end-start:.3f}s")

print("\n" + "=" * 50)
