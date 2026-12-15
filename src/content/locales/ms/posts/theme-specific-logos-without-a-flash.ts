// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Logo Khusus Tema Tanpa Kelipan: Biar CSS Memilih, Bukan useTheme()",
  "description": "Logo berlatar putih legap menjadi blok putih pada tema gelap. Menukarnya dalam CSS berdasarkan data-theme, bukan dengan useTheme(), membaikinya sejak frame pertama.",
  "tags": [
    "Next.js",
    "Mod Gelap",
    "next-themes",
    "CSS",
    "Kebolehcapaian",
    "Server Components",
  ],
  "seoTitle": "Tukar Logo Mod Gelap Tanpa Kelipan Hydration",
  "sections": [
    {
      "heading": "Masalahnya: logo yang hanya berfungsi dalam satu tema",
      "body": [
        "Laman ini mempunyai tema gelap dan cerah. Tanda nama projek dipaparkan pada kad dan halaman projek, dan sesetengah fail logo yang dibekalkan mempunyai latar belakang legap dan bukannya lutsinar. Tanda RPOMS ialah karya seni gelap di atas putih. Pada tema cerah ia kelihatan baik. Pada tema gelap ia dipaparkan sebagai segi empat putih. Tiada apa-apa dalam fail itu yang boleh membaikinya, kerana latar belakang ialah sebahagian daripada imej.",
        "Jawapannya ialah fail kedua bagi setiap tema. Bahagian yang menarik ialah cara memilih antara keduanya tanpa halaman memaparkan yang salah dahulu. Nota ini untuk sesiapa yang mempunyai imej khusus tema dalam aplikasi Next.js yang menggunakan `next-themes`.",
      ],
    },
    {
      "heading": "Mengapa useTheme() alat yang salah di sini",
      "body": [
        "Pendekatan yang jelas ialah komponen klien yang membaca `useTheme()` dan memaparkan sama ada satu `<Image>` atau yang lain. Ia ada dua kos. Tema tidak diketahui di pelayan, jadi render pertama terpaksa meneka, dan imej yang betul hanya muncul selepas provider dipasang dalam pelayar: kelipan yang ketara bagi sesiapa yang temanya berbeza daripada tekaan. Dan kad yang memegang logo terpaksa menjadi komponen klien semata-mata untuk membuat pilihan itu.",
        "Tetapi tema sudah diketahui sebelum paint pertama. `next-themes` dikonfigurasi dengan `attribute=\"data-theme\"`, jadi ia menetapkan `data-theme` pada elemen akar melalui skrip sebaris kecil sebelum halaman dipaparkan. Apa sahaja yang boleh dipilih oleh CSS berdasarkan atribut itu adalah betul pada frame pertama. (Masalah nilai lalai peringkat layout yang sama juga muncul dalam metadata; lihat [Metadata Open Graph Next.js Menggantikan, Bukan Menggabungkan](/blog/nextjs-opengraph-metadata-replaces-not-merges).)",
      ],
    },
    {
      "heading": "Pembaikannya: paparkan kedua-duanya, biar CSS menyembunyikan satu",
      "body": [
        "Setiap entri imej projek boleh membawa `srcDark` pilihan di sebelah `src`. Tanda RPOMS dan Print Engine menggunakannya. Apabila ia wujud, `ProjectMark` memaparkan kedua-dua imej dengan kelas yang menyatakan tema masing-masing:",
        {
          "caption": "Dipermudah daripada src/components/ui/project-mark.tsx.",
        },
        "CSS menganggap gelap sebagai tema asas, jadi varian gelap dipaparkan secara lalai dan varian cerah dipilih secara khusus:",
        {
          "caption": "Daripada src/app/globals.css.",
        },
        "Komponen kekal sebagai server component, tanda yang betul dilukis pada frame pertama, dan tiada ketidakpadanan hydration, kerana pelayan memaparkan markup yang sama untuk kedua-dua tema. Projek tanpa `srcDark` memaparkan satu imej seperti sebelumnya.",
      ],
    },
    {
      "heading": "Kebolehcapaian: satu logo diumumkan, bukan dua",
      "body": [
        "Kedua-dua imej membawa teks alt yang sama, yang akan dibaca dua kali jika kedua-duanya didedahkan. Ia tidak didedahkan: `display: none` membuang elemen daripada pokok kebolehcapaian serta daripada layout, jadi pembaca skrin mengumumkan tepat satu tanda nama dalam mana-mana tema. Itulah sebab untuk menyembunyikan dengan `display: none` dan bukannya dengan kelegapan atau kedudukan di luar skrin, yang akan membiarkan salinan tersembunyi itu diumumkan.",
      ],
    },
    {
      "heading": "Pertukarannya, dan bila menggunakannya",
      "body": [
        "Kosnya ialah kedua-dua fail berada dalam HTML dan mana-mana satu mungkin dimuat turun. Untuk tanda nama yang kecil, itu remeh. Untuk gambar besar yang berbeza mengikut tema, saya akan menggunakan elemen `<picture>` dengan media query `prefers-color-scheme` sebaliknya, dengan menerima bahawa ia mengikut tetapan sistem dan bukan pilihan pengguna dalam laman.",
        "Untuk logo dan ikon, corak ini murah dan teguh: jika maklumat sudah ada pada elemen akar sebelum paint, pilih berdasarkannya dalam CSS dan bukannya membacanya dalam JavaScript selepas hydration. Sistem di sebalik dua tanda ini ialah [RPOMS](/work/rpoms) dan [RPOMS Print Engine](/work/rpoms-print-engine).",
      ],
    },
  ],
};
