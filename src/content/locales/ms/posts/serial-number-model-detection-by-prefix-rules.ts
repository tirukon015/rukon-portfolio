// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Mengesan Model Peranti daripada Nombor Siri dengan Peraturan Prefix",
  "description": "Cara RPOMS dan print engine mengenal pasti model router daripada nombor siri: peraturan prefix dan panjang disimpan sebagai data, prefix terpanjang dahulu, yang tidak dikenali ditanda.",
  "tags": [
    "Nombor Siri",
    "Imbasan Barcode",
    "TypeScript",
    "Pengesahan",
    "Operasi",
  ],
  "seoTitle": "Kesan Model Peranti daripada Peraturan Prefix Nombor Siri",
  "sections": [
    {
      "heading": "Masalahnya: imbasan memberi anda nombor siri, bukan model",
      "body": [
        "Di barisan baik pulih, pekerja mengimbas barcode dan sistem menerima rentetan aksara. Apa yang sistem perlu tahu ialah model router itu, kerana stok, pembungkusan, label dan dokumen semuanya disusun mengikut model. Tiada pengeluar yang menerbitkan API yang boleh dipanggil dengan nombor siri, dan barisan itu tidak boleh berhenti sementara seseorang mencari model tersebut.",
        "Pasukan itu sudah menyelesaikannya dalam Excel dengan formula yang melihat bagaimana nombor siri bermula dan berapa panjangnya. RPOMS, sistem operasi yang saya bina untuk barisan itu, dan RPOMS Print Engine, pencetak label yang saya bina di sebelahnya, kedua-duanya menukar formula itu menjadi peraturan. Artikel ini menerangkan cara peraturan itu berfungsi dan kesilapan yang dibuat oleh versi pertama. Prefix dalam contoh ialah rekaan; yang sebenar tidak diterbitkan.",
      ],
    },
    {
      "heading": "Peraturan ialah prefix, panjang pilihan, dan model",
      "body": [
        "Peraturan menyatakan: nombor siri yang bermula dengan prefix ini dan mempunyai panjang tepat ini milik model ini. Panjang penting kerana model berbeza daripada vendor yang sama boleh berkongsi satu atau dua digit awal dan hanya berbeza pada panjang nombor siri.",
        {
          "head": [
            "Prefix",
            "Panjang",
            "Model",
          ],
          "rows": [
            [
              "7QA9",
              "13",
              "Vendor A model X",
            ],
            [
              "7QA",
              "13",
              "Vendor A model Y",
            ],
            [
              "7Q",
              "13",
              "Vendor A model Z",
            ],
            [
              "KX",
              "16",
              "Vendor B model 1",
            ],
          ],
          "caption": "Peraturan contoh. Panjang 0 dalam RPOMS bermakna sebarang panjang.",
        },
        "Peraturan disimpan sebagai data, bukan kod. Dalam RPOMS ia berada dalam jadual yang disunting oleh Super Admin pada skrin peraturan, yang pada mulanya diisi daripada formula spreadsheet yang digantikannya. Model router baharu oleh itu memerlukan peraturan baharu, bukan release baharu, dan ini penting bagi barisan yang menerima apa sahaja model yang tiba.",
      ],
    },
    {
      "heading": "Prefix terpanjang dahulu",
      "body": [
        "Dengan peraturan seperti `7QA9` dan `7QA`, nombor siri yang bermula `7QA9…` sepadan dengan kedua-duanya. Peraturan yang lebih khusus mesti menang. RPOMS menyusun peraturan mengikut panjang prefix, yang terpanjang dahulu, dan mengambil peraturan pertama yang prefix dan panjangnya kedua-duanya sesuai:",
        {
          "caption": "src/lib/serials.ts dalam RPOMS.",
        },
        "Fungsi itu tulen dan tidak mengimport apa-apa dari pelayan, jadi kod yang sama berjalan dalam pelayar, untuk maklum balas segera pada setiap imbasan, dan pada pelayan, di mana ia menentukan apa yang disimpan. Normalisasi membuang sebarang ruang kosong yang ditambah oleh pengimbas. Semakan pendua menggunakan kunci huruf besar, yang sepadan dengan cara COUNTIF dalam spreadsheet melayan dua nombor siri yang hanya berbeza dari segi huruf besar kecil.",
        "Print engine dibina secara berasingan, dan versi pertamanya tersilap dalam hal ini. Ia memulangkan peraturan aktif pertama mengikut urutan senarai, jadi sama ada `7QA9…` keluar sebagai model yang betul bergantung pada peraturan mana yang kebetulan disenaraikan dahulu. Senarai seed-nya juga membawa peraturan contoh, termasuk regular expression yang sepadan dengan setiap nombor siri 13 digit. Pembetulannya (commit `706d0c0`, 25 September 2026) menggantikan seed dengan jadual peraturan sebenar dan menjadikan pengesanan memilih prefix sepadan terpanjang antara profil aktif yang panjangnya sesuai. Seri diselesaikan mengikut urutan senarai, dan peraturan regular expression hanya digunakan apabila tiada peraturan prefix yang sepadan. Satu ujian menyusun semula senarai, prefix pendek dahulu, dan menyemak bahawa prefix yang lebih panjang masih menang.",
      ],
    },
    {
      "heading": "Nombor siri yang tidak dikenali disimpan dan ditanda, bukan dibuang",
      "body": [
        "Sesetengah nombor siri tidak sepadan dengan mana-mana peraturan: model yang belum ada peraturannya, barcode yang tersalah baca, atau label daripada produk yang salah. Membuangnya bermakna kehilangan router fizikal daripada rekod. Dalam RPOMS, nombor siri yang tidak sepadan dengan mana-mana peraturan tetap disimpan, dengan status `invalid`, dan dipaparkan di bahagian atas senarai daftar supaya seseorang menguruskannya. Nombor siri yang sudah ada dalam daftar kembali sebagai `duplicate` dan tidak disimpan dua kali.",
        {
          "steps": [
            "Imbas",
            "Normalisasi",
            "Pendua? → duplicate",
            "Peraturan sepadan terpanjang",
            "Sepadan → ok + model",
            "Tiada padanan → invalid, ditanda untuk semakan",
          ],
          "caption": "Cara RPOMS mengklasifikasikan imbasan penerimaan.",
        },
        "Pembungkusan mengambil pendirian yang lebih ketat. Nombor siri yang tidak dikenali, tidak diterima atau sudah berada dalam kotak lain menghalang kotak daripada ditutup, melainkan operator dengan sengaja menanda Close with issues.",
        "Print engine tiada daftar untuk dijadikan sandaran, jadi ia hanya tidak mencetak apa-apa untuk nombor siri yang tidak sepadan. Pilihan perkataannya lebih penting daripada yang saya jangka. Mesej awal menyatakan nombor siri \"not found\", yang membayangkan pangkalan data telah disemak dan router itu tidak wujud. Tiada pangkalan data disemak; hanya peraturan dinilai. Mesejnya kini tepat `No matching detection rule.`, dan satu ujian memastikan ia tidak pernah mengandungi \"not found\", \"exist\" atau \"database\".",
      ],
    },
    {
      "heading": "Simpan nombor siri sebagai string",
      "body": [
        "Nombor siri yang hanya terdiri daripada digit kelihatan seperti nombor, dan setiap spreadsheet serta banyak parser akan cuba melayannya sebagai nombor. Itu membuang sifar di hadapan dan boleh menukar nombor siri yang panjang menjadi tatatanda saintifik. Kedua-dua sistem menyimpan nombor siri sebagai string sejak imbasan. Print engine mempunyai ujian yang menghantar nombor siri dengan sifar di hadapan dan huruf kecil melalui pengesanan dan menyemak bahawa nombor siri itu kembali tepat seperti yang diimbas. Penjagaan yang sama terpakai pada import CSV, yang diterangkan dalam [Import CSV Berperingkat](/blog/staged-csv-import-for-operational-data).",
      ],
    },
    {
      "heading": "Apa yang boleh salah apabila peraturan ialah data",
      "body": [
        "Menyimpan peraturan sebagai data memindahkan risiko daripada kod kepada konfigurasi. Dua peraturan dengan prefix dan panjang yang sama tetapi menamakan model berbeza akan bercanggah, dan hasilnya bergantung pada urutan susunan. Peraturan yang disimpan tanpa panjang menerima sebarang panjang dan mungkin menuntut nombor siri yang tidak sepatutnya. Peraturan mungkin menamakan model yang dieja secara berbeza dalam inventori. Dalam RPOMS, perkara ini kini dilaporkan sebagai masalah konfigurasi yang dikira daripada peraturan itu sendiri, dengan pembetulan dipaparkan di sebelah setiap satu. Itu topik berasingan, diterangkan dalam artikel kesihatan konfigurasi.",
        {
          "items": [
            "Simpan peraturan sebagai data supaya model baharu hanyalah perubahan konfigurasi.",
            "Padankan prefix terpanjang dahulu, dan ujinya dengan senarai yang sengaja disusun semula.",
            "Gunakan panjang sebagai sebahagian daripada peraturan, bukan perkara sampingan.",
            "Simpan nombor siri yang tidak sepadan, tandakannya, dan nyatakan dengan jelas bahawa tiada peraturan yang sepadan.",
            "Jangan sekali-kali tukar nombor siri kepada nombor.",
          ],
        },
        "Daftar ini sebahagian daripada [RPOMS](/work/rpoms); ia lengkap tetapi ditahan di sebalik kunci tulis production. Bahagian label ialah [RPOMS Print Engine](/work/rpoms-print-engine), dan pencetakan itu sendiri diterangkan dalam [Mencetak Label dari Pelayar melalui Web Bluetooth](/blog/printing-labels-from-the-browser-over-web-bluetooth).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
    {
      "label": "RPOMS Print Engine",
    },
  ],
};
