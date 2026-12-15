// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Skrin yang Kelihatan Seperti Bayaran Tetapi Bukan: Menghurai Resit Malaysia Tanpa Perbelanjaan Palsu",
  "description": "Skrin baki, had kredit dan ganjaran semuanya memaparkan amaun RM. Cara SpenDrop menolaknya, dan format resit Malaysia yang dibaca oleh dua penghurai saya.",
  "tags": [
    "OCR",
    "Penghuraian Resit",
    "Regex",
    "Malaysia",
    "Touch 'n Go",
    "Bahasa Malaysia",
    "Tesseract.js",
  ],
  "seoTitle": "Mengelakkan Perbelanjaan Palsu dalam OCR Resit Malaysia",
  "location": "Malaysia",
  "sections": [
    {
      "heading": "Amaun RM tidak semestinya bayaran",
      "body": [
        "[SpenDrop](/work/spendrop) menukar tangkapan skrin bayaran yang dikongsi menjadi perbelanjaan. Pada peringkat awal, ia juga menukar beberapa perkara yang bukan perbelanjaan menjadi perbelanjaan: tangkapan skrin baki e-dompet, had tersedia kad kredit, halaman ganjaran. Setiap skrin itu mempunyai angka RM dalam saiz besar, dan penghurai yang mencari \"amaun\" itu akan menemui satu dan menawarkan untuk menyimpannya.",
        "Artikel ini menerangkan cara SpenDrop memutuskan bahawa sesuatu skrin langsung bukan bayaran, dan format wang Malaysia yang perlu diterima olehnya dan oleh projek kedua saya, log bahan api [DriveKeep](/work/drivekeep). Ia untuk sesiapa yang menulis OCR atau penghuraian teks untuk resit Malaysia, skrin e-dompet atau pemberitahuan bank, di mana bahasa Inggeris dan Bahasa Malaysia muncul bersebelahan.",
      ],
    },
    {
      "heading": "Mengenal pasti skrin baki, had dan mata ganjaran",
      "body": [
        "Semakan ini berjalan sebelum sebarang amaun dipilih, ke atas keseluruhan teks OCR. Ia mencari tiga keluarga perkataan, dan kemudian bukti transaksi:",
        {
          "head": [
            "Keluarga",
            "Contoh (bahasa Inggeris dan Melayu)",
          ],
          "rows": [
            [
              "Baki",
              "\"available balance\", \"account balance\", \"current balance\", \"baki akaun\" dan \"baki tersedia\"",
            ],
            [
              "Had",
              "\"credit limit\", \"card limit\", \"available credit\" dan \"had kredit\"",
            ],
            [
              "Mata ganjaran",
              "\"reward points\", \"point balance\", \"points earned\", \"mata ganjaran\" dan \"my rewards\"",
            ],
            [
              "Penunjuk transaksi",
              "\"paid\", \"payment successful\", \"purchase\", \"total\", \"amount paid\", \"transferred\", \"debit\", \"resit\", \"receipt\" dan \"invoice\"",
            ],
          ],
        },
        "Skrin dikira sebagai baki sahaja apabila ia mempunyai perkataan baki, had atau mata ganjaran dan tiada penunjuk transaksi. Syarat kedua itu penting, kerana resit bayaran sebenar sering memaparkan baki yang tinggal di bawahnya; ia juga menyebut \"Payment successful\", jadi ia tetap dianggap sebagai bayaran, dan angka baki padanya dilabel sebagai baki dan dikecualikan daripada amaun.",
        "Apabila skrin ialah baki sahaja, penghurai langsung tidak memulangkan amaun, dengan keyakinan rendah, dan status `balance_inquiry`. Skrin semakan memaparkan sepanduk oren \"Account Balance / Credit Limit\" dan bukannya borang yang penuh dengan tekaan, dan tiada apa-apa disimpan melainkan pengguna sengaja memasukkan perbelanjaan. Ujian untuk ini dinamakan mengikut apa yang dihalangnya: positif palsu untuk skrin baki akaun, had kredit dan mata ganjaran.",
      ],
    },
    {
      "heading": "Bayaran gagal dan pemberitahuan negatif",
      "body": [
        "Dua lagi kes kelihatan seperti bayaran dan memerlukan peraturan. Transaksi yang gagal masih memaparkan amaun yang cuba anda bayar. Penghurai mencari perkataan kegagalan dalam kedua-dua bahasa, \"payment failed\", \"unsuccessful\", \"declined\", \"rejected\", \"gagal\", \"transaksi gagal\", dan semakan memaparkan \"Payment Failed\" dan bukannya \"Expense Detected\".",
        "Pemberitahuan bank dan e-dompet menulis debit dengan tanda: `-RM12.00`. Corak amaun menerima tanda sempang, en dash atau em dash pilihan di hadapan mata wang, dan hanya menangkap digit, jadi amaun yang disimpan ialah RM 12.00 positif. Satu ujian yang dibina daripada susun atur pemberitahuan sebenar meliputinya.",
        "Setiap status yang dikesan dinormalkan kepada salah satu daripada set kecil nilai, seperti `failed`, `balance_inquiry`, `transferred`, `payment_successful`, `approved` dan `completed`, jadi bahagian lain aplikasi tidak perlu mentafsir perkataan mentah. Dan pengekstrak memulangkan kosong dan bukannya meneka: calon peniaga ditolak jika ia mengandungi mata wang, perkataan \"account\", \"successful\" atau nama penyedia, atau jika ia salah satu daripada kira-kira enam puluh label generik seperti tajuk yang muncul pada setiap resit.",
      ],
    },
    {
      "heading": "Format amaun Malaysia dalam SpenDrop",
      "body": [
        "Rangka kerja Vision Apple diminta mengenal pasti bahasa Inggeris, Melayu dan Cina Ringkas (`en-US`, `ms-MY`, `zh-Hans`), yang meliputi bahasa-bahasa yang muncul pada resit harian di Malaysia. Corak amaun kemudian perlu menerima cara skrin-skrin itu menulis wang:",
        {
          "items": [
            "`RM 25.90` dan `RM25.90`, dengan atau tanpa pemisah ribuan",
            "`MYR 25.90`, dan mata wang selepas nombor: `25.90 RM`",
            "`RM450`, tanpa perpuluhan (biasa dalam iklan, yang merupakan satu sebab iklan menjadi masalah)",
            "nilai berlabel: `Amount`, `Total`, `Jumlah` atau `Paid`, diikuti mata wang pilihan",
            "perpuluhan tanpa label seperti `12.50`, sebagai pilihan terakhir",
          ],
        },
        "Setiap nilai mesti melebihi sifar dan kurang daripada 500,000. Label adalah dwibahasa sepanjangnya: jumlah termasuk \"jumlah bayaran\", \"jumlah keseluruhan\" dan \"jumlah bersih\"; caj termasuk \"caj perkhidmatan\"; cashback termasuk \"rebat\" dan \"duit pulangan\"; diskaun termasuk \"diskaun\" dan \"potongan\"; dan amaun pindahan boleh jadi \"jumlah pindahan\". Bagaimana SpenDrop kemudian memutuskan yang mana antara beberapa amaun ialah bayaran itu dibincangkan dalam [RM Mana Satu Bayaran?](/blog/ignoring-advert-prices-when-reading-payment-screenshots).",
      ],
    },
    {
      "heading": "Resit bahan api: format yang dibaca OCR web DriveKeep",
      "body": [
        "DriveKeep ialah log bahan api dan penyelenggaraan untuk sebuah kereta dan sebuah motosikal. Dalam aplikasi webnya, foto resit pam dihantar ke pelayan, Tesseract.js membacanya, dan penghurai regex mengekstrak stesen, jumlah, liter dan harga seliter. Resit bahan api Malaysia mempunyai konvensyennya sendiri, dan komen dalam penghurai menyenaraikan bentuk-bentuk yang menjadi sasarannya:",
        {
          "head": [
            "Medan",
            "Format yang diterima corak",
            "Julat kewarasan",
          ],
          "rows": [
            [
              "Jumlah",
              "\"TOTAL: RM 74.83\", \"JUMLAH RM74.83\", \"TOTAL (RM) : 74.83\", \"NETT: 74.83\", \"AMT: 74.83\", atau amaun dengan RM sebelum atau selepasnya",
              "lebih daripada RM 1, kurang daripada RM 1,000",
            ],
            [
              "Harga seliter",
              "\"HARGA/L: 2.050\", \"PRICE/L 2.050\", \"RM 2.050/L\" dan \"2.050 / L\"",
              "antara 0.3 dan 20",
            ],
            [
              "Isipadu",
              "\"VOLUME: 36.500L\", \"36.50 LITER\", \"QTY: 25.0L\", serta \"kuantiti\" dan \"isipadu\"",
              "antara 0.5 dan 200 liter",
            ],
            [
              "Stesen",
              "PETRONAS, Shell, Caltex, BHPetrol (\"BHP\"), Petron, sebagai perkataan penuh",
              "t/b",
            ],
          ],
          "caption": "Daripada src/lib/ocr.ts DriveKeep. Corak jumlah juga membenarkan unit dalam kurungan pilihan seperti \"(RM)\" antara label dan nombor.",
        },
        "Butiran yang paling penting ialah harga: harga pam dicetak hingga tiga tempat perpuluhan, `2.050`, bukan dua. Corak yang ditulis untuk resit kedai, dua perpuluhan selepas titik, sama ada terlepas harga itu atau memotongnya. Corak harga seunit DriveKeep menerima dua atau tiga perpuluhan selepas label, dan nombor tiga perpuluhan tanpa label diikuti `/L`.",
        "Resit bahan api juga membenarkan semakan silang yang tidak boleh dilakukan pada tangkapan skrin bayaran. Liter darab harga seliter sepatutnya sama dengan jumlah, jadi apabila tepat satu daripada tiga nilai itu tiada, penghurai mengiranya daripada dua yang lain, dan hanya pada masa itu; apabila ketiga-tiganya ada dan jumlah berbeza sebanyak seringgit atau lebih, ia mengira semula harga daripada jumlah dan liter jika harga itu realistik. Nilai yang diekstrak hanya mengisi borang yang boleh disunting; tiada apa-apa disimpan sehingga pemilik mengesahkannya. Aplikasi web DriveKeep live di Vercel tanpa log masuk, dan corak ini diuji pada resit sintetik, bukan koleksi resit sebenar, jadi tiada angka ketepatan didakwa.",
      ],
    },
    {
      "heading": "Peraturan satu penghurai ialah pepijat penghurai lain",
      "body": [
        "Meletakkan kedua-dua penghurai bersebelahan menunjukkan sesuatu yang wajar diperhatikan. Corak jumlah DriveKeep memasukkan \"balance\" antara label yang diterimanya untuk amaun. SpenDrop menganggap perkataan yang sama sebagai sebab untuk mengecualikan amaun, kerana pada skrin bank atau e-dompet, baki ialah apa yang tinggal dalam akaun anda. Jika penghurai bahan api pernah digunakan pada skrin bank, satu perkataan itu akan menyebabkannya memilih nombor yang salah. Peraturan kata kunci mengekod andaian tentang satu jenis dokumen, dan ia sepatutnya ditulis, diuji dan didokumenkan untuk jenis dokumen itu, bukan dikongsi sebagai \"penghurai resit Malaysia\" umum.",
        {
          "label": "Pengesahan",
          "text": "Semakan penghurai SpenDrop menyuapkan teks OCR sintetik kepada penghurai dan lulus pada simulator iOS pada 29 September 2026; ia menguji peraturan, bukan pengecaman Vision. SpenDrop tidak berada di App Store. Penghurai web DriveKeep diuji dengan imej sintetik dalam build production tempatan.",
        },
      ],
    },
  ],
};
