// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menambah Cetakan Label pada Aplikasi Next.js Sedia Ada Tanpa Menyentuh Pencetak",
  "description": "Bahagian pemanggil dalam integrasi cetakan: mengesahkan SKU seperti aplikasi pencetak, menghantarnya dalam serpihan URL, mengesan pop-up yang disekat, dan enggan mencetak perubahan yang belum disimpan.",
  "tags": [
    "Next.js",
    "React",
    "TypeScript",
    "Cetakan Label",
    "window.open",
    "Integrasi",
  ],
  "seoTitle": "Cetakan Label dalam Aplikasi Next.js melalui Halaman Relay",
  "sections": [
    {
      "heading": "Masalahnya: aplikasi inventori memerlukan label, tetapi tidak sepatutnya memiliki pencetak",
      "body": [
        "Sistem inventori syarikat teknologi itu, [ITMS](/work/itms), ialah aplikasi Next.js yang dibina oleh pembangun lain di syarikat tersebut. Setiap peranti di dalamnya mempunyai SKU kod bar dan kunci SKU kumpulan, dan kedua-duanya dicetak pada label QR menggunakan pencetak terma NIIMBOT. Pengurus saya meminta saya menyelesaikan masalah cetakan label. Saya melakukannya dengan membina [RPOMS Print Engine](/work/rpoms-print-engine), projek bebas saya sendiri, yang memiliki sambungan Bluetooth, me-render label dan berkomunikasi dengan pencetak.",
        "Itu meninggalkan separuh lagi: menambah fungsi cetakan pada aplikasi yang bukan saya tulis, dengan jejak sekecil mungkin. Bahagian enjin, iaitu halaman relay yang menyerahkan permintaan kepada tab Print Engine yang sedang dibuka dan melaporkan hasil sebenar pencetak, diterangkan dalam [Membenarkan Aplikasi Web Lain Mencetak Melalui Tab yang Dibuka](/blog/cross-app-printing-broadcastchannel-web-locks). Artikel ini tentang bahagian pemanggil: satu fail servis, dua komponen butang dan beberapa tempat panggilan, pada satu branch repositori ITMS.",
        {
          "label": "Status",
          "text": "Integrasi cetakan label terus ITMS dan eksport CSV telah di-merge ke main dan di-deploy ke production di Supabase (commit 0f67de6 pada 2026-10-04).",
        },
      ],
    },
    {
      "heading": "Peraturannya: ITMS membina pautan dan membukanya, tidak lebih",
      "body": [
        "Fail servis bermula dengan sempadan itu dalam komen: ITMS hanya membina pautan relay dan membukanya, manakala Bluetooth, pencetak, label dan proses cetakan adalah milik Print Engine. Satu peraturan itu menentukan segala yang lain. ITMS tidak mempunyai pemacu pencetak, kebenaran Web Bluetooth, susun atur label atau baris gilir cetakan. Jika reka bentuk label berubah, ITMS tidak berubah. Dan pepijat cetakan tidak boleh merosakkan skrin inventori, kerana kesilapan terbesar yang boleh dilakukan ITMS ialah membuka URL yang salah.",
        "Alamat enjin ialah konfigurasi, dengan nilai lalai dan pemangkasan garis condong di hujung, supaya build yang sama boleh menghala ke instans ujian:",
        {},
      ],
    },
    {
      "heading": "Sahkan dengan cara yang sama seperti penerima",
      "body": [
        "Print Engine membersihkan dan menyemak setiap nilai yang diterimanya. Jika ITMS menyemak secara berbeza, label boleh lulus dalam ITMS tetapi ditolak dalam pop-up, iaitu tempat paling teruk untuk ralat. Jadi servis ini menyalin peraturan enjin dengan tepat: aksara kawalan dibuang, ruang kosong di luar dipangkas, dan setiap nilai dihadkan kepada 256 aksara yang sama:",
        {
          "caption": "Daripada servis cetakan ITMS pada branch tersebut.",
        },
        "Setiap mesej menamakan medan yang tiada. \"Group SKU is missing\" memberitahu pengguna untuk melengkapkan peranti, manakala mesej umum \"cannot print\" akan menghantar mereka kepada saya.",
      ],
    },
    {
      "heading": "Letakkan data dalam serpihan, dan kesan pop-up yang disekat",
      "body": [
        "URL relay membawa kedua-dua SKU dalam hash, dibina dengan URLSearchParams supaya nilai-nilainya dikodkan dengan betul:",
        {},
        "Serpihan tidak pernah dihantar ke pelayan, jadi SKU tidak berakhir dalam log pelayan atau proksi, dan halaman relay yang di-cache boleh dimuatkan di luar talian. Kedua-dua perkara ini diterangkan di bahagian enjin.",
        "Relay dibuka sebagai pop-up kecil (`popup,width=440,height=360`), jadi operator melihat jawapan pencetak tanpa meninggalkan ITMS. Pop-up boleh disekat, dan `window.open` yang disekat memulangkan `null`. Tanpa menyemaknya, klik itu tidak akan menghasilkan apa-apa yang kelihatan. Butang menyemaknya dan memaklumkannya: \"Pop-up blocked: allow pop-ups for this site to print.\" Apabila berjaya, ia hanya menyatakan \"Label sent to Print Engine.\", dan sengaja tidak menyatakan \"Printed\". ITMS tidak dapat mengetahui sama ada label telah dicetak. Tetingkap relay, yang mengikuti kerja cetakan hingga pengesahan pencetak itu sendiri, ialah tempat yang menyatakannya.",
      ],
    },
    {
      "heading": "Jangan sekali-kali cetak apa yang belum disimpan",
      "body": [
        "Pada halaman butiran peranti dan dalam laci peranti, pengguna boleh menyunting medan yang mengubah SKU sebelum menyimpan. Mencetak nilai yang disunting akan menghasilkan label bagi rekod yang belum wujud, dan jika mereka kemudian membatalkan, label bagi rekod yang tidak akan pernah wujud. Jadi butang cetak mengambil SKU yang telah disimpan, dan `blockedReason` apabila SKU yang disunting berbeza:",
        {
          "caption": "Dipermudahkan; perbandingan sebenar menormalkan null kepada rentetan kosong.",
        },
        "Untuk menyokong ini, hanya satu perubahan kecil diperlukan dalam hook state laci: ia sudah menyimpan rekod asal untuk mengesan perubahan yang belum disimpan, dan kini ia turut memulangkannya sebagai `savedDevice`. Menggunakan semula state yang sudah dibina oleh pembangun asal, dan bukannya menambah salinan selari, mengekalkan perubahan itu kepada satu baris.",
        "Borang peranti baharu ialah pengecualian, dan satu persoalan terbuka. Di situ, SKU kumpulan kini dikira bersama SKU kod bar daripada peraturan tersimpan yang sama, jadi label boleh dicetak sebelum simpanan pertama, seperti yang dibenarkan oleh aliran kerja hamparan lama. Nombor siri dalam SKU itu ialah pratonton nombor seterusnya. Sama ada pratonton boleh menyimpang daripada apa yang akhirnya disimpan, contohnya apabila dua orang menerima unit jenama yang sama pada masa yang sama, perlu diputuskan bersama pembangun sistem itu sebelum merge.",
      ],
    },
    {
      "heading": "Penempatan, dan butang pencetak",
      "body": [
        "Butang cetak terletak pada borang peranti baharu, halaman butiran peranti dan laci peranti. Laci itu juga digunakan di luar bahagian peranti, jadi butang hanya muncul di situ pada laluan peranti. Pengepala peranti mendapat butang Printer yang membuka halaman pencetak Print Engine, kerana menyambungkan pencetak ialah langkah sekali bagi setiap sesi, dan ia sepatutnya hanya satu klik dari tempat label diperlukan.",
        "Kerja cetakan ini terdiri daripada empat commit yang fokus, diasingkan daripada pembaikan lain yang tidak berkaitan pada branch yang sama. Jika pembangun menolak mana-mana bahagiannya, bahagian itu boleh digugurkan tanpa menyentuh yang lain. Apabila aplikasi itu milik orang lain, perkara ini sama pentingnya dengan kod. Protokol pencetak di bawahnya diterangkan dalam [Mencetak Label Dari Pelayar Melalui Web Bluetooth](/blog/printing-labels-from-the-browser-over-web-bluetooth).",
      ],
    },
  ],
};
