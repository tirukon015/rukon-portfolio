// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Memasang Pemacu Hanya Daripada Sumber Rasmi: Senarai Dibenarkan, Hash Katalog dan Authenticode",
  "description": "Cara Laptop Driver Inspection & Repair Tool memasang pemacu bagi laptop yang dibaik pulih tanpa menjalankan pakej tidak rasmi, dan tidak melaporkan kejayaan yang tidak disahkan.",
  "tags": [
    "Windows",
    "Pemacu",
    "Python",
    "PySide6",
    "Authenticode",
    "Keselamatan Rantaian Bekalan",
    "Pembaikan Semula",
  ],
  "seoTitle": "Pemasangan Pemacu Sumber Rasmi: Allow-List, Hash, Authenticode",
  "sections": [
    {
      "heading": "Langkah pemacu pada barisan pembaikan semula",
      "body": [
        "Laptop yang dibaik pulih meninggalkan barisan dengan Windows dipasang semula, dan langkah yang dahulunya bergantung pada ingatan juruteknik ialah pemacu: peranti mana yang tiada pemacu, yang mana berjalan pada pemacu generik Microsoft, di mana pakej yang betul berada, dan sama ada pemasangan benar-benar berjaya. Mencari pemacu di web mengikut nama ialah cara sesebuah barisan akhirnya memasang pembalut dari laman muat turun. [Laptop Driver Inspection & Repair Tool](/work/driver-inspection-tool) dibina supaya satu-satunya pemacu yang dipasangnya secara automatik datang daripada pengeluar laptop, pengeluar perkakasan atau Microsoft, dan supaya ia tidak sekali-kali melaporkan kejayaan yang tidak dilihatnya.",
        "Ia alat pemeriksaan terlebih dahulu. Satu laluan PowerShell dan WMI baca sahaja, kira-kira enam hingga dua belas saat tanpa hak pentadbir, mengumpul setiap peranti Plug and Play bersama ID perkakasan dan ID serasinya, kod masalah dan pemacu yang terikat. Satu peraturan status menukarnya kepada perbendaharaan kata: Code 28 ialah pemacu tiada, kod 22, 29 dan 32 ialah dinyahdayakan, sebarang kod masalah lain ialah ralat pemacu dengan penerangan Microsoft dipaparkan, GPU pada Microsoft Basic Display Adapter ialah tiada, touchpad pada pemacu tetikus PS/2 ialah generik, dan peranti tanpa kod masalah dan tanpa pemacu terikat ialah tidak diketahui, tidak sekali-kali tiada secara palsu.",
      ],
    },
    {
      "heading": "Penyelesaian: ID perkakasan berbanding katalog rasmi",
      "body": [
        "Carian tidak sekali-kali menggunakan teks generik seperti pemacu Wi-Fi apabila ID perkakasan wujud. Tiga pengeluar menerbitkan katalog boleh dibaca mesin yang digunakan oleh alat kemas kini mereka sendiri, dan penyelesai menghuraikannya: katalog System Update Lenovo, yang menyenaraikan ID PnP, versi pemacu dijangka bagi setiap ID perkakasan, SHA-256 dan arahan pemasangan senyap; katalog Command Update Dell, dengan ID vendor dan peranti PCI bagi setiap sistem, MD5 dan saiz; dan rujukan Image Assistant HP, yang memetakan ID peranti kepada SoftPaq dengan URL, SHA-256 dan suis senyap. Windows Update ditanya melalui API Windows Update Agent, yang hanya memulangkan pemacu yang terpakai pada PC ini.",
        "Pengeluar tanpa katalog yang stabil, termasuk Acer, ASUS, MSI, Intel, AMD dan NVIDIA, tidak dikikis dan tiada API direka untuk mereka; sebaliknya alat itu membuka halaman rasmi mereka. Calon disusun mengikut sumber rasmi dahulu dengan perisian tegar paling akhir, kemudian mengikut kualiti padanan daripada ID perkakasan tepat hingga sekadar padanan model, kemudian pengeluar laptop mengatasi Microsoft yang mengatasi pengeluar perkakasan, kemudian boleh dipasang automatik sebelum yang terbaharu. Peranti ditanda kemas kini tersedia hanya apabila versi terpasang yang dijangka bagi calon rasmi untuk ID perkakasan khusus itu lebih baharu daripada yang dipasang; versi sasaran yang tidak diketahui tidak sekali-kali dilaporkan sebagai kemas kini. XML katalog yang mengisytiharkan DTD atau entiti ditolak sebelum penghuraian.",
      ],
    },
    {
      "heading": "Muat turun: setiap redirect disemak semula",
      "body": [
        "Muat turun melalui semakan URL sebelum sebarang bait bergerak: HTTPS sahaja, hos dalam senarai dibenarkan rasmi, tiada kelayakan terbenam dalam URL, dan senarai dibenarkan diterapkan semula pada setiap redirect supaya pautan katalog yang melantun melalui hos tidak rasmi ditolak. Fail distrim dengan kemajuan dan pilihan batal, kemudian SHA-256 atau MD5 dan saiznya dibandingkan dengan katalog; ketidakpadanan memadam fail dan melaporkan muat turun gagal. Kegagalan dikelaskan, tiada internet, pelayan tidak tersedia, URL tamat tempoh, terganggu, dan setiap satu menawarkan cuba semula, buka sumber rasmi atau langkau.",
        {
          "items": [
            "Pakej disimpan di bawah folder muat turun pilihan juruteknik mengikut pengeluar, kategori, pakej; fail yang serupa digunakan semula dan fail yang berbeza tidak sekali-kali ditulis ganti.",
            "USB yang membawa alat ini bukan repositori pemacu: tiada apa-apa yang dibundel, dan pakej yang dimuat turun tidak sekali-kali dipadam oleh alat itu atau penyahpasangnya.",
            "Tanpa internet, pemeriksaan dan laporan masih berfungsi, dan pautan rasmi masih disenaraikan.",
          ],
        },
      ],
    },
    {
      "heading": "Pasang dan sahkan: tiada kejayaan palsu",
      "body": [
        "Pemasangan mempunyai prasyarat: hak pentadbir, sumber rasmi, bukan perisian tegar, dan tandatangan Authenticode yang sah. Bagi pakej INF, ini bermakna fail katalognya; pakej tanpa fail .cat tidak ditandatangani dan disekat. Arahan di luar pakej ditolak, arkib disemak untuk laluan zip-slip, dan kaedah pemasangan mengikut pakej: pnputil untuk pakej INF, suis senyap yang didokumenkan vendor, MSI, atau API Windows Update. Kod keluar dipetakan sebagaimana adanya: 0 ialah dipasang, 3010 ialah menunggu mula semula, selain itu ialah kegagalan dengan kodnya dipaparkan.",
        "Pengesahan ialah pertanyaan semula baharu terhadap peranti, bukan bacaan output pemasang. Ia melaporkan disahkan, masih rosak, versi salah, peranti hilang atau menunggu mula semula, dan hanya disahkan yang dikira. Peraturan ini berjalan di seluruh alat: Dipasang hanya apabila Windows atau pemasang mengesahkannya, Disahkan hanya selepas semakan baharu melepasi setiap syarat, dan keputusan pemacu tidak sekali-kali dibentangkan sebagai ujian perkakasan, kerana sebuah syarikat teknologi Malaysia yang mantap menguji perkakasan dalam proses berasingan.",
        {
          "label": "Diuji tanpa menyentuh Windows",
          "text": "98 ujian automatik meliputi senarai dibenarkan (domain palsu, HTTP, kelayakan, redirect tidak rasmi), ketidakpadanan hash dan saiz, muat turun 404, 503 dan yang terganggu, penolakan pakej tidak ditandatangani dan perisian tegar, pemetaan kod keluar dan aliran kerja hujung ke hujung cari, muat turun, pasang, sahkan. Setiap ujian menggunakan folder data terasing, dan tiada satu pun yang memasang pemacu. Mod ujian dengan enam senario memaparkan sepanduk oren data simulasi pada setiap skrin dan dalam setiap laporan.",
        },
      ],
    },
  ],
};
