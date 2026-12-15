// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membezakan Bank Pengirim dan Penerima pada Resit Pindahan Malaysia",
  "description": "Resit pindahan CIMB ke Maybank menamakan kedua-dua bank. Membaca struktur resit untuk mengaitkan bayaran dengan bank yang benar-benar menghantarnya.",
  "tags": [
    "OCR",
    "Penghuraian Resit",
    "Bank Malaysia",
    "DuitNow",
    "Swift",
    "iOS",
  ],
  "seoTitle": "Mengesan Bank Pengirim vs Penerima dalam OCR Resit",
  "location": "Malaysia",
  "sections": [
    {
      "heading": "Dua bank pada satu resit",
      "body": [
        "Di Malaysia, menghantar wang kepada seseorang di bank lain ialah perkara biasa: pindahan antara bank atau pindahan DuitNow daripada aplikasi perbankan anda, yang berakhir dengan skrin pengesahan yang boleh anda tangkap layar. [SpenDrop](/work/spendrop), penjejak perbelanjaan iOS saya, menukar tangkapan layar itu menjadi perbelanjaan, dan ia merekodkan akaun mana wang itu datang. Pada resit antara bank, perkara itu tidak sejelas bagi perisian seperti bagi manusia, kerana resit menamakan dua bank: bank anda, dan bank penerima.",
        "Resit pindahan CIMB ke Maybank mengandungi \"CIMB\" dalam header dan butiran akaunnya, dan \"Maybank\" di sebelah penerima. Parser yang bertanya \"nama bank mana yang muncul pada skrin ini?\" akan menemui kedua-duanya. Jika peraturannya menyemak Maybank dahulu, perbelanjaan itu dikaitkan dengan bank yang anda tidak pernah gunakan untuk membayar, dan setiap laporan akaun sumber dana selepas itu salah.",
        "Artikel ini untuk sesiapa yang menghuraikan resit bank, pengesahan pindahan atau penyata, di Malaysia atau di tempat lain, di mana sesuatu dokumen menyebut lebih daripada satu institusi dalam peranan yang berbeza.",
      ],
    },
    {
      "heading": "Mengapa kehadiran kata kunci tidak mencukupi",
      "body": [
        "Versi pertama pengesanan penyedia SpenDrop melakukan apa yang kebanyakan versi pertama lakukan: senarai kata kunci bank, disemak mengikut urutan, padanan pertama menang. Ia berfungsi untuk resit pembelian, yang menamakan satu bank, dan untuk skrin e-wallet. Ia gagal tepat pada dokumen di mana jawapannya paling penting.",
        "Pembetulannya ialah berhenti melayan teks OCR sebagai longgokan perkataan dan membacanya sebagai dokumen. Resit pindahan mempunyai struktur yang orang bergantung padanya tanpa sedar: header yang menamakan aplikasi atau bank, blok \"From\" yang menerangkan akaun anda, dan blok penerima dengan label seperti \"Recipient bank\", \"Beneficiary bank\" atau \"To bank\". Bank dalam blok penerima, secara takrifnya, bukan pengirim.",
      ],
    },
    {
      "heading": "Langkah pertama: kumpulkan bank penerima",
      "body": [
        "Sebelum mana-mana peraturan pengirim dijalankan, pengesan mengimbas baris-baris untuk label penerima: \"receiving bank\", \"recipient bank\", \"beneficiary bank\", \"to bank\" dan \"bank/e-wallet\". Apabila ia menemui satu, ia menyemak baris itu dan dua baris selepasnya untuk nama bank yang dikenali dan menambah setiap satu ke dalam set id bank penerima. Sesetengah resit menggunakan susun atur kunci-nilai biasa, satu baris yang hanya menyatakan \"Bank\" diikuti nama bank pada baris seterusnya, dan corak itu turut dikumpulkan.",
        "Berikut ialah resit rekaan dalam bentuk yang diambil oleh skrin-skrin ini, selepas OCR menukarnya menjadi baris:",
        {
          "caption": "Contoh sintetik. \"Maybank\" muncul selepas label penerima, jadi ia direkodkan sebagai bank penerima.",
        },
      ],
    },
    {
      "heading": "Langkah kedua: baca blok From, kemudian gunakan peraturan pengirim",
      "body": [
        "Seterusnya pengesan mencari baris yang tepat \"From\", atau bermula dengan \"From:\" atau \"From \", dan mengumpulkannya bersama dua baris di bawahnya. Teks itu menerangkan akaun yang membayar. Kemudian peraturan pengirim setiap bank dijalankan, dan setiap peraturan mempunyai bentuk yang sama: bank itu dikira sebagai pengirim jika ia dinamakan dalam blok From, atau dalam lima baris pertama (header), atau melalui salah satu nama produknya sendiri, atau di mana-mana sahaja, dengan syarat ia tiada dalam set penerima.",
        {},
        "Klausa terakhir itulah yang membetulkan pepijat. Bank yang hanya muncul sebagai penerima tidak boleh dipilih melalui laluan \"disebut di mana-mana\". Peraturan juga mengecualikan sesuatu bank apabila blok From menamakan bank lain, jadi kenyataan eksplisit tentang akaun yang membayar mengatasi segala-galanya pada skrin.",
        {
          "steps": [
            "Baris OCR",
            "Kumpulkan bank selepas label penerima",
            "Kumpulkan blok From",
            "Peraturan pengirim (blok From, header, nama produk, atau sebarang sebutan yang tiada dalam set penerima)",
            "Penyedia dan akaun sumber dana",
          ],
        },
        "E-wallet dilayan dengan cara yang sama. Pindahan Touch 'n Go ke akaun Maybank dikaitkan dengan Touch 'n Go, kerana Maybank berada dalam set penerima; salah satu ujian rujukan sebenar wujud tepat untuk kes itu.",
      ],
    },
    {
      "heading": "Apple Pay ialah pembalut kepada bank",
      "body": [
        "Idea yang sama, bahawa nama yang kelihatan tidak semestinya akaun yang membayar, terpakai pada Apple Pay. Apple Pay ialah cara membayar, bukan tempat wang datang. Apabila skrin dikenal pasti sebagai Apple Wallet atau menyebut Apple Pay, pengesan juga mencari bank di sebalik kad, daripada nama bank atau daripada baris kad seperti \"Maybank Visa Debit\", dan merekodkannya secara berasingan sebagai bank asas. Perbelanjaan itu kemudian menunjukkan \"Apple Pay • CIMB\" dan bukan sekadar \"Apple Pay\". Mengapa SpenDrop menyimpan cara anda membayar dan sumber wang sebagai dua medan berasingan diterangkan dalam [Apple Pay Bukan Bank](/blog/payment-channel-vs-funding-account-apple-pay-reconciliation).",
      ],
    },
    {
      "heading": "Diuji terhadap susun atur resit sebenar",
      "body": [
        "Suite ujian parser termasuk tiga kes antara bank yang ditulis daripada susun atur resit sebenar: CIMB ke Maybank, Maybank ke RHB, dan RHB ke CIMB. Antara ketiga-tiganya, setiap bank itu muncul sekali sebagai pengirim dan sekali sebagai penerima, dan itulah tujuannya: urutan peraturan yang kebetulan memihak kepada satu bank tidak boleh lulus ketiga-tiganya. Ketiga-tiganya lulus, bersama kes Touch 'n Go ke Maybank.",
        "Ujian-ujian itu memasukkan teks resit terus ke dalam parser, jadi ia menguji logik penghuraian, bukan sejauh mana framework Vision Apple membaca tangkapan layar tertentu. Ia juga membawa had biasa parser kata kunci: bank atau wallet tanpa peraturan akan jatuh kepada Unknown dengan keyakinan rendah, dan susun atur resit baharu dengan label penerima yang tidak dikenali memerlukan label itu ditambah. SpenDrop disahkan pada simulator iOS dan tiada di App Store.",
        {
          "label": "Pengajaran umum",
          "text": "Apabila sesuatu dokumen menyebut beberapa entiti dalam peranan yang berbeza, kenal pasti peranan daripada struktur dokumen dahulu (label, blok, kedudukan), dan barulah biarkan peraturan kata kunci memilih antara entiti yang boleh memainkan peranan yang anda perlukan.",
        },
        "Jumlah pada skrin yang sama mempunyai masalah yang setara, dengan iklan dan baki dan bukannya bank kedua; itu diterangkan dalam [RM Mana Satu Bayarannya?](/blog/ignoring-advert-prices-when-reading-payment-screenshots).",
      ],
    },
  ],
};
