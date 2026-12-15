// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Log Keluar Masih Berfungsi Selama 30 Saat: Cache Token pada Serverless",
  "description": "Cache pengesahan token menyebabkan sesi yang telah log keluar masih berfungsi sehingga 30 saat. Mengapa membuang entri semasa log keluar tidak membaikinya pada serverless.",
  "tags": [
    "Pengesahan Identiti",
    "Caching",
    "Serverless",
    "Supabase Auth",
    "FastAPI",
    "Keselamatan",
  ],
  "seoTitle": "Cache Pengesahan Token dan Kelewatan Log Keluar",
  "sections": [
    {
      "heading": "Masalahnya: permintaan selepas log keluar masih berjaya",
      "body": [
        "Jika API anda menyimpan dalam cache hasil pengesahan access token, log keluar tidak berkuat kuasa sehingga entri cache itu tamat tempoh. Ini nota ringkas tentang menemuinya dalam [ResearchForge](/work/researchforge), projek universiti yang backend FastAPInya mengesahkan access token Supabase, dan tentang mengapa pembetulannya ialah satu nombor dan bukannya satu mekanisme.",
        "Setiap permintaan peribadi mengesahkan token pemanggil dengan Supabase Auth. Satu muatan halaman mencetuskan beberapa panggilan API dalam kira-kira satu saat, jadi backend menyimpan cache kecil dalam memori bagi token yang disahkan untuk meringkaskan letusan itu kepada satu semakan. Tetingkapnya ialah 30 saat. Ujian log keluar secara langsung terhadap production menunjukkan maksudnya: log keluar, buat permintaan dengan token lama, dan permintaan itu berjaya. Pada komputer yang dikongsi, \"log keluar\" mesti benar-benar bermaksud log keluar.",
        "Komen di atas pemalar itu mendakwa pembatalan berlaku hampir serta-merta. Ia tidak, dan komen yang bercanggah dengan nilainya lebih teruk daripada tiada komen langsung.",
      ],
    },
    {
      "heading": "Mengapa membuang entri semasa log keluar tidak membaikinya",
      "body": [
        "Pembetulan yang menggoda ialah memadam token daripada cache apabila pengguna log keluar. Pada satu pelayan yang berjalan lama, itu akan berfungsi. API berjalan sebagai fungsi serverless, jadi mungkin ada beberapa instans yang masih aktif pada satu masa, masing-masing dengan cache dalam memorinya sendiri. Membuang entri pada instans yang mengendalikan log keluar meninggalkan instans lain yang masih memegang token itu. Pembetulan itu kelihatan lengkap dalam semakan kod tetapi mempunyai perlumbaan dalam production.",
        "Membuang cache sepenuhnya akan menjadikan pembatalan serta-merta, dengan kos satu perjalanan pergi-balik ke perkhidmatan pengesahan bagi setiap panggilan dalam setiap muatan halaman. Cache yang dikongsi memerlukan komponen infrastruktur baharu untuk log masuk projek universiti. Kedua-duanya tidak berbaloi untuk ini.",
      ],
    },
    {
      "heading": "Pembetulannya: had kecil yang diukur dan didokumenkan",
      "body": [
        "Time-to-live diturunkan daripada 30 saat kepada 5. Itu masih meliputi letusan panggilan semasa muatan halaman, dan mengehadkan kesahan selepas log keluar kepada lebih kurang masa yang diambil untuk menutup tab. Cache juga dihadkan kepada 512 entri dan dikosongkan apabila penuh, kerana ia pengoptimuman latensi dan tidak sekali-kali sumber kebenaran.",
        {
          "caption": "Daripada src/api/auth.py.",
        },
        "Had itu ditegaskan dalam ujian supaya ia tidak boleh membesar semula secara senyap, dan ia disenaraikan sebagai had yang diketahui di halaman projek: sesi yang dibatalkan kekal sah sehingga kira-kira lima saat.",
      ],
    },
    {
      "heading": "Mengukurnya pada sistem yang di-deploy",
      "body": [
        "Skrip langsung log masuk, mengesahkan permintaan pustaka memulangkan 200, log keluar, dan terus mengambil sampel dengan token lama:",
        {
          "head": [
            "Masa selepas log keluar",
            "Respons",
          ],
          "rows": [
            [
              "1.6 s",
              "200, masih diterima",
            ],
            [
              "3.9 s",
              "200, masih diterima",
            ],
            [
              "6.1 s",
              "401, ditolak",
            ],
            [
              "8.0 s hingga 20.7 s",
              "401 pada setiap sampel",
            ],
          ],
          "caption": "Daripada bukti penilaian ResearchForge.",
        },
        "Satu butiran daripada penilaian wajar diulang: versi awal ujian langsung ini menegaskan bahawa token ditolak serta-merta selepas log keluar, dan ia gagal. Penegasan itu yang salah, bukan sistemnya, kerana sistem didokumenkan membenarkan sehingga lima saat. Ujian sepatutnya menyemak jaminan yang benar-benar anda berikan. Pendekatan pengujian selebihnya ada dalam [Menguji Aplikasi LLM Tanpa Memanggil API Berbayar](/blog/testing-an-llm-app-without-calling-paid-apis), dan aliran akaun ada dalam [kajian kes ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
