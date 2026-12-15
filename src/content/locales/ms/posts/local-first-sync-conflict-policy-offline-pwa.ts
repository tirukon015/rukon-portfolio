// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Dasar Konflik Bertulis untuk Aplikasi Stesen Kerja Local-First",
  "description": "Cara PWA offline-first menulis secara tempatan dahulu, menyegerak dengan pemasanya sendiri dan backoff, dan menyelesaikan konflik dengan satu peraturan bagi setiap jenis data.",
  "tags": [
    "Local-first",
    "Penyegerakan",
    "IndexedDB",
    "Luar talian",
    "Penyelesaian konflik",
    "PWA",
  ],
  "seoTitle": "Penyegerakan Local-First dan Dasar Konflik untuk PWA Luar Talian",
  "sections": [
    {
      "heading": "Kekangannya: pencetakan tidak boleh sekali-kali menunggu pelayan",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) ialah stesen kerja pencetakan label. Setiap PC menyimpan templat, peraturan pengesanan model, tetapan dan sejarah cetakannya sendiri dalam IndexedDB, dan mencetak daripadanya dengan atau tanpa rangkaian. Backend menambah pentadbiran berpusat: pentadbir menyunting templat sekali, setiap stesen kerja menerimanya, dan setiap label yang dicetak direkodkan secara berpusat.",
        "Kedua-dua fakta itu saling bertentangan. Jika penyegerakan berada pada laluan cetakan, gangguan internet akan menghentikan barisan. Jika penyegerakan sekadar difikirkan kemudian, dua stesen kerja menyunting templat yang sama secara luar talian dan satu suntingan hilang tanpa disedari sesiapa. Artikel ini tentang jalan tengah: enjin penyegerakan yang tidak pernah menyekat pencetakan, dan dasar konflik yang ditulis, deterministik dan berbeza bagi setiap jenis data. Ia untuk sesiapa yang membina aplikasi berkeupayaan luar talian di mana beberapa peranti berkongsi konfigurasi.",
      ],
    },
    {
      "heading": "Tempatan dahulu, kemudian outbox",
      "body": [
        "Setiap penulisan pergi ke pangkalan data tempatan dahulu, dan penulisan itulah yang dikira. Menyimpan templat menyimpannya secara tempatan, serta-merta, dan aplikasi terus berjalan. Pada masa yang sama, event yang menerangkan perubahan itu dimasukkan ke dalam stor outbox. Hasil cetakan ditulis sebagai rekod sejarah dengan flag `synced` ditetapkan kepada false. Pangkalan data tempatan mempunyai tiga stor untuk ini: stor kunci-nilai untuk templat, peraturan, sesi dan keadaan penyegerakan; sejarah cetakan; dan outbox.",
        "Enjin penyegerakan ialah objek berasingan dengan pemasanya sendiri. Ia tidak pernah dipanggil daripada laluan imbas-untuk-cetak, dan laluan cetakan mempunyai ujian yang gagal jika apa-apa di dalamnya membuat permintaan rangkaian. Penyegerakan boleh perlahan, gagal atau dimatikan, dan pencetakan berkelakuan sama sahaja.",
      ],
    },
    {
      "heading": "Satu larian penyegerakan: push, kemudian pull",
      "body": [
        {
          "steps": [
            "Jika luar talian: tanda luar talian, cuba lagi kemudian",
            "Push sehingga 200 rekod sejarah yang belum disegerakkan dan 100 event outbox, serta metadata stesen kerja",
            "Tanda sejarah yang diakui sebagai disegerakkan; buang event yang diakui; rekod event yang ditolak bersama sebabnya",
            "Minta konfigurasi yang lebih baharu daripada versi tempatan",
            "Jika lebih baharu: terapkannya di bawah dasar konflik",
            "Simpan versi konfigurasi dan masa penyegerakan terakhir",
          ],
        },
        "Push sebelum pull itu penting. Jika stesen kerja melakukan pull dahulu, templat pelayan yang lebih baharu boleh menggantikan suntingan tempatan yang belum di-push. Push dahulu bermakna pelayan telah melihat suntingan tempatan sebelum ia menjawab dengan pandangannya sendiri.",
        "Pull mempunyai versi. Stesen kerja menghantar versi konfigurasi yang dipegangnya; pelayan menjawab \"tidak berubah\" atau menghantar konfigurasi yang lebih baharu. Konfigurasi juga dipecahkan mengikut modul: stesen kerja hanya melakukan pull konfigurasi modul label peranti jika akaunnya memegang modul itu.",
        "Larian berlaku satu saat selepas permulaan, setiap lima minit semasa terbiar, setengah saat selepas pelayar mencetuskan event `online`nya, dan apabila seseorang menekan \"Sync now\" pada panel System. Kegagalan hanya menjadualkan retry, dengan backoff:",
        {
          "caption": "5 s, 15 s, 1 min, 5 min, kemudian setiap 30 min sehingga larian berjaya.",
        },
      ],
    },
    {
      "heading": "Dasar konflik, satu peraturan bagi setiap jenis data",
      "body": [
        "Tiada satu strategi konflik yang betul. Peraturan yang betul bergantung pada siapa yang memiliki data dan apa kosnya jika sesuatu perubahan hilang. Jadi setiap jenis data mendapat peraturannya sendiri, dan peraturan itu ada dalam dokumentasi dan dalam komen kod di atas fungsi yang menerapkannya.",
        {
          "head": [
            "Data",
            "Peraturan",
            "Sebab",
          ],
          "rows": [
            [
              "Templat",
              "Penulis terakhir menang bagi setiap templat, mengikut updatedAt; suntingan tempatan yang kalah disimpan di sebelah pemenang",
              "Disunting oleh pentadbir di stesen berbeza; suntingan ialah kerja yang dilakukan seseorang",
            ],
            [
              "Peraturan pengesanan",
              "Senarai pelayan menang; senarai tempatan sebelumnya disandarkan",
              "Ditadbir secara berpusat; stesen kerja tidak boleh menyimpang",
            ],
            [
              "Sejarah cetakan",
              "Append-only; pelayan membuang pendua mengikut id rekod",
              "Rekod perkara yang telah berlaku; tidak pernah disunting",
            ],
            [
              "Tetapan",
              "Tidak pernah disegerakkan",
              "Kalibrasi, ketumpatan dan rentak milik pencetak fizikal di sebelah PC itu",
            ],
          ],
        },
        "Templat memerlukan perhatian paling teliti. Apabila versi pelayan lebih baharu, ia menggantikan versi tempatan, dan versi tempatan kekal dalam sejarah versi templat itu sendiri, jadi pemulihan masih boleh dilakukan. Apabila versi tempatan lebih baharu dan berbeza daripada versi pelayan, versi tempatan dikekalkan, dan versi pelayan diimport di sebelahnya sebagai templat berasingan bernama `<name> (server <date>)`. Tiada apa-apa yang ditulis ganti secara senyap; pentadbir melihat kedua-duanya dan membuat keputusan. Templat terbina dalam yang tidak diketahui pelayan dibiarkan.",
        "Peraturan sengaja dibuat lebih ringkas. Stesen kerja yang mempunyai tafsirannya sendiri tentang awalan siri mana bermaksud model mana akan mencetak label yang salah, jadi pelayan menang. Tetapi senarai tempatan yang digantikan disimpan di bawah kunci sandaran dahulu, jadi jika perubahan berpusat itu satu kesilapan, senarai lama masih boleh diperiksa pada stesen kerja.",
        "Tetapan ialah pengecualian yang disengajakan. Ofset kalibrasi diukur pada satu pencetak. Menyegerakkannya ke pencetak lain akan menyebabkan pencetak itu mencetak tidak di tengah.",
      ],
    },
    {
      "heading": "Menjadikan retry selamat",
      "body": [
        "Push boleh gagal selepas pelayan memprosesnya, contohnya apabila respons hilang. Larian seterusnya menghantar rekod yang sama sekali lagi. Setiap rekod sejarah dan setiap event outbox membawa id yang dijana klien, dan pelayan menganggap id berulang sebagai sudah selesai. Ujian pelayan menyemak bahawa push kelompok yang sama dua kali hanya menyimpannya sekali.",
        "Dua kes yang kurang jelas perlu dikendalikan. Jika pelayan menolak event, contohnya templat yang gagal pengesahan, event itu kekal dalam outbox bersama ralat dan bilangan percubaannya dan bukannya hilang, jadi masalah itu kelihatan. Jika pelayan menolak baris sejarah kerana akaun tiada akses kepada modul itu, baris tersebut ditanda sebagai telah dikendalikan secara tempatan dan bukannya dihantar semula selama-lamanya.",
        "Status yang dibawa oleh rekod sejarah, termasuk keadaan \"ditahan\" untuk label yang mungkin dicetak atau mungkin tidak, diterangkan dalam [pencetakan label berterusan dengan pembilang halaman](/blog/continuous-label-printing-page-counter-and-uncertain-jobs). Penyegerakan hanya merekodkannya. Ia tidak pernah memutuskannya.",
      ],
    },
    {
      "heading": "Apa yang berlaku apabila pelayan tiada",
      "body": [
        "Stesen kerja yang telah diperuntukkan but daripada cache dan IndexedDB, mencetak, terus merekod sejarah dan menyusun suntingan dalam baris gilir, dan menyegerak apabila pelayan kembali. Ini diliputi oleh ujian pelayar luar talian, yang diterangkan dalam [membuktikan PWA boleh but secara luar talian](/blog/testing-pwa-offline-boot-headless-chrome-devtools-protocol), dan oleh ujian penyegerakan untuk but luar talian, backoff dan peraturan konflik. Reka bentuk yang sama menjadikan pemulihan pelayan daripada sandaran boleh ditangani: setiap stesen kerja masih mempunyai datanya sendiri dan hanya menyambung semula penyegerakan, dan stesen kerja yang tokennya lebih baharu daripada sandaran itu diperuntukkan semula pada log masuk seterusnya, seperti yang diterangkan dalam [artikel peruntukan peranti](/blog/google-oidc-pkce-device-provisioning-revocable-tokens).",
        "Apa yang belum dilakukan ialah versi fizikal bagi perkara ini: stesen kerja yang dicabut daripada rangkaian di barisan, mencetak satu larian label sebenar, kemudian bersambung semula dan memaparkannya dalam sejarah berpusat. Itu sebahagian daripada pengesahan perkakasan yang masih perlu direkodkan.",
      ],
    },
  ],
};
