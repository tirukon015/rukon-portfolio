// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menambah Bahasa Arab (RTL) pada Dashboard Next.js Tanpa Menterjemah Seluruh Aplikasi",
  "description": "Menerbitkan dashboard RPOMS dalam bahasa Arab: kamus bertaip yang menggagalkan build, dir pada satu pembalut dan bukan <html>, carta LTR, dan digit Latin.",
  "tags": [
    "i18n",
    "RTL",
    "Bahasa Arab",
    "Next.js",
    "TypeScript",
    "Dashboard",
  ],
  "seoTitle": "Dashboard RTL Bahasa Arab dalam Next.js dengan i18n Bertaip",
  "sections": [
    {
      "heading": "Masalahnya: satu skrin memerlukan bahasa kedua, yang lain tidak",
      "body": [
        "Dashboard RPOMS, yang menunjukkan prestasi barisan pembaikan semula router hari ini, dibaca oleh orang yang tidak semuanya membaca bahasa Inggeris. Pada Julai 2026 saya turut menerbitkannya dalam bahasa Arab. Panel admin, tempat laporan difailkan dan stok diuruskan, kekal dalam bahasa Inggeris sahaja. Kekangan itu membentuk setiap keputusan di bawah: saya memerlukan bahasa Arab dari kanan ke kiri pada satu bahagian aplikasi Next.js App Router tanpa membalikkan bahagian lain, dan tanpa terjemahan yang boleh menjadi lapuk secara senyap.",
        "Artikel ini untuk pembangun yang menambah bahasa kanan-ke-kiri pada sebahagian aplikasi Next.js. Ia merangkumi jenis data yang memastikan terjemahan lengkap, tempat locale dan arah disimpan, apa yang tidak patut dicerminkan, dan cara nombor diformat.",
      ],
    },
    {
      "heading": "Kamus yang ditaip berdasarkan bahasa Inggeris menggagalkan build",
      "body": [
        "Bahasa Inggeris ialah kamus sumber, diisytiharkan `as const`. Mapped type menukar bentuknya kepada kontrak yang mesti dipenuhi oleh setiap bahasa lain: kunci yang sama, dengan setiap daun ialah string.",
        {
          "caption": "src/lib/i18n/dictionaries/en.ts dan ar.ts.",
        },
        "Menambah string pada bahasa Inggeris menghentikan build sehingga fail bahasa Arab membekalkannya. Sesuatu bahasa tidak boleh separuh diterjemah tanpa disedari sesiapa, dan skrin yang separuh diterjemah itulah yang membuatkan orang beralih semula ke bahasa Inggeris dan berhenti mempercayai terjemahan. Senarai bahasa ialah satu array `{ code, label, dir }`, dan penukar bahasa membina dirinya daripadanya, jadi menambah bahasa seterusnya (Bangla dirancang, belum dibuat) bermakna satu entri dan satu fail kamus.",
        "Susunan perkataan ialah perangkap yang lain. Bahasa Arab sering meletakkan nilai di hadapan sedangkan bahasa Inggeris meletakkannya di belakang. Jadi string yang diterjemah tidak pernah ditampal dengan nilai mengikut susunan bahasa Inggeris; ia membawa placeholder bernama, `\"{count} used today\"`, dan fungsi kecil `fill()` menggantikannya, jadi setiap terjemahan meletakkan nilai di tempat yang dikehendaki tatabahasanya sendiri.",
      ],
    },
    {
      "heading": "Cookie, bukan segmen URL, dan dir pada pembalut, bukan <html>",
      "body": [
        "Kebanyakan panduan i18n Next.js meletakkan locale dalam URL: `/en/...` dan `/ar/...`. Itu akan memindahkan setiap laluan admin ke bawah awalan locale tanpa sebarang faedah sedangkan halaman itu kekal dalam bahasa Inggeris. Pilihan itu sebaliknya disimpan dalam cookie, dibaca di pelayan apabila dashboard dirender. Halaman itu sudah dirender bagi setiap permintaan, jadi membaca cookie tidak memakan kos. Nilai yang tidak dikenali atau lapuk kembali kepada bahasa Inggeris dan bukannya gagal.",
        "Atas sebab yang sama, `lang` dan `dir` ditetapkan pada elemen pembalut dashboard itu sendiri, bukan pada `<html>`:",
        {},
        "Menetapkan `dir=\"rtl\"` pada `<html>` akan turut membalikkan panel admin, meninggalkan teks Inggeris tersusun dari kanan ke kiri. Di dalam dashboard, kelas jarak fizikal (margin dan padding kiri dan kanan) digantikan dengan yang logik (start dan end), jadi ia mengikut arah bacaan.",
        "Penukar bahasa menulis cookie terus dalam pelayar dan memanggil `router.refresh()`. Ia sengaja tidak memanggil laluan API. Pengeluaran berjalan di belakang kunci tulis yang menolak setiap operasi tulis kecuali log masuk dan laporan harian, dan penukaran bahasa yang bergantung pada POST akan berhenti berfungsi tepat di tempat ia diperlukan.",
      ],
    },
    {
      "heading": "Apa yang tidak patut dicerminkan",
      "body": [
        "Mencerminkan layout adalah betul untuk teks, kad dan navigasi. Ia salah untuk siri masa. Carta trend pengeluaran ditetapkan kiri ke kanan dalam kedua-dua bahasa:",
        {},
        "Label di sekeliling carta tetap diterjemah. Nama khas juga kekal dalam tulisan Latin: nama produk, nama syarikat program, nombor kelompok dan model router muncul begitu pada dokumen dan peralatan, dan versi tulisan Arab tidak lagi akan sepadan dengan apa yang dipegang pembaca.",
      ],
    },
    {
      "heading": "Teks Arab, digit Latin",
      "body": [
        "Bergantung pada data locale, `Intl` mungkin memformat `ar` biasa dengan digit Arab-India. Saya meminta digit Latin secara eksplisit, dengan sambungan Unicode `nu-latn`, supaya hasilnya tidak bergantung pada perkara itu:",
        {},
        "Dashboard dibaca bersebelahan dengan nombor siri, nombor kotak dan dokumen penghantaran, semuanya dalam digit Latin. Angka yang berubah bentuk antara skrin dan dokumen yang disemak bersamanya lebih teruk daripada angka yang kekal mudah dibaca. Ini pertimbangan untuk konteks ini, bukan peraturan umum untuk antara muka bahasa Arab.",
      ],
    },
    {
      "heading": "Senarai semak untuk pelaksanaan RTL separa",
      "body": [
        {
          "items": [
            "Taip setiap terjemahan berdasarkan kamus sumber supaya string yang tiada menggagalkan build.",
            "Gunakan placeholder bernama, jangan sesekali gabungan string mengikut susunan perkataan bahasa Inggeris.",
            "Jika hanya sebahagian aplikasi diterjemah, jauhkan locale daripada URL dan hadkan `dir` kepada bahagian itu.",
            "Gantikan jarak fizikal dengan sifat logik di dalam kawasan RTL.",
            "Kekalkan paksi masa dan plot lain yang sememangnya berarah dari kiri ke kanan, dan terjemah labelnya.",
            "Buat keputusan dengan sengaja tentang digit dan nama khas, berdasarkan dokumen yang dibandingkan orang dengan skrin.",
            "Pastikan penukaran bahasa berfungsi tanpa operasi tulis di pelayan.",
          ],
        },
        "Dashboard ialah wajah langsung baca sahaja bagi [RPOMS](/work/rpoms), dan ia telah diterbitkan dalam bahasa Inggeris dan Arab sejak Julai 2026. Cara kunci tulis pengeluaran berfungsi dibincangkan dalam artikelnya sendiri tentang [mod baca sahaja dalam middleware Next.js](/blog/production-write-lock-read-only-mode-nextjs-middleware). Panel admin masih dalam bahasa Inggeris sahaja, dan menterjemahkannya ada dalam senarai kerja tertunggak.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
