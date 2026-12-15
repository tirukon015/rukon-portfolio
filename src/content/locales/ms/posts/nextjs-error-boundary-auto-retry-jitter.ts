// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Error Boundary yang Mencuba Semula Hingga Memburukkan Gangguan: Backoff dengan Jitter",
  "description": "error.tsx Next.js yang mencuba semula sendiri sesuai untuk paparan dinding, tetapi salah jika setiap skrin mencuba serentak. Tunggu lebih lama, jitter dan selang perlahan yang tidak berhenti.",
  "tags": [
    "Next.js",
    "Pengendalian Ralat",
    "Cuba Semula",
    "Jitter",
    "React",
    "Daya Tahan",
  ],
  "seoTitle": "Cuba Semula Error Boundary Next.js: Tambah Jitter",
  "sections": [
    {
      "heading": "Skrin yang tiada siapa berdiri di sebelahnya",
      "body": [
        "Papan pemuka dalam RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, dibiarkan berjalan berhari-hari. Ia menyegarkan dirinya sendiri, kira-kira seribu empat ratus kali muat sehari. Sebelum error boundary-nya mencuba semula langsung, satu muatan yang gagal menyebabkannya terpaku pada halaman ralat sehingga seseorang perasan dan menekan butang cuba semula, yang bagi skrin yang tiada siapa berdiri di sebelahnya boleh mengambil masa berjam-jam.",
        "Jadi `error.tsx` peringkat route diberikan cuba semula automatik: tunggu beberapa saat, panggil `reset()` Next.js, dan cuba render semula. Ideanya betul tetapi masanya salah. Artikel ini untuk sesiapa yang error boundary-nya mencuba semula dengan sendiri.",
      ],
    },
    {
      "heading": "Pemulihan bersaing dengan pemulihan",
      "body": [
        "Versi pertama mencuba semula selepas empat saat. Audit kod pada September 2026 (ERR-05) menunjukkan maksudnya. Halaman admin yang gagal ialah lapan pertanyaan pangkalan data yang tidak dijawab, dan mencubanya semula empat saat kemudian bermakna bertanya lapan soalan yang sama kepada pangkalan data yang sudah pun bermasalah. Setiap skrin yang terbuka gagal pada saat yang sama, jadi setiap skrin yang terbuka mencuba semula pada saat yang sama. Beban tiba dalam lonjakan tepat ketika pangkalan data cuba pulih.",
        "Mod kegagalan ini nyata. Semasa [insiden di mana connection pooler kehabisan slot](/blog/supabase-session-pooler-emaxconnsession-postmortem), halaman ralat itulah yang dilihat oleh operator, dan setiap cubaan semula yang dibuatnya ialah satu lagi permintaan untuk bacaan yang sama.",
      ],
    },
    {
      "heading": "Tiga perubahan, tiada satu pun yang berputus asa",
      "body": [
        {
          "caption": "Daripada error boundary RPOMS.",
        },
        {
          "items": [
            "Tempoh menunggu pertama yang lebih lama. Lapan saat dan bukan empat, berganda sehingga had satu minit, kerana hampir tiada apa-apa yang merosakkan halaman dapat dibaiki dalam masa empat saat.",
            "Jitter sebanyak tambah atau tolak 25 peratus, supaya skrin yang gagal bersama tidak mencuba semula bersama. Kerawakan itu boleh disuntik, yang menjadikan fungsi itu boleh diuji.",
            "Selang perlahan dan bukannya berhenti. Sepuluh cubaan pertama mengambil kira-kira lapan minit. Selepas itu, masalahnya bukan sementara, dan bertanya setiap minit daripada setiap skrin yang terbuka hanyalah beban semata-mata, jadi tempoh menunggu ditetapkan pada lima minit.",
          ],
        },
        "Ia sengaja tidak pernah berhenti mencuba semula. Boundary yang berputus asa selepas sepuluh cubaan ialah boundary yang membiarkan paparan dinding mati sehingga seseorang berjalan ke arahnya, iaitu masalah asal.",
      ],
    },
    {
      "heading": "Menyambungkannya ke dalam error.tsx",
      "body": [
        "Boundary menyimpan pembilang cubaan dalam ref, jadi ia terus bertambah selagi boundary kekal dipasang, dan setiap cubaan yang gagal menunggu lebih lama daripada sebelumnya. Selang satu saat menggerakkan kiraan detik yang ditunjukkan pada skrin, dan timeout memanggil `reset`. Kedua-duanya dikosongkan semasa pembersihan, jadi boundary yang dinyahpasang tidak meninggalkan apa-apa yang berjalan. Butang cuba semula manual masih ada untuk sesiapa yang berdiri di sebelahnya.",
        {},
        "Satu perkara yang tidak dapat dilakukan oleh boundary ialah menyatakan sebab ia gagal. Dalam production, Next.js hanya menghantar digest ralat kepada pelayar, jadi \"pangkalan data sibuk\" dan \"pepijat\" kelihatan sama pada skrin. Sebabnya terdapat dalam log pelayan, dan di situlah tempat pertama untuk dilihat.",
      ],
    },
    {
      "heading": "Peraturan umum",
      "body": [
        "Mana-mana klien yang mencuba semula secara automatik ialah sebahagian daripada beban pada perkara yang sedang ditunggunya. Exponential backoff menjarakkan cubaan satu klien mengikut masa; jitter menjarakkan cubaan banyak klien antara satu sama lain; selang yang tetap mengehadkan kos gangguan yang panjang. Untuk skrin tanpa pengawasan, keadaan akhir yang betul ialah \"terus mencuba, perlahan-lahan\", bukan \"berputus asa\".",
        "Di sisi pelayan, pembetulan yang sepadan ialah memastikan pertanyaan yang ditinggalkan tidak memegang sambungan, seperti yang diterangkan dalam [Timeout Promise.race Tidak Membatalkan Pertanyaan](/blog/promise-race-timeout-leaks-postgres-connections). Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
