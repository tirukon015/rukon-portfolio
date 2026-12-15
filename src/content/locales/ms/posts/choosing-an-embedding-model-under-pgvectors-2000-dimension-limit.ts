// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Memilih Model Embedding di Bawah Had Indeks 2,000 Dimensi pgvector",
  "description": "Rekod keputusan: cara ResearchForge memilih model embedding dan dimensi berdasarkan had indeks pgvector, kos dan kebolehbalikan. Pilihan dibuat dan disambungkan; tiada embedding pernah dihasilkan.",
  "tags": [
    "pgvector",
    "Embedding",
    "PostgreSQL",
    "Supabase",
    "Log Keputusan",
    "Kejuruteraan AI",
  ],
  "seoTitle": "Had 2,000 Dimensi pgvector dan Pilihan Embedding",
  "sections": [
    {
      "heading": "Apa ini, dan apa yang bukan",
      "body": [
        "Ini ialah rekod keputusan daripada [ResearchForge](/work/researchforge), projek universiti yang menganalisis kertas kajian. Pelan asalnya termasuk retrieval ke atas perpustakaan kertas yang disimpan, yang memerlukan embedding, jadi model embedding perlu dipilih sebelum skema pangkalan data ditulis. Keputusan dibuat, skema dan antara muka penyedia dibina di sekelilingnya, dan kemudian laluan production mengambil arah yang berbeza: kertas dianalisis secara keseluruhan, tanpa langkah retrieval.",
        {
          "label": "Status",
          "text": "Tiada embedding pernah dihasilkan. Penyedia embedding membina permintaan dan diuji unit di luar talian, tetapi panggilan HTTP sengaja tidak dilaksanakan, dan tiada apa-apa yang menulis ke atau membaca daripada jadual vektor. Yang berikut ialah penaakulan, bukan hasil yang diukur.",
        },
        "Ia masih berbaloi ditulis, kerana kekangan yang membentuknya ialah kekangan yang akan dihadapi oleh sesiapa yang meletakkan vektor dalam PostgreSQL.",
      ],
    },
    {
      "heading": "Kekangannya: anda hanya boleh mengindeks sehingga 2,000 dimensi",
      "body": [
        "Jenis `vector` pgvector boleh menyimpan lebih banyak dimensi daripada yang boleh diindeksnya. Indeks HNSW dan IVFFlat-nya menyokong vektor sehingga 2,000 dimensi. Beberapa model embedding popular menggunakan 3,072 secara lalai. Pilih salah satu daripadanya pada saiz lalai dan lajur itu berfungsi, tetapi jadual tidak boleh mempunyai indeks approximate-nearest-neighbour, dan carian persamaan merosot kepada mengimbas setiap baris.",
        "Jadi dimensi bukan butiran untuk ditala kemudian. Ia ditetapkan oleh jenis lajur apabila jadual dicipta, dan ia perlu berada di bawah siling indeks dari awal.",
      ],
    },
    {
      "heading": "Tiga keputusan dalam satu hari",
      "body": [
        "Keputusan embedding, bernombor D6 dalam pelan, dibuat tiga kali pada 11 Ogos 2026, setiap kali direkod bersama penaakulannya dan kemudian digantikan:",
        {
          "head": [
            "Pilihan",
            "Dimensi",
            "Kenapa ia dipilih",
            "Kenapa ia digantikan",
          ],
          "rows": [
            [
              "gemini-embedding-2 (Google)",
              "768",
              "Peringkat percuma; menormalkan dimensi yang dipotong secara automatik; 768 boleh diindeks dan mengurangkan storan separuh",
              "Had peringkat percuma dinilai terlalu tidak menentu untuk merancang satu semester",
            ],
            [
              "text-embedding-3-small (OpenAI)",
              "1,536",
              "Paling baik didokumenkan; 1,536 boleh diindeks secara natif",
              "Tiada peringkat percuma; kos ialah keutamaan pertama pemilik",
            ],
            [
              "jina-embeddings-v3 (Jina)",
              "1,024",
              "Peruntukan percuma tanpa kad; mod passage dan query berasingan untuk retrieval asimetri; input 8,192 token",
              "Muktamad, dikunci",
            ],
          ],
          "caption": "Daripada sejarah commit dan bahagian F dalam PROJECT_PLAN.md.",
        },
        "Pilihan pertama juga merekod perangkap yang lebih senyap: model embedding Gemini yang lebih lama memerlukan normalisasi manual apabila outputnya dipotong di bawah saiz penuh, dan melangkau langkah itu menghasilkan skor persamaan yang salah secara senyap tanpa sebarang ralat. Kesilapan senyap ialah tema berulang dalam setiap penolakan.",
        "Model yang menggunakan 3,072 dimensi secara lalai ditolak berdasarkan had indeks sahaja. Model tempatan ditolak kerana pelan merekod bahawa ia tidak muat dalam memori peringkat hosting percuma, dan kerana had inputnya yang pendek akan memotong chunk secara senyap.",
      ],
    },
    {
      "heading": "Mereka bentuk supaya keputusan boleh berubah",
      "body": [
        "Memandangkan betapa cepatnya pilihan itu berubah, skema dan kod dibina supaya ia boleh berubah lagi tanpa merosakkan data:",
        {
          "items": [
            "Setiap baris chunk menyimpan `embedding_model` dan `embedding_dimensions` di sebelah vektor, jadi migrasi separa tidak boleh mencampurkan vektor daripada dua model secara senyap.",
            "Antara muka `EmbeddingProvider` yang bebas penyedia, dengan nama tugas Jina dihadkan kepada satu fail, jadi menukar penyedia ialah perubahan konfigurasi ditambah indeks semula.",
            "Indeks HNSW dengan jarak kosinus pada `vector(1024)`, dicipta secara idempoten dalam migrasi pertama.",
            "Ujian yang gagal jika dimensi lajur dalam migrasi dan dimensi yang dikonfigurasikan tidak sepadan.",
            "29 ujian luar talian yang meliputi antara muka, mod passage dan query, pengesahan dimensi, pengelompokan dan penyuntingan kunci API, tanpa sebarang panggilan rangkaian.",
          ],
        },
      ],
    },
    {
      "heading": "Kenapa ia tidak pernah digunakan",
      "body": [
        "Apabila ciri analisis dibina, kertas yang diukur didapati muat sepenuhnya dalam tetingkap konteks model, dan analisis jurang bergantung pada penaakulan merentas bahagian yang akan dipisahkan oleh retrieval. Jadi laluan analisis menghantar keseluruhan dokumen dan pencapaian retrieval tidak dibina. Pelan dan halaman projek kedua-duanya menyatakan demikian, dan kod itu digambarkan sebagai perancah dan bukan ciri. Penaakulannya terdapat dalam [Pelan Kata RAG. Kertas Kajian Kata Hantar Semuanya.](/blog/whole-document-context-instead-of-rag-for-paper-analysis), dan cara keputusan direkod terdapat dalam [Merancang Projek Universiti Seperti Projek Sebenar](/blog/planning-a-university-project-like-a-production-system).",
        "Jika retrieval dibina, untuk menjawab soalan berasaskan sumber merentas kertas seperti yang dirancang, tugas pertama ialah membuat panggilan API sebenar dan mengukur kualiti retrieval, kerana tiada apa-apa di atas telah diuji dengan pertanyaan sebenar.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
