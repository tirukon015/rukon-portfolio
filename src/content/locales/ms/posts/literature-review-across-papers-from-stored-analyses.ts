// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Kajian Literatur Merentasi Kertas Kajian yang Dibina Daripada Analisis Tersimpan, Bukan PDF",
  "description": "Membina satu kajian literatur LLM merentasi beberapa kertas kajian tersimpan dengan membaca analisisnya, bukan menghantar semula setiap PDF. Pertukaran, kawalan saiz dan penolakan hasil separa.",
  "tags": [
    "LLM",
    "Kajian Literatur",
    "Context Window",
    "Reka Bentuk API",
    "FastAPI",
  ],
  "seoTitle": "Kajian LLM Berbilang Kertas Daripada Ringkasan Tersimpan",
  "sections": [
    {
      "heading": "Masalahnya: beberapa kertas kajian tidak muat, dan sudah pun dibayar",
      "body": [
        "Dalam [ResearchForge](/work/researchforge), setiap kertas kajian yang dimuat naik mendapat ringkasan, analisis jurang penyelidikan dan kajian literaturnya sendiri, dan pengguna yang log masuk boleh menyimpan kertas kajian ke pustaka peribadi. Ciri seterusnya yang semula jadi ialah kajian merentasi kertas: pilih beberapa kertas tersimpan dan dapatkan satu sintesis. Artikel ini untuk sesiapa yang membina ciri LLM berbilang dokumen di atas hasil setiap dokumen, dan kebanyakannya tentang satu keputusan, iaitu apa yang dihantar kepada model.",
        "Pelaksanaan yang jelas ialah mengekstrak semula setiap PDF yang dipilih dan menghantar teks penuh kesemuanya. Itu salah dua kali. Gabungan teks sedozen kertas kajian melimpahi context window, sesuatu yang dengan sengaja tidak berlaku bagi satu kertas, seperti yang diterangkan dalam [Pelan Kata RAG. Kertas Kajian Kata Hantar Kesemuanya.](/blog/whole-document-context-instead-of-rag-for-paper-analysis). Dan setiap kertas itu telah pun dianalisis sekali, jadi membacanya semula bermakna membayar untuk kerja yang sama lagi. PDF itu pun tidak disimpan; hanya analisisnya yang disimpan.",
      ],
    },
    {
      "heading": "Setiap kertas menyumbang analisisnya, bukan teksnya",
      "body": [
        "Prompt merentasi kertas dibina daripada apa yang sudah terkandung dalam analisis tersimpan setiap kertas: masalah penyelidikan, metodologi, dapatan utama, batasan yang dinyatakan penulis, dan tema daripada kajian literatur kertas tunggalnya. Itulah bahagian yang digunakan oleh kajian literatur, ia sudah berasaskan sumber, dan ia muat dengan selesa bersama-sama.",
        {
          "steps": [
            "Pengguna memilih dua atau lebih kertas tersimpan",
            "Muatkan setiap kertas bersama analisis tersimpannya",
            "Bina satu blok bagi setiap kertas: masalah, kaedah, dapatan, batasan, tema",
            "Satu panggilan berstruktur yang memulangkan LiteratureReview",
            "Simpan kajian dengan pautan ke kertas yang diliputinya",
          ],
          "caption": "Laluan merentasi kertas; src/services/cross_review.py dan src/api/reviews.py.",
        },
        "Dua kawalan menghalang satu kertas daripada menenggelamkan yang lain. Mana-mana satu bahagian teks dipotong pada 4,000 aksara, dan ditanda sebagai dipotong jika mencapai had; satu bahagian sepatutnya satu perenggan, bukan satu bab. Senarai dihadkan kepada dua belas item, setiap satu sehingga 500 aksara. Medan kosong ditulis dalam prompt sebagai \"not available from this paper\" atau \"none reported\", dan bukannya dibiarkan kosong untuk diisi oleh model.",
        "Batasan dan tema hanya dimasukkan apabila analisis asal tidak menanda bahagian itu sebagai tidak mempunyai bukti yang mencukupi. Bahagian yang enggan ditulis oleh laluan pertama tidak menjadi bahan untuk laluan kedua.",
      ],
    },
    {
      "heading": "Pertukarannya, dinyatakan dalam kod",
      "body": [
        "Kajian ini dibina berdasarkan analisis, bukan bacaan baharu. Ia tidak dapat menimbulkan sesuatu yang terlepas oleh analisis asal, dan ia mewarisi apa-apa sahaja kesilapan laluan pertama. Dokumentasi modul menyatakannya dengan jelas, kerana itulah kos jujur reka bentuk ini, dan ia jenis batasan yang mudah dilupakan jika hanya wujud dalam kepala seseorang.",
        "Output menggunakan skema `LiteratureReview`, system prompt berasaskan sumber dan pengesahan yang sama seperti kajian kertas tunggal, jadi ralatnya dipetakan kepada kod status yang sama dan frontend tidak memerlukan pengendalian ralat baharu. Kajian yang dijana menamakan kertas-kertas yang menjadi asasnya dan mengaitkan setiap tema dengan kertas sumbernya.",
      ],
    },
    {
      "heading": "Semua kertas, atau ralat",
      "body": [
        "Kajian yang secara senyap hanya meliputi empat daripada lima kertas yang dipilih pengguna adalah lebih teruk daripada ralat, kerana antara muka masih akan menyatakan lima. Jadi permintaan itu adalah semua atau tiada:",
        {
          "head": [
            "Situasi",
            "Respons",
          ],
          "rows": [
            [
              "Kertas yang dipilih tidak wujud, atau milik akaun lain",
              "404, menyatakan berapa banyak kertas yang dipilih tidak lagi berada dalam pustaka; di bawah Row Level Security, kertas akaun lain tidak dapat dibezakan daripada kertas yang tiada",
            ],
            [
              "Kertas yang dipilih tiada analisis tersimpan",
              "422, menamakan kertas itu",
            ],
            [
              "Memadam kertas yang menjadi asas kajian tersimpan",
              "409; ON DELETE RESTRICT pangkalan data menolaknya dan bukannya melakukan cascade",
            ],
          ],
        },
        "Peraturan terakhir ialah penaakulan yang sama yang diterapkan kemudian: melakukan cascade pada pemadaman akan meninggalkan kajian yang mendakwa lebih banyak sumber daripada yang masih boleh dinamakannya. Pengguna memadam kajian itu dahulu, dan mesejnya menyatakan demikian. Kertas dipulangkan mengikut urutan pengguna memilihnya, jadi penomboran kajian sepadan dengan pilihan mereka.",
      ],
    },
    {
      "heading": "Apa yang belum selesai",
      "body": [
        "Kajian merentasi kertas yang disimpan direkodkan dan dikira di papan pemuka, dan satu laluan API menyenaraikan dan mengambilnya, tetapi belum ada skrin yang memanggil laluan itu. Kajian yang disimpan tidak boleh dibuka semula dari antara muka. Ia disenaraikan di halaman projek sebagai tersedia dalam API tetapi tidak disambungkan, dan memaparkan kajian-kajian itu ialah item pertama dalam pelan hala tuju. Sistem selebihnya ada dalam [kajian kes ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
