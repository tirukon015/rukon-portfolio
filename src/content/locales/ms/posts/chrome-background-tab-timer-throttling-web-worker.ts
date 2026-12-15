// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Chrome Memperlahankan Pencetak Bluetooth Saya: Memindahkan Pemasa ke Web Worker",
  "description": "Label menjadi perlahan daripada kira-kira 4 saat kepada 13 atau lebih setiap kali tab cetakan berada di latar belakang. Puncanya pendikitan pemasa Chrome; pembetulannya Web Worker kecil yang mengurus masa menunggu.",
  "tags": [
    "Chrome",
    "Web Worker",
    "setTimeout",
    "Web Bluetooth",
    "Prestasi",
    "TypeScript",
  ],
  "seoTitle": "Membaiki Pendikitan Pemasa Tab Latar Dengan Web Worker",
  "sections": [
    {
      "heading": "Simptomnya: cetakan pantas sehingga tab disembunyikan",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) ialah aplikasi pelayar yang memacu pencetak label Bluetooth. Satu label mengambil kira-kira empat saat dari imbasan ke kertas. Kemudian aplikasi web lain mula mencetak melaluinya: operator bekerja di laman lain, yang menyerahkan label kepada tab Print Engine yang sudah memegang sambungan Bluetooth. Begitulah sistem inventori syarikat teknologi itu, [ITMS](/work/itms), mencetak label peranti melalui enjin tersebut. Dalam persediaan itu, tab Print Engine hampir sentiasa berada di latar belakang.",
        "Dan di latar belakang, label mengambil tiga belas saat atau lebih. Pencetak yang sama, label yang sama, kod yang sama. Hanya keterlihatan tab yang berubah. Jika anda mempunyai aplikasi pelayar yang melakukan apa-apa yang sensitif masa dengan perkakasan, dan pengguna boleh menukar tab, ini untuk anda.",
      ],
    },
    {
      "heading": "Kenapa tab tersembunyi memperlahankan cetakan Bluetooth",
      "body": [
        "Chrome mendikit pemasa dalam tab tersembunyi untuk menjimatkan kuasa. Dalam tab tersembunyi, callback pemasa dikumpulkan untuk bangun paling kerap kira-kira sekali sesaat, dan selepas tab disembunyikan selama beberapa minit, pemasa berantai boleh dihadkan lagi, kepada kira-kira sekali seminit. Bagi kebanyakan halaman, ini tidak kelihatan. Bagi pemacu pencetak, ia membawa maut, kerana laluan cetakan penuh dengan masa menunggu yang singkat:",
        {
          "head": [
            "Masa menunggu",
            "Tempoh",
            "Kenapa ia wujud",
          ],
          "rows": [
            [
              "Jarak antara penulisan Bluetooth yang tidak diakui",
              "sekurang-kurangnya 10 ms",
              "Pencetak menggugurkan baris apabila penulisan tiba terlalu pantas",
            ],
            [
              "Tinjauan status pembilang halaman",
              "40 ms",
              "Mengesan bila halaman telah dicetak secara fizikal",
            ],
            [
              "Jeda sebelum SetPageSize",
              "30 ms setiap halaman",
              "Keanehan protokol yang dikekalkan oleh kedua-dua pemacu rujukan",
            ],
            [
              "Cubaan semula penulisan apabila penimbal penuh",
              "4 ms",
              "Hanya pada kegagalan penulisan sementara",
            ],
            [
              "Had masa balasan",
              "ratusan ms hingga beberapa saat",
              "Had atas; berlumba dengan balasan",
            ],
          ],
        },
        "Satu label penghala ialah 132 paket baris. Dengan setiap jarak 10 ms diregangkan hampir ke satu saat, dan setiap tinjauan status turut diregangkan, aritmetiknya menerangkan simptom itu. Tiada apa-apa yang rosak. Setiap masa menunggu cuma jauh lebih panjang daripada yang diminta. Masa menunggu itu ada dalam protokol atas sebab yang kukuh, diterangkan dalam [artikel protokol B1 Pro](/blog/niimbot-b1-pro-ble-protocol-print-sequence), jadi memendekkan atau membuangnya bukan satu pilihan.",
      ],
    },
    {
      "heading": "Pembetulannya: worker yang hanya menjawab selepas ms",
      "body": [
        "Dedicated Web Worker tidak didikit seperti pemasa thread utama halaman tersembunyi. Jadi masa menunggu dipindahkan ke dalam worker. Worker itu lapan baris, dan ia melakukan tepat satu perkara: menerima id dan tempoh, dan menghantar semula id itu apabila tempoh tersebut berlalu.",
        {},
        "Di sisi halaman, terdapat satu fungsi `sleep(ms)` yang kini dipanggil oleh setiap masa menunggu dalam laluan cetakan: pengatur jarak penulisan, jeda dan tinjauan status adapter, dan had masa balasan lapisan protokol. Ia menyimpan peta promise yang belum selesai mengikut id dan menyelesaikan setiap satu apabila worker menghantar semula id-nya.",
        {
          "caption": "Daripada sleep.ts. Worker dicipta secara malas pada penggunaan pertama.",
        },
      ],
    },
    {
      "heading": "Fallback tidak boleh sekali-kali memendekkan masa menunggu",
      "body": [
        "Dua situasi tiada worker: persekitaran ujian Node, di mana tiada `Worker` atau `document`, dan pelayar di mana worker gagal dimulakan. Dalam kedua-duanya, `sleep` kembali menggunakan `setTimeout` biasa. Ini memastikan ujian yang menjalankan laluan cetakan terhadap pencetak simulasi tidak berubah.",
        "Kes yang halus ialah worker yang mati sementara masa menunggu masih belum selesai. Jalan pintas yang menggoda ialah menyelesaikan semua yang belum selesai sekaligus. Itu akan menghantar paket Bluetooth seterusnya tanpa sebarang jarak, yang tepat sekali menyebabkan pencetak menggugurkan baris. Jadi pengendali ralat menjadualkan semula setiap masa menunggu yang belum selesai dengan tempoh asalnya pada thread utama, kemudian menggunakan `setTimeout` selepas itu:",
        {},
        "Label yang perlahan ialah gangguan. Label dengan baris yang hilang ialah label yang salah. Apabila fallback wujud, ia sepatutnya gagal ke arah yang perlahan.",
      ],
    },
    {
      "heading": "Pengukurannya",
      "body": [
        "Perubahan itu diukur dengan ujian langsung terhadap perkara yang rosak: lima puluh masa menunggu 10 ms dalam tab tersembunyi. Dengan pemasa thread utama, ia mengambil 49.5 saat, hampir tepat satu saat setiap masa menunggu. Melalui worker, ia mengambil 0.84 saat. Dengan worker dipasang, label yang dicetak dari tab latar belakang kembali kepada kira-kira empat saat.",
        "Tiada masa menunggu protokol, had masa, nilai jarak atau cubaan semula diubah dalam proses ini. Hanya tempat menunggu yang berubah. Itu disengajakan: nilai jarak terikat dengan apa yang boleh diterima oleh pencetak, dan mengubahnya ialah tugas bagi penanda aras berasingan yang diukur pada perkakasan.",
      ],
    },
    {
      "heading": "Di mana lagi ini terpakai",
      "body": [
        "Apa-apa dalam halaman web yang perlu mengekalkan rentak sementara pengguna melihat tempat lain mempunyai masalah ini: protokol peranti melalui Web Bluetooth, Web Serial atau WebUSB, gelung tinjauan yang berkomunikasi dengan perkakasan tempatan, atau sebarang jenis pengaturan jarak. Worker tidak menjadikan halaman melakukan lebih banyak kerja di latar belakang. Ia hanya memastikan masa menunggu yang singkat mengambil masa seperti yang dinyatakan.",
        "Dua nota jika anda meniru corak ini. Pastikan worker sangat kecil, kerana satu-satunya perkara yang patut diuruskannya ialah masa; logik protokol kekal di halaman. Dan kekalkan masa menunggu yang penting kepada antara muka pengguna, seperti toast atau pemasa debounce, pada pemasa biasa. Hanya masa menunggu pada laluan perkakasan yang perlu tepat semasa tersembunyi.",
        "Persediaan merentas aplikasi yang mendedahkan masalah ini ialah topik penulisan berasingan tentang halaman relay, dan kelakuan baris gilir yang menjadi sandarannya terdapat dalam [cetakan label berterusan dengan pembilang halaman](/blog/continuous-label-printing-page-counter-and-uncertain-jobs).",
      ],
    },
  ],
};
