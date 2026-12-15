// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Log Audit Append-Only Yang Menyimpan Apa Yang Dipadam",
  "description": "Log audit RPOMS merekod siapa yang bertindak, daripada sesi yang ditandatangani, dan snapshot apa yang dibuang oleh setiap tindakan memusnah, menjadikan pemadaman tidak boleh balik kepada boleh dipulihkan.",
  "tags": [
    "Log Audit",
    "PostgreSQL",
    "Integriti Data",
    "Keselamatan",
    "Reka Bentuk Pangkalan Data",
  ],
  "seoTitle": "Log Audit Yang Menjadikan Pemadaman Boleh Dipulihkan",
  "sections": [
    {
      "heading": "Satu-satunya bukti pemadaman ialah ketiadaannya",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan baik pulih penghala, membenarkan sebilangan kecil pemadaman yang sah. Super admin boleh membuang laporan pengeluaran harian yang difailkan secara silap, admin boleh memadam penghala yang tersalah taip atau mengosongkan kotak yang dibungkus secara tidak sengaja. Sehingga September 2026, tiada satu pun direkod. Audit kod menyenaraikannya sebagai SEC-04: tiada pelaku, tiada masa, dan tiada cara untuk membezakan pembetulan yang disengajakan daripada kesilapan, atau daripada seseorang yang menggunakan cookie yang sepatutnya telah dibatalkan.",
        "Ia juga tidak boleh dibaiki dahulu. Cookie sesi pada masa itu sama bagi setiap admin, jadi tiada identiti untuk dikaitkan dengan apa-apa. Log audit dibuat selepas kerja semula sesi dalam [Dari Cookie Tetap Setiap Role kepada Sesi Bertandatangan HMAC Yang Tamat Tempoh](/blog/hmac-signed-session-cookies-without-a-library). Artikel ini untuk sesiapa yang menambah jejak audit pada aplikasi yang membenarkan orang memadam rekod.",
      ],
    },
    {
      "heading": "Siapa: dibaca daripada sesi, tidak pernah daripada permintaan",
      "body": [
        "Setiap entri merekod role dan id sesi pelaku, dibaca di pelayan daripada cookie yang ditandatangani. Tiada apa-apa dalam badan permintaan boleh mendakwa sebagai seseorang. Dua role masing-masing berkongsi satu kata laluan, jadi role sahaja tidak dapat membezakan dua admin, tetapi id per sesi boleh. Jika sesuatu cookie didapati bocor, setiap tindakan yang diambil dengannya boleh disenaraikan.",
        "Setiap baris juga mempunyai masa, tindakan, entiti dan id-nya, snapshot, dan medan butiran. Tindakan ialah lajur teks biasa dengan union TypeScript di atasnya, jadi menambah tindakan tidak memerlukan migrasi, dan deployment lama yang membaca jadual hanya akan melihat rentetan yang belum pernah dilihatnya.",
      ],
    },
    {
      "heading": "Apa yang ada: snapshot diambil sebelum tindakan",
      "body": [
        "Separuh yang lebih berguna bukanlah siapa, tetapi apa. Setiap tindakan memusnah membawa snapshot rekod seperti keadaannya sebelum tindakan itu:",
        {
          "head": [
            "Tindakan",
            "Snapshot",
            "Kenapa ia penting",
          ],
          "rows": [
            [
              "`report.delete`",
              "keseluruhan laporan",
              "satu-satunya tindakan yang boleh membuang sehari sejarah pengeluaran",
            ],
            [
              "`router.delete`",
              "baris daftar",
              "model, siapa yang menerimanya, tarikh dan kotaknya",
            ],
            [
              "`box.empty`",
              "nombor siri yang dikandungnya",
              "membuka bungkusan mengosongkan nombor kotak setiap penghala, jadi penghala mana yang berada di dalamnya hanya wujud dalam medan yang sedang dikosongkan",
            ],
            [
              "`box.rename`",
              "dari, kepada, dan bilangannya",
              "tarikh bungkus yang bergerak bersama kotak mengubah hari mana ia dibilkan",
            ],
            [
              "`settings.update`",
              "sebelum dan selepas",
              "satu tetapan menentukan cara kotak pembungkusan ditolak daripada stok, dan oleh itu mengubah angka yang diterbitkan",
            ],
          ],
        },
        "Kerja seterusnya meluaskannya kepada pemadaman pekerja, pelarasan stok, model, pelanggan dan peraturan nombor siri, serta pemadaman penghantaran, yang merekod keseluruhan penghantaran. Dengan snapshot, pemadaman berubah daripada tidak boleh balik kepada boleh dipulihkan: skrip baca sahaja mencetak semula rekod daripada log, dan memasukkannya semula melalui skrin biasa akan memulihkannya.",
      ],
    },
    {
      "heading": "Append-only, dalam erti kata yang ketat",
      "body": [
        "Modul audit mengeluarkan `CREATE TABLE`, `CREATE INDEX` dan `INSERT`, dan tiada yang lain. Tiada laluan kod yang membuang baris audit dan tiada migrasi yang menyentuh jadual itu. Apabila salinan staging dikemas kini daripada production, skrip kemas kini tidak pernah menyalin log audit.",
        "Dua indeks jadual itu dicipta secara biasa semasa penggunaan pertama, yang kelihatan seperti melanggar peraturan yang saya gunakan di tempat lain iaitu tidak sekali-kali membina indeks semasa aplikasi bermula. Peraturan itu wujud kerana `CREATE INDEX` biasa mengunci jadual yang sedang digunakan oleh pertanyaan lain. Jadual ini baru sepenuhnya dan kosong ketika dibina, jadi tiada apa-apa yang boleh mengunci sesiapa.",
      ],
    },
    {
      "heading": "Ia tidak pernah melontar ralat, dan itu satu pertukaran",
      "body": [
        {
          "caption": "Bentuk recordAudit, dipermudahkan.",
        },
        "Jika penulisan audit boleh menggagalkan operasinya, gangguan kecil pada satu jadual ini boleh menghalang super admin daripada membetulkan laporan: log yang menjadikan sistem tebusan kerana urusan pembukuannya sendiri. Jadi kegagalan dilog dengan jelas ke konsol pelayan, yang turut dikumpul, dan operasi diteruskan.",
        {
          "label": "Apa kosnya",
          "text": "Oleh kerana penulisan boleh gagal tanpa menghentikan tindakan, log ini ialah rekod yang sangat baik tentang apa yang berlaku, bukan bukti bahawa tiada perkara lain yang berlaku. Menjadikannya berautoriti bermakna menulisnya dalam transaksi yang sama dengan operasi yang diterangkannya. Itu berbaloi dilakukan bagi setiap laluan, dan kod menyatakannya di tempat yang akan dilihat oleh pembaca akan datang.",
        },
        "Satu laluan sudah berfungsi begitu. Pemindahan stok Ecommerce turut dilog di sini, kerana ia mengubah angka stok yang diterbitkan dan tidak boleh dibatalkan dengan melakukannya sekali lagi, tetapi rekod berautoritinya ialah jadual peristiwa berasingan yang ditulis dalam transaksi pemindahan itu sendiri. Entri log umum ialah salinan usaha terbaik di tempat yang memang sudah dilihat oleh operator.",
      ],
    },
    {
      "heading": "Jika anda menambahnya",
      "body": [
        {
          "items": [
            "Kaitkan pelaku berdasarkan bacaan pelayan sendiri terhadap sesi, tidak pernah daripada payload.",
            "Ambil snapshot rekod sebelum tindakan memusnah. Snapshot itulah yang menjadikan log berguna untuk pemulihan, bukan sekadar untuk menyalahkan.",
            "Jadikan jadual append-only dalam kod, dan jauhkannya daripada salinan yang dibuat untuk ujian.",
            "Putuskan secara eksplisit sama ada log boleh menyekat tindakan, dan tulis keputusan itu di tempat ia dikuatkuasakan.",
          ],
        },
        "Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms). Log audit ialah sebahagian daripada bukti bahawa sesuatu keluaran tidak kehilangan apa-apa, bersama semakan dalam [Membuktikan Keluaran Tidak Memadam Apa-apa](/blog/data-preservation-check-before-production-release).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
