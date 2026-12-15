// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Sisipan Pukal Melepasi Had 65,535 Bind Parameter PostgreSQL: unnest dan Chunk",
  "description": "Sisipan VALUES berbilang baris dengan enam parameter setiap baris gagal sepenuhnya melebihi 10,922 baris. Menggantikannya dengan unnest dan chunk, serta mengapa import bukan satu transaksi.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "Sisipan Pukal",
    "Import CSV",
    "Prestasi",
  ],
  "seoTitle": "Sisipan Pukal Postgres: Mengatasi Had Parameter",
  "sections": [
    {
      "heading": "Import yang didokumenkan tanpa had, tetapi ada siling keras",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikpulihan router, mengimport daftar router pejabat daripada hamparan yang disimpan sebagai CSV. Cara baris disahkan dan diperingkatkan sebelum apa-apa ditulis diterangkan dalam [Import CSV Berperingkat](/blog/staged-csv-import-for-operational-data). Nota ini tentang hujung pangkalan data: pernyataan yang menulis baris-baris itu.",
        "Ia membina satu senarai `VALUES` berbilang baris dengan enam pemegang tempat bagi setiap baris: kunci nombor siri, nombor siri, model, orang, tarikh dan status. Protokol wire PostgreSQL membenarkan paling banyak 65,535 bind parameter dalam satu pernyataan. Bahagikan dengan enam dan import itu mempunyai siling keras pada 10,922 baris. Melebihi had itu, import besar bukan sekadar berjalan perlahan; ia gagal sepenuhnya dengan ralat protokol yang tidak dapat ditangani oleh operator. Daftar itu memegang puluhan ribu nombor siri dan import didokumenkan sebagai tanpa had, jadi siling itu boleh dicapai. Audit kod pada September 2026 menyenaraikannya sebagai DB-04.",
      ],
    },
    {
      "heading": "Enam parameter tatasusunan dan bukannya enam bagi setiap baris",
      "body": [
        "Pembetulannya ialah menghantar setiap lajur sebagai satu tatasusunan dan membiarkan PostgreSQL menukar tatasusunan itu kembali menjadi baris dengan `unnest`. Enam parameter membawa sebarang bilangan baris:",
        {
          "caption": "Dipermudahkan daripada stor daftar RPOMS (tagged template postgres.js). Setiap ${...} ialah satu tatasusunan yang diikat.",
        },
        "`unnest` dengan beberapa tatasusunan menggabungkannya mengikut kedudukan, jadi tatasusunan mesti sama panjang dan dalam urutan yang sama, dan memang begitu apabila semuanya dipetakan daripada satu senarai baris. Cast eksplisit `::text[]` memberitahu pelayan apa yang diterimanya.",
        "`ON CONFLICT (serial_key) DO NOTHING` tidak berubah. Mengimport semula helaian yang sama kekal idempoten, dan nombor siri yang sudah ada dalam daftar ialah hasil yang dilaporkan, dikira daripada `RETURNING`, dan bukannya ralat. Baris dinyahpenduakan mengikut kunci nombor siri sebelum sisipan, jadi nombor siri yang sama dua kali dalam satu helaian tidak boleh bertembung sesama sendiri.",
      ],
    },
    {
      "heading": "Masih dipecahkan kepada chunk, atas sebab yang berbeza",
      "body": [
        "Dengan `unnest` tiada siling parameter, jadi mengapa perlu dipecahkan langsung? Kerana satu pernyataan untuk helaian yang sangat besar ialah satu permintaan yang sangat besar: satu payload, satu perjalanan pergi balik yang panjang, dan tiada apa-apa untuk ditunjukkan sehingga ia selesai. Sisipan bergelung ke atas chunk 2,000 baris (boleh dikonfigurasi melalui pemboleh ubah persekitaran), jadi helaian yang sangat besar membuat kemajuan yang stabil dalam langkah-langkah yang terhad. Import 20,000 baris yang dahulunya gagal kini ialah sepuluh pernyataan.",
        {
          "steps": [
            "Huraikan dan sahkan helaian",
            "Nyahpenduakan mengikut kunci nombor siri",
            "Potong kepada chunk 2,000",
            "Satu INSERT unnest bagi setiap chunk",
            "Jumlahkan baris RETURNING",
          ],
        },
        "Teknik yang sama membetulkan laluan kemas kini. Mengimport semula helaian untuk membetulkan baris sedia ada melakukan unnest ke atas seluruh kelompok ke dalam satu `UPDATE ... FROM` dan bukannya satu pernyataan bagi setiap baris.",
      ],
    },
    {
      "heading": "Mengapa keseluruhan import bukan satu transaksi",
      "body": [
        "Audit itu juga meminta import yang boleh di-rollback (IMP-02). Membalut keseluruhan fail dalam satu transaksi telah dipertimbangkan dan tidak dipilih. Production bersambung melalui pooler mod transaksi dengan pool klien sepuluh, dan transaksi yang panjang memegang salah satu sambungan itu sepanjang tempoh fail. Itu menukar import separa yang jarang berlaku dengan kebuntuan yang kerap berlaku.",
        "Sebaliknya, unit kerja dijadikan lebih kecil dan operator diberitahu perkara sebenar. Apabila import menetapkan router ke dalam kotak, setiap kotak masuk sepenuhnya atau tidak langsung. Menjalankan semula helaian adalah selamat, kerana nombor siri yang sudah diimport dilangkau dan hanya router yang diterima dan belum dikotakkan dipindahkan. Yang selama ini tiada ialah memberitahu perkara itu: 500 kosong menyebabkan orang menjalankan semula fail tanpa tahu apa yang sudah masuk. Respons kegagalan kini menamakan berapa banyak kotak yang selesai dan menyatakan bahawa menjalankan semula adalah selamat.",
        {
          "items": [
            "Kira parameter anda bagi setiap baris dan bahagikan 65,535 dengannya. Itulah siling senyap anda.",
            "Untuk sisipan pukal, ikat satu tatasusunan bagi setiap lajur dan gunakan `unnest` padanya.",
            "Tetap pecahkan kepada chunk, untuk mengehadkan payload dan perjalanan pergi balik, bukan untuk mengelak had.",
            "Jadikan larian semula selamat dengan `ON CONFLICT`, dan beritahu operator dengan tepat sejauh mana larian yang gagal telah pergi.",
          ],
        },
        "Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
