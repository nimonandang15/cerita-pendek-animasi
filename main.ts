import * as fs from "node:fs";

// "Ember Merah dari Lantai Dua Belas" — cerita pendek berbahasa Indonesia
// untuk kompetisi "Cerita Pendek Terbaik untuk Animasi AI".
//
// Premis: setiap sore Raka (12 tahun, lantai dua belas) menurunkan ember
// merah dengan tali tambang untuk membeli pisang goreng dari Mak Ijah di
// bawah. Tiga ketukan visual untuk animator: ember merah meluncur turun di
// antara balkon-balkon, gerobak gorengan berasap di bawah, dan bocah yang
// akhirnya berlari menuruni dua belas lantai untuk menemui penjualnya.
// Pembalikan di akhir: Mak Ijah ternyata buta — ia tidak pernah melihat ke
// atas, ia mengenal Raka hanya dari tarikan talinya. Benda kecil yang
// membawa emosi adalah ember merah itu sendiri, lalu kaleng cabai yang naik
// menggantikannya pada hari terakhir.
const story = `Setiap sore, Raka menurunkan ember merah dari balkon lantai dua belas dengan tali tambang. Di bawah, Mak Ijah menunggu di gerobak gorengannya.
"Pisang goreng dua, Mak!" teriak Raka, lalu menarik talinya dua kali, kode mereka.
Mak Ijah memasukkan pisang ke ember. "Dua ribu, Nak!"
Suatu hari Raka bertanya pada ibunya, "Kenapa Mak Ijah tidak pernah melihat ke atas?"
"Matanya sudah tidak bisa melihat, Nak," kata ibu. "Ia mengenalmu dari tarikan tali."
Besok keluarga Raka pindah. Sore itu ia menurunkan ember untuk terakhir kalinya. Ember naik dengan berat berbeda: di dalamnya, bukan pisang, sebuah kaleng kecil berisi tanaman cabai, dan selembar kertas.
"Untuk rumah barumu," tulis Mak Ijah. "Kalau rindu, turunkan saja embermu. Aku di sini, di bawah."
Raka berlari menuruni dua belas lantai, pertama kalinya ia turun. Di bawah, Mak Ijah menggenggam tangannya.
"Aku tidak bisa melihat wajahmu, Nak," katanya. "Tapi aku hafal tarikan talimu."`;

// Gate: satu cerita, 1-1000 karakter, UTF-8, bukan hanya spasi.
// Cerita ini 943 karakter, semuanya ASCII, jadi 943 byte tanpa newline
// di akhir. ASCII-only disengaja: jumlah byte sama dengan jumlah karakter,
// dan teks yang lebih kecil menang pada tie persis di leaderboard.
// STORY_LENGTH dijaga eksplisit agar perubahan teks yang tidak disengaja
// langsung gagal keras, bukan lolos diam-diam dengan jumlah karakter lain.
const STORY_LENGTH = 943;
if (story.length !== STORY_LENGTH) {
  throw new Error(`Expected the ${STORY_LENGTH}-character story, got ${story.length}`);
}
if (story.length < 1 || story.length > 1000) {
  throw new Error(`Expected 1-1000 characters, got ${story.length}`);
}
if (story.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", story, "utf8");
