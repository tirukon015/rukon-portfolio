// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menyelenggara Sistem Web Yang Bukan Saya Bina: Pembaikan Kecil dan Terhad",
  "description": "Tiga pembaikan kecil pada aplikasi inventori Next.js yang dibina pembangun lain: pustaka Excel dimuat secara malas, fetch pendua semasa muat pertama, dan redirect reset-password, kekal mudah disemak.",
  "tags": [
    "Next.js",
    "React",
    "Penyelenggaraan",
    "Semakan Kod",
    "Import Dinamik",
    "Supabase Auth",
  ],
  "seoTitle": "Menyelenggara Aplikasi Next.js Yang Bukan Anda Bina",
  "sections": [
    {
      "heading": "Situasinya: sistem yang saya sokong tetapi bukan saya tulis",
      "body": [
        "Sistem inventori syarikat teknologi itu, [ITMS](/work/itms), ialah aplikasi Next.js, TypeScript dan Supabase yang dibina oleh pembangun lain di syarikat tersebut pada 2026, semasa saya terikat dengan projek lain. Sejak ia dikeluarkan, saya menyelesaikan masalah, membaiki isu dan membuat penambahbaikan, dan saya bekerjasama dengan pembangun itu apabila aplikasi itu sendiri perlu diubah. Sebelum itu saya mengusahakan dan menyelenggara tracker Excel yang digantikannya, jadi saya mengenali prosesnya dengan baik tetapi kurang mengenali codebase-nya.",
        "Gabungan itu membentuk cara saya mengubahnya. Artikel ini menerangkan tiga pembaikan kecil daripada branch yang sama dengan integrasi cetakan saya, yang diterangkan dalam [Menambah Cetakan Label pada Aplikasi Next.js Sedia Ada](/blog/adding-label-printing-to-a-nextjs-app-through-a-relay-page). Ia juga merangkumi tabiat yang memastikan perubahan seperti ini mudah diterima oleh pembangun sistem tersebut. Tiada bahagian branch itu telah di-merge setakat ini.",
      ],
    },
    {
      "heading": "Pembaikan 1: muatkan pustaka Excel hanya apabila seseorang mengeksport",
      "body": [
        "Jadual dalam ITMS berkongsi panel eksport yang boleh menyimpan baris semasa sebagai fail .xlsx. Panel itu mengimport SheetJS di bahagian atas modul, jadi setiap halaman yang memaparkan jadual turut menghantar pustaka spreadsheet itu, sama ada sesiapa pernah mengklik Export atau tidak.",
        "Pembaikannya memindahkan import ke dalam pengendali klik. `import()` dinamik memberitahu bundler untuk memisahkan pustaka itu ke dalam chunk tersendiri, yang diambil semasa penggunaan pertama:",
        {
          "caption": "Diff itu, dipendekkan. Tiada apa-apa selepas import yang berubah.",
        },
        "Bahagian lain fungsi itu tidak disentuh, kerana objek namespace daripada import dinamik mempunyai bentuk yang sama dengan import statik. Saya tidak mengukur perbezaan saiznya, jadi saya tidak memetik sebarang angka. Namun arahnya pasti: pustaka besar yang melayani satu butang tidak lagi dimuatkan bersama setiap jadual. Kosnya ialah kelewatan singkat pada eksport pertama, yang boleh diterima untuk tindakan yang dilakukan orang beberapa kali sehari.",
      ],
    },
    {
      "heading": "Pembaikan 2: senarai peranti diambil dua kali semasa muat pertama",
      "body": [
        "Senarai peranti datang daripada hook yang dikongsi, `useDevices`. Hook itu mengambil senarai dalam `useEffect` sendiri semasa mount. Setiap halaman yang menggunakannya juga memanggil `fetchDevices` dalam effect mount sendiri: dashboard, senarai peranti, paparan aliran kerja, halaman peranti lama dan halaman analitik. Jadi setiap muat pertama menghantar permintaan yang sama dua kali.",
        "Ada dua cara untuk membaikinya: buang panggilan halaman, atau buang panggilan hook. Saya membuang panggilan hook. Halaman-halaman menghantar argumen berbeza (ada yang menghantar peringkat, ada yang tiada) dan sesetengahnya juga mengambil semula atas permintaan, jadi halamanlah tempat keputusan tentang apa yang perlu dimuatkan. Membuang panggilan mereka bermaksud mengubah lima fail untuk menjimatkan satu. Hook itu mengekalkan komen di tempat effect itu dahulu berada, supaya kontraknya tertulis: muatan awal dicetuskan oleh setiap halaman.",
        "Komen itu lebih penting daripada yang disangka. Peraturan baharunya ialah halaman masa depan yang menggunakan hook ini mesti melakukan fetch semasa mount sendiri, dan orang seterusnya yang membaca hook itu, yang mungkin pembangun asal, tidak sepatutnya perlu menemui semula perkara itu.",
      ],
    },
    {
      "heading": "Pembaikan 3: pengguna yang log masuk ditolak dari reset-password",
      "body": [
        "Middleware mengasingkan laluan kepada laluan awam (login, register) dan laluan dilindungi (dashboard, audit, devices). Ia menghantar pengguna yang log masuk dan melawat halaman awam ke dashboard, yang betul untuk login dan register. `/reset-password` juga berada dalam senarai awam, jadi pengguna yang log masuk tidak pernah dapat mencapainya. Aliran pemulihan kata laluan lazimnya membawa pengguna masuk dengan sesi yang sudah wujud, jadi halaman reset ialah tepat tempat pengguna yang log masuk perlu berada.",
        "Pembaikannya mengeluarkan reset-password daripada senarai awam dan memberikannya branch tersendiri yang membenarkan permintaan lalu. Branch eksplisit itu tidak melakukan apa-apa yang tidak dilakukan oleh fall-through, tetapi ia merekodkan bahawa reset-password sengaja bukan awam dan bukan dilindungi, sesuatu yang mungkin dibatalkan oleh suntingan kemudian pada mana-mana senarai.",
      ],
    },
    {
      "heading": "Bagaimana saya memastikan perubahan boleh diterima oleh pemilik kod",
      "body": [
        "Tiada satu pun pembaikan ini bijak. Yang menjadikannya mudah disemak ialah cara ia dibungkus, dan itu tabiat yang saya syorkan kepada sesiapa yang bekerja dalam codebase pembangun lain:",
        {
          "items": [
            "Satu perkara bagi setiap commit, dengan mesej yang menyatakan apa dan mengapa: \"remove duplicate initial device fetch\", dengan sebabnya dalam badan mesej. Setiap satu boleh diterima, dibatalkan atau dipersoalkan secara berasingan.",
            "Bekerja pada branch dan biarkan pemilik melakukan merge. Saya tidak push perubahan ke aplikasi yang strukturnya menjadi tanggungjawab orang lain. Integrasi cetakan dan pembaikan ini berada pada branch atas sebab itulah.",
            "Ubah seminimum mungkin, mengikut gaya sedia ada. Pembaikan eksport mengekalkan struktur fungsi. Pembaikan hook memadam tiga baris dan menambah satu komen. Tiada pemformatan semula yang tidak berkaitan menumpang sehingga menenggelamkan perubahan sebenar dalam diff.",
            "Guna semula apa yang sudah ada. Apabila kerja cetakan memerlukan versi terakhir peranti yang disimpan, hook state drawer sudah menyimpannya untuk mengesan perubahan yang belum disimpan. Memulangkannya hanya satu baris, sedangkan salinan state selari akan menjadi sumber pepijat baharu.",
            "Tinggalkan nota di tempat pembaca seterusnya akan melihat: dalam kod (komen hook) dan dalam mesej commit, bukan hanya dalam chat.",
          ],
        },
        "Ini jenis penyelenggaraan yang berbeza daripada yang dibincangkan dalam [Mengapa Penyelenggaraan Sistem Penting Selepas Deployment](/blog/why-system-maintenance-matters-after-deployment), yang membincangkan sistem yang saya bina sendiri. Di sana, saya boleh mengubah reka bentuk apabila ia salah. Di sini, reka bentuk itu milik orang lain, dan tugas saya ialah menjadikannya berfungsi dengan lebih baik dalam reka bentuk itu, dan membangkitkan apa-apa yang lebih besar kepada pembangunnya dan bukannya menulis semula secara senyap.",
      ],
    },
  ],
};
