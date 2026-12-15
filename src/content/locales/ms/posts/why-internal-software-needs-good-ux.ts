// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengapa Perisian Dalaman Memerlukan UX yang Baik",
  "description": "Alat dalaman kurang diberi perhatian reka bentuk berbanding produk awam, walaupun penggunanya tiada pilihan selain menggunakannya.",
  "tags": [
    "UI/UX",
    "Kejuruteraan Perisian",
    "Sistem Pentadbiran",
  ],
  "sections": [
    {
      "heading": "Apakah maksud UX yang baik bagi perisian dalaman?",
      "body": [
        "UX yang baik bagi perisian dalaman bermaksud memberikan perhatian yang sama kepada alat yang digunakan kakitangan sepanjang hari (susun atur yang jelas, tetapan lalai yang munasabah, ralat yang menerangkan apa yang berlaku) seperti yang akan diberikan sesebuah syarikat kepada produk awam. Ukurannya ialah sama ada kerja dapat disiapkan dengan betul dengan usaha yang lebih sedikit, bukan rupa skrin itu.",
      ],
    },
    {
      "heading": "Mengapa perisian dalaman memerlukan UX yang baik?",
      "body": [
        "Pengguna perisian dalaman tidak boleh beralih kepada pesaing jika alat itu mengelirukan. Hal ini biasanya dijadikan alasan untuk kurang melabur dalam reka bentuknya, sedangkan sepatutnya sebaliknya: mereka akan menggunakannya setiap hari, jadi geseran bertimbun dengan cepat.",
      ],
    },
    {
      "heading": "Bagaimana ini berfungsi dalam RPOMS",
      "body": [
        "Setiap skrin pentadbiran dalam RPOMS dikhususkan untuk satu tugas tertentu di lantai operasi (pembungkusan, penghantaran, daftar) dan bukannya satu borang generik, kerana penggunanya melakukan tugas yang sama berulang kali, dan antara muka perlu sepadan dengan tugas itu, bukan dengan skema pangkalan data.",
        "Stesen imbasan menjawab setiap imbasan dengan bunyi untuk berjaya, pendua dan ralat, jadi operator boleh terus memandang router dan pengimbas tanpa perlu menyemak skrin selepas setiap imbasan.",
      ],
    },
    {
      "heading": "Reka bentuk untuk tangan dan mata yang sudah sibuk",
      "body": [
        "Di stesen imbasan, operator memegang router dan pengimbas. Mendongak ke skrin selepas setiap imbasan ialah bahagian yang memperlahankan kerja. RPOMS mempunyai maklum balas audio merentasi enam modul imbasan: Intake, Acceptance, Refining, Packing, Delivery Loading dan Dispatch. Unit yang diterima mendapat satu bunyi, manakala nombor siri yang ditolak, tidak ditugaskan atau pendua mendapat bunyi yang berbeza. Bunyi itu disintesis dalam pelayar, jadi ia tidak menunggu rangkaian.",
        "Membina skrin di sekitar pengimbas mempunyai perangkapnya sendiri, seperti yang diterangkan dalam [Membina Skrin Web di Sekitar Pengimbas Kod Bar](/blog/barcode-scanner-web-app-scan-paste-and-beep).",
      ],
    },
    {
      "heading": "Jadikan perkara salah sukar dan perkara yang disengajakan tetap boleh dilakukan",
      "body": [
        "Kotak pembungkusan tidak akan ditutup dengan nombor siri yang tidak dikenali, belum diterima atau sudah berada dalam kotak lain, melainkan penutupan itu dipaksa dengan sengaja. Penghantaran tidak boleh disimpan sehingga muatan yang diimbas sepadan dengan kuantiti yang dimintanya. Kotak yang ditutup sebelum penuh dinyatakan begitu dalam senarai. Tiada satu pun daripada ini menghalang penyelia yang mempunyai sebab sebenar. Semuanya menghalang kemalangan dan meninggalkan jejak pengecualian itu.",
      ],
    },
    {
      "heading": "Nyatakan apa yang salah dan di mana untuk membetulkannya",
      "body": [
        {
          "items": [
            "Masalah konfigurasi ditandakan pada jalur dalam setiap modul yang terjejas dan dalam senarai Needs attention dengan cara pembetulannya di sebelah.",
            "Nombor siri yang tidak dikenali oleh mana-mana peraturan disimpan, ditandakan dan dipaparkan di bahagian atas senarai, bukan digugurkan secara senyap.",
            "Apabila label dihantar ke pencetak dan jawapannya hilang, statusnya dipaparkan sebagai tidak diketahui dan tidak sekali-kali sebagai tidak disimpan.",
            "Jika nilai sandaran akan mengelirukan, skrin memaparkan nilai tidak-dapat-dibaca yang tersendiri dan bukannya hasil kosong yang kelihatan seperti sifar.",
          ],
        },
        "Benang merahnya ialah perisian tidak pernah meneka dengan cara yang menyembunyikan masalah daripada orang yang boleh membetulkannya.",
      ],
    },
    {
      "heading": "Di mana UX dalaman masih belum selesai",
      "body": [
        "Hanya papan pemuka yang diterjemahkan. Panel pentadbiran hanya dalam bahasa Inggeris, dan borang laporan harian ialah satu komponen yang sangat besar. Alat dalaman layak mendapat kejujuran yang sama tentang kekurangannya seperti alat awam.",
      ],
    },
    {
      "heading": "Bagaimanakah rupa UX dalaman yang baik dalam amalan?",
      "body": [
        "Reka bentuk setiap skrin berdasarkan tugas yang sebenarnya dilakukan seseorang, bukan berdasarkan struktur data di bawahnya.",
        "Paparkan ralat pada saat ia berlaku, dalam bahasa yang difahami pengguna, bukan sebagai mesej kegagalan generik.",
        "Perhatikan cara alat itu sebenarnya digunakan dari hari ke hari. Penggunaan sebenar mendedahkan geseran yang tidak akan didedahkan oleh spesifikasi.",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "UX yang baik dalam alat dalaman bukan sekadar tambahan. Ia membezakan alat yang dilawan oleh penggunanya dengan alat yang tidak perlu mereka fikirkan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
