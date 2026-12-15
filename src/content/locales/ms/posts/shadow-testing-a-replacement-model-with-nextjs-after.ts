// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Shadow Testing Model Pengganti dengan Next.js after(), Tanpa Pengguna Menunggu",
  "description": "Cara RPOMS AI dibina untuk menjalankan model calon pada permintaan sebenar selepas respons dihantar, merekod sama ada ia bersetuju, dan tidak memaparkannya. Kitaran hayat dan hadnya.",
  "tags": [
    "Next.js",
    "after()",
    "Shadow Testing",
    "MLOps",
    "Kitaran Hayat Model",
    "PostgreSQL",
  ],
  "seoTitle": "Shadow Testing Model AI dengan Next.js after()",
  "sections": [
    {
      "heading": "Menilai model baharu pada trafik sebenar sebelum ia memutuskan apa-apa",
      "body": [
        "Ini untuk sesiapa yang perlu menggantikan model dalam sistem live dan mahukan bukti dahulu. Set rujukan tetap memberitahu anda prestasi model pada contoh yang anda ada. Ia tidak memberitahu apa-apa tentang foto yang benar-benar dihantar orang. Jawapan standard ialah shadow test: calon dijalankan pada permintaan sebenar di samping model production, jawapannya direkodkan, dan tiada siapa melihatnya.",
        "[RPOMS AI](/work/rpoms-ai) mempunyai ciri ini terbina dalam. Satu perkara perlu dinyatakan awal: ia belum pernah dijalankan pada trafik sebenar. Tiada model aktif dalam production, dan sistem ini belum digunakan pada foto sebenar dari barisan. Apa yang berikut ialah reka bentuk dan kod seperti yang dibina dan diuji, bukan keputusan.",
      ],
    },
    {
      "heading": "Kitaran hayat tempat shadow berada",
      "body": [
        {
          "steps": [
            "CANDIDATE",
            "EVALUATION",
            "SHADOW",
            "APPROVED",
            "PRODUCTION",
            "RETIRED",
          ],
          "caption": "Tiada apa yang bergerak dengan sendirinya. Setiap peralihan ialah tindakan pentadbir.",
        },
        "Model didaftarkan sebagai CANDIDATE mengikut nama, tanpa apa-apa diukur. Menjalankannya pada set rujukan memindahkannya ke EVALUATION, dan itu menyimpan penilaian serta [kelayakan](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide) yang dikira daripadanya. Hanya model yang telah dinilai boleh menjadi SHADOW, APPROVED atau PRODUCTION. Peralihan yang dibenarkan ialah jadual yang disemak di dalam transaksi pangkalan data dengan baris model dikunci:",
        {
          "caption": "Daripada setModelStatus dalam src/lib/db/repo.ts. Calon tidak boleh melangkau penilaian, dan satu ujian membuktikannya.",
        },
        "Dua peraturan keunikan dikuatkuasakan dalam transaksi yang sama. Mengaktifkan model menurunkan model PRODUCTION semasa kepada APPROVED. Menjadikan model SHADOW mengembalikan mana-mana shadow lain ke EVALUATION. Satu shadow pada satu masa bermakna setiap perbandingan mempunyai satu maksud.",
      ],
    },
    {
      "heading": "Menjalankan shadow dengan after()",
      "body": [
        "Endpoint semakan awam melakukan kerja sebenarnya, menyimpan keputusan dan membina respons. Sebelum memulangkan, ia menjadualkan larian shadow dengan `after()` daripada `next/server`. Callback itu berjalan selepas respons dihantar, jadi pengguna tidak pernah menunggunya.",
        {
          "caption": "Diringkaskan daripada src/app/api/check/route.ts.",
        },
        "Beberapa pilihan di situ disengajakan. Shadow hanya dijalankan apabila semakan disimpan, kerana perbandingan memerlukan baris untuk dilampirkan, dan apabila foto lulus gerbang kualiti, kerana tiada gunanya membelanjakan inferens pada foto yang tiada siapa boleh nilai. Ia melalui `runPipeline` yang sama seperti production, di bawah kelayakan model shadow sendiri, jadi perbandingannya antara dua keputusan lengkap dan bukan dua output model mentah. Kegagalan shadow direkodkan dalam log mengikut nama ralat dan ditelan. Ia tidak boleh menjejaskan respons, yang sudah pun dihantar.",
      ],
    },
    {
      "heading": "Apa yang direkodkan",
      "body": [
        "Setiap larian menulis satu baris ke `shadow_comparisons`: semakan, kedua-dua id model, kedua-dua keputusan, dan sama ada ia bersetuju. Statistik admin membandingkan shadow dengan dua cara: berbanding production, dan berbanding semakan manusia kemudian, tidak termasuk semakan yang sendirinya UNCLEAR. Perbandingan kedua itulah yang penting. Bersetuju dengan model production yang lemah bukan bukti kualiti. Bersetuju dengan manusia yang melihat unit itu ialah bukti.",
        "Respons awam tidak pernah menyebut shadow. Body respons endpoint semakan diuji supaya tidak mengandungi trace, identiti model, id storan atau hash klien.",
      ],
    },
    {
      "heading": "Rollback, dan pembetulan pada dokumentasi saya sendiri",
      "body": [
        "Rollback ialah perubahan status, bukan deploy: pindahkan model PRODUCTION ke APPROVED. Dokumen kitaran hayat menyatakan bahawa pengguna awam kemudian kembali kepada model sebelumnya. Suite ujian menyatakan sesuatu yang berbeza. Selepas mengaktifkan model B, yang menurunkan A kepada APPROVED, rollback B tidak meninggalkan sebarang model aktif langsung. Pengguna awam kemudian melihat \"AI check unavailable\" sehingga seseorang mengaktifkan semula A. Itu selamat, tetapi ia langkah kedua secara manual, dan ujian itulah penerangan yang tepat.",
      ],
    },
    {
      "heading": "Kos yang perlu difikirkan sebelum menghidupkannya",
      "body": [
        "Menjadualkan kerja dengan `after()` bukan percuma. Di Vercel ia masih berjalan di dalam invocation, terikat dengan had tempoh fungsi. Semakan awam sudah menggunakan sebahagian besar 60 saatnya pada panggilan model yang mengambil median 41 saat pada hos semasa.",
        "Isu yang lebih besar ialah hos inferens. [Gateway di hadapan Ollama](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway) menjalankan satu analisis pada satu masa. Analisis shadow pada laptop yang sama akan menduduki slot tunggal itu selama 40-an saat lagi, dan semakan awam seterusnya akan beratur di belakangnya. Pada hos ini, model shadow akan membebankan masa pengguna sebenar walaupun mereka tidak pernah melihatnya. Itu belum diukur, kerana ia belum pernah dijalankan. Shadow test yang realistik memerlukan sama ada hos inferens kedua atau baris gilir yang menjalankan shadow hanya apabila hos melahu.",
        "Penambahbaikan hanya datang daripada contoh yang telah disahkan oleh pentadbir. Tiada apa yang dipelajari secara automatik, dan tiada laluan yang menukar muat naik awam menjadi model production. Mekanisme shadow mematuhi peraturan itu: ia mengumpul bukti dan tidak memutuskan apa-apa.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
    {
      "label": "Model Vision yang Hanya Memerhati",
    },
  ],
};
