// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Portal Permintaan Stok dengan State Machine dan Log Peristiwa",
  "description": "Kitaran hayat di sebalik portal Ecommerce RPOMS: jadual peralihan, state terminal, void yang membalikkan, suntingan bersemak versi dan satu peristiwa bagi setiap langkah.",
  "tags": [
    "Aliran Kerja",
    "State Machine",
    "Jejak Audit",
    "Inventori",
    "TypeScript",
  ],
  "seoTitle": "Aliran Permintaan Stok: State Machine, Peristiwa, Void",
  "sections": [
    {
      "heading": "Masalahnya: permintaan yang bertukar tangan",
      "body": [
        "Selain barisan baik pulih yang menjadi tujuan asalnya, RPOMS mempunyai pengguna kedua: pasukan Ecommerce yang memerlukan router, atau kotak bermeterai berisi sepuluh, untuk dijual. Pada September 2026 saya membina portal permintaan untuk mereka, dan mereka telah menggunakannya untuk permintaan sebenar sejak itu.",
        "Permintaan ialah aliran kerja kecil yang melibatkan beberapa tangan: pasukan Ecommerce membuatnya, admin membuat keputusan, admin menyediakan router yang tepat, dan stok bergerak. Kesilapan dibetulkan selepas itu. Artikel ini tentang reka bentuk kitaran hayat di bawahnya: di mana state dan peralihan ditakrifkan, bagaimana pembetulan berfungsi tanpa menulis semula sejarah, dan bagaimana setiap langkah direkodkan. Ia untuk sesiapa yang membina aliran kerja kelulusan yang menggerakkan stok fizikal.",
      ],
    },
    {
      "heading": "Aliran, langkah demi langkah",
      "body": [
        {
          "steps": [
            "Buat permintaan (Ecommerce)",
            "Lulus atau tolak (admin, dengan catatan)",
            "Sediakan router tepat mengikut nombor siri atau kotak",
            "Pindahkan daripada sumber yang dipilih",
            "Void atau sunting, dengan sebab",
          ],
        },
        "Membuat permintaan memerlukan jenis (ROUTER atau BOX), model, kuantiti, tarikh diperlukan dan nota, dan memulangkan rujukan dokumen bernombor. Penomboran diterangkan dalam [Nombor Permintaan Bulanan yang Tidak Pernah Melangkau](/blog/gapless-monthly-request-numbers-in-postgres). Portal peminta ialah build berasingan yang dikunci daripada kod yang sama, dan ia hanya menunjukkan permintaan mereka sendiri: tiada paras stok dan tiada skrin admin. Mereka dimaklumkan apabila permintaan diluluskan, ditolak atau dipindahkan.",
        "Penyediaan ialah tempat permintaan bertemu router sebenar. Admin mengimbas nombor siri, atau mengimbas kotak dan nombor sirinya diselesaikan daripada daftar. Setiap router disemak sebelum disediakan: ia mesti ada dalam daftar atau boleh dikenal pasti oleh peraturan pengesanan, model yang diminta, belum dihantar, belum dipindahkan, dan sesuai dengan sumber yang dipilih. Pemindahan dari stor, contohnya, menolak router yang tiada dalam kotak. Penyediaan hanya menulis baris yang disediakan. Tiada apa-apa ditolak sehingga pemindahan, dan pemindahan itu sendiri dirancang dan dilaksanakan seperti yang diterangkan dalam [Pratonton dan Commit daripada Pelan yang Sama](/blog/one-pure-function-for-preview-and-commit).",
      ],
    },
    {
      "heading": "Peralihan sebagai jadual, bukan if yang bertaburan",
      "body": [
        "Setiap pergerakan yang dibenarkan ditulis dalam satu jadual. Apa-apa yang tidak disenaraikan ditolak:",
        {
          "caption": "src/lib/ecommerce.ts.",
        },
        "Pergerakan yang ditolak mendapat sebab yang boleh diambil tindakan oleh admin, bukan ralat generik. Pemindahan kedua bagi permintaan yang sama menyatakan bahawa stok telah ditolak sekali dan tidak akan ditolak lagi. Pemindahan bagi permintaan yang masih menunggu menyatakan ia mesti diluluskan dahulu. Fungsi itu memulangkan sebab dan bukannya throw, jadi setiap route menentukan status HTTP.",
        "REJECTED dan TRANSFERRED sengaja dijadikan terminal. Pemindahan yang dimasukkan secara silap tidak dibetulkan dengan mengembalikan permintaan ke APPROVED, yang akan meninggalkan potongan dalam sejarah stok tanpa apa-apa penjelasan. Ia dibetulkan dengan cara RPOMS membetulkan sebarang ralat stok, dengan entri pengimbang yang membiarkan kedua-dua rekod kelihatan.",
      ],
    },
    {
      "heading": "Void ialah soft delete yang membalikkan",
      "body": [
        "Mana-mana permintaan yang belum di-void boleh di-void, dan void dua kali tidak mengubah apa-apa. VOIDED ialah soft delete: baris dan sejarahnya kekal dalam fail, dan permintaan itu tidak lagi dikira sebagai aktif. Pemindahan yang di-void tidak lagi dikira dalam apa-apa yang diberikan kepada Ecommerce, dan stok yang diambilnya dipulihkan dengan menyongsangkan pelan yang benar-benar dilaksanakan, ditulis sebagai baris lejar berlabel pembalikan. Permintaan yang di-void mengekalkan nombor dokumennya, kerana dokumen itu pernah wujud, tetapi tidak lagi memegangnya untuk bulan itu.",
        "Suntingan dibenarkan semasa permintaan masih terbuka, dan selepas pemindahan melalui pembalikan yang sama. Kedua-dua void dan suntingan memerlukan sebab. Kedua-duanya membawa versi permintaan yang sedang dilihat oleh admin; jika permintaan itu berubah dalam masa itu, tindakan ditolak dengan \"This request was changed by someone else while you were working on it. Reload the page and try again. Nothing was changed.\"",
      ],
    },
    {
      "heading": "Setiap langkah ialah peristiwa",
      "body": [
        "Setiap langkah menulis baris ke `ecommerce_request_events`: CREATED, APPROVED, REJECTED, TRANSFERRED, EDITED, VOIDED dan TRANSFER_REVERSED, dengan status asal dan baharu, catatan, serta role dan sesi pelaku. Peristiwa pemindahan membawa pelan potongan yang dibekukan dan nombor siri yang bergerak, jadi sejarah menyatakan router mana yang pergi, bukan sekadar berapa banyak. Suntingan merekodkan medan yang berubah. Peristiwa membawa kunci operasi dengan unique index, jadi tindakan yang dicuba semula yang sudah di-commit dikenali dan bukannya direkodkan dua kali.",
        "Halaman permintaan menunjukkan peristiwa-peristiwa ini sebagai garis masa. Soalan \"siapa yang meluluskan ini, dan bila ia keluar?\" dijawab dengan membaca rekod, bukan dengan bertanya-tanya.",
        {
          "head": [
            "Perkara",
            "Di mana ia berada",
          ],
          "rows": [
            [
              "Pergerakan mana yang sah",
              "Satu jadual peralihan",
            ],
            [
              "Mengapa pergerakan ditolak",
              "transitionProblem(), dipulangkan sebagai ayat",
            ],
            [
              "Apa yang berlaku, oleh siapa",
              "Satu baris peristiwa bagi setiap langkah",
            ],
            [
              "Apa sebenarnya yang dilakukan pemindahan",
              "Pelan yang dibekukan pada peristiwanya",
            ],
            [
              "Membatalkan pemindahan",
              "Pembalikan yang dibina daripada pelan beku itu",
            ],
            [
              "Suntingan serentak",
              "Versi yang dibawa bersama setiap suntingan atau void",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Router yang tidak pernah dilihat oleh daftar",
      "body": [
        "Satu kes memerlukan peraturan tersendiri. Router yang diambil terus daripada inventori yang belum dibuka selalunya tidak pernah diimbas penerimaan, jadi ia tiada dalam daftar, dan penyediaan menolaknya serta menghantar admin ke skrin lain. Kini router sedemikian disediakan sebagai Not registered, dengan modelnya diambil daripada peraturan pengesanan, dan didaftarkan oleh pemindahan itu sendiri.",
        "Peraturan yang menjadi asasnya ialah router memasuki daftar sekali bagi setiap nombor siri, sama ada melalui imbasan penerimaan atau melalui laluan ini, dan tiada apa-apa lagi yang menolaknya daripada stok mentah untuk nombor siri itu. Setiap router yang tidak berdaftar memerlukan orang Handled By, iaitu pekerja aktif. Nama itu disimpan berasingan daripada pekerja yang menerima, jadi laporan harian tidak boleh mengiranya sebagai output yang diterima. Pendaftaran ialah insert-if-absent, dan hanya baris yang benar-benar diciptanya dikira terhadap stok. Nombor siri yang diterima oleh daftar sesaat lebih awal tidak dikenakan apa-apa.",
      ],
    },
    {
      "heading": "Apa yang boleh digeneralisasikan",
      "body": [
        {
          "items": [
            "Tulis peralihan yang dibenarkan sebagai data, dan tolak semua yang lain dengan sebab yang boleh diambil tindakan oleh seseorang.",
            "Jadikan state terminal di mana bergerak ke belakang akan menyembunyikan apa yang berlaku. Betulkan dengan entri pengimbang.",
            "Gunakan soft delete yang membalikkan kesannya, dan simpan rekodnya.",
            "Bawa versi bersama setiap suntingan, dan tolak yang lapuk.",
            "Rekodkan setiap langkah sebagai peristiwa bersama pelaku dan data yang bergerak.",
          ],
        },
        "Modul Ecommerce ialah sebahagian daripada [RPOMS](/work/rpoms) dan telah berada dalam release production sejak 28 September 2026.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
