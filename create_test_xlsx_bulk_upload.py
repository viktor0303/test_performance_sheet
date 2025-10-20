import pandas as pd
import numpy as np
import os

print("Đang tạo file test...")
np.random.seed(42)

os.makedirs("data", exist_ok=True)

# Ngày ngẫu nhiên trong 10 năm (2020-2030)
start_date = pd.Timestamp("2020-01-01")
end_date = pd.Timestamp("2030-12-31")
date_range = pd.date_range(start_date, end_date, freq="D")
dates = np.random.choice(date_range, size=100000, replace=True)

data = {
    "ID": range(1, 100001),
    "Name": [f"Name_{i}" for i in range(1, 100001)],
    "Age": np.random.randint(18, 65, 100000),
    "Salary": np.random.uniform(1000, 10000, 100000).round(2),
    "Date": dates,
    "Category": np.random.choice(["A", "B", "C"], 100000),
    "Score": np.random.uniform(0, 100, 100000).round(2),
    "Active": np.random.choice([True, False], 100000),
    "City": np.random.choice(["Hanoi", "HCMC", "DaNang"], 100000),
    "Notes": [f"Note_{i}" for i in range(1, 100001)],
}

df = pd.DataFrame(data)
df.to_excel("data/test_100k.xlsx", index=False)
print("File test_100k.xlsx (100k rows) đã tạo xong!")
print(f"Kích thước: {df.shape}")
print(
    f"Ngày từ: {pd.Timestamp(dates.min()).strftime('%Y-%m-%d')} đến {pd.Timestamp(dates.max()).strftime('%Y-%m-%d')}"
)
