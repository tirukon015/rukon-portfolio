// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Inspection Hub: Sejarah Pemeriksaan Laptop & API Perkakasan",
  "seoDescription": "Pelayan ASP.NET Core dan PostgreSQL untuk pemeriksaan laptop: sejarah perkakasan, pengesanan perubahan, imbasan jauh dan API yang dibaca ITMS. Dalam production.",
  "fullName": "Inspection Hub: rekod pemeriksaan pusat, sejarah perkakasan dan API integrasi untuk laptop yang dibaik pulih",
  "tagline": "Pelayan tempat setiap pemeriksaan laptop mendarat, setiap perubahan perkakasan dikesan, dan sistem lain bertanya apa yang sebenarnya ada dalam sesebuah laptop.",
  "summary": "Pelayan pusat platform pemeriksaan laptop saya. BBTech Laptop Tool mudah alih memeriksa laptop daripada pemacu USB berdaftar; Inspection Hub menerima apa yang ditemuinya, menyimpan setiap imbasan perkakasan, membandingkan setiap satu dengan yang sebelumnya dan menyenaraikan apa yang berubah untuk disemak oleh seseorang. Di sinilah platform ditadbir (pemacu USB, pekerja, jabatan, senarai semak, takrifan ujian, kemas kini dan audit), dan ia menjawab ITMS melalui API baca untuk sejarah perkakasan, permintaan imbasan jauh dan bukti pemulangan pelanggan. ASP.NET Core 8 dengan PostgreSQL pada pelayan Ubuntu yang dihoskan sendiri, dalam production sejak 5 Disember 2026.",
  "hrOverview": {
    "valueProposition": "Pelayan production untuk pemeriksaan laptop: ia menyimpan setiap imbasan perkakasan, mengesan perubahan bahagian untuk semakan, dan memberikan ITMS API baca untuk sejarah perkakasan dan pemulangan.",
    "role": "Pembangun Tunggal",
    "roleScope": "Seni bina, API ASP.NET Core, skema dan migrasi PostgreSQL, UI pentadbiran, deployment pada pelayan Ubuntu yang dihoskan sendiri, API integrasi ITMS",
    "context": "Syarikat teknologi Malaysia yang mantap, Cyberjaya. Sisi pelayan BBTech Laptop Tool, dalam bahagiannya sendiri dalam repositori yang sama.",
    "highlights": [
      "Membawa Hub ke production pada 5 Disember 2026 di belakang Cloudflare Tunnel dan nginx, berjalan sebagai perkhidmatan systemd kerasannya sendiri",
      "Menyimpan setiap snapshot perkakasan tanpa diubah dan menyenaraikan bahagian yang diganti, ditambah, dibuang dan haus untuk disemak oleh seseorang",
      "API baca untuk ITMS: laptop mengikut nombor siri atau nombor siri bahagian, imbasan, perubahan, keadaan dalam talian, permintaan imbasan dan pemulangan",
      "Sandaran malam dengan checksum yang dipulihkan dengan ujian dan pengesahan checksum",
      "Menambah akses berasaskan peranan, Bantuan & Sokongan dengan pemberitahuan e-mel dan kebolehjejakan ujian penuh dalam keluaran 2.11.0 hingga 2.18.2",
      "385 ujian Hub automatik berjalan pada setiap perubahan (keluaran 2.18.2, 23 Disember 2026)",
    ],
    "technologies": [
      "C#",
      "ASP.NET Core 8",
      "PostgreSQL",
      "nginx",
      "Cloudflare Tunnel",
      "systemd",
      "xUnit",
    ],
  },
  "role": "Pembangun Tunggal",
  "roleScope": "Seni bina, API ASP.NET Core, skema dan migrasi PostgreSQL, UI pentadbiran, deployment pada pelayan Ubuntu yang dihoskan sendiri, API integrasi ITMS",
  "period": "Disember 2026 – kini (dalam production sejak 5 Disember 2026)",
  "affiliation": "Syarikat teknologi Malaysia yang mantap",
  "home": {
    "line": "Pelayan di belakang platform laptop: rekod pemeriksaan, pengesanan perubahan perkakasan dan API yang dibaca ITMS.",
    "points": [
      "ASP.NET Core 8 dan PostgreSQL pada pelayan Ubuntu yang dihoskan sendiri, dalam production sejak 5 Disember 2026",
      "Menyimpan setiap imbasan perkakasan dan menandakan bahagian yang diganti, ditambah atau haus untuk semakan",
      "Permintaan imbasan jauh dan bukti pemulangan pelanggan untuk ITMS",
      "385 ujian Hub automatik pada setiap perubahan",
    ],
  },
  "ecosystem": {
    "label": "Sistem berkaitan",
    "systems": [
      {
        "relation": "Menghantar pemeriksaan daripada pemacu USB berdaftar",
        "summary": "Aplikasi Windows mudah alih yang membaca perkakasan setiap laptop dan memeteraikan rekod pemeriksaannya pada pemacu USB sebelum menyegerakkannya ke sini.",
      },
      {
        "relation": "Membaca sejarah perkakasan dan membuka pemulangan",
        "summary": "Platform inventori menunjukkan sejarah perkakasan laptop pada halaman perantinya, meminta imbasan dan membuka pemulangan pelanggan melalui API Hub.",
      },
    ],
  },
  "tech": [
    "C#",
    "ASP.NET Core 8",
    "PostgreSQL",
    "nginx",
    "Cloudflare Tunnel",
    "systemd",
    "xUnit",
  ],
  "techGroups": [
    {
      "label": "Pelayan",
      "items": [
        "C#",
        "ASP.NET Core 8",
        "Migrasi pangkalan data tertanam dan tambahan",
        "Binaan linux-x64 serba lengkap",
      ],
    },
    {
      "label": "Data",
      "items": [
        "PostgreSQL",
        "Snapshot perkakasan append-only",
        "Sejarah audit",
      ],
    },
    {
      "label": "Operasi",
      "items": [
        "Ubuntu",
        "systemd",
        "nginx",
        "Cloudflare Tunnel",
        "Sandaran malam dengan checksum",
      ],
    },
    {
      "label": "Integrasi",
      "items": [
        "Kelayakan per-USB untuk aplikasi desktop",
        "API baca untuk ITMS",
        "Permintaan imbasan dan pemulangan",
      ],
    },
  ],
  "highlights": [
    "Snapshot perkakasan tidak pernah diubah atau dipadam; setiap imbasan baharu dibandingkan dengan yang terakhir dan perbezaannya disenaraikan untuk semakan",
    "Perbezaan dianggap sebagai bukti, bukan kesimpulan: bahagian yang tidak dapat dibaca direkodkan sebagai tidak dapat dibaca, tidak pernah sebagai tiada",
    "Laptop dikenali melalui nombor sirinya, jika tiada UUID sistemnya, jika tiada nombor siri papan induknya, tidak pernah melalui alamat MAC sahaja",
    "Satu-satunya perkara yang boleh diminta sistem lain daripada laptop ialah imbasan perkakasan; tiada cara untuk menjalankan arahan padanya",
    "Hub menyimpan tiga nombor rujukan bagi setiap laptop (aset, jualan, waranti) dan tiada data pelanggan",
  ],
  "workflow": [
    "Laptop Tool memeriksa laptop daripada pemacu USB berdaftar",
    "Pemeriksaan bermeterai disegerakkan ke Hub",
    "Hub membandingkan imbasan dengan yang sebelumnya",
    "Perubahan disenaraikan untuk disemak oleh seseorang",
    "ITMS membaca sejarah, meminta imbasan dan membuka pemulangan",
  ],
  "sections": [
    {
      "heading": "Gambaran keseluruhan",
      "body": [
        "Laptop yang dibaik pulih berubah antara lawatan: pemacu ditukar, memori ditambah, bateri haus. Inspection Hub ialah tempat setiap pemeriksaan laptop disimpan, supaya perubahan itu kelihatan dan bukannya ditemui oleh pelanggan.",
        "Ia sisi pelayan BBTech Laptop Tool saya. Aplikasi desktop berjalan daripada pemacu USB berdaftar dan tidak pernah bersambung dengan pangkalan data atau ITMS; ia menyegerakkan rekod pemeriksaan bermeterainya ke Hub, dan Hub ialah satu-satunya tempat platform ditadbir: pemacu USB dan pengaktifannya, pekerja dan jabatan, senarai semak dan takrifan ujian, Wi-Fi dan konfigurasi jauh, kemas kini, sejarah audit dan kesihatan sistem.",
      ],
      "note": "Hub ialah perisian dalaman syarikat. Halaman ini menerangkan reka bentuk dan tingkah lakunya; alamat, kelayakan dan data tidak ditunjukkan.",
    },
    {
      "heading": "Sejarah perkakasan",
      "body": [
        "Setiap pemeriksaan menyimpan snapshot perkakasan laptop. Snapshot tidak pernah diubah atau dipadam. Hub membandingkan setiap yang baharu dengan yang sebelumnya dan menyenaraikan apa yang berbeza: bahagian yang diganti, ditambah atau dibuang, kesihatan bateri atau hayat pemacu turun sepuluh mata atau lebih, nilai yang tidak dapat dibaca kali ini, atau perubahan BIOS yang menurunkan kepastian segala yang lain.",
        "Perbezaan ialah bukti, bukan kesimpulan. Ia tidak menyatakan siapa yang menukar bahagian dan tidak memutuskan kes waranti. Nilai yang tidak dilaporkan oleh laptop disimpan bersama sebabnya dan tidak pernah ditunjukkan sebagai kerosakan, kerana banyak bateri tidak melaporkan nombor siri atau kiraan kitaran.",
      ],
    },
    {
      "heading": "Imbasan jauh dan pemulangan",
      "body": [
        "Kakitangan boleh meminta imbasan perkakasan baharu bagi laptop tertentu. Permintaan itu menunggu sehingga tujuh hari sehingga Laptop Tool terbuka pada laptop itu dengan pemacu USB berdaftar dan dalam talian, dan orang di laptop itu diberitahu. Imbasan perkakasan ialah satu-satunya perkara yang boleh diminta; tiada cara untuk menjalankan arahan pada laptop.",
        "Untuk pemulangan pelanggan, Hub menyimpan bukti dan penemuan perkakasan. Pemulangan atau tuntutan itu sendiri, bersama pelanggan, jualan dan harga, kekal dalam ITMS.",
      ],
    },
    {
      "heading": "API untuk ITMS",
      "body": [
        "ITMS membaca daripada Hub melalui API yang dilindungi kunci: laptop ditemui mengikut nombor siri, nombor aset, model atau nombor siri bahagian, rujukan dan imbasan terkini laptop, keadaan dalam taliannya, setiap imbasan dan setiap perubahan, serta permintaan imbasan dan pemulangan yang dibukanya. Garis pemilikan itu eksplisit: perkakasan, imbasan, pemeriksaan dan keputusan ujian milik Hub; stok, jualan, pelanggan, harga dan keputusan waranti milik ITMS.",
        "Hub menyimpan hanya tiga nombor rujukan bagi setiap laptop, iaitu nombor aset, jualan dan waranti, dan tiada data pelanggan.",
      ],
    },
    {
      "heading": "Menjalankannya",
      "body": [
        "Hub berjalan pada pelayan Ubuntu yang dihoskan sendiri sebagai akaunnya sendiri dan perkhidmatan systemd yang dikeraskan, mendengar hanya pada port loopback di belakang nginx dan Cloudflare Tunnel yang menyediakan TLS. Ia dihantar sebagai binaan serba lengkap, jadi pelayan tidak memerlukan runtime .NET, dan migrasi pangkalan datanya tertanam, bersifat tambahan dan digunakan semasa mula.",
        "Sandaran berjalan setiap malam: dump pangkalan data dan stor keluaran, setiap satu dengan checksum SHA-256, menyimpan empat belas. Pemulihan disahkan checksum ke dalam pangkalan data kosong. Setiap keluaran mempunyai rekod deployment dan nota keluarannya sendiri; Hub live menjalankan keluaran 2.18.2 bertarikh 23 Disember 2026, dan setiap kemas kini disemak dengan membandingkan setiap jadual sedia ada sebelum dan selepasnya.",
      ],
    },
    {
      "heading": "Dari 2.11.0 hingga 2.18.2",
      "body": [
        "Antara 20 dan 23 Disember 2026 Hub beralih daripada 2.10.0 kepada 2.18.2. Setiap percubaan setiap ujian kini sampai ke Hub, bukan hanya keputusan terakhir dalam pemeriksaan bermeterai: siapa yang menjalankannya dan bila, nota pembaikan, ujian yang dipilih dan keputusan. Bersama snapshot apa yang dilaporkan ITMS, itu memberikan setiap laptop sejarah penuh dan setiap pekerja rekod aktiviti. Sisi pentadbiran mendapat penyuntingan USB dan tindakan pukal, perlindungan terhadap pendaftaran pendua, kiraan kitaran hayat dan sejarah penyerahan dengan cubaan semula.",
        "Akses menjadi berasaskan peranan: Super Admin memutuskan bagi setiap peranan sama ada ia boleh membuka Hub, membuat perubahan atau memuat turun Laptop Tool, pelayan menyemaknya pada setiap halaman dan borang, dan setiap perubahan ditulis ke sejarah aktiviti. Muat turun Laptop Tool berpindah ke belakang log masuk dan direkodkan. Kawasan Bantuan & Sokongan membolehkan sesiapa yang boleh log masuk melaporkan masalah dengan sehingga lima imej, mengikutinya dan membukanya semula, manakala orang yang mengendalikan laporan menjawab, menetapkan dan mengutamakan laporan serta diberitahu melalui e-mel. Pekerja boleh dipadam sepenuhnya tanpa kehilangan pemeriksaan lampau atau jejak audit mereka.",
      ],
      "note": "Penghantaran e-mel ke peti mel sebenar belum diuji, kerana Hub live tiada tetapan SMTP.",
    },
  ],
  "status": [
    {
      "label": "Pelayan Inspection Hub",
      "detail": "Dalam production sejak 5 Disember 2026; live pada keluaran 2.18.2 (23 Disember 2026), seperti yang direkodkan dalam nota keluarnya.",
    },
    {
      "label": "Sejarah perkakasan dan pengesanan perubahan",
      "detail": "Dikeluarkan dalam 2.3.0 (13 Disember 2026) bersama permintaan imbasan jauh dan pemulangan.",
    },
    {
      "label": "ITMS membaca Hub",
      "detail": "API Hub sudah live; sisi ITMS dibina pada cabang pembangunannya dan belum dikeluarkan.",
    },
    {
      "label": "Ujian automatik",
      "detail": "385 ujian Hub berjalan pada setiap perubahan, seperti yang direkodkan dalam nota keluaran 2.18.2.",
    },
    {
      "label": "Akses berasaskan peranan dan Bantuan & Sokongan",
      "detail": "Dikeluarkan dalam 2.17.0 dan 2.18.0 hingga 2.18.2 (22 dan 23 Disember 2026). Pemberitahuan e-mel berfungsi melalui tetapan SMTP Hub, yang belum ada pada Hub live.",
    },
  ],
  "facts": [
    {
      "label": "ujian Hub automatik",
      "value": "385",
    },
    {
      "label": "dalam production sejak",
      "value": "5 Dis 2026",
    },
  ],
  "limitations": [
    "Perisian dalaman syarikat: tiada alamat awam, tangkapan skrin atau data.",
    "Penerimaan pada laptop dan pemacu USB sebenar, serta penyerahan sebenar ke ITMS, masih belum dilakukan.",
  ],
  "confidentialNotice": "Dibina untuk operasi pembaikpulihan syarikat teknologi itu. Reka bentuk, tingkah laku dan pendekatan deployment diterangkan; hos, kelayakan, pekerja dan data ditinggalkan.",
  "roadmap": [
    "Sambungkan ITMS kepada Hub dalam production.",
    "Lengkapkan penerimaan pada laptop dan pemacu USB sebenar.",
  ],
  "links": [
    {
      "label": "Kajian kes BBTech Laptop Tool",
    },
    {
      "label": "Kajian kes ITMS",
    },
  ],
};
