// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Log Masuk Google untuk Stesen Kerja Dikongsi: PKCE, Pengguna Tertunda dan Token Peranti Boleh Dibatalkan",
  "description": "Google OIDC dengan PKCE pada pelayan Node tanpa framework, pengguna dikunci mengikut sub, akaun yang bermula tertunda, dan stesen kerja dengan token peranti ber-hash yang boleh dibatalkan dan berfungsi luar talian.",
  "tags": [
    "OpenID Connect",
    "Log masuk Google",
    "PKCE",
    "Node.js",
    "Token peranti",
    "Pengesahan",
  ],
  "seoTitle": "Google OIDC, Provisioning Peranti dan Token Boleh Dibatalkan",
  "sections": [
    {
      "heading": "Dua soalan yang perlu dijawab oleh log masuk",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) berjalan pada PC dikongsi di lantai pengeluaran. Pencetakan berfungsi tanpa pelayan langsung. Pelayan penting untuk satu armada: seseorang perlu menentukan siapa yang boleh mencetak, siapa yang boleh menyunting templat label, dan stesen kerja mana yang boleh sync dengan konfigurasi pusat. Jadi backend perlu menjawab dua soalan berasingan. Siapakah orang ini? Dan adakah PC tertentu ini masih dibenarkan bertindak?",
        "Google menjawab yang pertama. Pelayan Print Engine sendiri menjawab yang kedua, dengan token bagi setiap stesen kerja. Artikel ini menerangkan kedua-duanya, untuk sesiapa yang menambah log masuk Google pada alat dalaman yang digunakan pada mesin dikongsi atau yang mampu berfungsi luar talian. Pelayannya Node.js biasa tanpa framework web, jadi setiap langkah kelihatan.",
      ],
    },
    {
      "heading": "Authorization Code dengan PKCE, dijalankan oleh backend",
      "body": [
        "Pelayar tidak pernah melihat token Google. Aliran berjalan antara backend dan Google:",
        {
          "steps": [
            "Pelayar menavigasi ke /api/auth/google/start",
            "Pelayan mencipta state (16 bait rawak) dan verifier PKCE (48 bait rawak)",
            "Pelayan menyimpan kedua-duanya dalam cookie bertandatangan HMAC yang singkat hayatnya dan mengalihkan ke Google dengan cabaran S256",
            "Google mengalihkan kembali ke /api/auth/google/callback dengan kod",
            "Pelayan menyemak tandatangan cookie dan state, menukar kod dengan verifier",
            "Pelayan mengesahkan ID token dan mencipta sesinya sendiri",
          ],
        },
        "State dan verifier disimpan dalam cookie bertandatangan yang bertahan sepuluh minit dan bukan dalam memori pelayan, jadi pelayan tidak menyimpan state bagi setiap log masuk dan mula semula di tengah-tengah log masuk tidak memudaratkan. Cookie dikosongkan selepas callback. Laluan `return` selepas log masuk mesti bermula dengan satu `/`, yang menutup lubang open-redirect di mana `//evil.example` akan dianggap sebagai hos lain.",
        "Pengesahan ID token dilakukan secara manual, yang memastikan semakan kekal eksplisit. Header token mesti menyatakan RS256. Kunci diambil daripada JWKS Google, di-cache selama enam jam, dan jika id kunci token tiada dalam cache, pelayan mengambil semula sekali, iaitu cara putaran kunci Google diserap. Kemudian claim: issuer mesti milik Google, audience mesti client id ini, token tidak boleh tamat tempoh, dan `email_verified` mesti true.",
      ],
    },
    {
      "heading": "Identiti ialah sub, kebenaran milik kami",
      "body": [
        "Alamat e-mel bukan pengecam yang stabil. Alamat diberikan semula, dan akaun Google boleh menukar alamatnya. Oleh itu pengguna dikunci mengikut claim `sub` Google. E-mel digunakan untuk paparan, untuk memadankan senarai benar, dan sekali, untuk mengambil alih baris pengguna yang dicipta sebelum `sub` disimpan. Jika sesuatu alamat tiba dengan `sub` yang berbeza daripada yang direkodkan, log masuk ditolak dengan mesej supaya bertanya kepada pentadbir, dan penolakan itu diaudit.",
        "Identiti Google yang sah tidak memberikan apa-apa dengan sendirinya. Pengguna baharu bermula sebagai tertunda melainkan alamatnya ada dalam senarai pentadbir atau domainnya dikonfigurasi untuk pengaktifan automatik. Pentadbir mengaktifkan mereka. Status dan peranan disemak pada setiap permintaan, bukan hanya semasa log masuk, jadi melumpuhkan seseorang memadam sesi pelayan aktif mereka serta-merta, dan akaun yang dilumpuhkan tidak pernah menerima sesi langsung. Pentadbir tidak boleh melumpuhkan atau menurunkan pangkat diri sendiri, yang menghalang sistem daripada kehilangan pentadbir terakhirnya secara tidak sengaja.",
        "Cookie sesi ialah id rawak yang ditandatangani dengan HMAC, `HttpOnly`, `Secure` dan `SameSite=Strict`, disokong oleh rekod di sisi pelayan dengan masa tamat dan pembersihan setiap jam. Setiap permintaan yang mengubah keadaan juga memerlukan header tersuai `X-RPOMS-Client: web`. Halaman rentas laman tidak boleh menambah header itu tanpa CORS preflight, dan hanya origin aplikasi sendiri yang melepasi preflight. Perincian penandatanganan mengikut corak yang sama seperti dalam [Cookie sesi bertandatangan HMAC tanpa pustaka](/blog/hmac-signed-session-cookies-without-a-library).",
      ],
    },
    {
      "heading": "Provisioning stesen kerja secara senyap",
      "body": [
        "Sesi seseorang ialah kelayakan yang salah untuk sync latar belakang. Ia tamat tempoh, dan ia milik seseorang, bukan milik PC. Jadi selepas log masuk aktif pertama, aplikasi secara senyap memanggil endpoint provisioning. Pelayan mencipta rekod peranti, menamakannya daripada sequence pangkalan data (`RPOMS-PRINT-001`, `RPOMS-PRINT-002` dan seterusnya, tanpa kemungkinan dua stesen kerja bertembung), dan mengembalikan token peranti: 32 bait rawak.",
        {
          "caption": "Dipermudahkan daripada laluan provisioning.",
        },
        "Pelayan hanya menyimpan SHA-256 bagi token itu. Pangkalan data yang bocor tidak membocorkan token yang berfungsi. Token itu berskop: ia diterima oleh laluan sync dan konfigurasi, dan tidak oleh apa-apa yang bersifat pentadbiran. Provisioning semula daripada peranti aktif pengguna yang sama memperbaharui token dan menggantikan hash, jadi salinan lama berhenti berfungsi.",
        "Setiap permintaan yang disahkan oleh token peranti mencari peranti mengikut hash token dan kemudian menyemak dua perkara: peranti masih aktif, dan penggunanya masih aktif. Membatalkan stesen kerja ialah satu perubahan status. Permintaan seterusnya mendapat 403 dengan kod `DEVICE_REVOKED`, dan aplikasi log keluar dengan sebab itu dipaparkan di skrin. Stesen kerja lain tidak terjejas; satu ujian pelayan membatalkan satu peranti sementara satu lagi terus sync.",
        "Stesen kerja juga melaporkan versi aplikasi, pencetak yang disambung dan masa sync terakhir, yang dilihat pentadbir bagi setiap peranti. Setiap log masuk, penolakan, provisioning dan perubahan pentadbiran masuk ke log audit bersama pelaku, sasaran dan alamat IP.",
      ],
    },
    {
      "heading": "Berfungsi luar talian tanpa menjadi kekal",
      "body": [
        "Selepas provisioning, stesen kerja menyimpan sesi tempatan dalam IndexedDB: pekerja, peranti, token peranti, dan masa pelayan terakhir mengesahkannya. Pada but seterusnya, ia menggunakan sesi itu serta-merta, tanpa permintaan rangkaian. Apabila dalam talian, ia mengesahkan semula di latar belakang. Luar talian, ia terus berfungsi paling lama 30 hari selepas pengesahan terakhir yang berjaya. Selepas itu, pekerja perlu kembali dalam talian.",
        "Tempoh itu ialah kompromi antara dua keperluan sebenar. Line mesti terus mencetak semasa gangguan internet, jadi aplikasi tidak boleh menuntut pelayan pada setiap but. Dan seseorang yang meninggalkan syarikat tidak boleh terus memiliki stesen yang berfungsi selama-lamanya. Tiga puluh hari mengehadkan yang kedua tanpa merosakkan yang pertama, dan peranti yang dibatalkan atau pengguna yang dilumpuhkan dikosongkan pada semakan dalam talian pertama.",
        {
          "label": "Risiko yang diterima",
          "text": "Token peranti berada dalam IndexedDB stesen kerja, jadi sesiapa yang mempunyai akses kepada akaun sistem pengendalian PC itu boleh membacanya. Saya menerimanya dan mencatatnya: mitigasinya ialah log masuk OS, skop token yang sempit, dan pembatalan di sisi pelayan. Mengikat sesi kepada alamat IP atau user agent telah dipertimbangkan dan ditolak, kerana PC di lantai kerja bertukar rangkaian.",
        },
      ],
    },
    {
      "heading": "Had kadar pada laluan yang mahal",
      "body": [
        "Log masuk dan provisioning ialah laluan yang berbaloi untuk disalah guna: setiap satunya boleh mencetuskan panggilan ke Google dan penulisan ke pangkalan data. Backend mengehadkannya mengikut IP klien, 30 permintaan setiap 10 minit secara lalai, menjawab 429 dengan header `Retry-After`. Di sebalik nginx, ia hanya mempercayai `X-Forwarded-For` apabila diarahkan. Pengehad dalam proses ditetapkan semula apabila servis dimulakan semula, jadi nginx menggunakan hadnya sendiri pada laluan yang sama dan menutup jurang itu.",
      ],
    },
    {
      "heading": "Apa yang diuji dan apa yang tidak",
      "body": [
        "Ujian pelayan menjalankan keseluruhan aliran hujung ke hujung terhadap penyedia identiti palsu: log masuk, pengguna tertunda dan aktif, peranan, header CSRF, provisioning, pembatalan, had kadar dan log audit. Ujian stor PostgreSQL berjalan dalam CI terhadap Postgres 16 sebenar. Backend di-deploy dengan log masuk Google dikonfigurasi, dan endpoint health-nya melaporkannya. Perjalanan production yang lengkap, log masuk dengan akaun Google sebenar, diaktifkan dan melakukan provisioning stesen kerja, belum direkodkan lagi.",
      ],
    },
  ],
};
