const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "./data/test_100k.csv");

console.log("🚀 NODEJS - XLSX BENCHMARK");
console.log("=".repeat(50));

function benchmarkRead(label, readFn) {
  console.log(`📖 ${label}`);
  const start = process.hrtime.bigint();
  const result = readFn();
  const end = process.hrtime.bigint();
  const duration = Number(end - start) / 1000000; // ms
  console.log(
    `   Thời gian: ${duration.toFixed(3)}ms (${(duration / 1000).toFixed(3)}s)`
  );
  return result;
}

// Test 1: Đọc toàn bộ file
const wb1 = benchmarkRead("Test 1: Đọc toàn bộ file", () => {
  return XLSX.readFile(filePath, { type: "file" });
});
const ws1 = wb1.Sheets[wb1.SheetNames[0]];
const json1 = XLSX.utils.sheet_to_json(ws1);
console.log(`   Rows: ${json1.length}`);

// Test 2: Đọc với raw numbers (nhanh hơn)
const wb2 = benchmarkRead("Test 2: Đọc raw numbers", () => {
  return XLSX.readFile(filePath, { type: "file", raw: true });
});
const ws2 = wb2.Sheets[wb2.SheetNames[0]];
const json2 = XLSX.utils.sheet_to_json(ws2);
console.log(`   Rows: ${json2.length}`);

// Test 3: Đọc chỉ 10 columns đầu
const wb3 = benchmarkRead("Test 3: Đọc 10 columns đầu", () => {
  const wb = XLSX.readFile(filePath, { type: "file" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  // Giới hạn columns bằng cách slice range
  const range = XLSX.utils.decode_range(ws["!ref"]);
  range.e.c = Math.min(9, range.e.c); // Chỉ 10 columns (0-9)
  ws["!ref"] = XLSX.utils.encode_range(range);
  return XLSX.utils.sheet_to_json(ws);
});

// Test 4: Đọc 1000 rows đầu tiên
const wb4 = benchmarkRead("Test 4: Đọc 1000 rows đầu", () => {
  const wb = XLSX.readFile(filePath, { type: "file" });
  const ws = wb.Sheets[wb.SheetNames[0]];
  // Giới hạn rows bằng cách chỉnh range
  const range = XLSX.utils.decode_range(ws["!ref"]);
  range.e.r = Math.min(999, range.e.r); // Chỉ 1000 rows (0-999)
  ws["!ref"] = XLSX.utils.encode_range(range);
  return XLSX.utils.sheet_to_json(ws);
});
console.log(`   Rows: ${wb4.length}`);

console.log("\n" + "=".repeat(50));
