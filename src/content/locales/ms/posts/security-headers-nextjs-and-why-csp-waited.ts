// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Security Header Asas dalam Next.js, dan Mengapa CSP Ditangguhkan",
  "description": "Menambah lima header respons pada laman Next.js yang tiada satu pun, mengapa Content-Security-Policy sengaja ditangguhkan, dan CSP tanpa nonce pada aplikasi lain.",
  "tags": [
    "Next.js",
    "Security Header",
    "Content Security Policy",
    "HSTS",
    "Keselamatan Web",
  ],
  "seoTitle": "Security Header Next.js, dan Mengapa CSP Ditangguhkan",
  "sections": [
    {
      "heading": "Penemuan: laman yang tidak menghantar sebarang security header",
      "body": [
        "Semasa audit kandungan dan SEO portfolio ini pada September 2026, satu penemuan langsung tiada kaitan dengan kandungan: laman ini tidak menghantar sebarang security header dalam respons. Tiada `nosniff`, tiada polisi referrer, tiada polisi framing, tiada HSTS.",
        "Artikel ini untuk pembangun yang menambah header pada laman Next.js App Router selepas laman itu sudah siap. Ia merangkumi header yang ditambah dan mengapa ia selamat ditambah dalam kemas kini kandungan, mengapa Content-Security-Policy tidak, dan bagaimana satu lagi aplikasi saya mengendalikan CSP dengan pertukaran yang berbeza.",
      ],
    },
    {
      "heading": "Lima header yang tidak boleh mengubah rupa laman",
      "body": [
        "Header diisytiharkan sekali dalam `next.config.ts` dan dikenakan pada setiap laluan:",
        {
          "caption": "Daripada next.config.ts.",
        },
        "Sebab ia boleh dimasukkan dalam kemas kini kandungan tertulis dalam komen di atasnya: ia header respons yang tidak memerlukan kerjasama daripada halaman. `nosniff` menghalang pelayar daripada meneka jenis fail. Polisi referrer hanya menghantar origin kepada laman lain. `SAMEORIGIN` menghalang laman ini dibingkaikan di tempat lain. Polisi permissions mematikan kamera, mikrofon dan geolokasi, yang tidak pernah digunakan oleh laman ini. HSTS memberitahu pelayar supaya menggunakan HTTPS selama dua tahun, termasuk subdomain.",
        "HSTS ialah header yang perlu difikirkan sebelum disalin. `includeSubDomains` mengenakan peraturan itu pada setiap subdomain hos yang menghantarnya, dan `preload` menyatakan hasrat untuk dimasukkan ke dalam senarai HTTPS terbina dalam pelayar, yang lambat untuk dibatalkan. Kedua-duanya betul untuk domain yang semuanya HTTPS; semak dahulu sebelum menghantarnya untuk domain yang mempunyai subdomain lama yang hanya HTTP.",
      ],
    },
    {
      "heading": "Mengapa Content-Security-Policy tidak dimasukkan",
      "body": [
        "CSP ialah header yang paling berkesan menentang cross-site scripting, dan ia sengaja tidak ditambah. Komen dalam `next.config.ts` memberikan sebabnya: Next.js menyuntik skrip inline untuk hydration, dan theme provider menulis kod inline sebelum paint supaya halaman dipaparkan dengan tema yang betul tanpa kelipan. CSP yang menyekat skrip inline merosakkan kedua-duanya. CSP yang membenarkannya dengan `'unsafe-inline'` melepaskan sebahagian besar nilai yang menjadikannya berbaloi ditambah.",
        "Pembetulan yang sepatutnya ialah nonce bagi setiap permintaan: jana nilai rawak untuk setiap respons, letakkan dalam header CSP, dan lampirkan pada setiap skrip inline, termasuk skrip theme provider. Ini bermakna rendering secara dinamik untuk menghasilkan nonce dan menyalurkannya melalui dokumen. Komen itu menyatakannya dengan jelas: perubahan sebenar dengan kemungkinan sebenar merosakkan pencegahan kelipan, dan bukan sesuatu yang patut dimasukkan dalam kemas kini kandungan. Jadi keputusan itu direkodkan dalam kod dan bukannya dilupakan. Mekanisme sebelum paint yang sama juga memastikan imej khusus tema kekal betul, seperti yang diterangkan dalam [Logo Khusus Tema Tanpa Kelipan](/blog/theme-specific-logos-without-a-flash).",
        {
          "label": "Mengapa sebabnya perlu ditulis",
          "text": "Header yang tiada kelihatan seperti terlepas pandang. Komen yang menyatakan ia telah dipertimbangkan, mengapa ia ditangguhkan dan apa yang diperlukan untuk melakukannya dengan betul menjadikannya kerja yang diketahui dan berskop.",
        },
      ],
    },
    {
      "heading": "Sisi lain pertukaran: CSP tanpa nonce",
      "body": [
        "RPOMS AI, aplikasi pemeriksaan foto yang juga dibina dengan Next.js, memang menghantar CSP, dan ia menunjukkan kompromi itu secara jujur. Polisinya ialah `default-src 'self'` tanpa sebarang sumber pihak ketiga, tetapi `script-src` termasuk `'unsafe-inline'`, dengan komen yang mencatatkan bahawa Next.js menyuntik skrip bootstrap inline dan tiada skrip pihak ketiga dimuatkan.",
        {
          "caption": "Diringkaskan daripada next.config.ts RPOMS AI.",
        },
        "Polisi itu lebih lemah terhadap skrip inline yang disuntik berbanding polisi berasaskan nonce, tetapi ia jauh daripada tidak berguna. Ia menyekat skrip, style, fon dan sambungan ke mana-mana origin lain, melarang framing sepenuhnya, mengunci base URL, mengehadkan destinasi borang kepada aplikasi itu sendiri dan log masuk Google, serta mematikan plugin. Untuk aplikasi yang mempunyai kawasan admin dan muat naik foto, sekatan itu berbaloi walaupun sebelum ada nonce. Header lainnya juga lebih ketat daripada portfolio ini: `X-Frame-Options: DENY`, dan polisi permissions yang membenarkan kamera untuk origin sendiri sahaja, kerana menangkap foto ialah tujuan aplikasi itu. Laluan fotonya menambah CSP `default-src 'none'` yang berasingan pada imej yang dihidangkan. Maklumat lanjut tentang aplikasi itu ada dalam [kajian kes RPOMS AI](/work/rpoms-ai/case-study).",
      ],
    },
    {
      "heading": "Header pada laman statik, dan had input di sebalik borang",
      "body": [
        "Halaman utama statik platform e-sisa di Vercel menetapkan empat header bukan HSTS yang sama melalui `vercel.json`, bersama caching immutable jangka panjang untuk aset dan fon yang di-hash. Ia menghantar 3.7 kB JavaScript sendiri tanpa runtime framework, jadi ia calon yang jauh lebih mudah untuk CSP ketat berbanding aplikasi React yang di-hydrate. Lihat [halaman projek National E-Waste Circularity Platform](/work/e-waste-circularity-platform).",
        "Audit yang sama mengetatkan satu-satunya endpoint di laman ini yang menerima input. Mesej borang hubungan sudah dihadkan kepada 5,000 aksara, tetapi nama, e-mel dan subjek tiada had. Kini ia dihadkan kepada 200, 320 dan 200 aksara, dan baris baharu ditolak dalam ketiga-tiganya; subjek dimasukkan ke dalam header e-mel. Komen dalam route mencatatkan bahawa perkhidmatan e-mel menerima JSON dan bukan SMTP mentah, jadi header injection tidak boleh dieksploitasi, dan bahawa nilai itu tetap tidak sepatutnya membawa baris baharu ke dalam header tanpa mengira siapa yang menghuraikannya selepas itu.",
        "Urutan yang saya cadangkan: tambah header yang tidak boleh merosakkan apa-apa dahulu, hari ini; tulis mengapa CSP belum ada; kemudian lakukan kerja nonce sebagai perubahan tersendiri, diuji terhadap skrip tema, dan bukannya menyelitkannya ke dalam perubahan lain.",
      ],
    },
  ],
};
