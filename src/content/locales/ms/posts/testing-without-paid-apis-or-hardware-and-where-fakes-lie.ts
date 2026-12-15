// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menguji Tanpa API Berbayar atau Perkakasan, dan Tempat Fake Berbohong",
  "description": "Provider LLM palsu, pencetak label simulasi dan Postgres dalam proses memastikan suite ujian saya percuma dan luar talian. Apa yang dibuktikan setiap satu, dan tiga tempat fake gagal.",
  "tags": [
    "Pengujian",
    "Test Double",
    "PGlite",
    "LLM",
    "Web Bluetooth",
    "Supabase",
  ],
  "seoTitle": "Fake untuk LLM, Pencetak dan Pangkalan Data: Hadnya",
  "sections": [
    {
      "heading": "Kekangannya: tiada bil API, tiada perkakasan di atas meja",
      "body": [
        "Beberapa projek saya bergantung pada perkara yang tidak sepatutnya disentuh oleh suite ujian. ResearchForge memanggil dua provider LLM berbayar. RPOMS Print Engine memandu pencetak label NIIMBOT melalui Bluetooth. RPOMS AI menyimpan segala-galanya dalam PostgreSQL. SpenDrop membuat sandaran ke Supabase. Menjalankan sistem sebenar pada setiap larian ujian akan menelan kos, memerlukan pencetak dalam jarak Bluetooth, atau memerlukan pangkalan data langsung yang boleh saya rosakkan.",
        "Jadi setiap projek mempunyai fake. Artikel ini untuk pembangun yang membina test double yang serupa. Ia menerangkan apa setiap satunya, apa yang benar-benar dibuktikannya, dan, yang lebih berguna, tempat-tempat khusus di mana suite yang lulus masih membiarkan saya tersilap.",
      ],
    },
    {
      "heading": "Provider LLM palsu yang gagal apabila diarahkan",
      "body": [
        "ResearchForge berjalan pada dua provider LLM. Pemilik memilih satu sebagai utama dan yang satu lagi menjadi fallback. Peraturan yang menjadikannya selamat mudah tersilap secara halus: beralih kepada fallback hanya untuk kegagalan yang boleh dicuba semula, beralih paling banyak sekali bagi setiap analisis dan kekal beralih selepas itu, dan rekodkan provider yang sebenarnya menghasilkan keputusan, bukan yang dikonfigurasi. Peraturan terakhir itu penting untuk kejujuran akademik: analisis tersimpan yang mengkreditkan satu model sedangkan model lain yang menulisnya ialah rekod asal usul yang direka-reka.",
        "Ujian penghala tidak menggunakan rangkaian dan tiada kunci API. Kedua-dua provider ialah fake:",
        {
          "caption": "Daripada tests/test_router.py ResearchForge, tanpa type hint.",
        },
        "Oleh sebab fake itu boleh melontar kelas ralat yang tepat yang perlu dikelaskan oleh penghala (had kadar, ralat kelayakan, respons yang cacat) beberapa kali seperti yang ditetapkan, setiap cabang logik fallback boleh dicapai bila-bila masa. Provider sebenar akan menjadikan kebanyakan cabang itu mustahil dicetuskan dengan sengaja. Inilah jenis fake yang berfungsi dengan baik: perkara yang diuji ialah logik penghalaan saya, dan fake itu hanya perlu menjadi sumber input yang setia bagi apa yang dilihat oleh logik itu.",
      ],
    },
    {
      "heading": "Pencetak simulasi yang membina semula setiap halaman",
      "body": [
        "Pencetak simulasi Print Engine pergi lebih jauh. `FakeB1Pro` melaksanakan antara muka pengangkutan Bluetooth yang sama dengan sambungan sebenar dan menggunakan protokol pencetak seperti yang didokumenkan oleh projek. Ia menghuraikan setiap frame yang dihantar oleh enjin dan membina semula setiap halaman menjadi bitmap, jadi ujian boleh membandingkan apa yang dicetak dengan apa yang dipaparkan. Pilihan membolehkan ujian membuatnya berkelakuan salah dengan cara tertentu: melaporkan ralat sebaik sahaja halaman tamat, tidak pernah menambah pembilang halaman tercetak, atau memutuskan pautan selepas satu halaman.",
        "Terhadapnya, suite menyemak pengenalan, penolakan model yang salah, bait yang tepat, kod ralat, mati kuasa dan sambung semula, satu transaksi pada satu masa, penggunaan semula sambungan merentasi lima label dengan satu sambungan, kerja berbilang halaman dan bendera cuba semula. Jam palsu menguji jarak minimum antara penulisan tanpa menunggu masa sebenar. Ujian integrasi backend menggunakan stor dalam memori dan provider identiti Google palsu dengan semangat yang sama.",
        "Nota pengujian projek itu sendiri menyatakan hadnya dalam satu baris: pencetak simulasi membuktikan pihak kami konsisten; hanya perkakasan sebenar membuktikan pencetak bersetuju. Itulah tempat pertama di mana fake tidak boleh membantu. Enjin itu telah disahkan pada pencetak sebenar sekali: sambungan, pengenalan dan satu label router dengan setiap pengakuan. Larian 10, 25, 50 dan 100 label berjalan dari hujung ke hujung terhadap simulator; pada pencetak fizikal ia ialah langkah validasi seterusnya, bukan keputusan. [Kajian kes Print Engine](/work/rpoms-print-engine/case-study) merekodkannya begitu.",
      ],
    },
    {
      "heading": "Enjin Postgres sebenar dan bukannya pangkalan data palsu",
      "body": [
        "Untuk pangkalan data, langkah yang lebih baik ialah berhenti memalsukannya. Ujian integrasi RPOMS AI memulakan PGlite, enjin PostgreSQL yang dikompil untuk berjalan dalam proses, mendedahkannya pada soket tempatan, dan menghalakan `DATABASE_URL` biasa aplikasi kepadanya. Ujian kemudian berjalan melalui driver postgres.js yang sama dan migrasi yang sama yang digunakan production.",
        {
          "caption": "Dipermudah daripada src/lib/db/db.test.ts RPOMS AI.",
        },
        "Ini menangkap apa yang tidak dapat ditangkap oleh mock dalam memori: migrasi yang tidak berjaya digunakan, kekangan yang menolak baris, SQL yang ditolak oleh parser sebenar, dan tingkah laku jenis pada sempadan driver. Panduan penuh teknik ini ada dalam [Menguji Postgres dalam Vitest dengan PGlite dan postgres.js](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js).",
      ],
    },
    {
      "heading": "Di mana fake berbohong",
      "body": [
        "Tempat kedua fake mengecewakan saya ialah yang paling banyak saya fikirkan. Ujian pemilikan ResearchForge memodelkan Row Level Security dengan stub. Setiap ujian lulus. Dalam production, backend menyambung dengan kunci istimewa yang memintas RLS, jadi setiap polisi betul dan tiada satu pun dikuatkuasakan. Stub itu mengekodkan apa yang saya percaya dilakukan oleh pangkalan data, iaitu perkara yang salah itu sendiri. Ia memerlukan skrip langsung, dijalankan sebagai dua orang berbeza terhadap sistem yang di-deploy, untuk menunjukkannya. Kisah penuh ada dalam [Setiap Polisi Betul, dan Setiap Polisi Tidak Berkesan](/blog/every-policy-was-correct-and-every-policy-was-inert), dan cara mock HTTP menyembunyikan tingkah laku PostgREST ada dalam [Memanggil PostgREST daripada Python: Apa yang Terlepas oleh Mock](/blog/calling-postgrest-from-python-what-mocks-miss).",
        "Yang ketiga ialah sandaran cloud pilihan SpenDrop. Polisi log masuk, muat naik dan Row Level Security-nya diuji terhadap pelayan simulasi. Ia belum lagi dijalankan terhadap projek Supabase langsung, dan status projek menyatakannya dengan perkataan itu. Sehingga ia dijalankan, dakwaan yang jujur ialah klien berkelakuan betul terhadap model pelayan saya.",
        {
          "head": [
            "Fake",
            "Membuktikan",
            "Tidak membuktikan",
          ],
          "rows": [
            [
              "Provider LLM palsu",
              "Logik penghalaan, fallback dan asal usul",
              "Bahawa provider sebenar memulangkan ralat yang ditiru oleh fake",
            ],
            [
              "B1 Pro simulasi",
              "Pengendalian protokol oleh enjin adalah konsisten",
              "Bahawa pencetak fizikal bersetuju, pada jumlah besar",
            ],
            [
              "PGlite",
              "Migrasi, SQL dan tingkah laku driver pada enjin sebenar",
              "Tingkah laku platform yang dihoskan seperti peranan, kunci dan konteks RLS",
            ],
            [
              "Stub RLS",
              "Tiada apa-apa tentang pangkalan data",
              "Apa-apa sahaja tentang pengasingan dalam production",
            ],
            [
              "Pelayan sandaran simulasi",
              "Aliran permintaan klien",
              "Polisi Supabase langsung",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Peraturan yang kini saya amalkan",
      "body": [
        "Fake selamat apabila ia menggantikan input kepada logik yang saya miliki, seperti fake LLM. Ia berisiko apabila ia menggantikan jaminan keselamatan atau ketepatan yang dimiliki oleh pihak lain, seperti stub RLS. Untuk jenis yang berisiko, utamakan enjin sebenar dalam proses jika ada, seperti PGlite, dan jika tidak, tuliskan dakwaan mana yang boleh disokong oleh fake dan mana yang tidak, dan simpan garis itu dalam jadual status projek, bukan dalam kepala saya.",
        "Peraturan kedua adalah tentang pemilihan perkataan. \"Diuji\" tanpa penjelasan mengundang pembaca menganggap keadaan sebenar. \"Diuji terhadap pencetak simulasi\" atau \"diuji terhadap pelayan simulasi\" hanya menambah beberapa perkataan dan memastikan dakwaan itu kekal benar.",
      ],
    },
  ],
};
