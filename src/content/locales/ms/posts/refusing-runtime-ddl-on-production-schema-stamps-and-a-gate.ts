// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menolak DDL Runtime di Pengeluaran: Cap Skema, Gerbang dan Migrasi Skema Sahaja",
  "description": "RPOMS dahulu membina jadualnya sendiri semasa cold start. Di pangkalan data pengeluaran itu berisiko, jadi aplikasi kini menolak mengubah skema dan keluaran dihantar sebagai fail migrasi skema sahaja.",
  "tags": [
    "PostgreSQL",
    "Migrasi",
    "Supabase",
    "Next.js",
    "Kejuruteraan Keluaran",
    "Operasi",
  ],
  "seoTitle": "Menolak DDL Runtime di Pengeluaran: Cap Skema dan Gerbang",
  "sections": [
    {
      "heading": "Kemudahan yang menjadi bahaya",
      "body": [
        "[RPOMS](/work/rpoms) mempunyai satu antara muka storan dengan tiga backend, dan setiap stor mengetahui skemanya sendiri: pada penggunaan pertama ia mencipta jadual dan indeksnya dan menulis penanda ke dalam jadual kecil cap skema. Untuk Postgres tempatan, untuk pangkalan data ujian dalam proses dan untuk persekitaran staging yang baharu, itu memang tepat; aplikasi membawa strukturnya sendiri dan ujian membuktikannya.",
        "Di pengeluaran, itu nilai lalai yang salah. Insiden terdahulu menunjukkan dua deployment yang berkongsi satu pangkalan data berlumba membina skema semasa cold start dan memegang kunci eksklusif semasa berbuat demikian. Secara lebih umum, permintaan web ialah tempat yang salah untuk menjalankan ALTER TABLE: orang yang melakukan deployment tiada peluang untuk membaca apa yang akan berubah, tiada sandaran diambil dahulu, dan kegagalan di pertengahan meninggalkan struktur yang tidak dicatat oleh sesiapa.",
      ],
    },
    {
      "heading": "Cap yang mendahului pangkalan data ditolak",
      "body": [
        "Setiap stor membawa cap, string pendek seperti versi pautan pembersihan daftar, dan pangkalan data memegang cap yang terakhir dibinanya. Peraturan baharu membandingkannya pada pangkalan data pengeluaran sahaja. Jika cap kod mendahului pangkalan data, stor itu menolak dengan mesej yang menamakan dirinya, dan halaman atau laluan yang memerlukannya gagal secara kelihatan dan bukannya mengubah pengeluaran. Staging, Postgres tempatan dan suite ujian membina seperti sebelumnya, kerana gerbang itu dikunci kepada projek pengeluaran, dan satu pemboleh ubah persekitaran yang eksplisit wujud sebagai penindihan yang disengajakan.",
        "Penolakan itulah tujuannya. Halaman pengeluaran yang stornya ketinggalan daripada penandanya gagal dengan mesej yang menamakan stor itu, yang memberitahu operator dengan tepat fail migrasi mana yang belum dijalankan. Alternatifnya, mencipta apa yang tiada secara senyap, ialah cara sesebuah pangkalan data berakhir dengan struktur yang tidak diterangkan oleh mana-mana fail dalam repositori.",
        {
          "label": "Pengeluaran, baca sahaja, 20 Oktober 2026",
          "text": "Postgres 17.6; 25 jadual awam, semuanya dengan Row Level Security dihidupkan dan sifar polisi, jadi RLS ialah satu-satunya yang menghalang REST API; 17 penanda skema wujud; daftar pada 2,928 router ditambah arkib sejarah 8,332 baris. Nota keluaran merekodkan ini supaya pelan migrasi disemak berbanding apa yang sebenarnya ada.",
        },
      ],
    },
    {
      "heading": "Apa yang dihantar oleh keluaran sebagai ganti",
      "body": [
        "Dengan gerbang itu, keluaran perlu membawa skemanya sebagai fail, dan pakej serahan 20 Oktober menyenaraikan lima daripadanya mengikut urutan yang diperlukan pengeluaran. Setiap fail adalah skema sahaja: ALTER TABLE ADD COLUMN dengan nilai lalai pemalar, CREATE TABLE IF NOT EXISTS, CREATE INDEX IF NOT EXISTS, ENABLE ROW LEVEL SECURITY, dan satu INSERT penanda stor. Tiada fail yang mengemas kini, memadam, memangkas atau menggugurkan baris perniagaan. Setiap satu mempunyai blok rollback di hujungnya, dan runbook menyatakan supaya ia dijalankan dengan ON_ERROR_STOP supaya kegagalan menghentikan jujukan itu.",
        {
          "items": [
            "Tujuh lajur pembersihan pada daftar router dengan nilai lalai string kosong dan indeks separa yang bermula kosong: satu ALTER, kunci ACCESS EXCLUSIVE selama beberapa milisaat di bawah lock timeout lima saat.",
            "Sesi dan imbasan penapisan: jadual baharu, empat indeks, RLS pada kedua-duanya.",
            "Cubaan cetak: empat lajur pada jadual kosong dan satu jadual baharu.",
            "Lajur kategori bagi setiap imbasan, metadata sahaja.",
            "Akaun, perkhidmatan akaun dan tetapan perkhidmatan: jadual baharu untuk log masuk Google dan akses bagi setiap perkhidmatan, dan pilihan, kerana log masuk kata laluan terus berfungsi tanpanya.",
          ],
        },
        "Pakej itu sama jelasnya tentang apa yang tidak boleh dijalankan. Normalisasi yang menulis semula data bagi baris penghantaran lama disenaraikan sebagai tidak diperlukan, kerana aplikasi membaca kedua-dua bentuk. Skrip arkib sejarah disenaraikan sebagai sudah digunakan dan tidak boleh dicipta semula, kerana arkib itu data langsung. Dan backfill RLS khusus staging ditanda tidak berbahaya tetapi tidak perlu di pengeluaran, yang mendapat polisinya daripada fail yang mencipta jadual.",
      ],
    },
    {
      "heading": "Tiada apa-apa berubah tanpa kelulusan berasingan",
      "body": [
        "Nota keluaran dibuka dengan perkataan staging sahaja. Pengeluaran dibaca dua kali, secara baca sahaja, untuk fakta skema di atas, dan tidak diubah dalam apa jua cara; setiap langkah pengeluaran diluluskan secara berasingan. Urutan deployment mengikut gerbang itu: migrasi dahulu, kemudian build, kerana build yang melayan trafik sebelum failnya dijalankan akan menggagalkan halaman Refining dan Printing dengan nama stor sehingga fail itu dijalankan.",
        "Itu jenis keselamatan yang berbeza daripada feature flag. Kod tidak menyembunyikan keupayaan; ia menolak untuk mengambil tindakan yang menjadi milik seseorang yang mempunyai sandaran dan terminal. 1,637 ujian automatik lulus pada branch keluaran, dan tiada satu pun daripadanya boleh menjalankan DDL terhadap pengeluaran, kerana pangkalan data ujian ialah PostgreSQL yang dikompil kepada WebAssembly dan dihidangkan dalam proses.",
      ],
    },
  ],
};
