// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengapa Penyelenggaraan Sistem Penting Selepas Deployment",
  "description": "Melancarkan sistem operasi ialah permulaan kerja, bukan penghujungnya. Apa sebenarnya yang terlibat dalam penyelenggaraan berterusan.",
  "tags": [
    "Kejuruteraan Perisian",
    "Penyelenggaraan",
  ],
  "sections": [
    {
      "heading": "Apakah penyelenggaraan sistem selepas deployment?",
      "body": [
        "Penyelenggaraan sistem ialah segala yang memastikan sistem yang sedang digunakan kekal betul dan berguna selepas deployment pertamanya: membetulkan apa yang rosak, menyesuaikan diri dengan keperluan baharu, melindungi data, dan mendokumenkan apa yang berubah.",
      ],
    },
    {
      "heading": "Mengapa penyelenggaraan sistem penting selepas deployment?",
      "body": [
        "Sistem operasi tidak pernah benar-benar siap. Perniagaan yang disokongnya terus berubah (varian produk baharu, peraturan baharu, kes pinggir baharu), dan perisian perlu mengikutinya atau ia mula membebankan operasi dan bukannya membantunya.",
      ],
    },
    {
      "heading": "Bagaimana ini berfungsi dalam RPOMS",
      "body": [
        "RPOMS telah melalui beberapa pusingan perubahan selepas keluaran pertamanya: modul baharu, aliran log masuk yang ditulis semula, dokumentasi yang sebelum ini tidak wujud, nota keselamatan yang direkodkan secara jujur dan bukannya dibetulkan secara senyap lalu dilupakan. Itu perkara biasa bagi perisian yang benar-benar digunakan setiap hari.",
        "Menjelang 27 November 2026, cabang produksi mengandungi 779 commit, dengan keluaran pada 4, 6, 7, 21, 23 dan 27 November sahaja. Setiap keluaran merekodkan kandungannya, cara ia disahkan dan deployment yang boleh dijadikan sasaran rollback.",
      ],
    },
    {
      "heading": "Apakah sebenarnya kandungan penyelenggaraan?",
      "body": [
        "Penyelenggaraan terdiri daripada audit dan pemulihannya, tindak balas insiden, memastikan persekitaran selamat, membuktikan sandaran boleh dipulihkan, dan mengembangkan suite ujian. Dalam RPOMS, ia bermaksud lima jenis kerja tersebut, dan tiada satu pun daripadanya ialah menambah ciri.",
        {
          "items": [
            "Audit dan pemulihan. Dua audit baca sahaja terhadap pangkalan kod, yang pertama merekodkan 44 penemuan, enam daripadanya dinilai P0. Prosesnya ada dalam [Menyelesaikan Audit Kod dengan 44 Penemuan](/blog/remediating-a-code-audit-with-p0-findings).",
            "Tindak balas insiden. Selama kira-kira enam minit, panel pentadbiran memaparkan halaman ralat. Puncanya ialah kehabisan connection pool, bukan kod, dan ia didokumenkan sebagai insiden: [Apabila Supabase Session Pooler Kehabisan](/blog/supabase-session-pooler-emaxconnsession-postmortem).",
            "Keselamatan persekitaran. Setiap preview deployment telah dikonfigurasikan dengan pangkalan data produksi. Satu pengawal kini membuatkan preview menolaknya, dan sejak Oktober 2026 staging berjalan pada pangkalan datanya sendiri. Lihat [Menghalang Vercel Preview Deployment daripada Menyentuh Pangkalan Data Produksi](/blog/stop-vercel-preview-deployments-using-production-database).",
            "Sandaran yang telah dipulihkan, bukan sekadar diambil. Pada November 2026, dump produksi penuh telah dipulihkan ke salinan terpencil dan disahkan.",
            "Ujian yang berkembang bersama sistem: 958 dalam garis dasar September 2026, 3,666 lulus dalam CI menjelang 30 November 2026.",
          ],
        },
      ],
    },
    {
      "heading": "Apakah yang patut terkandung dalam rekod keluaran?",
      "body": [
        "Setiap keluaran RPOMS merekodkan kandungannya, cara ia disahkan dan deployment yang boleh dijadikan sasaran rollback. Keluaran September mengikut pelan bertulis yang menyenaraikan langkah skema tambahan yang dijalankan oleh cold start pertama, urutan keluaran dan rollback. Penyerahan 20 Oktober menyenaraikan lima migrasi skema sahaja yang diperlukan produksi, mengikut urutan, setiap satu dengan blok rollback.",
        "Sesebuah keluaran juga perlu membuktikan bahawa ia tidak memadam apa-apa. Semakan pemeliharaan data membandingkan bilangan baris setiap jadual sebelum dan selepas, seperti yang diterangkan dalam [Membuktikan Keluaran Tidak Memadam Apa-apa](/blog/data-preservation-check-before-production-release).",
      ],
    },
    {
      "heading": "Mengapa menyimpan senarai had yang diketahui?",
      "body": [
        "Kerana alternatifnya ialah menemuinya semula semasa insiden. Kajian kes RPOMS menyenaraikan hadnya yang masih terbuka secara umum, contohnya had kadar log masuk adalah bagi setiap instans pelayan dan sesetengah garis dasar seluruh program masih berupa pemalar dalam kod. Had yang ditulis boleh dijadualkan. Had yang hanya diingati akan hilang apabila orang yang mengingatinya sedang sibuk.",
      ],
    },
    {
      "heading": "Bagaimanakah pasukan patut merancang penyelenggaraan?",
      "body": [
        "Simpan changelog yang sebenar. Mengetahui apa yang berubah dan mengapa sama pentingnya dengan perubahan itu sendiri.",
        "Anggap jurang yang didokumenkan atau isu yang diketahui lebih bernilai daripada yang ditampal secara senyap. Pembetulan senyap menghilangkan pengajarannya.",
        "Peruntukkan masa untuk penyelenggaraan dari awal. Ia bukan tanda ada sesuatu yang tidak kena.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Sistem yang masih diselenggara setahun selepas dilancarkan bukan sistem yang bermasalah. Ia sistem yang masih digunakan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
