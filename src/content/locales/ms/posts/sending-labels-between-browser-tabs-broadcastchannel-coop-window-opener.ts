// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menghantar Label dari Satu Aplikasi Web ke Tab Lain: BroadcastChannel, COOP dan window.opener",
  "description": "Cara RPOMS menghantar label router ke tab Print Engine yang memegang pencetak Bluetooth: mengapa iframe tersembunyi tidak berfungsi merentas laman, satu header dibuang dan apa yang dikatakan jawapan hilang.",
  "tags": [
    "BroadcastChannel",
    "Cross-Origin-Opener-Policy",
    "window.opener",
    "Web Bluetooth",
    "postMessage",
    "Keselamatan Pelayar",
  ],
  "seoTitle": "Mesej Antara Tab: BroadcastChannel, COOP dan window.opener",
  "sections": [
    {
      "heading": "Dua aplikasi, satu pencetak, satu tab yang memilikinya",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) mengawal NIIMBOT B1 Pro melalui Web Bluetooth. Sesi Bluetooth dimiliki oleh tepat satu tab pelayar, jadi tab yang menyambungkan pencetak ialah satu-satunya tab yang boleh mencetak. [RPOMS](/work/rpoms) berjalan pada laman lain, rpoms.internal-domain.com, dan halaman Printing baharunya memerlukan label dicetak selepas setiap imbasan yang disimpan. Oleh itu RPOMS mesti menyerahkan setiap label kepada tab Print Engine yang memegang pencetak, dan mendapat jawapan yang benar kembali.",
        "Print Engine sudah mempunyai relay untuk sistem inventori syarikat teknologi itu: halaman kecil pada origin enjin yang menghantar permintaan pada BroadcastChannel, dan tab enjin yang terbuka menjawab. Pautan RPOMS mengikut bentuk yang sama dengan protokol yang lebih ketat, dan membinanya mengajar tiga perkara tentang cara pelayar memisahkan dan mengasingkan halaman.",
      ],
    },
    {
      "heading": "Mengapa iframe tersembunyi tidak akan sampai ke tab",
      "body": [
        "Reka bentuk yang jelas ialah iframe tersembunyi Print Engine di dalam halaman RPOMS, supaya RPOMS boleh menghantar mesej kepadanya dan frame itu boleh menyiarkan kepada tab enjin. Ia tidak boleh berfungsi merentas laman. Chrome, Firefox dan Safari memisahkan BroadcastChannel mengikut laman peringkat atas: frame print.rukon.dev yang dibenamkan dalam rpoms.internal-domain.com mendapat saluran kosongnya sendiri dan tidak pernah sampai ke tab print.rukon.dev. Storage Access API tidak mengubahnya; Chrome boleh melaporkan akses storan diberikan untuk cookie sementara saluran itu kekal terpisah.",
        "Frame hanya berfungsi apabila kedua-dua aplikasi berada pada laman yang sama, dan com.my ialah public suffix, jadi print.rpoms.internal-domain.com di bawah rpoms.internal-domain.com akan layak manakala print.rukon.dev tidak akan pernah layak. Hosting untuk itu sudah ditulis (snippet nginx dengan senarai frame-ancestors dan tanpa X-Frame-Options), tetapi ia belum di-deploy, jadi frame dimatikan. Apabila frame tetap dimuatkan merentas laman, halaman pautan membandingkan origin, tidak membuka saluran, dan menjawab setiap cetakan dengan ok false dan reason embedded. Tiada apa-apa dicetak secara senyap.",
      ],
    },
    {
      "heading": "Bentuk tetingkap, dan header yang merosakkannya",
      "body": [
        "Bentuk yang disokong ialah tetingkap. RPOMS membuka halaman pautan enjin dengan window.open dan membiarkannya terbuka. Halaman itu dokumen peringkat atas pada origin Print Engine sendiri, jadi ia first-party: ia berkongsi partisi storan dan BroadcastChannel tab enjin, tidak kira di laman mana RPOMS berada. Mesej mengalir dari RPOMS ke pautan melalui postMessage, dari pautan ke tab enjin melalui saluran, dan kembali semula.",
        "Ujian live pertama pada 19 Oktober tidak mencetak apa-apa dan memaparkan \"Open this from RPOMS\". Puncanya ialah Cross-Origin-Opener-Policy same-origin, header pengukuhan yang dihantar enjin pada setiap halaman. Dokumen dengan polisi itu yang dibuka oleh origin lain diletakkan dalam browsing-context group baharu, dan window.opener menjadi null, jadi pautan tidak akan dapat menjawab RPOMS. Pembetulannya ialah menghidangkan halaman pautan, dan kemudian laluan masuk tab, dengan header aplikasi tanpa COOP, manakala setiap laluan lain mengekalkannya. Framing kekal dilarang pada halaman itu dan content security policy tidak berubah; satu-satunya yang dilepaskan ialah pengasingan opener pada halaman yang tidak memegang data sesi dan tidak mencetak apa-apa sendiri.",
        {
          "label": "Disemak, bukan diandaikan",
          "text": "RPOMS tidak boleh membuka tetingkap dengan noopener, dan halaman RPOMS sendiri juga tidak boleh menghantar COOP same-origin (same-origin-allow-popups tidak mengapa). Service worker tidak pernah menjawab laluan pautan, jadi tab sentiasa mendapat headernya daripada nginx dan tidak pernah shell yang di-cache dengan COOP.",
        },
      ],
    },
    {
      "heading": "Daripada tetingkap pautan kepada tab enjin itu sendiri",
      "body": [
        "Bentuk tetingkap berfungsi tetapi membuka halaman jangka pendek bagi setiap sesi. Langkah seterusnya membenarkan tab Print Engine yang dibuka oleh RPOMS menjawab RPOMS secara terus: butang Print Engine membuka enjin sebagai tab biasa pada laluan masuk khusus, atau mencari tab yang dibukanya sebelum ini tanpa memuat semula. Tab itu menggunakan protokol pautan melalui window.opener dan menghantar setiap label pada saluran relay router kepada mana-mana tab yang memegang pencetak. Ia menyatakan ready semasa bermula dan setiap kali operator meninggalkannya, jadi halaman RPOMS yang dimuat semula menemuinya semula.",
        "Semakan versi pertama menemui empat kecacatan yang patut direkodkan. Hostname preview Vercel telah diterima sebagai origin, dan hostname Vercel diberi kepada siapa cepat dia dapat, jadi corak seperti itu boleh sepadan dengan halaman sesiapa sahaja; production kini hanya menerima rpoms.internal-domain.com dan subdomainnya, dan origin loopback hanya apabila enjin itu sendiri dihidangkan dari loopback. COOP telah dibuang di semua tempat; kini ia kembali pada setiap laluan kecuali laluan masuk tab. Pengendalian kitaran hayat membenarkan ping bertindih; kini satu ping berjalan pada satu masa, setiap pemasa dikosongkan semasa ditutup, dan pada pagehide setiap label yang masih menunggu dijawab \"not confirmed\" dan RPOMS diberitahu tiada enjin dipautkan. Dan pautan tab menjadi chunk tersendiri, dimuatkan hanya apabila tab mempunyai opener pada laluan masuk: 201 bait mentah ditambah pada muatan awal dan bukannya 3,334.",
      ],
    },
    {
      "heading": "Apa yang boleh dikatakan oleh jawapan yang hilang",
      "body": [
        "Peraturan paling sukar dalam protokol ini adalah tentang senyap. RPOMS menghantar label sebaik sahaja penyimpanannya sendiri menjawab, dan balasan enjin mungkin tidak pernah tiba: tab mungkin sedang ditutup, pencetak mungkin sedang di tengah kerja, pautan mungkin telah berpindah ke tab lain. Tingkah laku RPOMS sebelum ini menandakan imbasan sedemikian sebagai tidak disimpan, yang tidak benar, kerana penyimpanan sudah di-commit. Jawapan yang hilang kini berstatus tidak diketahui, dan jawapan lewat daripada tab enjin yang dipautkan oleh halaman itu sebelum ini masih sampai ke labelnya walaupun tab lain telah menjadi pautan.",
        "Cetak semula mengikut kejujuran yang sama. Butang Print again RPOMS menghantar bendera cetak semula yang membenarkan imbasan yang sama dihantar dua kali, tetapi ia tidak pernah mengatasi polisi pendua enjin sendiri, kerana pautan tidak boleh mengesahkan siapa yang meminta. Di bawah polisi block, label itu menunggu di halaman Router enjin dengan nota yang menyatakan RPOMS memintanya, dan RPOMS diberitahu bahawa cetakan semula menunggu dalam Print Engine. Ia hanya dicetak apabila operator menekan Print di sana.",
        {
          "items": [
            "BroadcastChannel dipisahkan mengikut laman peringkat atas; frame merentas laman mempunyai saluran kosong.",
            "COOP same-origin memutuskan window.opener; buang ia hanya pada satu laluan yang mesti menjawab opener.",
            "Terima origin yang tepat, jangan sekali-kali corak ke atas domain hosting yang dikongsi.",
            "Jawapan yang hilang ialah tidak diketahui, tidak pernah tidak disimpan dan tidak pernah dicetak.",
          ],
        },
      ],
    },
  ],
};
