# BelajarPas — Kuis Gaya Belajar

Aplikasi edukasi berbahasa Indonesia untuk membantu siswa dan mahasiswa merefleksikan strategi belajar yang mereka sukai. Hasilnya adalah saran untuk dieksplorasi, bukan diagnosis atau kemampuan tetap.

## Teknologi

Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, dan Lucide React. Tidak ada database, autentikasi, layanan berbayar, atau backend.

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Jalankan `npm run build` untuk build produksi, lalu `npm start` untuk menjalankan hasil build.

## Isi aplikasi

- `/`: landing page, pengenalan tiga preferensi, cara kerja, FAQ, dan CTA.
- `/quiz`: 8 pertanyaan, navigasi maju/mundur dengan jawaban tersimpan, formulir demo, dan hasil personal.
- Skor menghitung satu poin per jawaban. Jika seri, preferensi pertama dalam urutan Visual, Auditori, Kinestetik yang memiliki skor tertinggi menjadi hasil; rincian skor ditampilkan agar transparan.
- Nama dan email divalidasi di browser dan hanya dipakai untuk sapaan hasil. Keduanya tidak disimpan atau dikirim.

## Tracking simulasi dan UTM

`app/tracking.ts` mencatat `PageView`, `ViewContent`, `QuizStart`, `Lead`, dan `QuizComplete` ke console browser. `utm_source`, `utm_medium`, serta `utm_campaign` dibaca dari URL dan ikut dicatat. Ini simulasi untuk demonstrasi; tidak ada Meta Pixel nyata atau transmisi ke layanan eksternal.

## Deploy ke Vercel

Impor repositori ke Vercel. Framework Next.js dan perintah build akan terdeteksi otomatis. Tidak perlu variabel lingkungan.

## Pengembangan dan batasan

Pertanyaan dan pemetaan skor berada di `app/quiz/page.tsx`. Hasil tidak disimpan setelah halaman dimuat ulang. Kuis ini merupakan refleksi preferensi sederhana dan bukan asesmen ilmiah tervalidasi.
