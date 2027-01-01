// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "ResearchForge: Pembantu AI untuk Kertas Penyelidikan",
  "fullName": "ResearchForge: pembantu AI untuk kertas penyelidikan",
  "tagline": "Pembantu penyelidikan AI yang dibina untuk memberitahu apabila kertas itu tidak menyokong jawapannya.",
  "summary": "Pembantu AI universiti untuk kertas penyelidikan, beroperasi secara langsung di domainnya sendiri. Muat naik kertas dan dapatkan ringkasan, analisis jurang yang membawa buktinya sendiri, serta kajian literatur; sistem menolak daripada mereka-reka apabila kertas tidak menyokong sesuatu bahagian. Dibina dari awal hingga akhir: dokumen perancangan hingga seni bina, Next.js dan FastAPI, PostgreSQL Row Level Security, 538 ujian, deployment dan penyelenggaraan.",
  "hrOverview": {
    "valueProposition": "Pembantu penyelidikan AI full-stack yang direka dengan pengesahan skema supaya menolak pertanyaan yang tidak disokong dan bukannya berhalusinasi.",
    "role": "Pembangun Tunggal",
    "roleScope": "Perancangan Hujung ke Hujung, Seni Bina Dwi-Perkhidmatan, Saluran AI & Ujian Automatik",
    "context": "Universiti Cyberjaya (BIT4543 AI) — aplikasi langsung yang di-deploy pada domain tersuai",
    "highlights": [
      "Mereka bentuk sistem dwi-perkhidmatan di Vercel: backend Python FastAPI digandingkan dengan frontend Next.js di sebalik satu origin",
      "Menguatkuasakan groundedness 4 lapisan: laluan penolakan model yang eksplisit, pengesahan skema yang ketat, dan pembuangan serta-merta output yang tidak sah",
      "Mereka bentuk abstraksi penyedia dengan failover automatik: Groq (qwen3.6-27b) sebagai utama dengan Anthropic (claude-opus-5) sebagai sandaran",
      "Melaksanakan pengasingan data di peringkat pangkalan data melalui PostgreSQL Row Level Security (RLS) yang memastikan sempadan ketat bagi setiap pengguna",
      "Membina 538 ujian automatik (522 backend dengan pytest, 16 frontend dengan Vitest) yang berjalan secara luar talian tanpa menggunakan API",
    ],
    "technologies": [
      "Python 3.14",
      "FastAPI",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase Auth & RLS",
      "Groq",
      "Anthropic",
      "pytest",
    ],
  },
  "role": "Pembangun Tunggal",
  "roleScope": "Perancangan Hujung ke Hujung, Seni Bina Dwi-Perkhidmatan, Saluran AI & Ujian Automatik",
  "period": "2026",
  "affiliation": "Universiti Cyberjaya, BIT4543 Kecerdasan Buatan",
  "image": {
    "alt": "Logo ResearchForge",
  },
  "previewFigure": {
    "alt": "Analisis ResearchForge bagi kertas demonstrasi rekaan di laman langsung: nama fail, bilangan halaman dan aksara, lencana asal-usul yang berbunyi Claude, Fallback used dan claude-opus-5, serta tab Summary, Research Gaps, Literature Review dan Paper Information di atas teks ringkasan.",
    "caption": "Analisis sebenar pada deployment langsung, dijalankan pada kertas demo yang jelas rekaan. Lencana merekodkan penyedia mana yang sebenarnya menulisnya dan bahawa sandaran telah digunakan.",
  },
  "home": {
    "line": "Pembantu kertas penyelidikan AI universiti, live di domainnya sendiri, yang menolak dan bukannya mereka-reka apabila kertas tidak menyokong jawapan.",
    "points": [
      "Dibina dari hujung ke hujung: Next.js, FastAPI dan PostgreSQL dengan Row Level Security",
      "Ringkasan, analisis jurang berpandukan bukti dan kajian literatur bagi setiap kertas",
      "538 ujian automatik, tiada satu pun memanggil API berbayar",
    ],
  },
  "facts": [
    {
      "label": "ujian automatik, tiada satu pun memanggil API berbayar",
      "value": "538",
    },
    {
      "label": "laluan model yang disahkan skema bagi setiap kertas",
      "value": "3",
    },
    {
      "label": "median analisis baharu, penilaian 5 kertas",
      "value": "98.8 s",
    },
  ],
  "shareImage": {
    "alt": "Halaman utama ResearchForge: Understand research faster with AI, dengan pratonton panel ringkasan, jurang penyelidikan dan kajian literatur.",
  },
  "tech": [
    "Python 3.14",
    "FastAPI",
    "Pydantic",
    "Next.js 16 (App Router)",
    "React 19",
    "TypeScript",
    "Supabase / PostgreSQL",
    "Groq",
    "Anthropic",
    "pytest",
  ],
  "techGroups": [
    {
      "label": "Backend",
      "items": [
        "Python 3.14",
        "FastAPI",
        "Pydantic",
        "pydantic-settings",
        "uvicorn",
      ],
    },
    {
      "label": "Frontend",
      "items": [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript (strict)",
        "CSS biasa",
      ],
    },
    {
      "label": "AI",
      "items": [
        "Groq (qwen3.6-27b, utama)",
        "Anthropic (claude-opus-5, sandaran)",
        "Output berstruktur yang dikekang skema",
        "Sandaran penyedia automatik",
      ],
    },
    {
      "label": "Data & pengesahan",
      "items": [
        "Supabase Postgres",
        "Supabase Auth",
        "Row Level Security",
        "Migrasi SQL",
        "Cache analisis berasaskan hash kandungan",
      ],
    },
    {
      "label": "Dokumen",
      "items": [
        "pypdf",
        "Chunking bersyarat",
        "Semakan tandatangan dan penyulitan",
      ],
    },
    {
      "label": "Kualiti & platform",
      "items": [
        "pytest",
        "Vitest",
        "ruff",
        "Vercel (berbilang perkhidmatan, satu origin)",
      ],
    },
  ],
  "highlights": [
    "Dikendalikan dari awal hingga akhir: pelan projek, pencapaian, risiko dan keputusan bernombor di-commit sebelum ciri pertama, hingga sistem yang di-deploy dan masih diselenggara",
    "Kecacatan pengasingan data yang lulus setiap ujian automatik: backend memegang kunci berkeistimewaan yang memintas Row Level Security, jadi setiap polisi wujud dan setiap polisi tidak berkesan",
    "Setiap dakwaan mesti berasaskan kertas yang dimuat naik, dikuatkuasakan dalam prompt, skema respons dan antara muka",
    "Dua penyedia di sebalik satu antara muka: Groq qwen3.6-27b sebagai utama yang dikonfigurasi, Anthropic claude-opus-5 sebagai sandaran automatik",
    "Sandaran hanya dicetuskan untuk had kadar dan kegagalan sementara penyedia, tidak sekali-kali untuk PDF yang rosak atau ralat pengesahan yang akan gagal dengan cara yang sama pada mana-mana vendor",
    "Setiap analisis merekodkan penyedia dan model yang sebenarnya menghasilkannya, sama ada sandaran digunakan, dan berapa lama ia mengambil masa",
    "Pengasingan per pengguna dipindahkan keluar daripada kod aplikasi ke dalam Postgres Row Level Security, selepas semakan di peringkat aplikasi terbukti tidak mencukupi dalam production",
    "538 ujian lulus, 522 backend dan 16 frontend, tiada satu pun memanggil antara muka berbayar",
    "Peringkat model dipilih untuk muat dalam had fungsi 300 saat, bukan berdasarkan jadual penanda aras",
    "Apa yang tidak dapat dilakukannya diterbitkan di laman, bukan tersorok dalam README",
  ],
  "workflow": [
    "Log masuk",
    "Muat naik PDF",
    "Sahkan dan ekstrak",
    "Analisis",
    "Baca dan simpan hasilnya",
  ],
  "sections": [
    {
      "heading": "Gambaran Keseluruhan",
      "body": [
        "ResearchForge membaca PDF akademik dan menghasilkan tiga perkara: ringkasan berstruktur yang merangkumi masalah penyelidikan, metodologi, dapatan utama dan kesimpulan; analisis jurang penyelidikan di mana setiap jurang dipaparkan bersama ayat dalam kertas yang menyokong ia dianggap sebagai jurang; dan kajian literatur tentang kerja terdahulu yang dibincangkan oleh kertas itu sendiri.",
        "Ia di-deploy pada subdomainnya sendiri sebagai satu projek Vercel yang menjalankan dua perkhidmatan di sebalik satu origin, dengan log masuk e-mel dan Google serta perpustakaan penyelidikan yang peribadi bagi setiap akaun.",
      ],
      "note": "Setiap tangkapan skrin di halaman ini diambil daripada deployment langsung pada 25 September 2026, menggunakan dua kertas demonstrasi pendek yang ditulis khusus untuk tujuan itu dan dilabel sebagai rekaan pada baris pertamanya. Analisis yang ditunjukkan ialah output sebenar model bagi kertas tersebut. Nama akaun di pengepala dikaburkan.",
      "figures": [
        {
          "alt": "Halaman utama awam ResearchForge. Tajuknya berbunyi Understand research faster with AI, dengan butang Get Started dan See How It Works, tiga janji (peribadi untuk akaun anda, berasaskan kertas anda, memberitahu apabila tidak dapat memastikan) dan panel ilustrasi ringkasan, jurang penyelidikan dan kajian literatur.",
          "caption": "Halaman utama awam di researchforge.rukon.dev. Semua selepasnya memerlukan akaun.",
        },
      ],
    },
    {
      "heading": "Masalah",
      "body": [
        "Mod kegagalan alat AI peringkasan bukanlah ia tidak menghasilkan apa-apa. Ia menghasilkan sesuatu yang munasabah bagi bahagian yang tidak pernah diliputi oleh sumber: metodologi rekaan untuk kertas pendirian, jurang yang dinyatakan dengan yakin tanpa apa-apa di sebaliknya.",
        "Bagi alat yang bertujuan membantu penyelidikan, kegagalan itu lebih teruk daripada tiada jawapan langsung, kerana ia tidak dapat dibezakan daripada jawapan yang betul melainkan pembaca sudah mengenali kertas tersebut.",
      ],
    },
    {
      "heading": "Konteks",
      "body": [
        "ResearchForge dibangunkan sebagai sebahagian daripada BIT4543 Kecerdasan Buatan di Universiti Cyberjaya. Ia projek universiti, tetapi tidak dibina sebagai prototaip bilik darjah: ia di-deploy pada subdomainnya sendiri, mempunyai akaun dan data pengguna yang disimpan, dan keputusan yang dilaporkan datang daripada menjalankan sistem yang di-deploy, bukan daripada anggaran.",
        "Ia bermula sebagai alat stateless tanpa akaun, yang memastikan versi pertama mudah dipertahankan selagi tiada apa-apa yang disimpan untuk dilindungi. Menambah perpustakaan bermakna keadaan itu tidak lagi benar, jadi pengesahan, pemilikan per pengguna dan kawalan akses di peringkat pangkalan data dimasukkan serentak dan bukannya ditambah kemudian di sekitar ciri yang sudah pun dilancarkan.",
      ],
    },
    {
      "heading": "Kerja Saya",
      "body": [
        "Saya membawa projek ini daripada repositori kosong kepada sistem yang di-deploy dan masih diselenggara, dan urutannya penting: commit pertama ialah struktur projek, peraturan kerja, pelan projek dengan pencapaian, risiko dan keputusan bernombor, kontrak persekitaran dan rangka dokumentasi. Ciri-ciri datang selepas itu, bukan sebelumnya.",
        "Perancangan dan spesifikasi. Pencapaian dijejaki dan ditutup dalam repositori (M1 selesai, risiko R1 diselesaikan), dan pilihan teknikal direkodkan sebagai keputusan bernombor dan bukannya dibuat secara senyap, termasuk satu yang dikunci, disemak semula dan dikunci semula apabila pilihan yang lebih baik ditemui. Keperluan diterbitkan daripada objektif dan diperhalusi semasa pembangunan apabila kecacatan mendedahkan jangkaan yang tidak pernah ditulis oleh sesiapa.",
        "Seni bina dan reka bentuk. Dua perkhidmatan dalam satu projek Vercel di sebalik satu origin, antara muka penyedia yang menjauhkan SDK vendor daripada kod analisis, repositori yang bebas daripada storan, skema pangkalan data dan migrasinya, serta keputusan untuk menguatkuasakan pemilikan dalam PostgreSQL dan bukannya dalam kod aplikasi.",
        "Pelaksanaan, kedua-dua belah. Backend Python dan FastAPI, endpoint API dan semantik ralatnya, pengambilan PDF dan penormalan teks, saluran analisis tiga laluan, pengendalian prompt dan output berstruktur, pengesahan skema, cache hash kandungan, pengesahan dan konfigurasi pemilik. Di bahagian frontend, aplikasi Next.js: halaman utama, aliran log masuk dan akaun, ruang kerja analisis, perpustakaan penyelidikan, butiran kertas dan kajian merentas kertas, tema, dan susun atur responsif.",
        "Kemudian bahagian yang hanya wujud apabila sesuatu itu benar-benar nyata: konfigurasi production dan pengurusan persekitaran, deployment, menyahpepijat kegagalan langsung, refactoring, suite ujian, dan penyelenggaraan selepas sistem sudah pun berfungsi.",
      ],
    },
    {
      "heading": "Cara ia berfungsi",
      "body": [
        "Pengguna yang telah log masuk meletakkan PDF di papan pemuka. Pelayar menyemak jenis, kekosongan dan saiz, kemudian menghantarnya ke POST /api/analyze. Backend mengesahkannya sekali lagi, mengekstrak dan membersihkan teks, menyemak sama ada teks yang sama tepat itu pernah dianalisis, dan jika tidak, membuat tiga panggilan model berstruktur: ringkasan, jurang penyelidikan, kajian literatur. Hasilnya kembali sebagai satu respons JSON yang disahkan dan dipaparkan dalam tab.",
        "Tiada apa-apa disimpan sehingga pengguna memilih Save to library. Kertas yang disimpan kemudian boleh dipilih bersama dalam Workspace untuk menghasilkan satu kajian literatur merentas beberapa kertas. Langkah kedua itu membaca analisis yang disimpan dan bukannya membaca semula PDF.",
        "Analisis baharu mengambil masa satu hingga tiga minit; antara muka menyatakannya dan menyenaraikan langkah yang dilakukan oleh permintaan, tanpa berpura-pura mengetahui langkah mana yang sedang berjalan, kerana backend tidak melaporkan kemajuan.",
      ],
      "figures": [
        {
          "alt": "Rajah aliran kerja. Baris pertama: log masuk, muat naik PDF, analisis, baca hasil, simpan ke perpustakaan. Di bawah Analisis, tiga kemungkinan: muat naik ditolak (422 atau 413), teks yang sama pernah dilihat (cache hit, tiada panggilan model) dan masalah penyedia (429, 502, 503). Baris kedua: My Papers, pilih dua atau lebih, kajian merentas kertas, baca dan salin. Kotak tetapan khas pemilik memilih penyedia AI utama.",
          "caption": "Aliran kerja pengguna yang disahkan, dijejak daripada laluan Next.js dan panggilan API. Carian dalam kertas, nota, eksport petikan dan kolaborasi tiada dalam produk.",
        },
        {
          "alt": "Papan pemuka semasa kertas sedang dianalisis: bar kemajuan Analysing paper dengan masa berlalu, nota bahawa analisis biasanya mengambil masa satu hingga tiga minit dan bahawa backend tidak melaporkan langkah mana yang sedang berjalan, serta senarai lima langkah daripada memuat naik hingga menyediakan kajian literatur.",
          "caption": "Analisis sedang berjalan. Langkah-langkah disenaraikan tetapi tiada yang ditanda selesai, kerana backend tidak melaporkan langkah mana yang sedang berjalan.",
        },
      ],
    },
    {
      "heading": "Pendekatan Kejuruteraan",
      "body": [
        "Prinsip asasnya ialah setiap dakwaan mesti berasaskan kertas yang dimuat naik, dan ia dikuatkuasakan dalam empat lapisan dan bukannya diminta sekali dalam prompt. Prompt mewajibkannya, dan prompt disimpan dalam fail yang dikawal versi dan bukannya bertaburan dalam kod. Skema respons membawa medan bukti-tidak-mencukupi yang eksplisit, memberi model cara untuk menolak yang semudah mematuhi. Setiap balasan disahkan terhadap skema itu apabila dikembalikan. Dan output yang gagal pengesahan dibuang dan bukannya dibaiki, iaitu peraturan yang menjadikan tiga lapisan lain bermakna: analisis separa sah yang ditampal oleh sistem ialah analisis rekaan.",
        "Output berstruktur ialah mekanismenya, bukan kemudahan. Setiap model respons ditukar kepada JSON Schema dan diserahkan kepada model sebagai format output yang diwajibkan, dengan sifat tambahan dilarang. Setiap balasan disahkan apabila dikembalikan, dan jawapan yang terpotong atau cacat ditolak terus dan bukannya dipaparkan sebahagian.",
        "Tiga analisis dijalankan sebagai tiga panggilan model berasingan. Ia tugas berbeza dengan peraturan bukti berbeza, jadi memisahkannya bermakna kegagalan pada satu tidak merosakkan yang lain, dan setiap satu boleh diperbaiki secara bersendirian. Ia dijalankan secara berurutan dengan sengaja: menjalankannya secara selari akan menggandakan beban puncak had kadar demi kelebihan latensi yang tidak penting bagi satu muat naik.",
      ],
      "figures": [
        {
          "alt": "Tab Research Gaps bagi kertas yang disimpan. Limitasi yang dinyatakan oleh pengarang disenaraikan, diikuti jurang yang dikenal pasti 1: tiada rawakan peringkat individu atau analisis yang diselaraskan untuk pengelompokan. Di bawahnya, mengapa ia penting, dan blok bukti yang memetik ayat kertas itu sendiri tentang penugasan bahagian tutorial.",
          "caption": "Setiap jurang membawa ayat kertas itu sendiri sebagai bukti. Bukti ialah medan wajib dalam skema respons, jadi jurang yang dikembalikan tanpanya gagal pengesahan.",
        },
        {
          "alt": "Tab Literature Review. Notis skop berwarna biru menyatakan kajian ini hanya meliputi kerja terdahulu yang dibincangkan dalam kertas yang dimuat naik, yang dikenal pasti sebagai kertas demonstrasi rekaan, dan bahawa karya yang dipetik tidak dirujuk. Di bawahnya terdapat tema utama dan dapatan berkaitan yang diatribusikan kepada pengarang yang dipetik oleh kertas itu.",
          "caption": "Kajian satu kertas menyatakan skopnya sendiri: hanya kerja terdahulu yang dibincangkan oleh kertas ini, dengan karya yang dipetik tidak dirujuk. Model juga perasan, tanpa diminta, bahawa kertas itu mengisytiharkan dirinya rekaan.",
        },
      ],
    },
    {
      "heading": "Seni Bina",
      "body": [
        "Satu projek Vercel menjalankan dua perkhidmatan. Frontend Next.js melayan semua kecuali API, dan backend FastAPI melayan /health dan /api/*, dengan routing diisytiharkan dalam konfigurasi projek. Oleh sebab kedua-duanya berkongsi satu origin, frontend memanggil API dengan laluan relatif, dan itulah yang membolehkan domain tersuai, domain .vercel.app dan setiap URL pratonton berfungsi daripada build yang sama.",
        "Penjanaan diletakkan di sebalik antara muka penyedia. Perkhidmatan analisis bergantung pada antara muka itu dan tidak sekali-kali pada SDK vendor, SDK setiap vendor hanya diimport di dalam modul penyedianya sendiri, dan penyedia konkrit dibina oleh factory dengan import tempatan supaya menambah satu penyedia tidak memaksa setiap pemanggil mengimport setiap SDK. Versi terdahulu menggunakan Google Gemini; ia kini hanya penyedia sejarah dan tidak menghasilkan sebarang analisis semasa.",
        "Ralat vendor dibalut dalam jenis exception milik projek, dengan kunci API yang tiada diasingkan daripada yang lain kerana ia masalah deployment dan bukan kesalahan pengguna, dan dipetakan ke kod status yang berbeza. Kod status dipilih supaya frontend boleh membezakan kes-kes tanpa menghuraikan teks mesej: terlalu besar, PDF tidak boleh digunakan, balasan model tidak boleh digunakan, tiada kelayakan dikonfigurasi. Tiada keadaan yang dijangka mengembalikan 500.",
      ],
      "figures": [
        {
          "alt": "Rajah seni bina sistem. Pelayar mencapai satu projek Vercel di researchforge.rukon.dev, di mana vercel.json menghalakan /api dan /health ke backend FastAPI dan selebihnya ke frontend Next.js 16. Backend memanggil Supabase Auth untuk mengesahkan token, Supabase Postgres dengan token pengguna sendiri supaya Row Level Security terpakai, serta API Anthropic dan Groq. Kotak bergaris putus menandakan Jina embeddings dan pengambilan pgvector sebagai perancah yang dirancang tetapi tidak dipanggil oleh apa-apa, dan Google Gemini sebagai telah dihentikan.",
          "caption": "Seni bina sistem. Kotak padu berjalan dalam production; kotak bergaris putus ialah perancah yang tidak dipanggil oleh apa-apa; Gemini telah dihentikan dan disimpan hanya untuk baris sejarah.",
        },
        {
          "alt": "Rajah aliran data bagi satu analisis: bait PDF, pengesahan, pengekstrakan dan pembersihan dengan pypdf, hash kandungan SHA-256 yang disemak terhadap cache analisis, keputusan 400,000 aksara antara konteks keseluruhan dokumen dan ringkasan map-reduce, tiga panggilan model berstruktur melalui penyedia yang dihalakan ke Anthropic atau Groq, pengesahan Pydantic, dan respons kepada pelayar. Cache hanya ditulis apabila berjaya, dan perpustakaan hanya ditulis apabila pengguna menyimpan.",
          "caption": "Satu analisis, dari awal hingga akhir. Tiada langkah pengambilan (retrieval): seluruh kertas ialah konteksnya. PDF itu sendiri tidak pernah disimpan.",
        },
      ],
    },
    {
      "heading": "Penyedia dan sandaran",
      "body": [
        "Pemilik memilih penyedia mana antara dua yang menjadi utama, dan yang satu lagi secara automatik menjadi sandaran. Groq yang menjalankan qwen3.6-27b ialah utama yang dikonfigurasi dan Anthropic claude-opus-5 ialah sandaran, seperti yang ditunjukkan oleh tetapan pemilik langsung pada 25 September 2026. Tiada pemilih model per pengguna: pilihan itu bersifat operasi, dibuat sekali, dan antara muka tidak berpura-pura sebaliknya.",
        "Ketersediaan dikuatkuasakan semasa router dibina dan bukannya disemak semasa panggilan, jadi penyedia yang telah dimatikan tidak pernah dibina dan tiada laluan kod yang boleh mencapainya.",
        "Sandaran sengaja dihadkan. Ia dicetuskan sekali bagi setiap analisis, dan hanya untuk had kadar atau kegagalan sementara penyedia, disemak terhadap senarai putih supaya jenis ralat baharu tidak menjadi boleh dicuba semula secara lalai. Ia tidak dicetuskan untuk PDF yang cacat, kegagalan pengesahan skema atau kunci yang tiada, kerana semua itu gagal dengan cara yang sama pada mana-mana vendor dan mencubanya semula hanya menghabiskan kuota vendor kedua untuk menghasilkan ralat yang sama dengan lebih perlahan.",
        "Satu pertukaran bagi setiap analisis, bukan bagi setiap panggilan. Satu analisis membuat sekurang-kurangnya tiga panggilan, dan membenarkan setiap satu beralih secara bebas akan membolehkan bahagian berbeza ditulis oleh model berbeza, yang menjadikan identiti model yang direkodkan tidak bermakna.",
        "Setiap analisis yang disimpan merekodkan penyedia dan model yang sebenarnya menghasilkannya, sama ada sandaran digunakan, dan berapa lama panggilan itu mengambil masa. Tanpa itu, hasil yang kualitinya kelihatan janggal tiada penjelasan, dan soalan 'model mana yang menulis ini' tidak dapat dijawab seminggu kemudian.",
        "Tangkapan skrin di bawah menunjukkan perkara itu berfungsi, bukan sekadar didakwa. Kedua-dua kertas demonstrasi dianalisis dengan Groq sebagai utama, dan kedua-dua rekod menyatakan Claude menghasilkannya dengan sandaran digunakan. Itulah tingkah laku yang diramalkan oleh penilaian, kerana peringkat percuma penyedia utama lebih kecil daripada satu panggilan bagi keseluruhan kertas.",
      ],
      "figures": [
        {
          "alt": "Carta alir routing penyedia. Router dibina bagi setiap permintaan daripada penyedia utama pemilik dan penyedia yang didayakan, kemudian memanggil penyedia utama. Jika berjaya, penyedia utama direkodkan. Jika ralat, senarai putih menentukan sama ada ia boleh dicuba semula: had kadar dan ralat sementara boleh, ralat kelayakan dan respons tidak boleh. Ralat yang boleh dicuba semula beralih ke sandaran, yang kekal untuk baki analisis. Jika sandaran juga gagal, satu ralat menamakan kedua-dua vendor dan tiada percubaan ketiga.",
          "caption": "Routing dan sandaran, seperti yang dilaksanakan dalam src/rag/llm/router.py.",
        },
        {
          "alt": "Kad analisis terkini di papan pemuka bagi kertas demonstrasi kedua, dengan lencana yang berbunyi Claude, Fallback used dan claude-opus-5, butang Save to library, dan tab ringkasan dibuka.",
          "caption": "Asal-usul pada hasil sebenar: Groq ialah utama, Claude yang menulisnya, dan rekod menyatakannya.",
        },
        {
          "alt": "Panel konfigurasi AI khas pemilik dalam Settings. Model AI utama ditetapkan kepada Groq Qwen 3.6 27B, sandaran menunjukkan Claude (automatik), dan senarai ketersediaan menunjukkan Claude claude-opus-5 dan Groq qwen/qwen3.6-27b kedua-duanya didayakan, dengan Groq ditanda Primary.",
          "caption": "Kawalan khas pemilik. Memilih penyedia utama menjadikan penyedia lain sebagai sandaran; mematikan satu penyedia membuangnya sepenuhnya daripada routing. Kunci API tidak pernah disimpan atau dipaparkan di sini.",
        },
      ],
    },
    {
      "heading": "Akaun dan pemilikan data",
      "body": [
        "Pengesahan menggunakan Supabase Auth: e-mel dan kata laluan dengan aliran daftar, log masuk, lupa kata laluan dan set semula, serta log masuk Google yang diselesaikan di laluan callback khusus. Kata laluan tidak pernah sampai ke pangkalan data ResearchForge.",
        "Setiap kertas, analisis dan kajian dimiliki oleh tepat satu akaun. Semakan pemilikan di peringkat aplikasi sahaja terbukti tidak mencukupi untuk pengasingan yang boleh dipercayai dalam production, jadi jaminan itu dipindahkan ke dalam pangkalan data: PostgreSQL Row Level Security menguatkuasakan akses per pengguna di lapisan data.",
        "Mekanismenya ialah kelayakan yang digunakan oleh backend untuk mencapai pangkalan data. Permintaan dibuat sebagai pengguna yang telah log masuk, jadi PostgreSQL menentukan identiti yang disahkan dan menerapkan setiap polisi secara automatik. Penapis pemilikan yang terlupa kemudiannya tidak mengembalikan apa-apa dan bukannya semua, iaitu bertentangan dengan cara kesilapan itu biasanya gagal. Lajur pemilikan secara lalai menggunakan identiti yang disahkan, jadi baris tidak boleh dimasukkan tanpa pemilik walaupun kod aplikasi meninggalkannya.",
        "Rekod yang dicipta sebelum pengesahan wujud kekal tanpa pemilik. Ia sengaja tidak dipadam dan tidak diberikan kepada pemilik yang tidak dapat dipastikan, dan ia tidak boleh dicapai kerana pemilik null tidak pernah sepadan dengan identiti yang disahkan.",
        "Memuat naik semula kertas yang telah dianalisis menggunakan semula analisis yang disimpan dan bukannya membayar untuknya sekali lagi. Identiti ialah hash kandungan teks yang diekstrak, bukan nama fail, jadi kertas yang sama disimpan dengan nama berbeza masih sepadan.",
      ],
      "figures": [
        {
          "alt": "Rajah hubungan pangkalan data. Supabase auth.users memiliki papers, analyses dan literature_reviews, setiap satu dengan user_id yang secara lalai bernilai auth.uid() dan polisi Row Level Security. Analyses merujuk papers dengan cascade delete; literature_review_papers memautkan kajian kepada kertas dan menyekat pemadaman kertas yang telah dikaji. Jadual analysis_cache dikunci oleh hash kandungan dan versi analisis. system_settings dan app_owners menyimpan konfigurasi AI pemilik. Jadual chunks bergaris putus dengan lajur pgvector 1024 dimensi ditanda sebagai dirancang: tiada apa-apa yang menulis atau membacanya.",
          "caption": "Skema yang dibina oleh enam migrasi tambahan. Setiap jadual mempunyai RLS didayakan; jadual chunks ialah perancah untuk pengambilan yang tidak pernah dibina.",
        },
      ],
    },
    {
      "heading": "Perpustakaan dan kajian merentas kertas",
      "body": [
        "Kertas yang disimpan mengekalkan analisisnya, dan perpustakaan boleh dicari mengikut tajuk atau nama fail, ditapis mengikut status dan diisih. Membuka satu kertas memaparkan empat tab yang sama seperti analisis baharu, serta fakta dokumen yang diukur dan bukannya dijana: halaman, aksara yang diekstrak, saiz fail, sama ada ia dianalisis secara keseluruhan, dan model yang direkodkan untuknya.",
        "Memilih dua atau lebih kertas yang disimpan dalam Workspace membina satu kajian literatur merentas kertas tersebut. Ia sengaja membaca ringkasan, dapatan, limitasi dan tema yang disimpan bagi setiap kertas dan bukannya mengekstrak semula PDF, yang memastikan prompt gabungan muat dalam tetingkap konteks dan mengelakkan membayar untuk bacaan yang sama dua kali. Pertukarannya dinyatakan dalam kod: kajian merentas kertas tidak dapat menimbulkan apa-apa yang terlepas oleh analisis asal.",
        "Setiap kertas dalam kajian mesti masih wujud dan mempunyai analisis yang disimpan, atau permintaan ditolak: 404 bagi kertas yang tiada atau milik orang lain, 422 yang menamakan mana-mana kertas tanpa analisis yang disimpan. Kajian yang secara senyap hanya meliputi empat daripada lima kertas yang dipilih pengguna lebih teruk daripada ralat, kerana antara muka masih akan menyatakan lima.",
      ],
      "note": "Kajian merentas kertas yang disimpan direkodkan dan dikira di papan pemuka, tetapi belum ada skrin yang menyenaraikan atau membukanya semula. Laluan API wujud; antara muka tidak memanggilnya.",
      "figures": [
        {
          "alt": "Research Workspace. Perpustakaan ditapis kepada dua kertas demonstrasi, kedua-duanya ditanda. Panel Selected papers menyenaraikannya mengikut urutan dengan butang buang dan butang Generate literature review.",
          "caption": "Memilih kertas untuk kajian merentas kertas. Panel enggan meneruskan dengan kurang daripada dua kertas.",
        },
        {
          "alt": "Kajian merentas kertas yang dijana bertajuk Review of 2 papers, 25 Sep 2026, berdasarkan 2 kertas yang dipilih. Ia menyenaraikan kertas yang dimasukkan, notis skop yang menyatakan kajian hanya meliputi dua kertas yang dibekalkan, kedua-duanya dilabel rekaan, dan tema utama yang mengatribusikan setiap perkara kepada kertas asalnya.",
          "caption": "Kajian merentas kertas menamakan kertas yang menjadi asasnya dan mengatribusikan setiap tema kepada kertas sumbernya.",
        },
        {
          "alt": "Tab Paper Details bagi kertas yang disimpan menunjukkan nama fail, 3 halaman, 7,393 aksara diekstrak, saiz fail 6 KB, dianalisis sebagai satu dokumen, model claude-opus-5, tarikh disimpan, dan kandungan dipotong: No.",
          "caption": "Fakta dokumen yang diukur, diasingkan daripada apa-apa yang dijana oleh model.",
        },
      ],
    },
    {
      "heading": "Antara Muka",
      "body": [
        "Frontend menggunakan Next.js 16 dengan React 19, TypeScript dalam mod strict dan CSS biasa dan bukannya pustaka komponen. Tema cerah dan gelap mengikut pilihan yang disimpan atau sistem pengendalian, navigasi runtuh menjadi menu pada skrin sempit, dan keadaan kosong serta ralat ditulis untuk menyatakan apa yang berlaku, contohnya membezakan perpustakaan kosong daripada perpustakaan yang tidak disambungkan.",
      ],
      "figures": [
        {
          "alt": "Paparan kertas yang disimpan dalam tema gelap, dengan tab Research Gaps dibuka menunjukkan tujuh limitasi yang dinyatakan oleh pengarang.",
          "caption": "Tema gelap. Limitasi yang dinyatakan oleh pengarang disenaraikan berasingan daripada jurang yang dikenal pasti oleh analisis.",
        },
        {
          "alt": "Dua tangkapan skrin mudah alih bersebelahan. Kiri: halaman utama dengan tajuk, butang Get Started dan See How It Works selebar penuh, dan tiga janji. Kanan: skrin log masuk dengan medan e-mel dan kata laluan, Sign In, Continue with Google, dan pautan untuk mencipta akaun.",
          "caption": "Halaman utama dan log masuk pada lebar mudah alih. Log masuk Google menggunakan aliran PKCE, jadi tiada token pernah muncul dalam URL.",
        },
      ],
    },
    {
      "heading": "Pengambilan dokumen",
      "body": [
        "Muat naik disahkan dua kali. Pelayar menyemak jenis, kekosongan dan saiz; backend menyemak semula bilangan bait sebenar dan mengesahkan fail itu benar-benar bermula dengan tandatangan PDF, jadi fail yang dinamakan semula tidak boleh lepas hanya berdasarkan jenis kandungannya.",
        "Fail yang disulitkan dicuba nyahsulit dengan kata laluan kosong, yang meliputi kes biasa sekatan cetakan, dan ditolak jika tidak berjaya dan bukannya diteka. Fail yang pengekstrakannya hampir tidak menghasilkan teks ialah imej imbasan tanpa lapisan teks; ia ditolak dengan penjelasan dan bukannya mengembalikan hasil kosong.",
        "Teks yang diekstrak dibersihkan secara konservatif: ligatur dinormalkan, perkataan disambung semula merentas pemisah baris bersempang, deretan ruang dipadatkan tetapi tidak sekali-kali merentas baris baharu, kerana struktur perenggan ialah isyarat sebenar tentang di mana bahagian bermula. Tiada apa-apa dalam pembersihan yang membuang kandungan.",
        "Chunking sengaja dibuat bersyarat. Kertas yang muat dihantar secara keseluruhan, kerana penaakulan merentas bahagian ialah perkara yang menjadi sandaran analisis jurang dan chunking akan memusnahkannya. Hanya dokumen yang benar-benar terlalu besar mengambil langkah map, dan sempadannya dipilih pada pemisah perenggan jika boleh, beralih kepada hujung ayat dan hanya selepas itu kepada offset tetap.",
      ],
    },
    {
      "heading": "Pengujian",
      "body": [
        "538 ujian lulus: 522 backend dengan pytest dan 16 frontend dengan Vitest, serta 5 ujian penyedia langsung yang dilangkau secara reka bentuk. Tiada ujian dalam suite yang memanggil antara muka berbayar. Setiap penyedia digantikan dengan palsu melalui mekanisme dependency-override FastAPI, iaitu sebab praktikal endpoint menerima penyedianya sebagai dependency dan bukannya membinanya sendiri.",
        "Taburannya disengajakan dan bukan sekata. Pengesahan ialah modul terbesar dengan 61 ujian, berdasarkan pertimbangan bahawa kegagalan senyap di situ paling mahal. Kemudian penyedia LLM dengan 49, setiap laluan akses pangkalan data dengan 48, pengecaman had kadar dan disiplin cubaan semula dengan 42, dan router penyedia dengan 36.",
        "Ujian automatik sahaja tidak mencukupi. Kecacatan pengasingan yang diterangkan di atas lulus setiap satu daripadanya sambil salah dalam production, kerana ujian pemilikan memodelkan Row Level Security dengan stub. Mengesahkannya memerlukan skrip langsung yang menjalankan senario sebagai dua orang berbeza terhadap sistem yang di-deploy. Itulah hujah untuk mengekalkan ujian unit, integrasi dan langsung sebagai peringkat berasingan: setiap satu boleh lulus sementara yang lain gagal.",
      ],
    },
    {
      "heading": "Keputusan Teknikal",
      "body": [
        "Peringkat model dipilih berdasarkan kekangan platform dan bukannya penanda aras. Fungsi Vercel mempunyai had 300 saat, dan tiga panggilan berurutan yang dikekang skema perlu selesai di dalamnya. Model penaakulan yang lebih mendalam hanya memerlukan satu pemboleh ubah persekitaran tanpa perubahan kod.",
        "pypdf dipilih berbanding alternatif yang lebih pantas atas sebab pelesenan. Pilihan terpantas membawa binari natif dan berlesen AGPL, yang tidak serasi dengan repositori MIT yang bertujuan dibaca secara awam. Hanya satu fungsi yang menyentuh pustaka itu, jadi menukarnya kemudian hanya perubahan satu fungsi.",
        "Lajur asal-usul merosot mengikut migrasi dan bukannya sekali gus: pangkalan data yang belum menjalankan migrasi kemudian hanya kehilangan medan yang ditambah oleh migrasi itu, dan bukannya keseluruhan penulisan gagal. Perubahan skema tidak sepatutnya boleh menjatuhkan ciri semasa ia sedang dilancarkan.",
      ],
    },
    {
      "heading": "Deployment",
      "body": [
        "Ini tidak berhenti di localhost. Satu projek Vercel menjalankan kedua-dua perkhidmatan di sebalik satu origin: frontend Next.js yang melayan semua kecuali API, dan backend FastAPI yang melayan /health dan /api/*, dengan routing diisytiharkan dalam konfigurasi projek dan had fungsi 300 saat yang mesti dipatuhi oleh analisis.",
        "Satu origin ialah keputusan yang membolehkan selebihnya berfungsi. Oleh sebab kedua-dua perkhidmatan menjawab pada origin yang sama, frontend memanggil API dengan laluan relatif, jadi domain tersuai, domain .vercel.app dan setiap URL pratonton semuanya berfungsi daripada satu build tanpa base URL per persekitaran yang boleh tersilap.",
        "Konfigurasi production ialah kerja tersendiri: pengurusan persekitaran dan rahsia merentas aplikasi, pangkalan data dan dua penyedia model, pengawal yang menolak kunci publishable dalam slot yang memerlukan kunci peribadi dan bukannya secara senyap memaparkan perpustakaan kosong, dan endpoint kesihatan yang melaporkan sama ada pengesahan dan perpustakaan benar-benar disambungkan dan bukan sekadar proses sedang berjalan.",
      ],
    },
    {
      "heading": "Penyahpepijatan production",
      "body": [
        "Kecacatan yang paling memberi pengajaran adalah dalam pengasingan data, dan ia memberi pengajaran tepat kerana tiada apa-apa yang mengesannya. Versi backend yang terdahulu menyambung ke pangkalan data dengan kunci berkeistimewaan, jenis yang direka untuk memintas Row Level Security. Setiap polisi wujud. Setiap polisi ditulis dengan betul. Setiap polisi tidak berkesan. Aplikasi berfungsi, setiap ciri berkelakuan betul, dan seluruh suite automatik lulus, kerana di peringkat unit tiada apa-apa yang salah.",
        "Ia ditemui dengan log masuk sebagai akaun sebenar kedua dan menyemak sama ada kertas akaun pertama boleh dilihat. Pembetulannya ialah menyambung sebagai pengguna yang telah log masuk supaya PostgreSQL sendiri menentukan identiti pemanggil. Itulah episod yang mengubah pengasingan daripada sesuatu yang perlu diingati oleh setiap pertanyaan kepada sesuatu yang dikuatkuasakan oleh pangkalan data.",
        "Rangkaian penghantaran kandungan menyembunyikan ralat sebenar. Domain tersuai dilayan melalui CDN yang menggantikan badan ralat origin dengan mesej generik pendek, jadi setiap analisis yang gagal kelihatan sama dan tidak membawa penjelasan. Mencapai origin aplikasi secara terus mengembalikan mesej penyedia yang sebenar, dan begitulah had token peringkat percuma di sebalik keseluruhan penilaian dikenal pasti. Tanpa langkah itu, dapatan utama akan kekal tidak kelihatan.",
        "Perubahan skema merosakkan setiap bacaan perpustakaan. Pertanyaan memilih lajur asal-usul dan cache yang baharu sebelum migrasi yang sepadan diterapkan, dan pangkalan data menolak keseluruhan permintaan dan bukan hanya lajur yang tiada, jadi semua bacaan gagal serentak. Pembetulannya mencuba semula dan merosot satu peringkat migrasi pada satu masa, mengembalikan lajur yang wujud dan bukannya gagal sepenuhnya.",
        "Had kadar muncul menyamar sebagai ralat pelayan generik. Pengendalian ditulis semula supaya neutral vendor: had kadar dikenali sebagai had kadar, maklumat cubaan semula diteruskan, kuota yang habis dibezakan daripada pendikitan sementara, dan cubaan semula tersembunyi di dalam pustaka klien dimatikan kerana ia menggandakan kos tanpa memberitahu pemanggil.",
        "Log keluar, log masuk dan routing origin yang sama masing-masing memerlukan pembetulan tersendiri: menetapkan aliran PKCE dan menerbitkan setiap redirect daripada origin yang sedang berjalan, memastikan log keluar berkuat kuasa dengan segera, dan memanggil backend dari origin yang sama supaya domain tersuai dan setiap URL pratonton berfungsi daripada satu build.",
      ],
    },
    {
      "heading": "Penyelenggaraan",
      "body": [
        "Kerja tidak berhenti pada versi pertama yang berfungsi. Selepas laluan analisis beroperasi, sistem menerima pengesahan dan perpustakaan peribadi, log masuk Google, penyedia kedua dengan ketersediaan yang dikawal pemilik, tetapan akaun, penggunaan semula analisis, dan rekod asal-usul, setiap satunya bermakna menyemak semula kod yang sudah berfungsi.",
        "Sebahagiannya ialah membetulkan keputusan terdahulu dan bukannya menambah kepadanya. Seni bina penyedia dibina semula apabila had kadar vendor asal terbukti tidak boleh digunakan, frontend dibina semula sebagai papan pemuka penyelidikan, dan lajur asal-usul diubah supaya merosot mengikut migrasi selepas kegagalan ketidakselarasan skema dan bukannya dibiarkan gagal sebagai satu unit.",
        "Satu kehalusan cache direkodkan dan bukannya dibetulkan secara senyap: oleh sebab cache dikunci oleh kandungan dan bukan oleh pengguna atau penyedia, hasil cache boleh dikembalikan di mana analisis baharu dijangka. Perkara itu menjejaskan pengukuran dua kali semasa penilaian. Kedua-duanya bukan kecacatan dalam cache, yang berkelakuan seperti yang direka; kedua-duanya ialah kecacatan dalam pengukuran, diselesaikan dengan mengosongkan baris berkaitan sebelum mengukur. Ia patut dinyatakan kerana pengoptimuman yang mengekalkan ketepatan tetapi secara senyap membatalkan eksperimen ialah risiko umum, bukan kes terpencil.",
      ],
    },
    {
      "heading": "Hasil",
      "body": [
        "Aplikasi yang berfungsi dan di-deploy dengan akaun, perpustakaan penyelidikan peribadi dan asal-usul yang direkodkan, yang melakukan apa yang dikatakannya dan menyatakan apa yang tidak dilakukannya. Laluan analisis dan perpustakaan lengkap dan dalam production; pengambilan merentas korpus yang disimpan hanya ditulis setakat pembinaan permintaan embedding, dan kedua-dua antara muka dan dokumentasi menyatakannya dan bukannya membayangkan sebaliknya.",
        "Diukur pada sistem yang di-deploy: analisis baharu bagi kertas penuh mengambil masa median 98.8 saat, antara 72.6 hingga 115.2 merentas korpus penilaian, kerana tiga laluan berasingan dibuat ke atas keseluruhan dokumen. Cache hit kembali dalam 2.7 hingga 3.2 saat.",
        "Penilaian juga menghasilkan keputusan negatif yang patut dinyatakan. Perbandingan yang dirancang antara dua penyedia tidak dapat disiapkan: tanpa sandaran, penyedia utama yang dikonfigurasi menolak setiap permintaan, kerana peringkat percumanya membenarkan 7,000 token input seminit dan setiap kertas korpus memerlukan lebih daripada itu dalam satu panggilan. Seni bina menyokong dua penyedia dan sandaran telah disahkan, tetapi sistem pada hakikatnya satu penyedia sehingga penyedia utama yang boleh menerima keseluruhan kertas dikonfigurasi.",
      ],
    },
  ],
  "status": [
    {
      "label": "Muat naik, pengesahan dan pengekstrakan PDF",
      "detail": "Langsung. Pengesahan berganda, semakan tandatangan, penolakan fail disulitkan dan fail imbasan.",
    },
    {
      "label": "Ringkasan, analisis jurang, kajian literatur",
      "detail": "Langsung. Tiga panggilan model yang dikekang skema, setiap satu disahkan apabila dikembalikan.",
    },
    {
      "label": "Akaun dan pengesahan",
      "detail": "Langsung. Supabase Auth dengan e-mel dan kata laluan, serta log masuk Google. Endpoint /health yang di-deploy melaporkan pengesahan didayakan.",
    },
    {
      "label": "Perpustakaan penyelidikan peribadi",
      "detail": "Langsung dan disokong pangkalan data. Kertas, analisis dan kajian dihadkan kepada satu akaun oleh Postgres Row Level Security.",
    },
    {
      "label": "Abstraksi penyedia dan sandaran automatik",
      "detail": "Groq qwen3.6-27b ialah utama yang dikonfigurasi dan Anthropic claude-opus-5 ialah sandaran. Ketersediaan dikuatkuasakan semasa router dibina, jadi penyedia yang dinyahdayakan tidak pernah dibina.",
    },
    {
      "label": "Asal-usul yang direkodkan",
      "detail": "Setiap analisis menyimpan penyedia dan model yang menghasilkannya, sama ada sandaran digunakan, dan masa yang diambil.",
    },
    {
      "label": "Penggunaan semula analisis",
      "detail": "Kertas yang telah dianalisis dipadankan melalui hash kandungan teks yang diekstrak dan analisis yang disimpan digunakan semula.",
    },
    {
      "label": "Chunking bersyarat untuk kertas panjang",
      "detail": "Keseluruhan dokumen secara lalai; map-reduce hanya melebihi ambang aksara yang dikonfigurasi.",
    },
    {
      "label": "Kajian literatur merentas kertas",
      "detail": "Langsung. Dibina daripada analisis yang disimpan bagi dua atau lebih kertas dalam satu panggilan model, dan disimpan dengan pautan kepada kertas yang diliputinya.",
    },
    {
      "label": "Membuka semula kajian merentas kertas yang disimpan",
      "detail": "Kajian disimpan dan laluan API menyenaraikannya, tetapi belum ada skrin yang membaca laluan itu, jadi kajian yang disimpan tidak boleh dibuka semula daripada antara muka.",
    },
    {
      "label": "Sembang soal jawab berasaskan bukti dan eksport",
      "detail": "Dirancang dalam pelan projek (F8, F10). Tidak dibina. Hasil boleh disalin bahagian demi bahagian; tiada eksport fail.",
    },
    {
      "label": "Penyedia embedding",
      "detail": "Antara muka penyedia dan pembinaan permintaan telah ditulis dan diuji unit secara luar talian. Panggilan HTTP sengaja tidak dilaksanakan, jadi tiada embedding pernah dihasilkan.",
    },
    {
      "label": "Pengambilan / carian vektor",
      "detail": "Tidak dilaksanakan. Laluan analisis tidak melakukan pengambilan: ia menghantar dokumen, bukan petikan yang diambil. Ini bukan sistem RAG.",
    },
  ],
  "limitations": [
    "Pada hakikatnya satu penyedia. Seni bina dua penyedia berfungsi dan sandaran telah diuji, tetapi peringkat percuma penyedia utama yang dikonfigurasi tidak boleh menerima kertas penuh, jadi lewahan sebenar belum dicapai hari ini.",
    "Berasaskan sumber tidak sama dengan tepat. Output dikekang kepada dokumen yang dibekalkan dan output yang tidak mematuhi dibuang, tetapi tiada apa-apa yang memastikan ringkasan itu betul. Kandungan yang dijana perlu disemak sebelum dipercayai atau dipetik.",
    "Tiada penanda aras berlabel, jadi tiada angka ketepatan dilaporkan. Penilaian sebaliknya mengukur penyiapan, tingkah laku sandaran, asal-usul, latensi dan pengelakan kos.",
    "Penilaian meliputi lima kertas berbahasa Inggeris daripada satu disiplin, dianalisis sekali bagi setiap konfigurasi dan dinilai oleh pasukan projek, bukan secara bebas.",
    "Sesi yang dibatalkan kekal sah sehingga kira-kira lima saat, pertukaran yang disengajakan berbanding menghubungi perkhidmatan pengesahan pada setiap permintaan.",
    "Tiada OCR, jadi kertas imbasan tanpa lapisan teks ditolak dan bukannya diproses.",
    "Kajian literatur hanya meliputi kerja terdahulu yang dibincangkan oleh satu kertas. Ia tidak mencari dalam korpus.",
    "Had kadar penyedia huluan dikendalikan dan dipaparkan dengan petunjuk cubaan semula, tetapi aplikasi tidak mengehadkan kadar penggunanya sendiri.",
    "Kertas dikenal pasti melalui nama fail dan hash kandungan: pengekstrakan metadata bibliografi tidak dilaksanakan.",
    "Pengambilan merentas korpus yang disimpan dirancang, belum dibina.",
    "Panel How ResearchForge works di papan pemuka masih menyatakan kertas dihantar ke Gemini, yang sudah lapuk kerana Gemini telah dikeluarkan daripada routing. Pembetulan teks, belum dibuat.",
  ],
  "roadmap": [
    "Paparkan kajian merentas kertas yang disimpan dalam antara muka, menggunakan laluan senarai dan ambil yang sudah wujud.",
    "Betulkan perkataan Gemini yang lapuk di papan pemuka.",
    "Konfigurasikan penyedia utama yang hadnya boleh menerima keseluruhan kertas, supaya sandaran menjadi lewahan dan bukannya laluan biasa.",
    "Dirancang dalam pelan projek, belum dimulakan: embedding dan pengambilan merentas perpustakaan yang disimpan (F3), soal jawab berasaskan bukti merentas kertas (F8), petikan peringkat halaman (F9) dan eksport Markdown atau PDF (F10).",
  ],
  "links": [
    {
      "label": "Aplikasi langsung",
    },
    {
      "label": "Kod sumber di GitHub",
    },
    {
      "label": "Kajian kes Startup Research Hub",
    },
  ],
};
