// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Production Rosak dan Tiada Apa-apa yang Berubah: Pangkalan Data Peringkat Percuma yang Dijeda",
  "description": "Log masuk admin memulangkan 503 dan tiada apa-apa disimpan, tanpa deploy dan tanpa perubahan konfigurasi. Satu permintaan tanpa kelayakan yang membezakan gangguan pangkalan data daripada kelayakan salah.",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Insiden",
    "Vercel",
    "Runbook",
    "Penyahpepijatan",
  ],
  "seoTitle": "Supabase Peringkat Percuma Dijeda: Mendiagnosis Gangguan",
  "sections": [
    {
      "heading": "Simptomnya: \"Saya tidak dapat masuk ke Admin\"",
      "body": [
        "Nota ringkas ini untuk sesiapa yang menjalankan aplikasi kecil pada Postgres terhos peringkat percuma dan melihatnya gagal tanpa sebarang perubahan di pihak mereka. Pada 20 September 2026, production [RPOMS AI](/work/rpoms-ai) mula menjawab log masuk admin dengan 503, \"Sign-in is temporarily unavailable\". Pada masa yang sama, setiap semakan foto awam kembali dengan `saved: false` dan tanpa id.",
        "Bahagian yang janggal ialah \"saya tidak dapat masuk ke Admin\" mempunyai dua punca yang sangat berbeza tetapi kelihatan sama dari borang log masuk: kelayakan yang salah, atau pangkalan data yang tidak dapat dicapai. Yang satu dibaiki dengan menaip lebih berhati-hati. Yang satu lagi langsung tidak dapat dibaiki daripada aplikasi.",
      ],
    },
    {
      "heading": "Tiada apa-apa yang berubah",
      "body": [
        "Bukti menolak deployment sebagai punca. Penulisan berjaya pada 16:27. Menjelang 17:55 pangkalan data tidak dapat dicapai. Tiada deployment antara waktu itu yang menyentuh mana-mana kod pangkalan data, dan setiap pemboleh ubah persekitaran dalam Vercel wujud dan tidak berubah. Apabila kod dan konfigurasi tetap tetapi tingkah laku berubah, puncanya berada di luar kedua-duanya.",
        "Punca yang paling mungkin, yang direkodkan sedemikian pada masa itu, ialah projek pangkalan data itu sendiri. Projek Supabase peringkat percuma dijeda selepas tempoh tidak aktif dan perlu disambung semula secara manual dari papan pemuka. Dua hari kemudian, pada 22 September, pangkalan data production disahkan boleh dicapai dan menulis semula.",
      ],
    },
    {
      "heading": "Mengapa laman merosot dan bukannya tumbang",
      "body": [
        "Aplikasi ini dibina untuk terus berfungsi tanpa pangkalan datanya, dan itulah yang menjadikan gangguan itu mudah disalah baca. Setiap panggilan pangkalan data melalui satu fungsi yang menjalankan migrasi tertunda sekali dan kemudian memulangkan klien. Jika pangkalan data tidak dapat dicapai, fungsi itu melontar `DatabaseUnavailableError` yang khusus dan bukannya ralat driver mentah.",
        "Laluan log masuk menangkap ralat itu dan memulangkan 503 dengan mesej neutral. Semakan awam menangkapnya secara berbeza. Jika kiraan had kadar gagal, semakan tetap berjalan: foto masih disemak kualiti dan dianalisis, tetapi tiada apa-apa disimpan, dan respons menyatakan `saved: false`. Pengguna terus mendapat jawapan, yang baik untuk mereka. Ia juga menyembunyikan gangguan itu daripada sesiapa yang tidak cuba log masuk.",
      ],
    },
    {
      "heading": "Satu permintaan yang membezakan kedua-dua kes",
      "body": [
        "Runbook kini membawa satu permintaan yang tidak memerlukan kelayakan sebenar. Hantar log masuk dengan akaun yang tidak wujud:",
        {},
        {
          "head": [
            "Respons",
            "Maksud",
          ],
          "rows": [
            [
              "401, \"Invalid username or password.\"",
              "Pangkalan data menjawab. Ia mencari pengguna dan tidak menemui apa-apa. Masalahnya ialah kelayakan.",
            ],
            [
              "503, \"Sign-in is temporarily unavailable.\"",
              "Pangkalan data tidak dapat dicapai. Tiada kelayakan yang akan berfungsi.",
            ],
          ],
        },
        "Ini berfungsi kerana carian yang gagal memerlukan pangkalan data yang berfungsi. Header Origin yang sama disertakan kerana API menolak penulisan cross-origin.",
        "Jika masalahnya pangkalan data, urutan semakan dalam runbook ialah: papan pemuka Supabase dahulu, untuk projek yang dijeda, iaitu punca paling biasa; kemudian sama ada had penggunaan atau sambungan telah dicapai; kemudian sama ada `DATABASE_URL` masih wujud dalam persekitaran production, kerana membuangnya menghasilkan 503 yang sama. Nota runbook itu terus terang dan betul: tiada apa-apa dalam aplikasi boleh membaiki ini, dan ia diselesaikan dalam Supabase.",
      ],
    },
    {
      "heading": "Mengetahui pangkalan data mana yang sedang anda lihat",
      "body": [
        "Satu perubahan berkaitan menjadikan siasatan lebih pantas. Semasa permulaan, aplikasi kini merekod identiti pangkalan data, iaitu hos dan rujukan projek terhos, yang dihuraikan daripada connection string tanpa kelayakan, dan memaparkan perkara yang sama pada papan pemuka admin. RPOMS AI berada di sebelah sistem berasingan dengan pangkalan datanya sendiri. Dapat mengesahkan daripada satu baris log projek mana yang sebenarnya disambungkan oleh aplikasi menghapuskan satu kelas kekeliruan \"adakah saya melihat perkara yang betul\". Kegagalan sambungan jenis lain diterangkan dalam [postmortem session pooler](/blog/supabase-session-pooler-emaxconnsession-postmortem).",
        "Peringkat percuma ialah pilihan yang wajar untuk alat dalam fasa ujian. RPOMS AI tiada model aktif dalam production dan belum digunakan pada foto barisan sebenar. Tetapi projek peringkat percuma yang menjeda dirinya sendiri memerlukan sama ada trafik tetap, keep-alive berjadual, atau entri runbook seperti ini, supaya orang seterusnya tidak menghabiskan sejam pada kod aplikasi.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
