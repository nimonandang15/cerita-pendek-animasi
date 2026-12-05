import { mkdirSync, writeFileSync } from "node:fs";

// Cerita pendek untuk animasi AI — ditulis 5 Des 2026.
// Tukang sol sepatu di sudut stasiun, dan sepasang sepatu merah
// yang tidak pernah diambil pemiliknya selama sembilan tahun.
const text =
  "Di sudut Stasiun Tugu, Pak Wiryo menambal sepatu di bawah lampu neon yang berkedip. Setiap pagi ia menata sepatu-sepatu yang ditinggalkan: yang solnya lepas, yang haknya patah, yang talinya hilang. Di rak paling atas ada sepasang sepatu merah kecil, mengilap, tidak pernah diambil siapa pun selama sembilan tahun. Suatu sore, seorang perempuan muda berhenti di kiosnya. \"Sepatu merah itu,\" katanya pelan, \"dulu milik saya.\" Ia bercerita: umur tujuh tahun, ia berlari mengejar kereta bersama ayahnya, sepatunya robek, ayahnya berjanji memperbaikinya besok — tapi ayahnya tidak pernah kembali dari perjalanan itu. Pak Wiryo mengambil sepatu itu, mengelap debunya, dan mengembalikannya dengan kedua tangan. Perempuan itu memakainya, melangkah tiga kali, lalu tersenyum sambil menangis. \"Pas,\" katanya. \"Akhirnya pas.\" Malam itu, untuk pertama kalinya dalam sembilan tahun, rak paling atas kosong.";

if (text.length !== 893) {
  throw new Error(`Expected the 893-character story, got ${text.length}`);
}
if (text.length < 1 || text.length > 1000) {
  throw new Error(`Story must be 1-1000 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Story must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Story must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
