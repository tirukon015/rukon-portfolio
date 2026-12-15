// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membenarkan Aplikasi Web Lain Mencetak Melalui Tab Yang Terbuka: BroadcastChannel, Web Locks dan COOP",
  "description": "Bagaimana halaman relay kecil membolehkan aplikasi web lain mencetak pada pencetak Bluetooth yang dipegang tab terbuka, dengan satu tab menjawab melalui Web Lock dan hasil sebenar pencetak dilaporkan semula.",
  "tags": [
    "BroadcastChannel",
    "Web Locks API",
    "Web Bluetooth",
    "COOP",
    "API Pelayar",
    "TypeScript",
  ],
  "seoTitle": "Cetakan Merentas Aplikasi Dengan BroadcastChannel dan Web Locks",
  "sections": [
    {
      "heading": "Masalahnya: pencetak milik satu tab",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) memacu pencetak label NIIMBOT melalui Web Bluetooth daripada tab pelayar. Sambungan Bluetooth dalam pelayar milik halaman yang membukanya. Ia tidak boleh dikongsi dengan halaman lain, dan membukanya memerlukan pemilih peranti pelayar serta satu klik.",
        "Kemudian aplikasi kedua memerlukan label. Sistem inventori syarikat teknologi itu, [ITMS](/work/itms), aplikasi web yang dibina oleh pembangun lain, perlu mencetak label QR untuk peranti daripada halamannya sendiri. Operator bekerja dalam ITMS; Print Engine berada dalam tab lain dengan pencetak disambungkan. Persoalannya ialah bagaimana halaman pada satu tapak boleh mendapatkan label dicetak oleh tab tapak lain yang sudah memegang sambungan, tanpa server di tengah dan tanpa muat semula. Artikel ini ialah jawapan yang saya bina, dan ia terpakai untuk apa-apa kes di mana satu tab memiliki peranti atau sesi yang perlu digunakan oleh halaman lain.",
      ],
    },
    {
      "heading": "Mengapa pendekatan yang jelas membuka tab sejuk setiap kali",
      "body": [
        "Integrasi pertama ialah pautan. Tapak pemanggil membuka URL Print Engine dengan data label dalam query string, dan halaman Print Engine membacanya lalu mencetak. Ia berfungsi, tetapi setiap klik membuka tab baharu: permulaan sejuk tanpa sambungan Bluetooth, di mana label menunggu seseorang menekan Connect dan memilih pencetak daripada pemilih.",
        "Puncanya ialah header keselamatan. Print Engine dihidangkan dengan `Cross-Origin-Opener-Policy: same-origin`. Dengan dasar itu, halaman daripada origin lain yang membuka Print Engine tidak boleh menyimpan pemegang kepada tetingkap yang dibuka, jadi ia tidak boleh mencari dan menggunakan semula tab sedia ada, dan tidak boleh melakukan `postMessage` ke dalamnya. Melonggarkan COOP akan menyelesaikannya tetapi melemahkan pengasingan halaman yang memegang pencetak. Saya mengekalkan header itu dan sebaliknya memindahkan serahan ke dalam origin Print Engine sendiri.",
      ],
    },
    {
      "heading": "Halaman relay pada origin pencetak sendiri",
      "body": [
        "Relay ialah halaman statik kecil, dihidangkan oleh Print Engine sendiri pada laluannya sendiri. Tapak pemanggil membukanya dengan data label. Oleh sebab relay berada pada origin yang sama dengan tab Print Engine, kedua-duanya boleh berkomunikasi melalui `BroadcastChannel`, yang sampai ke setiap tab same-origin dalam profil pelayar.",
        {
          "steps": [
            "Tapak pemanggil: window.open(halaman relay dengan data label dalam hash)",
            "Relay: hantar permintaan cetak dengan ID rawak pada BroadcastChannel",
            "Tab Print Engine yang memegang Web Lock: validasi, masukkan ke baris gilir, cetak",
            "Print Engine: hantar kemajuan, kemudian hasil sebenar pencetak",
            "Relay: paparkan hasil; tutup sendiri apabila pencetak mengesahkan",
          ],
          "caption": "Tiada apa-apa dimuat semula dan sambungan Bluetooth digunakan semula.",
        },
        "Data label diletakkan dalam hash URL dan bukannya query string. Hash tidak pernah sampai ke rangkaian atau permintaan service worker, jadi halaman relay yang di-cache dimuatkan walaupun stesen kerja di luar talian. Query string juga berfungsi semasa dalam talian. Relay menunggu 1.5 saat untuk mana-mana tab Print Engine menjawab. Jika tiada, bermakna tiada tab terbuka, dan ia kembali kepada tingkah laku lama iaitu membuka halaman cetak penuh.",
      ],
    },
    {
      "heading": "Tepat satu tab menjawab: Web Lock yang dipegang seumur hidup",
      "body": [
        "Mesej BroadcastChannel sampai ke setiap tab Print Engine yang terbuka. Jika dua tab terbuka, kedua-duanya akan memasukkan label ke baris gilir, dan ia akan dicetak dua kali, atau sekali pada tab tanpa pencetak. Satu tab sahaja yang perlu menjawab.",
        "Web Locks API memberikan pemilihan ketua yang mudah. Setiap tab Print Engine meminta kunci bernama yang sama dengan callback yang tidak pernah selesai. Tab pertama mendapatkannya dan memegangnya selama ia hidup; setiap tab kemudian menunggu giliran. Apabila ketua ditutup, pelayar melepaskan kuncinya dan tab seterusnya dalam giliran menjadi ketua. Hanya ketua yang mengendalikan mesej relay.",
        {
          "caption": "Daripada listener relay. Tab terbuka yang paling lama ialah yang menjawab.",
        },
        "Dua perlindungan kecil berada di sebelahnya. Setiap permintaan membawa cap masa, dan apa-apa yang lebih lama daripada 15 saat diabaikan, supaya tab yang bangun daripada tidur tidak memainkan semula permintaan lapuk. Dan setiap ID permintaan diingati dalam set terhad, supaya mesej yang dilihat dua kali dikendalikan sekali. Listener menerima saluran dan objek kunci sebagai antara muka yang disuntik, dan itulah yang membolehkan ujiannya dijalankan dalam Node dengan objek palsu.",
      ],
    },
    {
      "heading": "Laporkan hasil pencetak, bukan \"queued\"",
      "body": [
        "Relay pertama mengakui sebaik sahaja label dimasukkan ke baris gilir. Bagi tapak pemanggil, itu jawapan yang salah. \"Queued\" tidak bermaksud dicetak, dan operator yang melihat tanda hijau akan berlalu pergi.",
        "Relay kini mengikuti kerja-kerjanya sendiri sehingga pencetak mengesahkan atau menolak setiap satu, dengan had 60 saat, dan melaporkan salah satu daripada beberapa hasil yang tepat: dicetak; tidak dicetak; sebahagian dicetak dan sebahagian tidak; tidak disahkan, bermaksud pencetak telah bermula dan label mungkin wujud atau tidak; atau tiada pengesahan dalam had masa. Ini dipetakan terus kepada keadaan baris gilir yang diterangkan dalam [cetakan berterusan dengan pembilang halaman](/blog/continuous-label-printing-page-counter-and-uncertain-jobs), di mana kerja yang gagal selepas pencetak menerimanya ditahan untuk diperiksa oleh seseorang.",
        "Satu kes memerlukan keputusan yang disengajakan. Jika sambungan terputus sebelum pencetak bermula, kerja baris gilir biasa menunggu dan dicetak secara automatik apabila pencetak kembali. Bagi permintaan melalui relay, itu akan mengejutkan: tapak pemanggil diberitahu \"tidak dicetak\", dan kemudian label muncul juga. Jadi apabila relay berhenti menunggu, kerja relay yang masih menunggu dibuang, dan pemanggil boleh mencuba semula. Peraturannya ialah jawapan yang diterima pemanggil kekal benar.",
        "Relay juga menolak terus, tanpa memasukkan ke baris gilir, apabila tiada pencetak disambungkan, apabila ia masih menyambung, atau apabila baris gilir dijeda kerana kerosakan pencetak. \"Sambungkan pencetak, kemudian cetak semula\" ialah jawapan yang lebih baik daripada label yang beratur di belakang masalah yang tiada siapa sedang lihat.",
      ],
    },
    {
      "heading": "Pilihan keselamatan",
      "body": [
        {
          "items": [
            "Mana-mana halaman web boleh membuka URL, jadi secara lalai permintaan melalui relay hanya menyediakan label dalam tab Print Engine dan menunggu satu klik pada Print. Mencetak tanpa klik ialah tetapan yang perlu dihidupkan oleh pentadbir.",
            "Tab Print Engine mesti log masuk dengan akses kepada modul label peranti, yang diberikan oleh server bagi setiap pengguna. Jika tidak, relay ditolak.",
            "Engine tidak pernah menjana atau mengubah nilai yang dicetaknya. Ia memeriksa bahawa nilai itu ada, boleh dicetak dan cukup pendek untuk label, dan mencetaknya tepat seperti yang diterima.",
            "Tiada apa-apa merentas origin kecuali satu `window.open`. COOP kekal `same-origin`.",
          ],
        },
        "Satu kesan praktikal muncul dengan cepat: tab Print Engine kini biasanya berada di latar belakang semasa mencetak, dan Chrome mendikit pemasa latar belakang. Itu melambatkan setiap label sehingga penantian laluan cetak dipindahkan ke Web Worker, seperti yang diterangkan dalam [artikel tentang pendikitan tab latar belakang](/blog/chrome-background-tab-timer-throttling-web-worker).",
      ],
    },
    {
      "heading": "Status",
      "body": [
        "Relay dan modul label peranti telah di-deploy bersama Print Engine dan diliputi oleh ujian: penghuraian permintaan, pengendalian ketua, dan pelaporan hasil berbanding baris gilir palsu. Di sisi ITMS, saya membina perkhidmatan cetak kecil dan butang cetak pada branch repositori tersebut. Ia belum di-merge atau di-deploy di sana.",
      ],
    },
  ],
};
