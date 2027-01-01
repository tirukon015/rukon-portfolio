// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menjauhkan E-mel dan Telefon Anda Daripada Halaman Pautan Awam Sehingga Diminta",
  "description": "Halaman pautan QR yang tidak menghantar butiran hubungan peribadi dalam HTML atau JavaScriptnya. Nilai di pelayan sahaja, borang ringkas dan token bertandatangan 24 jam.",
  "tags": [
    "Next.js",
    "Privasi",
    "Server-Only",
    "HMAC",
    "Supabase",
    "Borang",
  ],
  "seoTitle": "Sembunyikan Butiran Hubungan Sehingga Diminta dalam Next.js",
  "sections": [
    {
      "heading": "Masalahnya: kod QR adalah awam, nombor telefon tidak sepatutnya begitu",
      "body": [
        "Halaman pautan di sebalik kod QR pada kad atau slaid akan dibuka oleh sesiapa sahaja, dan apa-apa dalam HTMLnya boleh dikikis. Saya mahu [rukon-link](/work/rukon-link), halaman saya di link.rukon.dev, menyenaraikan profil media sosial secara terbuka sambil menjauhkan e-mel, nombor telefon dan WhatsApp saya sepenuhnya daripada halaman itu, dan hanya didedahkan apabila seseorang memintanya. Artikel ini untuk sesiapa yang membina perkara yang sama dalam Next.js: di mana nilai itu disimpan, bagaimana permintaan mendedahkannya, dan apa yang dilindungi serta apa yang tidak.",
      ],
    },
    {
      "heading": "Nilai itu tidak pernah sampai ke bundle klien",
      "body": [
        "Butiran peribadi hanya wujud sebagai pemboleh ubah persekitaran di sisi pelayan, `PRIVATE_EMAIL`, `PRIVATE_PHONE` dan `PRIVATE_WHATSAPP_NUMBER`, tanpa awalan `NEXT_PUBLIC_` yang akan memasukkannya ke dalam bundle pelayar. Modul yang membacanya bermula dengan `import \"server-only\"`, jadi jika komponen klien pernah mengimportnya, build akan gagal dan bukannya menghantar nilai itu secara senyap.",
        "Halaman awam memaparkan tiga butang, \"Get my Email\", \"Phone\" dan \"WhatsApp\", dan tiada apa-apa lagi. Tiada alamat yang dikaburkan dalam markup dan tiada elemen tersembunyi untuk dikikis. Jika anda melihat sumber halaman, nilai itu memang tiada di situ.",
        {
          "caption": "Dipermudahkan daripada lib/server/env.ts.",
        },
      ],
    },
    {
      "heading": "Memintanya",
      "body": [
        "Pelawat membuka borang ringkas: nama, e-mel, nombor telefon dan mesej pilihan, kaedah yang dikehendaki, dan kotak tanda persetujuan. `POST /api/contact-request` mengesahkan segala-galanya di pelayan, menjalankan semakan spam dan had kadar yang diterangkan dalam artikel tersendiri, dan menyimpan permintaan itu. Kemudian ia hanya memulangkan kaedah yang diminta pelawat. Meminta alamat e-mel tidak turut mendedahkan nombor telefon.",
        {
          "steps": [
            "Pelawat mengetik Get my Email / Phone / WhatsApp",
            "Borang: nama, e-mel, kaedah, persetujuan",
            "Pelayan mengesahkan, menyemak spam, mengehadkan kadar",
            "Permintaan disimpan untuk peti masuk pentadbir",
            "Respons: hanya butiran yang diminta, serta token 24 jam",
          ],
        },
        "Pangkalan data juga menguatkuasakan bentuknya: jadual permintaan mempunyai CHECK bahawa sekurang-kurangnya satu daripada tiga kaedah diminta, dan had panjang pada setiap lajur teks, jadi permintaan yang memintas pengesahan borang tetap tidak boleh menyimpan data mengarut.",
        "Setiap permintaan masuk ke peti masuk pentadbir peribadi, di mana ia boleh ditapis dan ditanda baharu, telah dihubungi atau selesai, atau dipadam. Itu separuh daripada tujuannya. Saya tahu siapa meminta apa, dan bila.",
      ],
    },
    {
      "heading": "Melihatnya semula tanpa perlu meminta dua kali",
      "body": [
        "Seseorang yang menutup sheet dan membukanya semula seminit kemudian tidak sepatutnya perlu mengisi borang sekali lagi. Respons membawa token bertandatangan, disimpan dalam `localStorage` pelawat, yang akan diterima oleh `POST /api/contact-access` selama 24 jam. Payload token ialah id permintaan, senarai kaedah yang diliputi permintaan itu, dan masa tamat tempoh; tandatangannya ialah HMAC-SHA256 di bawah rahsia pelayan, dibandingkan dalam masa malar. Oleh sebab kaedah berada di dalam payload yang ditandatangani, token yang dikeluarkan untuk permintaan e-mel tidak boleh disunting untuk mendedahkan nombor telefon.",
        "Mekanik token, iaitu memisahkan, mengira semula tandatangan, membandingkan panjang sebelum `timingSafeEqual` dan kemudian menyemak tamat tempoh, ialah corak yang sama yang saya gunakan untuk muat turun CV, diterangkan dalam [Mengawal Muat Turun CV di Sebalik Kebenaran Bertandatangan Pelayan dalam Next.js](/blog/gating-a-cv-download-behind-a-server-signed-grant). Token yang tamat tempoh atau diubah mendapat 401 dan klien membuangnya.",
      ],
    },
    {
      "heading": "Apa yang dilindungi, dan apa yang tidak",
      "body": [
        "Ia menghentikan penuaian pasif. Pengikis, pratonton pautan dan sesiapa yang membaca sumber halaman tidak mendapat butiran hubungan, dan pengumpulan secara pukal kini memerlukan pengisian borang, melepasi semakan spam dan kekal dalam had kadar tiga permintaan setiap sepuluh minit dan sepuluh sehari bagi setiap rangkaian.",
        "Ia bukan langkah pengesahan. Alamat e-mel yang dimasukkan pelawat tidak disahkan, jadi orang yang berazam boleh menaip apa-apa alamat dan menerima butiran itu. Reka bentuk ini menerimanya: matlamatnya ialah halangan terhadap pengumpulan automatik dan rekod siapa yang meminta, bukan kerahsiaan daripada manusia yang ingin menghubungi saya. Itu masalah yang berbeza, dan halaman pautan untuk kod QR hanya perlu menyelesaikan yang pertama.",
        "Pemberitahuan juga belum dibina: permintaan baharu hanya muncul dalam peti masuk pentadbir. Status dan had projek ini ada di [halaman projek rukon-link](/work/rukon-link).",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
    {
      "label": "Kajian kes LinkNest",
    },
  ],
};
