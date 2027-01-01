// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Neks Cloud: Pemacu Awan Peribadi yang Dihoskan Sendiri",
  "seoDescription": "Pemacu awan dihoskan sendiri: muat naik boleh disambung sehingga 20 GB, pengesahan dibina sendiri, deployment Docker diperkukuh, sandaran diuji pulih.",
  "fullName": "Neks Cloud: Pemacu Awan Peribadi yang Dihoskan Sendiri",
  "tagline": "Pemacu awan yang dihoskan sendiri dengan muat naik boleh disambung semula sehingga 20 GB dan main balik video dalam pelayar, berjalan di pelayan saya sendiri.",
  "summary": "Pemacu awan peribadi yang berjalan di pelayan rumah saya sendiri dan bukan milik orang lain: folder, muat naik berketul yang boleh disambung semula, tong sampah, pratonton, carian, kuota setiap pengguna dan kawasan pentadbir, dengan main balik video yang melakukan remux atau transcode atas permintaan. Ia aplikasi Next.js 16 di atas PostgreSQL 17, dengan pengesahan sendiri dan tanpa servis storan pihak ketiga, di-deploy dengan Docker Compose dan dicapai dari luar melalui Cloudflare Tunnel. Rekod projek bertarikh 1 Disember 2026 menunjukkan 127 daripada 127 ujian lulus terhadap PostgreSQL sebenar. Ia dibina dengan ejen pengekodan AI dan kini mempunyai seorang pengguna: saya.",
  "hrOverview": {
    "valueProposition": "Pemacu awan yang dihoskan sendiri dan berfungsi: muat naik boleh disambung semula sehingga 20 GB, pengesahan yang dibina sendiri, deployment Docker yang diperkukuh, dan sandaran yang telah dipulihkan serta disemak.",
    "role": "Pembangun Tunggal (dibantu AI)",
    "roleScope": "Keperluan, kekangan, semakan dan operasi: aplikasi Next.js 16, skema PostgreSQL, lapisan storan, pengesahan, deployment Docker, tunnel dan sandaran. Dibina dengan ejen pengekodan AI.",
    "context": "Projek bebas, dihoskan sendiri di pelayan saya sendiri.",
    "highlights": [
      "Muat naik berketul yang boleh disambung semula dan tidak pernah menimbal fail dalam memori, dengan offset yang dimiliki pelayan dan kemas kini compare-and-set supaya cubaan semula dan permintaan serentak tidak boleh merosakkan fail",
      "Pengesahan tanpa pustaka auth: kata laluan Argon2id, sesi di sebelah pelayan, perlindungan CSRF, dan log masuk Google dengan PKCE serta peraturan pemautan yang menahan akaun yang telah dirampas lebih awal",
      "Deployment yang diperkukuh: container bukan root dan baca sahaja dengan semua keupayaan digugurkan, serta pangkalan data pada rangkaian dalaman tanpa port yang diterbitkan",
      "Video atas permintaan: main terus, remux atau transcode dipilih mengikut pelayar, boleh dicari dari saat pertama",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL 17",
      "Drizzle ORM",
      "Docker Compose",
      "FFmpeg",
    ],
  },
  "role": "Pembangun Tunggal (dibantu AI)",
  "period": "2026",
  "affiliation": "Projek bebas",
  "facts": [
    {
      "label": "Had saiz fail lalai, dimuat naik dalam ketulan 8 MB yang boleh disambung semula",
      "value": "20 GB",
    },
    {
      "label": "Ujian lulus terhadap PostgreSQL sebenar (rekod projek, 1 Disember 2026)",
      "value": "127",
    },
    {
      "label": "Port pangkalan data yang diterbitkan di luar rangkaian Docker dalaman",
      "value": "0",
    },
  ],
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "PostgreSQL 17",
    "Drizzle ORM",
    "Docker",
    "FFmpeg",
  ],
  "techGroups": [
    {
      "label": "Aplikasi",
      "items": [
        "Next.js 16 App Router (output standalone)",
        "React 19",
        "TypeScript (ketat)",
        "Tailwind CSS 4",
        "Radix UI",
        "TanStack Query",
        "Zod",
      ],
    },
    {
      "label": "Data & storan",
      "items": [
        "PostgreSQL 17",
        "Drizzle ORM dengan migrasi SQL",
        "Indeks carian trigram",
        "Storan cakera tempatan di belakang antara muka penyedia",
      ],
    },
    {
      "label": "Pengesahan",
      "items": [
        "Hashing kata laluan Argon2id",
        "Sesi di sebelah pelayan",
        "Perlindungan CSRF dan had kadar",
        "Google OpenID Connect dengan PKCE",
        "Pengesahan SMTP dan tetapan semula kata laluan",
      ],
    },
    {
      "label": "Media",
      "items": [
        "FFprobe dan FFmpeg",
        "HLS dengan hls.js",
        "Pengekodan perkakasan VAAPI dan Quick Sync, disahkan oleh pengekodan ujian",
      ],
    },
    {
      "label": "Deployment & operasi",
      "items": [
        "Docker Compose",
        "Cloudflare Tunnel",
        "Skrip sandaran dan pemulihan",
        "Vitest terhadap PostgreSQL sebenar",
      ],
    },
  ],
  "highlights": [
    "Fail sehingga 20 GB dimuat naik dalam ketulan 8 MB melalui tunnel yang menolak badan permintaan melebihi 100 MB, dan disambung semula dari titik ia terhenti",
    "Semakan kuota dan penyelesaian nama pendua disirikan bagi setiap pengguna dengan kunci baris, jadi dua muat naik serentak tidak boleh sama-sama menyelit di bawah satu kuota",
    "Fail disimpan di bawah kunci legap dan ditulis ke kawasan staging, di-flush, kemudian dinamakan semula ke tempatnya, jadi penukaran nama dan pemindahan tidak pernah menyentuh cakera dan pembaca tidak pernah melihat separuh fail",
    "Latihan sandaran, kehilangan yang disengajakan dan pemulihan direkodkan sebagai memulangkan fail yang sama bait demi bait",
  ],
  "workflow": [
    "Akaun pertama yang dicipta pada pelayan kosong menjadi pentadbir; pendaftaran kemudian dibuka atau melalui kelulusan, mengikut tetapan pentadbir",
    "Pengguna memuat naik fail dengan seret dan lepas; setiap fail dihantar dalam ketulan dan boleh dibatalkan, dicuba semula atau disambung semula",
    "Apabila selesai, pelayan mengira checksum fail, mengesan jenisnya daripada kandungannya dan menambahkannya ke folder",
    "Fail dipratonton dalam pelayar: imej, PDF, audio, teks, Markdown, CSV, JSON dan video",
    "Item yang dipadam masuk ke tong sampah dan boleh dipulihkan atau dibuang terus",
    "Pentadbir mengurus akaun, kuota, storan dan log audit tindakan pentadbir",
  ],
  "sections": [
    {
      "heading": "Mengapa membina pemacu awan",
      "body": [
        "Saya mahukan fail saya sendiri pada perkakasan saya sendiri, boleh dicapai dari mana-mana, tanpa langganan dan tanpa had storan yang ditetapkan oleh orang lain. Saya juga mahukan projek di mana bahagian yang tidak glamor dalam menjalankan perisian menjadi tanggungjawab saya untuk dilakukan dengan betul: pengesahan, storan, deployment, sandaran dan pemulihan.",
        "Neks Cloud ialah hasilnya. Ia kini berjalan pada satu pelayan rumah. Storan berada di belakang antara muka penyedia yang kecil supaya ia boleh dipindahkan ke mesin storan khusus atau servis yang serasi S3 kemudian; hanya penyedia cakera tempatan yang wujud.",
      ],
    },
    {
      "heading": "Muat naik yang bertahan dengan sambungan yang lemah",
      "body": [
        "Pelayan dicapai melalui Cloudflare Tunnel, yang menolak sebarang badan permintaan melebihi 100 MB, jadi fail besar perlu sampai secara berkeping-keping. Muat naik dipecahkan kepada ketulan 8 MB dan distrim terus ke cakera. Pelayan menyimpan satu nombor bagi setiap muat naik, iaitu bait yang telah diterimanya dengan selamat, dan hanya menerima ketulan tepat pada offset itu. Oleh itu, respons yang hilang, cubaan semula atau permintaan pendua tidak boleh menulis bait yang sama dua kali.",
        "Apabila ketulan terakhir tiba, pelayan mengira checksum SHA-256, mengesan jenis fail daripada bait pertama dan bukan mempercayai nama fail, dan mencipta rekod fail dalam transaksi yang sama yang membuang sesi muat naik. Jika transaksi itu gagal, objek yang disimpan dipadam supaya tiada apa yang terbiar. Reka bentuk penuhnya ditulis dalam [muat naik boleh disambung semula dengan semakan offset](/blog/resumable-chunked-uploads-offset-check-compare-and-set).",
      ],
    },
    {
      "heading": "Pengesahan tanpa pustaka",
      "body": [
        "Kata laluan di-hash dengan Argon2id dan sesi disimpan di pelayan, jadi log keluar atau melumpuhkan akaun berkuat kuasa serta-merta. Kuki sesi ialah HttpOnly, Secure dan SameSite, dan permintaan yang mengubah keadaan membawa semakan CSRF. Peranan pentadbir dibaca daripada pangkalan data pada setiap permintaan.",
        "Log masuk Google menggunakan aliran kod OpenID Connect dengan PKCE, nilai state yang ditandatangani dan nonce. Akaun tempatan sedia ada dipautkan kepada identiti Google secara automatik hanya apabila e-mel tempatan telah disahkan dan Google berautoriti untuk alamat itu (alamat Gmail, atau domain Workspace yang sepadan). Jika tidak, pengguna log masuk dengan kata laluannya dan menyambungkan Google dalam tetapan. Peraturan itu wujud untuk menghalang seseorang daripada mendaftar alamat yang bukan miliknya dan menunggu pemilik sebenar log masuk dengan Google.",
      ],
      "note": "Log masuk Google dihidupkan: halaman log masuk live menawarkannya setakat 3 Disember 2026. Ujian automatiknya dijalankan terhadap penyedia simulasi, dan saya tiada pengesahan hujung ke hujung yang direkodkan terhadap Google untuk ditunjukkan. Pengesahan e-mel dan tetapan semula kata laluan telah dilaksanakan tetapi belum dikonfigurasikan pada pelayan pada rekod projek terakhir.",
      "figures": [
        {
          "alt": "Halaman log masuk Neks Cloud: logo di atas kad dengan medan e-mel dan kata laluan, pautan lupa kata laluan, butang Sign in dan butang Continue with Google.",
          "caption": "Halaman log masuk live, dirakam pada 3 Disember 2026. Skrin di sebalik log masuk mengandungi fail peribadi saya dan tidak ditunjukkan.",
        },
      ],
    },
    {
      "heading": "Memainkan video yang tidak dapat dinyahkod oleh pelayar",
      "body": [
        "Video dibuka dalam pustaka pemain berasingan yang digunakan oleh Neks Cloud sebagai pakej yang telah dibina. Bagi setiap fail, pelayan memilih sama ada menyajikannya seadanya, menukar container sahaja, atau mengekod semula ke H.264, bergantung pada apa yang dilaporkan oleh pelayar sebagai boleh dimainkan.",
        "Transcode boleh dicari dari awal: pelayan menerbitkan senarai main lengkap segmen enam saat dengan serta-merta dan mengekod setiap segmen apabila ia mula-mula diminta, memulakan semula pengekod pada kedudukan penonton selepas carian. Pengekodan perkakasan hanya digunakan jika pengekodan ujian satu saat berjaya pada mesin semasa permulaan. Reka bentuk itu diterangkan dalam [transcoding atas permintaan yang boleh dicari](/blog/seekable-on-demand-video-transcoding-fixed-segment-grid).",
      ],
    },
    {
      "heading": "Deployment dan pemulihan",
      "body": [
        "Stack ini terdiri daripada dua container. Aplikasi berjalan sebagai pengguna bukan root pada sistem fail baca sahaja dengan setiap keupayaan Linux digugurkan. PostgreSQL berada pada rangkaian Docker dalaman tanpa port yang diterbitkan kepada hos. Migrasi pangkalan data dijalankan semasa permulaan di bawah advisory lock, dan endpoint kesihatan melaporkan keadaan kedua-dua pangkalan data dan storan.",
        "Skrip membuat sandaran pangkalan data, fail dan konfigurasi, dan memulihkannya. Rekod projek menerangkan latihan di mana sebuah fail disandarkan, dipadam secara kekal dan dipulihkan, dan kembali sama bait demi bait dengan semakan konsistensi storan melaporkan tiada apa yang hilang.",
      ],
    },
    {
      "heading": "Bagaimana ia dibina",
      "body": [
        "Neks Cloud dibina dalam beberapa hari pada penghujung November 2026 dengan ejen pengekodan AI menulis kebanyakan kod. Bahagian saya ialah keperluan dan kekangan, menyemak hasilnya, serta memasang dan menjalankannya di pelayan saya sendiri. Saya menyatakannya di sini kerana sejarah repositori menyatakan perkara yang sama, dan kerana kejuruteraan yang diterangkan di halaman ini berada dalam kod, tidak kira siapa yang menaipnya.",
      ],
    },
  ],
  "status": [
    {
      "label": "Pemacu: folder, muat naik, pratonton, tong sampah, carian",
      "detail": "Berjalan di pelayan saya sendiri di belakang Cloudflare Tunnel sejak 1 Disember 2026, dengan satu akaun.",
    },
    {
      "label": "Pentadbiran: peranan, mod pendaftaran, kuota, log audit",
      "detail": "Sebahagian daripada aplikasi yang sedang berjalan. Hanya satu akaun wujud, jadi kelakuan berbilang pengguna dibuktikan oleh ujian, bukan oleh penggunaan.",
    },
    {
      "label": "Main balik video dengan remux dan transcode atas permintaan",
      "detail": "Terbina dalam imej yang di-deploy. Pemain ialah versi 0.1.0 dan Neks Cloud ialah satu-satunya penggunanya.",
    },
    {
      "label": "Log masuk Google",
      "detail": "Ditawarkan di halaman log masuk live setakat 3 Disember 2026. Ujian automatik menggunakan penyedia simulasi; tiada pengesahan hujung ke hujung yang direkodkan terhadap Google.",
    },
    {
      "label": "Pengesahan e-mel dan tetapan semula kata laluan",
      "detail": "Dilaksanakan dan disemak terhadap pelayan SMTP sebenar semasa pembangunan. Tidak dikonfigurasikan pada pelayan live pada rekod projek 1 Disember 2026.",
    },
    {
      "label": "Penyedia storan serasi S3 atau jauh",
      "detail": "Antara muka penyedia wujud; hanya cakera tempatan yang dilaksanakan.",
    },
  ],
  "limitations": [
    "Seorang pengguna. Tiada apa di sini yang pernah digunakan oleh orang sebenar yang kedua.",
    "Tiada perkongsian atau pautan awam, tiada pengesahan dua faktor, tiada muat naik folder dan tiada muat turun folder sebagai ZIP.",
    "Had kadar dan kawalan muat naik berada dalam memori, jadi hanya satu instance aplikasi disokong.",
    "Tiada CI. Lint, semakan jenis dan ujian dijalankan secara manual; angka 127 daripada 127 datang daripada rekod projek sendiri bertarikh 1 Disember 2026 dan suite telah bertambah sejak itu.",
    "Tong sampah tiada pengekalan automatik, dan sesi bertahan tetap selama 30 hari.",
    "Repositori ini peribadi.",
  ],
  "roadmap": [
    "Rekodkan pengesahan hujung ke hujung log masuk Google dan e-mel pada pelayan live",
    "Pautan perkongsian",
    "Penyedia storan untuk pelayan storan khusus",
  ],
  "links": [
    {
      "label": "Artikel: muat naik boleh disambung semula",
    },
    {
      "label": "Artikel: transcoding video yang boleh dicari",
    },
    {
      "label": "Kajian kes Infrastructure Operations Center",
    },
  ],
};
