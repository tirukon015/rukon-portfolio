// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Protokol Bluetooth NIIMBOT B1 Pro, Paket demi Paket",
  "description": "Format bingkai, checksum, paket sambungan, bacaan pengenalan dan urutan cetak V4 penuh untuk memacu NIIMBOT B1 Pro melalui Web Bluetooth, serta apa yang disahkan dan yang belum.",
  "tags": [
    "NIIMBOT",
    "Bluetooth Low Energy",
    "Web Bluetooth",
    "Protokol",
    "Pencetak terma",
    "TypeScript",
  ],
  "seoTitle": "Protokol BLE NIIMBOT B1 Pro: Bingkai dan Urutan Cetak",
  "sections": [
    {
      "heading": "Untuk siapa artikel ini",
      "body": [
        "Ini ialah rujukan protokol yang saya harap saya miliki semasa mula memacu NIIMBOT B1 Pro, pencetak label terma Bluetooth 300 dpi, terus dari pelayar untuk [RPOMS Print Engine](/work/rpoms-print-engine). NIIMBOT tidak menerbitkan protokolnya. Yang ada hanyalah aplikasi vendor itu sendiri dan beberapa projek sumber terbuka yang melakukan kejuruteraan terbalik ke atasnya. Jika anda mahu mencetak ke B1 Pro daripada kod anda sendiri, melalui Web Bluetooth atau mana-mana stack BLE lain, halaman ini menyenaraikan bait yang dihantar melalui udara dan urutan yang mesti dipatuhi.",
        "Seni bina keseluruhan, aliran kerja pengimbas dan persediaan ujian terdapat dalam artikel terdahulu, [Mencetak Label dari Pelayar melalui Web Bluetooth](/blog/printing-labels-from-the-browser-over-web-bluetooth). Artikel ini hanya merangkumi apa yang dihantar melalui talian.",
        {
          "label": "Sejauh mana perkara ini terbukti",
          "text": "Setiap fakta dalam nota protokol saya membawa tag. DISAHKAN bermaksud disahkan daripada fail data peranti vendor sendiri atau pada pencetak saya sendiri. RUJUKAN bermaksud projek rujukan melaporkan telah mengesahkannya pada B1 Pro sebenar, tetapi saya belum mengesahkannya pada pencetak saya. BELUM DISAHKAN bermaksud ia disalin daripada sumber yang tidak mengujinya pada model ini. Pada 24 September 2026, B1 Pro saya bersambung, mengenal pasti dirinya dan menyiapkan satu label router dengan setiap pengakuan diterima. Kod ralat, salinan di sisi pencetak dan kerja berbilang halaman pada unit saya masih belum diselesaikan.",
        },
        "Sumbernya ialah fail data peranti yang disertakan dalam aplikasi Windows NIIMBOT (id model, resolusi, julat ketumpatan, jenis kertas), serta dua projek berlesen MIT: iscarelli/niimbot-web-bluetooth, yang telah disahkan pada B1 Pro sebenar, dan MultiMote/niimbluelib, pustaka TypeScript di sebalik niim.blue. Saya tidak menyalin sebarang kod daripadanya. Saya menulis pelaksanaan saya berdasarkan kelakuan yang diterangkan olehnya.",
      ],
    },
    {
      "heading": "Pengangkutan: satu characteristic GATT, ditapis mengikut nama",
      "body": [
        "Pencetak mendedahkan satu service tersuai dan satu characteristic yang anda tulis dan langgan untuk notifikasi. Pada unit saya, nilainya ialah:",
        {
          "head": [
            "Item",
            "Nilai",
            "Tag",
          ],
          "rows": [
            [
              "Service",
              "e7810a71-73ae-499d-8c15-faa9aef0c3f2",
              "Disahkan",
            ],
            [
              "Characteristic",
              "bef8d6c9-9c21-4c9e-b632-bd58c1009f9f",
              "Disahkan",
            ],
            [
              "Sifat",
              "notify serta write without response",
              "Rujukan",
            ],
            [
              "Service diiklankan?",
              "Tidak: tapis pemilih mengikut awalan nama, bukan service",
              "Rujukan",
            ],
            [
              "Awalan nama",
              "B1 (dikongsi dengan B1 dan B1 SE)",
              "Disahkan",
            ],
          ],
        },
        "Baris terakhir itu penting. B1 biasa (id model 4096, 203 dpi) diiklankan di bawah awalan nama yang sama, jadi nama tidak sekali-kali dapat memberitahu anda bahawa anda sedang berkomunikasi dengan B1 Pro. Adapter saya membaca id model selepas bersambung dan menolak apa-apa yang bukan 4097, dengan ralat yang menamakan apa yang sebenarnya ditemui. Menghantar raster 300 dpi ke pencetak 203 dpi tidak gagal secara ketara. Anda cuma mendapat label yang salah.",
      ],
    },
    {
      "heading": "Format bingkai dan checksum",
      "body": [
        "Setiap arahan dan setiap balasan ialah bingkai: dua bait `0x55`, satu bait arahan, satu bait panjang, payload, checksum XOR satu bait dan dua bait `0xAA`. Checksum ialah arahan XOR panjang XOR setiap bait payload. Kedua-dua projek rujukan bersetuju tentang perkara ini.",
        {
          "caption": "Daripada frame.ts dalam print engine. Panjangnya satu bait, jadi payload tidak sekali-kali boleh melebihi 255 bait.",
        },
        "Penerimaan kurang kemas berbanding penghantaran. Satu notifikasi BLE boleh mengandungi beberapa bingkai, satu bingkai boleh terpecah merentas dua notifikasi, dan mungkin ada bait sesat di hadapannya. Parser saya menyimpan buffer, mengimbas untuk `55 55`, menunggu sehingga panjang yang diisytiharkan tiba, kemudian menyemak checksum dan trailer `AA AA`. Bingkai yang rosak dilaporkan dan parser bergerak ke hadapan satu bait lalu menyegerak semula pada `55 55` seterusnya dan bukannya membuang buffer.",
        "Satu-satunya pengecualian kepada format bingkai ialah paket sambungan, iaitu bait mentah `0x03` diikuti bingkai biasa untuk arahan `0xC1` dengan payload `01`: `03 55 55 C1 01 01 C1 AA AA`. Pencetak mungkin menjawabnya atau tidak, jadi adapter menunggu 200 ms sekali bagi setiap sambungan sebelum memulakan pengenalan. Penantian itu bagi setiap sesi, tidak sekali-kali bagi setiap label.",
      ],
    },
    {
      "heading": "Mengenal pasti pencetak",
      "body": [
        "Selepas bersambung, bacaan berikut menentukan apa yang berada di hujung sana:",
        {
          "head": [
            "Permintaan",
            "Balasan",
            "Payload",
            "Tujuan",
          ],
          "rows": [
            [
              "0xA5",
              "0xB5",
              "01",
              "Data status; versi protokol daripada bait 11 dan 12",
            ],
            [
              "0x40",
              "0x40 + sub",
              "08",
              "Id model, u16 big-endian (4097 = B1 Pro)",
            ],
            [
              "0x40",
              "0x40 + sub",
              "09 / 0C / 0B",
              "Firmware, versi perkakasan, nombor siri",
            ],
            [
              "0xDC",
              "0xDE",
              "03",
              "Keupayaan; bait 4-5 ialah lebar kepala cetak",
            ],
          ],
        },
        "Lebar kepala cetak berbaloi dibaca secara langsung. Jadual model niimbluelib menyenaraikan 567 titik untuk B1 Pro, manakala projek iscarelli membaca 576 daripada balasan keupayaan dan mengesahkan bahawa lajur pada atau melebihi 576 tidak dicetak. Profil saya menggunakan 576 dan merekodkan amaran jika pencetak melaporkan nilai lain. Bacaan pengenalan itu sendiri (model 4097, versi firmware dan perkakasan) telah disahkan pada pencetak saya. Sama ada nilai 576 pada skrin datang daripada pencetak atau daripada nilai lalai profil tidak direkodkan, jadi nilai itu kekal bertag Rujukan.",
      ],
    },
    {
      "heading": "Urutan cetak V4 untuk satu label",
      "body": [
        "Inilah urutan yang menyiapkan label yang diakui pada pencetak saya. Setiap permintaan menunggu arahan balasan khususnya, dengan timeout, kecuali yang ditanda sehala.",
        {
          "steps": [
            "SetDensity 0x21 [1-5] -> balasan 0x31",
            "SetLabelType 0x23 [1 = sela] -> balasan 0x33",
            "PrintStart 0x01, 9 bait: halaman u16, empat sifar, warna halaman 0, kelajuan, 0 -> balasan 0x02",
            "PrintStatus 0xA3 sehala, kemudian tunggu 30 ms",
            "SetPageSize 0x13, 13 bait: baris u16, lajur u16, salinan u16, tujuh sifar -> balasan 0x14",
            "Baris imej sebagai paket 0x84 / 0x85, tanpa pengakuan",
            "PageEnd 0xE3 [01] -> balasan 0xE4",
            "Tinjau PrintStatus 0xA3 -> balasan 0xB3 sehingga pembilang halaman mencapai jumlah",
            "PrintEnd 0xF3 [01] -> balasan 0xF4",
          ],
          "caption": "Satu label 50 x 30 mm: 354 baris kali 576 lajur.",
        },
        "Tiga butiran di sini paling banyak memakan masa dalam projek rujukan dan mudah tersilap.",
        "Pertama, PrintStatus sehala dan jeda 30 ms sebelum SetPageSize. Kedua-dua rujukan melakukannya dan tiada satu pun yang menerangkannya. Saya mengekalkannya dan menandakannya sebagai keanehan rujukan. Pada 30 ms bagi setiap label, ia kurang daripada satu peratus masa cetakan.",
        "Kedua, tinjauan pembilang halaman sebelum PrintEnd. PageEnd diakui apabila pencetak telah menyimpan halaman dalam buffer, bukan apabila ia telah mencetaknya. PrintEnd menyuap label keluar, jadi menghantarnya sebaik sahaja PageEnd diakui akan memotong label itu lebih awal. Adapter meninjau PrintStatus setiap 40 ms. Balasannya membawa nombor halaman sebagai u16 serta peratusan cetak dan suapan, dan adapter hanya menghantar PrintEnd apabila kiraan halaman mencapai bilangan label dalam kerja itu.",
        "Ketiga, pengendalian kegagalan. Jika apa-apa gagal selepas PrintStart diterima, adapter masih cuba menghantar PrintEnd supaya label tidak tertinggal separuh di bawah kepala cetak, kemudian melontar semula ralat. Ralat itu merekodkan sama ada PrintStart telah diterima, yang digunakan oleh baris gilir untuk memutuskan sama ada cuba semula adalah selamat. Perbezaan itu, antara kegagalan yang selamat dicuba semula dan kegagalan di mana label mungkin sudah wujud, ialah apa yang menghalang baris gilir daripada mencetak pendua dengan sendirinya.",
      ],
    },
    {
      "heading": "Paket baris: 0x84 untuk kosong, 0x85 untuk titik",
      "body": [
        "Data imej dihantar satu baris pencetak pada satu masa, tanpa pengakuan bagi setiap paket. Satu baris pada B1 Pro ialah 576 titik, dipadatkan MSB dahulu ke dalam 72 bait, dengan 1 bermaksud hitam. Dua arahan membawa baris, dan kedua-duanya membenarkan satu paket mewakili sehingga 200 baris berturutan yang serupa:",
        {},
        "Paket baris penuh ialah 72 + 6 bait payload serta 7 bait pembingkaian, jauh dalam had payload 255 bait. Projek iscarelli mengesahkan varian kiraan titik bait demi bait berbanding output niim.blue. Meruntuhkan baris yang serupa itulah yang mengurangkan bilangan paket: label router dimampatkan kepada 132 paket. Cara raster dihasilkan dan sebab sesetengah reka bentuk label memerlukan jauh lebih banyak paket dibincangkan dalam [merasterkan label untuk kepala cetak 576 titik](/blog/rendering-labels-for-a-576-dot-thermal-printhead).",
        "Oleh kerana tiada pengakuan bagi setiap paket, pengaturan kadar ialah satu-satunya kawalan aliran. Penulisan tanpa respons yang tiba terlalu pantas boleh tercicir, dan rujukan melaporkan bahawa B1 Pro merosakkan beberapa bingkai yang digabungkan dalam satu penulisan. Pengangkutan saya menjarakkan penulisan yang tidak diakui sekurang-kurangnya 10 ms, diukur dari permulaan satu penulisan hingga permulaan yang berikutnya, dan tidak sekali-kali menggabungkan bingkai. Selepas PageEnd, adapter membandingkan baris tertinggi yang dilaporkan diterima oleh pencetak (bagi model yang menghantar pembilang itu) dengan ketinggian halaman, dan menggagalkan halaman itu dengan mesej yang jelas jika ada baris yang hilang.",
      ],
    },
    {
      "heading": "Status, ralat dan pemutusan sambungan",
      "body": [
        "Permintaan heartbeat, `0xDC [04]`, dijawab dengan `0xD9` dan payload 13 bait pada B1 Pro. Rujukan merakamnya dengan perubahan terkawal: bait 2 ialah peratus bateri, bait 4 ialah penutup (0 = tertutup), bait 5 ialah kertas (0 = dimasukkan). Bait 1 berkelakuan seperti pembilang; rujukan secara jelas menyangkal tafsirannya sebagai kod ralat. Saya hanya menyahkodnya apabila model ialah 4097 dan payload tepat 13 bait, dan jika tidak, saya menunjukkan bait mentah sebagai tidak diketahui. Status hanyalah nasihat. Ia tidak sekali-kali menyekat cetakan, kerana balasan ralat pencetak sendiri yang berwibawa.",
        "Ralat tiba sama ada sebagai `0xDB [code]` yang tidak diminta atau sebagai bait 6 bukan sifar dalam balasan PrintStatus 10 bait. Kod yang saya petakan kepada mesej pekerja ialah penutup terbuka (0x01), label habis (0x02), bateri lemah (0x03), data ditolak (0x06), terlalu panas (0x07), masalah suapan (0x08) dan sibuk (0x09). Kesemuanya masih Belum Disahkan pada B1 Pro. Rancangannya ialah membuka penutup dan menghabiskan label semasa cetakan di halaman ujian Hardware dan merekodkan apa yang sebenarnya dipulangkan.",
        "Pautan yang terputus muncul sebagai `gattserverdisconnected`. Kerja yang sedang berjalan gagal serta-merta dengan \"Printer disconnected during printing\" dan bukannya menunggu timeout. Penyambungan semula menggunakan semula objek `BluetoothDevice` yang sama, jadi tiada pemilih selagi tab kekal terbuka. Selepas halaman dimuat semula, pelayar mendesak pemilih dipaparkan semula.",
      ],
    },
    {
      "heading": "Apa yang akan saya beritahu seseorang yang baru bermula",
      "body": [
        "Kenal pasti mengikut id model, jangan sekali-kali mengikut nama. Tunggu pembilang halaman sebelum PrintEnd. Pastikan lapisan protokol tidak tahu apa-apa tentang label, templat dan pengimbas, supaya keseluruhan urutan boleh diuji terhadap pencetak simulasi yang menyemak bait yang tepat. Dan tulis, di sebelah setiap pemalar, dari mana anda mempelajarinya dan sama ada anda pernah melihatnya berfungsi pada perkakasan anda sendiri. Rekod itu lebih berguna daripada mana-mana pembetulan tunggal, kerana ia memberitahu saya fakta mana yang perlu diuji dahulu apabila pencetak tiba.",
        "Enjin asal semua ini, termasuk suite ujian dan deployment-nya, diterangkan dalam [kajian kes RPOMS Print Engine](/work/rpoms-print-engine).",
      ],
    },
  ],
};
