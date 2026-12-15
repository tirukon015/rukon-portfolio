// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mencetak Label dari Pelayar Melalui Web Bluetooth: Print Engine RPOMS",
  "seoTitle": "Mencetak Label dari Pelayar Melalui Web Bluetooth",
  "description": "Aliran imbas-ke-label yang memacu NIIMBOT B1 Pro terus dari Chrome tanpa aplikasi vendor atau backend. Kerja protokol, 116 ujian tanpa pencetak, dan pengajaran cetakan sebenar pertama.",
  "tags": [
    "Web Bluetooth",
    "TypeScript",
    "Perkakasan",
    "Vite",
    "Pengujian",
    "Kod Bar",
  ],
  "sections": [
    {
      "heading": "Tugasnya",
      "body": [
        "Di barisan pembaikan semula yang dijalankan oleh RPOMS, setiap router mendapat label dengan nombor sirinya sebagai kod bar, dan setiap kotak yang dibungkus mendapat label dengan nombornya sebagai kod QR. Pencetaknya ialah NIIMBOT B1 Pro, pencetak terma Bluetooth kecil yang menggunakan label 50 kali 30 mm. Laluan vendor ialah aplikasinya sendiri dan, secara praktikal, helaian Excel yang menyuapnya. Aliran kerja yang saya mahukan ialah: imbas nombor siri dengan pengimbas kod bar USB, dan label keluar. Tiada aplikasi, tiada hamparan, tiada pelayan dalam gelung itu.",
        "Web Bluetooth membolehkannya dari pelayar, dengan had sebenar: hanya Chrome dan Edge di desktop, tiada Firefox, tiada pelayar di iPhone, dan halaman mesti dihidangkan melalui HTTPS atau dari localhost. Untuk stesen kerja tetap di sebelah pencetak, had tersebut tidak menjadi masalah. Print engine ialah aplikasi Vite dan React yang berdiri sendiri, dibina dan disahkan secara berasingan sebelum apa-apa menyentuh RPOMS pengeluaran.",
      ],
    },
    {
      "heading": "Lapisan yang tidak mengetahui tentang satu sama lain",
      "body": [
        {
          "steps": [
            "Pengimbas USB",
            "ScannerService",
            "RouterPrintWorkflow",
            "TemplateService dan renderer",
            "PrintQueue",
            "Adapter B1 Pro",
            "Web Bluetooth",
            "Pencetak",
          ],
          "caption": "Pengimbas tidak pernah menyentuh Bluetooth; UI tidak pernah melihat frame atau opcode.",
        },
        "Lapisan peranti mengetahui pautan BLE, pengenalan, status dan jujukan cetakan, dan tidak boleh mengetahui tentang nombor siri atau templat. Perkhidmatan cetak ialah baris gilir FIFO, satu kerja pada satu masa, yang menahan kerja jika pencetak mengalami kerosakan dan mencuba semula apabila disambung semula. Perkhidmatan templat menyimpan templat JSON dalam milimeter, dengan elemen teks, logo, Code 128, QR, garisan dan segi empat tepat serta pengikatan `{{VARIABLE}}`, dan tidak boleh mengetahui tentang Bluetooth. Renderer menukar milimeter kepada titik dan menghasilkan raster satu bit untuk printhead 576 titik pada 300 dpi. Workflow menyambungkan imbasan kepada templat kepada baris gilir. UI hanya berkomunikasi dengan satu objek `PrintEngine`.",
        "Tiada apa-apa dalam teras yang mengimport React, dan penggunaan DOM terhad kepada transport Web Bluetooth dan satu shim persekitaran pelayar. Itulah yang membolehkan setiap modul lain berjalan dalam Node, dan begitulah ujian menjalankannya.",
      ],
    },
    {
      "heading": "116 ujian dan pencetak palsu",
      "body": [
        "Protokol itu terdiri daripada paket: frame dengan checksum, paket sambungan, bacaan pengenalan, kemudian baris data raster yang dikod dengan dua cara bergantung pada kandungannya, penamat halaman dan pengakuan. Semua itu boleh diuji tanpa pencetak, dan memang diuji. B1 Pro simulasi dalam helper ujian menjawab pengenalan dengan id model yang betul, menolak yang salah, menyemak bait tepat jujukan cetakan, memulangkan kod ralat, dan boleh dimatikan di tengah-tengah kerja untuk membuktikan baris gilir bertahan dan kemudian mencetak semula selepas sambungan semula tanpa menggandakan label.",
        "Suite lain meliputi pengekod kod bar, pengesahan templat dan raster, perkhidmatan pengimbas, penghurai julat kotak, daftar router yang mengesan model daripada nombor siri, versi stor templat dan pusingan penuh import-eksport, serta suite prestasi yang mencetak jadual masa render, bait raster dan bilangan paket bagi setiap templat. Halaman Router juga dipacu dalam Chrome headless sebenar dengan ketukan kekunci pengimbas yang disimulasikan.",
        {
          "label": "Apa yang dibuktikan oleh pencetak palsu",
          "text": "Pencetak simulasi membuktikan bahagian kami konsisten dengan dirinya sendiri. Hanya perkakasan sebenar yang membuktikan pencetak bersetuju. Dokumen protokol menandakan setiap fakta VERIFIED, REFERENCE atau UNVERIFIED bergantung pada sama ada ia disahkan daripada fail vendor atau pada unit kami sendiri, dilaporkan oleh projek yang mengesahkannya pada B1 Pro sebenar, atau disalin daripada sesuatu yang tidak berbuat demikian.",
        },
        "Protokol itu ditulis berdasarkan fail data peranti vendor sendiri dan dua projek Web Bluetooth sumber terbuka yang telah mengesahkan kerja mereka pada pencetak sebenar. Tiada kod disalin; yang digunakan semula ialah huraian tingkah laku.",
      ],
    },
    {
      "heading": "Pengimbas ialah papan kekunci yang menaip dengan sangat pantas",
      "body": [
        "Pengimbas kod bar USB ialah keyboard wedge: ia menaip nombor siri ke dalam medan yang sedang fokus dan kemudian menghantar Enter. Jadi perkhidmatan pengimbas mendengar satu input dan menganggap imbasan lengkap apabila Enter diterima. Itulah reka bentuknya. Kemudian, pada hari pertama dengan pengimbas sebenar, enam nombor siri yang diimbas berturut-turut tiba dalam satu nilai yang dipisahkan dengan ruang dan ditolak sebagai satu nombor siri yang tidak sah. Pengimbas ini tidak menghantar Enter.",
        "Perkhidmatan itu kini melengkapkan imbasan pada mana-mana yang berikut: Enter atau Enter numpad, Tab, pemisah baris yang diselitkan sebagai teks oleh sesetengah driver wedge, ruang putih dalam buffer, atau 120 ms senyap selepas taipan berkelajuan mesin di mana setiap kekunci tiba kurang daripada 40 ms antara satu sama lain. Nombor siri tidak pernah mengandungi ruang putih, jadi buffer yang memegang beberapa nombor dipecahkan kepada satu imbasan bagi setiap nombor siri, mengikut urutan. Taipan manusia tidak pernah layak untuk peraturan melahu, jadi nilai separuh taip seseorang tidak akan dihantar sendiri. Halaman ujian Scanner menunjukkan kekunci mentah yang dihantar pengimbas, kerana pengimbas seterusnya akan berbeza lagi.",
      ],
    },
    {
      "heading": "Apa yang diukur oleh cetakan sebenar pertama",
      "body": [
        "Label router ialah 132 paket baris, kira-kira 10.8 kB, dan dirender dalam lapan hingga sepuluh milisaat. Laporan perkakasan pertama menunjukkan kira-kira 2,294 ms untuk memindahkannya, dan 1,320 ms daripadanya disengajakan: tidur 10 ms selepas setiap satu daripada 132 paket, ditimbun di atas masa tulis. Pengatur rentak kini mengekalkan minimum 10 ms yang sama antara operasi tulis tanpa menambahkannya kepada operasi tulis yang sudah mengambil masa lebih lama. Tetapan yang lebih pantas wujud, rentak lebih kecil, tulis pantas, batching, dan ia kekal dimatikan sehingga penanda aras pada halaman Hardware menunjukkan sepuluh label baik daripada sepuluh. Tiada peningkatan kelajuan perkakasan didakwa sehingga angka itu wujud.",
        "Perkara lain yang diajar oleh cetakan pertama: selepas setiap label, pencetak menyuap kertas keluar dan menariknya semula sebelum label seterusnya, tidak seperti aplikasi vendor. Puncanya ialah satu kerja pencetak bagi setiap label. Pencetakan berterusan, menghantar label yang menunggu sebagai satu kerja, kini menjadi lalai.",
        {
          "head": [
            "Disemak pada pencetak sebenar",
            "Status",
          ],
          "rows": [
            [
              "Sambung, kenal pasti (model 4097, 300 dpi, kepala 576 titik)",
              "Disahkan",
            ],
            [
              "Satu label router, jujukan penuh dengan setiap pengakuan",
              "Disahkan",
            ],
            [
              "Kualiti label, salinan, kod ralat, pemulihan selepas kitaran kuasa, penanda aras kelajuan",
              "Belum dilakukan pada perkakasan",
            ],
          ],
          "caption": "Status setakat 24 September 2026. Tingkah laku perisian bagi setiap baris diuji terhadap simulator.",
        },
      ],
    },
    {
      "heading": "Sempadan dengan RPOMS",
      "body": [
        "RPOMS pengeluaran tidak disentuh semasa ini disahkan. Sempadan integrasi ialah dua pembekal data baca sahaja: diberi nombor siri, pulangkan data cetakan router atau keputusan tidak dijumpai; diberi nombor kotak, pulangkan kotak itu. Tidak dijumpai ialah keputusan biasa, bukan pengecualian: pekerja melihat mesej, tiada apa-apa dicetak, dan medan imbasan sedia semula. Pengesahan, dan siapa yang boleh menyunting templat, adalah milik RPOMS, sebab itulah aplikasi berdiri sendiri itu tiada log masuk semasa artikel ini ditulis.",
        "Keseluruhannya ialah beberapa ribu baris TypeScript tanpa framework ditambah UI yang nipis. Jika anda memacu perkakasan dari pelayar, dua keputusan yang akan saya ulangi ialah memastikan lapisan protokol bebas daripada apa-apa yang tahu apa itu label, dan mencatat bagi setiap fakta protokol dari mana anda mempelajarinya.",
        "Sistem yang dilayaninya diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
    {
      "heading": "Kemas kini: apa yang berubah selepas ini ditulis",
      "body": [
        "Artikel ini menerangkan engine itu seperti keadaannya pada akhir September 2026, ketika laluan cetakan disahkan dengan 116 ujian dan satu label sebenar. Sejak itu, engine tersebut telah mendapat backend Node.js dan PostgreSQL pilihan dengan log masuk Google, penyediaan peranti dan penyegerakan, modul kedua untuk label peranti, dan halaman relay yang membolehkan aplikasi web lain mencetak melalui stesen kerja yang terbuka. Ia di-deploy pada pelayan Ubuntu yang dihos sendiri di print.rukon.dev, dan suite ujian telah berkembang kepada 218 ujian aplikasi dan 26 ujian backend.",
        "Apa yang tidak berubah: laluan imbas-ke-cetak masih tidak membuat sebarang permintaan rangkaian, dan RPOMS masih tidak membekalkan data kepada engine itu. Keadaan semasa, dengan apa yang sudah langsung dan apa yang belum, terdapat dalam [kajian kes Print Engine](/work/rpoms-print-engine).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
