// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "RPOMS AI: Pemeriksaan Kosmetik Router dengan Model Visi",
  "fullName": "RPOMS AI: pemeriksaan kosmetik router di mana AI memerhati dan peraturan membuat keputusan",
  "tagline": "Pemeriksaan foto di mana model visi menerangkan kerosakan dan enjin peraturan deterministik membuat keputusan.",
  "summary": "Sistem pemeriksaan visual berbantukan AI untuk router yang dibaik pulih, dibina untuk National Device Circularity Programme yang sama dengan RPOMS tetapi diasingkan sepenuhnya daripadanya. Foto bekas router melalui gerbang kualiti, model visi yang dihoskan sendiri (Qwen2.5-VL 7B di Ollama) hanya melaporkan apa yang dilihatnya, dan enjin peraturan deterministik yang berversi menerapkan kriteria kosmetik bertulis program itu untuk menjawab Boleh Diterima, Tidak Boleh Diterima atau Tidak Jelas. Gerbang kelayakan menghalangnya daripada mengeluarkan sebarang keputusan yang belum dibuktikannya pada set rujukan. Next.js 16 dan PostgreSQL di Supabase, 247 ujian automatik. Pemeriksa awam telah di-deploy; belum ada model yang aktif dalam production, dan ia belum digunakan pada foto sebenar dari barisan.",
  "hrOverview": {
    "valueProposition": "Menukar kriteria kosmetik berasaskan foto milik klien kepada keputusan pemeriksaan yang boleh dijejak, dengan AI yang memerhati dan tidak sekali-kali membuat keputusan.",
    "role": "Pembangun Tunggal",
    "roleScope": "Seni Bina, Saluran Visi, Enjin Peraturan, Penilaian, Inferens Dihoskan Sendiri & Deployment",
    "context": "Program Kitaran Peranti Perusahaan (Cyberjaya, Malaysia)",
    "highlights": [
      "Output model visi tiada medan keputusan: ia melaporkan jenis, bilangan, saiz dan keterlihatan, dan enjin peraturan tulen yang berversi membuat keputusan",
      "Gerbang kelayakan: model hanya boleh mengeluarkan keputusan yang telah dibuktikannya pada tiga belas foto rujukan, dan selebihnya Tidak Jelas",
      "Gerbang kualiti menolak foto yang kabur, gelap, terlebih dedah, penuh silau atau di luar bingkai sebelum sebarang model dipanggil",
      "Inferens percuma yang dihoskan sendiri: Ollama di sebalik gateway yang menyemak token dan tunnel, dicapai dari deployment Vercel",
      "Dinilai secara jujur: di bawah gerbang, 2 keputusan betul dan 0 salah pada rujukan, dengan 11 lagi dibiarkan Tidak Jelas",
      "247 ujian automatik dengan Vitest dan PostgreSQL dalam proses (PGlite)",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Ollama",
      "Qwen2.5-VL",
      "Zod",
      "Vitest",
    ],
  },
  "role": "Pembangun Tunggal",
  "roleScope": "Seni Bina, Saluran Visi, Enjin Peraturan, Penilaian, Inferens Dihoskan Sendiri & Deployment",
  "period": "September 2026 (di-deploy; model belum aktif)",
  "affiliation": "Program Sistem Perusahaan & Baik Pulih",
  "facts": [
    {
      "label": "ujian automatik",
      "value": "247",
    },
    {
      "label": "keputusan salah di bawah gerbang, 13 rujukan",
      "value": "0",
    },
  ],
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "PostgreSQL / Supabase",
    "Ollama",
    "Qwen2.5-VL 7B",
    "Zod",
    "Vitest + PGlite",
  ],
  "techGroups": [
    {
      "label": "Aplikasi",
      "items": [
        "Next.js 16 (App Router)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Zod",
      ],
    },
    {
      "label": "Data",
      "items": [
        "PostgreSQL (Supabase)",
        "postgres.js",
        "PGlite untuk kerja tempatan dan ujian",
        "Row Level Security",
        "Jadual rujukan yang tidak boleh diubah",
      ],
    },
    {
      "label": "Visi & keputusan",
      "items": [
        "Qwen2.5-VL 7B (lesen Apache-2.0)",
        "Ollama",
        "Kontrak output pemerhatian sahaja",
        "Enjin peraturan deterministik",
        "Gerbang kelayakan",
        "Gerbang kualiti imej",
      ],
    },
    {
      "label": "Hosting inferens",
      "items": [
        "GPU/iGPU dihoskan sendiri (Vulkan)",
        "Gateway inferens yang menyemak token",
        "Cloudflare tunnel",
        "Vercel",
      ],
    },
    {
      "label": "Keselamatan & kualiti",
      "items": [
        "Log masuk admin dengan scrypt dan Google OAuth",
        "Sesi bertandatangan HMAC",
        "Had kadar",
        "Vitest",
        "GitHub",
      ],
    },
  ],
  "highlights": [
    "Model ditanya apa yang dilihatnya, tidak sekali-kali sama ada router itu lulus: skema outputnya tiada medan untuk keputusan",
    "Kriteria Syarikat Kitar Semula E-Sisa No. 1 Malaysia diterapkan oleh enjin peraturan tulen, berversi bersama setiap keputusan, jadi sebarang keputusan boleh dijejak kepada peraturan dan pemerhatian di sebaliknya",
    "Tiada ambang berangka direka: di mana kriteria bertulis kabur, jawapannya Tidak Jelas secara reka bentuk",
    "Gerbang kelayakan menukar apa yang telah dibuktikan oleh model kepada apa yang dibenarkan untuk dikatakannya, dan membuangnya akan meluluskan enam router yang rosak",
    "Foto dikecilkan dan dikodkan semula dalam pelayar, yang membuang data lokasi, dan hanya dihidangkan kepada pentadbir",
    "Inferens tidak menelan kos: model open-weight pada perkakasan tempatan, dicapai melalui gateway yang menyemak token",
  ],
  "workflow": [
    "Ambil foto satu permukaan router",
    "Gerbang kualiti",
    "Model visi memerhati",
    "Peraturan Syarikat Kitar Semula E-Sisa No. 1 Malaysia membuat keputusan",
    "Gerbang kelayakan",
    "Boleh Diterima, Tidak Boleh Diterima atau Tidak Jelas",
  ],
  "sections": [
    {
      "heading": "Gambaran Keseluruhan",
      "body": [
        "RPOMS AI menyemak keadaan kosmetik router yang dibaik pulih daripada foto. Seseorang mengambil foto satu permukaan bekas router, dan sistem menjawab ACCEPTABLE, NOT ACCEPTABLE atau UNCLEAR, dengan penjelasan ringkas, berdasarkan kriteria penerimaan bertulis program itu. Kawasan admin, yang tidak dipautkan dari halaman awam, meliputi pemeriksaan dan semakan, set rujukan, konfigurasi dan kitaran hayat model, tetapan dan log audit.",
        "Ia sebahagian daripada ekosistem RPOMS tetapi tidak berkongsi apa-apa dengan RPOMS: repositorinya sendiri, pangkalan datanya sendiri dan deploymentnya sendiri. Saya membinanya seorang diri, daripada reka bentuk saluran keputusan hingga penilaian dan persediaan inferens.",
      ],
    },
    {
      "heading": "Masalah",
      "body": [
        "Kriteria penerimaan kosmetik program itu hanya wujud sebagai tiga belas contoh foto beranotasi dalam hamparan, setiap satu dengan nota dan ya atau tidak. Nota tersebut menggunakan perkataan seperti panjang, berbilang, minimum dan kecil, tanpa sebarang nombor di sebaliknya.",
        "Menyerahkannya kepada model visi dan bertanya sama ada router lulus akan menghasilkan keputusan yang yakin tanpa apa-apa yang boleh dijejak di sebaliknya. Matlamatnya ialah keputusan yang boleh dijelaskan, dihasilkan semula dan diaudit, dan yang menyatakan Tidak Jelas dan bukannya meneka.",
      ],
    },
    {
      "heading": "Cara keputusan dibuat",
      "body": [
        "Satu fungsi saluran dikongsi oleh semakan awam dan larian penilaian. Pertama, gerbang kualiti, tanpa melibatkan model, menolak foto yang terlalu kecil, kabur, gelap, terlebih dedah, penuh silau, atau di mana tiada router atau tiada permukaan rata yang kelihatan. Kemudian model visi hanya melaporkan pemerhatian: jenis kesan, berapa banyak, berapa besar dan berapa ketara. Kontrak outputnya tiada medan keputusan.",
        "Enjin peraturan deterministik menerapkan kategori Syarikat Kitar Semula E-Sisa No. 1 Malaysia pada pemerhatian tersebut, dan setiap keputusan merekodkan versi peraturan yang digunakan. Akhirnya, gerbang kelayakan membandingkan keputusan dengan apa yang telah dibuktikan oleh model aktif pada set rujukan: model hanya boleh menerima jika ia tidak membuat penerimaan palsu dan sekurang-kurangnya dua penerimaan betul di situ. Apa-apa yang belum diperolehnya menjadi UNCLEAR, yang dilihat oleh orang awam sebagai permintaan untuk menyemak secara manual.",
        "Tiga belas rujukan dikunci melalui hash dan dilindungi oleh trigger pangkalan data yang menolak kemas kini dan pemadaman. Oleh sebab imej asalnya mengandungi anotasi yang dilukis, salinan tanpa anotasi diterbitkan untuk penilaian, juga dikunci melalui hash.",
      ],
    },
    {
      "heading": "Inferens dihoskan sendiri",
      "body": [
        "Aplikasi berjalan di Vercel; model tidak. Inferens berjalan pada perkakasan tempatan melalui Ollama, di sebalik gateway kecil yang menyemak token, dicapai melalui Cloudflare tunnel. Modelnya ialah Qwen2.5-VL 7B, open-weight dan berlesen Apache-2.0, jadi pemeriksaan itu sendiri tidak menelan kos.",
        "Kos yang menggantikan wang ialah masa. Pada CPU, foto baharu mengambil masa 119 saat. Mendayakan GPU bersepadu melalui Vulkan membawa median kepada 41 saat (38 hingga 82), dan mengehadkan imej yang dilihat model kepada 896 piksel, iaitu skala ia dinilai, memastikan foto telefon bersaiz penuh kekal dalam had fungsi 60 saat.",
      ],
    },
    {
      "heading": "Penilaian",
      "body": [
        "Pada tiga belas rujukan dengan anotasi dibuang, pemerhatian mentah model yang dijalankan melalui peraturan memberikan 3 betul, 6 penerimaan palsu, 1 penolakan palsu dan 3 tidak jelas. Itu tidak cukup baik untuk menerima sesuatu unit, dan sistem menyatakannya dan bukannya menyembunyikannya.",
        "Di bawah gerbang kelayakan, larian terkini (22 September 2026) memberikan 2 penolakan betul, 0 keputusan salah dan 11 Tidak Jelas. Membuang gerbang akan menjadikan enam router yang rosak lulus demi memperoleh satu penerimaan betul. Empat foto kawalan yang direndahkan kualitinya (silau, kabur, bingkai sangat gelap dan bingkai kosong) semuanya dihentikan oleh gerbang kualiti sebelum sampai ke model.",
      ],
      "note": "Tiga belas rujukan ialah asas minimum, bukan bukti statistik, jadi tiada angka ketepatan didakwa. Foto rujukan ialah bahan klien dan tidak dipaparkan di sini.",
    },
    {
      "heading": "Keselamatan dan data",
      "body": [
        "Semakan awam tidak memerlukan akaun. Ia hanya menerima JPEG atau PNG, disemak melalui magic bytes, sehingga 4 MB, dari origin yang sama, dengan had kadar letusan dan setiap jam yang dikunci oleh HMAC alamat. Pelayar mengecilkan dan mengekod semula setiap foto sebelum dimuat naik, yang membuang data EXIF dan lokasi.",
        "Foto disimpan dalam PostgreSQL dan hanya dihidangkan melalui laluan yang dikawal admin. Admin log masuk dengan kata laluan yang di-hash dengan scrypt atau Google dalam senarai yang dibenarkan; sesi ialah kuki HttpOnly bertandatangan HMAC yang tamat selepas dua belas jam, peranan dibaca semula pada setiap permintaan, dan permintaan tanpa kebenaran menerima 404. Row Level Security didayakan pada setiap jadual.",
      ],
    },
    {
      "heading": "Pengujian",
      "body": [
        "247 ujian automatik dengan Vitest merentas 16 fail, menggunakan PGlite, iaitu PostgreSQL yang dikompil ke WebAssembly, jadi skema, trigger dan pertanyaan diuji tanpa pelayan pangkalan data. Dua ujian tambahan memanggil model langsung dan melangkau diri sendiri apabila tiada endpoint model dikonfigurasi.",
      ],
    },
  ],
  "status": [
    {
      "label": "Pemeriksa awam dan kawasan admin",
      "detail": "Di-deploy di Vercel dengan PostgreSQL di Supabase.",
    },
    {
      "label": "Gerbang kualiti, enjin peraturan, gerbang kelayakan",
      "detail": "Dalam kod yang di-deploy dan diliputi oleh suite ujian.",
    },
    {
      "label": "Inferens dihoskan sendiri melalui gateway",
      "detail": "Disahkan dari hujung ke hujung pada perkakasan tempatan pada 20 dan 22 September 2026. Hanya tersedia semasa mesin inferens dan tunnel sedang berjalan.",
    },
    {
      "label": "Model aktif dalam production",
      "detail": "Belum ada model yang diaktifkan dalam pangkalan data production, jadi semakan production pada masa ini menjawab bahawa semakan AI tidak tersedia.",
    },
    {
      "label": "Penggunaan di barisan baik pulih",
      "detail": "Belum digunakan pada foto sebenar dari barisan; belum ada foto pemeriksaan sebenar dengan keputusan yang disahkan telah dinilai.",
    },
    {
      "label": "Latihan dan hos inferens kekal",
      "detail": "Pemversian set data dan kitaran hayat model telah disediakan rangkanya; latihan sengaja tidak disambungkan, dan perpindahan ke pelayan khusus belum dimulakan.",
    },
  ],
  "limitations": [
    "Model lemah dalam tugas ini: pada rujukan, ia tidak pernah melaporkan kemek atau sisa pita pelekat.",
    "Inferens hanya tersedia semasa mesin tempatan dan tunnel beroperasi, dan mengendalikan satu analisis pada satu masa.",
    "Tiga belas rujukan beresolusi rendah ialah asas minimum, bukan bukti statistik; tiada angka ketepatan didakwa.",
    "Model melihat foto pada 896 piksel di sisi panjang, yang boleh menyembunyikan kesan kecil.",
    "Repositori ini peribadi. Akses boleh diberikan atas permintaan.",
  ],
  "roadmap": [
    "Aktifkan model dalam production dan pindahkan inferens ke pelayan khusus yang sentiasa hidup.",
    "Kumpul foto bengkel sebenar dengan keputusan daripada penyemak yang dilatih oleh Syarikat Kitar Semula E-Sisa No. 1 Malaysia, dan nilai semula berdasarkannya.",
    "Latih atau fine-tune hanya apabila terdapat cukup contoh yang disahkan bagi setiap keputusan.",
  ],
  "confidentialNotice": "RPOMS AI ialah kerja proprietari untuk program klien. Foto rujukan Syarikat Kitar Semula E-Sisa No. 1 Malaysia yang digunakan untuk menilainya ialah bahan klien dan tidak dipaparkan di halaman ini.",
  "links": [
    {
      "label": "Profil GitHub (repositori RPOMS AI adalah peribadi)",
    },
    {
      "label": "Baca artikel",
    },
  ],
};
