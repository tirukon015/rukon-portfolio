// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menguji Aplikasi LLM Tanpa Memanggil API Berbayar",
  "description": "538 ujian untuk aplikasi LLM, tiada satu pun memanggil model berbayar. Override dependency FastAPI, provider palsu, PDF yang dijana, ujian langsung pilihan, dan bila fake berhenti berkata benar.",
  "tags": [
    "Pengujian",
    "pytest",
    "FastAPI",
    "LLM",
    "Dependency Injection",
    "Python",
  ],
  "seoTitle": "Menguji Aplikasi LLM FastAPI Secara Luar Talian dengan Fake",
  "sections": [
    {
      "heading": "Masalahnya: setiap larian ujian tidak sepatutnya menelan kos",
      "body": [
        "Aplikasi LLM yang memanggil API berbayar daripada suite ujiannya mempunyai tiga masalah: suite itu menelan kos, ia perlahan, dan ia tidak deterministik, jadi sesuatu kegagalan mungkin berpunca daripada kod anda atau daripada model yang berkelakuan lain pada hari itu. [ResearchForge](/work/researchforge), projek universiti yang menganalisis kertas penyelidikan dengan dua provider model, berakhir dengan 538 ujian yang lulus, 522 di backend dengan pytest dan 16 di frontend dengan Vitest, dan tiada satu pun memanggil antara muka berbayar. Beginilah strukturnya, dan di mana ia tidak lagi mencukupi.",
      ],
    },
    {
      "heading": "Jadikan perkara yang mahal sebagai dependency",
      "body": [
        "Endpoint analisis tidak membina provider modelnya sendiri. Ia menerimanya, bersama tetapannya dan pengguna yang log masuk, melalui dependency injection FastAPI:",
        {
          "caption": "Tandatangan POST /api/analyze dalam src/api/analyze.py.",
        },
        "Itulah sebab praktikal provider menjadi parameter. `app.dependency_overrides` FastAPI kemudian boleh menggantikan mana-mana dependency itu sepanjang tempoh ujian, dan endpoint menjalankan kod sebenarnya terhadap fake:",
        {
          "caption": "Daripada tests/test_analysis.py. Settings(_env_file=None) memastikan .env sebenar pembangun tidak masuk ke dalam ujian.",
        },
        "`sign_in_as` meng-override `require_user` dengan cara yang sama, jadi ujian pipeline tidak perlu memalsukan token, manakala ujian pengesahan membuang override itu dan memastikan setiap laluan peribadi menolak permintaan tanpa nama.",
      ],
    },
    {
      "heading": "Fake yang merekod apa yang diminta daripadanya",
      "body": [
        "`FakeLLMProvider` melaksanakan antara muka yang sama dengan provider sebenar. Ia memulangkan instance yang sah bagi model Pydantic yang diminta, merekod model mana yang diminta, dan boleh diarahkan untuk melontar sebarang ralat. Ini membolehkan kita mengesahkan tingkah laku, bukan sekadar output: bahawa tepat tiga panggilan berstruktur dibuat mengikut urutan, bahawa kertas yang panjang mencetuskan panggilan chunk-digest, bahawa ralat had kadar menjadi 429 dengan header yang betul, dan bahawa kegagalan validasi menjadi 502 tanpa apa-apa di-cache.",
        "Input juga dijana. Daripada meng-commit kertas sebenar atau menambah pustaka penulisan PDF sebagai dependency, satu modul ujian kecil menghasilkan bait PDF yang minimum tetapi sah: PDF teks, PDF dengan lapisan teks kosong untuk mewakili imbasan, dan PDF panjang berbilang halaman untuk laluan chunking. Ia ialah fixture sintetik, tidak pernah dipersembahkan sebagai data penyelidikan.",
        "Lapisan pangkalan data menerima layanan yang sama pada sempadannya sendiri: ujian endpoint dijalankan terhadap repositori dalam memori yang memenuhi antara muka storan, dan pelaksanaan PostgREST diuji dengan `httpx.MockTransport`, seperti yang diterangkan dalam [Memanggil PostgREST Supabase Terus Daripada FastAPI](/blog/calling-postgrest-from-python-what-mocks-miss).",
      ],
    },
    {
      "heading": "Ke mana ujian itu pergi, dengan sengaja",
      "body": [
        {
          "head": [
            "Modul",
            "Ujian",
            "Melindungi",
          ],
          "rows": [
            [
              "Pengesahan",
              "61",
              "Pengesahan token, tamat tempoh, kelayakan yang salah",
            ],
            [
              "Provider LLM",
              "49",
              "Tingkah laku provider, terjemahan ralat, validasi",
            ],
            [
              "Repositori",
              "48",
              "Setiap laluan akses pangkalan data",
            ],
            [
              "Had kadar",
              "42",
              "Pengecaman had kadar dan disiplin cuba semula",
            ],
            [
              "Penghala provider",
              "36",
              "Penghalaan utama dan fallback, senarai putih ralat boleh cuba semula",
            ],
          ],
          "caption": "Lima modul ujian backend yang terbesar.",
        },
        "Taburannya tidak sekata, dan memang tidak dimaksudkan begitu. Pengesahan ialah modul terbesar atas pertimbangan bahawa kegagalan senyap di situ paling merugikan. Suite ini berkembang daripada 9 ujian pada commit pertama, dan bilangannya direkodkan dalam setiap mesej commit, yang memudahkan untuk melihat bila sesuatu perubahan tiba tanpa ujian.",
      ],
    },
    {
      "heading": "Ujian langsung, hanya jika dipilih",
      "body": [
        "Fake tidak dapat memberitahu anda sama ada kunci API yang dikonfigurasi sah atau sama ada nama model masih wujud. Lima ujian provider langsung meliputi perkara itu, dan ia dilangkau melainkan `RESEARCHFORGE_LIVE_PROVIDER_TEST=1` ditetapkan dan kunci yang berkaitan wujud, jadi ia tidak boleh berjalan secara tidak sengaja dalam CI. Setiap satu ialah satu pusingan kecil melalui laluan output berstruktur, iaitu tempat model paling kerap gagal walaupun panggilan biasa berfungsi. Bahagian output berstruktur ada dalam [Satu Skema Pydantic, Dua Vendor LLM](/blog/one-pydantic-schema-two-llm-vendors-structured-output).",
      ],
    },
    {
      "heading": "Di mana fake berhenti berkata benar",
      "body": [
        "Kecacatan ResearchForge yang paling penting lulus setiap satu ujian ini. Ujian pemilikan memodelkan Row Level Security dengan stub, dan backend sebenar menyambung dengan kunci yang memintasnya, jadi stub itu bersetuju dengan satu kepercayaan yang salah. Ia ditemui dengan log masuk sebagai akaun sebenar kedua, dan ceritanya ada dalam [Setiap Polisi Betul, dan Setiap Polisi Tidak Berkesan](/blog/every-policy-was-correct-and-every-policy-was-inert).",
        "Jadi suite ini ialah satu daripada tiga peringkat, diasingkan kerana setiap satu boleh lulus sementara yang lain gagal: ujian unit terhadap fake, skrip langsung yang menjalankan senario sebagai dua akaun sebenar terhadap sistem yang di-deploy, dan satu set kecil panggilan provider pilihan. Ujian luar talian menjadikan kod murah untuk diubah. Ia tidak menjadikan sesuatu jaminan benar apabila jaminan itu terletak dalam sistem yang digantikan oleh ujian.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
