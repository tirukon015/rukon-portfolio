// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengecualikan Zon Paparan Rosak dengan Windows AppBar API (SHAppBarMessage)",
  "description": "Cara menyelamatkan laptop atau monitor yang mempunyai jalur piksel rosak dan berkelip dengan mendaftarkan Application Desktop Toolbar tersembunyi untuk mengecilkan work area sistem.",
  "tags": [
    "Windows",
    "Win32 API",
    "C#",
    "WPF",
    "Hack Perkakasan",
    "Utiliti Desktop",
  ],
  "seoTitle": "Kecilkan Work Area Desktop Windows dengan SHAppBarMessage",
  "sections": [
    {
      "heading": "Kecacatan perkakasan: jalur panel LCD yang rosak",
      "body": [
        "Di bengkel baik pulih, juruteknik kerap menemui laptop yang panel LCDnya masih elok kecuali satu jalur menegak atau mendatar yang sempit dengan piksel mati, kebocoran backlight, atau kelipan frekuensi tinggi yang teruk. Menggantikan panel paparan melibatkan kos perkakasan yang besar, namun bekerja dengan jalur 100 piksel yang berkelip di bahagian atas atau bawah skrin menyebabkan ketegangan mata yang teruk.",
        "Utiliti pengurusan tetingkap pihak ketiga biasanya cuba mengubah kedudukan tetingkap menggunakan window hook atau gelung polling. Namun, sebaik sahaja pengguna menekan `Win + Up` untuk memaksimumkan tetingkap, shell Windows memaksimumkan aplikasi itu kepada resolusi fizikal penuh skrin, lalu menutup semula piksel yang rosak.",
      ],
    },
    {
      "heading": "Memahami work area Windows",
      "body": [
        "Dalam seni bina OS Windows, skrin dibahagikan kepada dua konsep:",
        {
          "items": [
            "**Screen Bounds (`SM_CXSCREEN`, `SM_CYSCREEN`):** Jumlah resolusi fizikal penyesuai paparan (cth. 1920 × 1080).",
            "**Work Area (`SPI_GETWORKAREA`):** Bahagian segi empat paparan yang tersedia untuk tetingkap aplikasi, tidak termasuk ruang yang dikhaskan sistem seperti taskbar.",
          ],
        },
        "Apabila aplikasi dimaksimumkan, pengurus tetingkap Win32 mengehadkan segi empat tetingkapnya terus kepada Work Area. Taskbar Windows menempah bahagian skrinnya dengan mendaftarkan dirinya sebagai **Application Desktop Toolbar (AppBar)** melalui shell API.",
      ],
    },
    {
      "heading": "Mendaftarkan AppBar dengan SHAppBarMessage",
      "body": [
        "Untuk menempah zon skrin yang rosak secara kekal, kami membangunkan utiliti menggunakan shell API Win32 `SHAppBarMessage` dalam C# WPF.",
        "Aplikasi ini mencipta tetingkap tanpa bingkai, meletakkannya di atas piksel fizikal yang rosak, dan mendaftarkannya dengan shell Windows menggunakan `ABM_NEW`:",
        {},
        "Dengan menghantar `ABM_QUERYPOS` diikuti `ABM_SETPOS`, utiliti ini memaklumkan shell Windows bahawa toolbar tersuai menduduki jalur tertentu (cth. 120 piksel di bahagian bawah). Windows serta-merta mengira semula `SystemParametersInfo(SPI_SETWORKAREA)`, lalu mengecilkan work area desktop bagi seluruh mesin.",
      ],
    },
    {
      "heading": "Memerangkap koordinat kursor dengan ClipCursor",
      "body": [
        "Mengecilkan work area menghalang tetingkap yang dimaksimumkan daripada menutupi piksel yang rosak. Namun, kursor tetikus pengguna masih boleh tersasar ke zon yang berkelip dan mengganggu tumpuan.",
        "Untuk menyediakan sempadan yang lengkap, utiliti ini menggunakan Win32 API asli `ClipCursor`. Apabila pembahagian aktif, segi empat pergerakan kursor dihadkan tepat kepada koordinat work area yang sah. Hotkey togol global (`Ctrl + Shift + F12`) membolehkan togol serta-merta apabila main balik video skrin penuh diperlukan.",
      ],
    },
    {
      "heading": "Impak dan deployment",
      "body": [
        "Dengan menggunakan kontrak shell Windows asli dan bukannya hook polling berterusan, utiliti latar belakang ini menggunakan **0.0% CPU** dan kurang daripada 8 MB memori sambil berjalan secara senyap dalam dulang pemberitahuan sistem. Ia berjaya memanjangkan jangka hayat operasi rig ujian baik pulih tanpa memerlukan penggantian panel yang mahal.",
      ],
    },
  ],
};
