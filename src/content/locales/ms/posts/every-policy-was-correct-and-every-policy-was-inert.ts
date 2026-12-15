// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Setiap Polisi Betul, dan Setiap Polisi Tidak Berfungsi",
  "description": "Kecacatan pengasingan data yang lulus seluruh suite ujian, dihantar ke production, dan berkelakuan sempurna. Cara ia ditemui, dan mengapa pembaikannya ialah berhenti bergantung pada aplikasi untuk berhati-hati.",
  "tags": [
    "PostgreSQL",
    "Row Level Security",
    "Keselamatan",
    "Pengujian",
    "Supabase",
  ],
  "sections": [
    {
      "heading": "Latar belakang",
      "body": [
        "ResearchForge ialah projek universiti yang saya bina untuk BIT4543 Artificial Intelligence: muat naik kertas akademik, dapatkan analisis berstruktur, dan simpan dalam perpustakaan penyelidikan. Apabila ada perpustakaan, ada akaun, dan apabila ada akaun, kertas seorang pengguna tidak boleh dilihat oleh pengguna lain. Itulah keseluruhan keperluan keselamatannya, dan ia kedengaran seperti bahagian yang mudah.",
        "Pangkalan data ialah PostgreSQL, dipilih khusus kerana Row Level Security. Polisi ditulis untuk setiap jadual. Setiap satunya menyatakan, dengan betul, bahawa sesuatu baris milik akaun yang memilikinya. Saya menyemaknya. Semuanya betul.",
      ],
    },
    {
      "heading": "Semuanya lulus",
      "body": [
        "Aplikasi berfungsi. Pendaftaran berfungsi, log masuk berfungsi, perpustakaan menyenaraikan kertas yang betul, dan saluran analisis menyimpan hasil di bawah pemilik yang betul. Suite automatik lulus, termasuk ujian yang ditulis khusus untuk pemilikan.",
        "Jadi ciri itu dihantar ke production. Tiada ujian gagal untuk diperhatikan, tiada ralat dalam log, tiada aduan pengguna, dan tiada simptom dalam apa jua bentuk. Setiap isyarat yang boleh diperhatikan menyatakan jaminan pengasingan itu berfungsi.",
        "Ia tidak berfungsi. Bukan sebahagian, bukan sekali-sekala. Langsung tidak.",
      ],
    },
    {
      "heading": "Apa yang sebenarnya salah",
      "body": [
        "Backend menyambung ke pangkalan data dengan kunci berkeistimewaan. Kunci jenis itu wujud tepat untuk memintas Row Level Security, kerana migrasi dan tugas pentadbiran perlu melihat segala-galanya.",
        "Jadi setiap polisi ada, setiap polisi ditulis dengan betul, dan setiap polisi tidak berfungsi. Pangkalan data ditanya soalan itu oleh pemanggil yang berhak mengabaikan jawapannya. Peraturannya baik; cuma tiada apa yang merujuknya.",
        "Perkara ini wajar direnungkan kerana ia bukan pepijat pada mana-mana baris kod. Tiada syarat salah yang boleh dikesan dalam semakan. Kedua-dua bahagian munasabah secara berasingan: polisi yang betul, dan sambungan pangkalan data yang berfungsi. Kecacatan itu hanya wujud dalam hubungan antara keduanya, dan itulah jenis yang paling sukar dilihat.",
      ],
    },
    {
      "heading": "Mengapa tiada ujian yang mengesannya",
      "body": [
        "Ujian pemilikan itu ujian sebenar, dan ia lulus atas sebab yang sebenar: ia mengesahkan bahawa aplikasi membawa identiti setiap pemanggil dengan setia melalui stack. Memang begitu. Itu tidak pernah menjadi bahagian yang rosak.",
        "Tetapi ia memodelkan Row Level Security dengan stub. Stub ialah penegasan bahawa pangkalan data berkelakuan seperti yang anda percaya, dinyatakan dalam kod yang tidak mungkin salah mengenainya. Apabila kepercayaan itu sendiri yang salah, stub bersetuju dengan anda, dengan yakin, pada setiap larian.",
        "Itulah pengajaran umum yang saya ambil. Sesuatu ujian hanya boleh gagal dalam ruang yang ia perhatikan. Jika jaminan itu terletak dalam sistem yang digantikan oleh ujian anda dengan tiruan, ujian anda langsung tiada pendapat tentang jaminan itu, tidak kira berapa banyak ujian yang ada.",
      ],
    },
    {
      "heading": "Bagaimana ia ditemui",
      "body": [
        "Dengan log masuk sebagai akaun sebenar yang kedua dan melihat sama ada kertas akaun pertama kelihatan.",
        "Itulah keseluruhan tekniknya. Tiada tooling, tiada audit, tiada query yang bijak. Dua akaun, satu sistem yang di-deploy, satu soalan yang ditanya dari luar. Ia mengambil masa beberapa minit dan menemui sesuatu yang tidak dapat dilihat oleh ratusan ujian automatik.",
      ],
    },
    {
      "heading": "Pembaikannya",
      "body": [
        "Pembaikannya bukan menambah penapis pemilikan pada query. Ia ialah menukar kelayakan yang digunakan backend untuk mencapai pangkalan data: permintaan kini dibuat sebagai pengguna yang log masuk, jadi PostgreSQL sendiri menentukan identiti yang disahkan dan menggunakan setiap polisi secara automatik.",
        "Sifat yang terhasil itulah yang berbaloi. Penapis pemilikan yang terlupa kini tidak mengembalikan apa-apa, bukannya segala-galanya. Itu bertentangan dengan cara kesilapan itu biasanya gagal, dan itulah perbezaan antara jaminan dan tabiat.",
        "Lajur pemilikan juga lalai kepada identiti yang disahkan, jadi sesuatu baris tidak boleh dimasukkan tanpa pemilik walaupun kod aplikasi terlupa menetapkannya. Pengasingan tidak lagi menjadi sesuatu yang perlu diingati oleh setiap query, sebaliknya menjadi sifat lapisan data.",
      ],
    },
    {
      "heading": "Apa yang saya lakukan secara berbeza sekarang",
      "body": [
        "Tanya komponen mana yang sebenarnya menguatkuasakan sesuatu jaminan, kemudian sahkan komponen itu, bukan kod di sekelilingnya. Jika jawapannya 'pangkalan data', ujian yang menggantikan pangkalan data dengan stub bukanlah pengesahan.",
        "Asingkan tahap ujian dan jangkakan setiap satu menangkap apa yang tidak dapat ditangkap oleh yang lain. Ujian unit membuktikan aplikasi membawa identiti dengan betul. Hanya senario langsung, dijalankan sebagai dua orang berbeza terhadap sistem yang di-deploy, dapat membuktikan pangkalan data menggunakan peraturannya sendiri.",
        "Anggap kelayakan berkeistimewaan sebagai pengecualian yang disengajakan, bukan lalai. Kunci yang mudah itu mudah kerana ia melangkau mekanisme yang anda pasang dengan sengaja.",
        "Dan curigai ciri keselamatan yang tidak pernah sekali pun menolak apa-apa daripada anda. Polisi yang belum pernah menyekat sesuatu ialah polisi yang belum anda uji; ia hanyalah hipotesis dengan sintaks yang baik. Dua cara saya menggunakan ciri ini sekarang ada dalam [Dua Cara Saya Menggunakan Supabase Row Level Security](/blog/two-ways-to-use-supabase-row-level-security).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
