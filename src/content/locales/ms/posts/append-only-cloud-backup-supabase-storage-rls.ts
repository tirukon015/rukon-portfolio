// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Sandaran Awan Append-Only untuk Aplikasi iOS Local-First",
  "description": "Sandaran awan pilihan SpenDrop tidak pernah menulis ganti: folder Storage bagi setiap pengguna, tiada polisi UPDATE, hash kandungan, dan pemulihan yang menyalin data tempatan dahulu.",
  "tags": [
    "Supabase",
    "Supabase Storage",
    "Row Level Security",
    "Sandaran",
    "iOS",
    "Local-First",
    "PostgreSQL",
  ],
  "seoTitle": "Sandaran Append-Only Dengan Supabase Storage dan RLS",
  "sections": [
    {
      "heading": "Sandaran yang tidak boleh memusnahkan apa yang dilindunginya",
      "body": [
        "[SpenDrop](/work/spendrop) ialah aplikasi local-first: setiap perbelanjaan, orang dan akaun disimpan dalam stor SwiftData pada iPhone, dan aplikasi berfungsi tanpa akaun. Versi 1.4.0 menambah log masuk pilihan dan sandaran awan ke Supabase, untuk situasi yang akhirnya dihadapi oleh setiap aplikasi local-first: telefon hilang atau diganti.",
        "Matlamat reka bentuknya ialah sandaran tidak boleh sekali-kali memburukkan keadaan. Penyegerakan yang menulis ganti salinan awan boleh menulis ganti sandaran yang baik dengan stor tempatan yang rosak; pemulihan yang menggantikan stor tempatan boleh memadam rekod yang dibuat sejak sandaran. Jadi bahagian awan ialah append-only (fail baharu, tidak pernah disunting), pemulihan menggabungkan dan bukannya menggantikan, dan setiap peraturan pelayan dikuatkuasakan oleh Postgres, bukan oleh aplikasi. Panduan ini menerangkan setiap bahagian, untuk sesiapa yang membina sandaran bagi aplikasi mudah alih atau local-first di Supabase.",
        {
          "label": "Status pengesahan",
          "text": "Sandaran ini telah dilaksanakan dan diliputi oleh 13 semakan sandaran awan dalam pelari ujian aplikasi, yang dijalankan terhadap tiruan dalam memori bagi API HTTP Supabase. SQL di bawah belum dijalankan pada projek Supabase sebenar, jadi polisi row-level security telah ditulis tetapi belum dibuktikan terhadap pelayan sebenar. SpenDrop hanya disahkan pada simulator iOS dan tidak ada di App Store.",
        },
      ],
    },
    {
      "heading": "Fail dalam Storage, metadata dalam jadual",
      "body": [
        "Setiap sandaran ialah satu fail JSON, dalam format yang sama seperti eksport tempatan aplikasi, dimuat naik ke bucket Storage peribadi bernama `backups` di `<user id>/<device id>/<backup id>.json`. Satu baris dalam jadual `public.backups` merekod kandungan fail itu: id dan nama peranti, versi aplikasi, skema dan format sandaran, masa dicipta, laluan objek, bilangan perbelanjaan, orang, akaun dan pergerakan wang, serta saiznya. Senarai sandaran dalam aplikasi datang daripada jadual itu, jadi pengguna boleh melihat isi sesuatu sandaran sebelum memulihkannya.",
        "Jadual itu mengikat kedua-duanya dengan kekangan: folder pertama dalam laluan objek mestilah user id baris itu sendiri. Satu baris tidak boleh menghala ke fail orang lain walaupun pepijat dalam aplikasi cuba melakukannya.",
        {
          "caption": "Daripada supabase/migrations/20260929000000_spendrop_cloud_backup.sql, diringkaskan.",
        },
      ],
    },
    {
      "heading": "Append-only dikuatkuasakan oleh apa yang tiada",
      "body": [
        "Tiada polisi UPDATE pada jadual dan tiada juga pada bucket. Dengan row-level security diaktifkan, operasi tanpa polisi yang membenarkannya akan ditolak, jadi baris mahupun fail tidak boleh diubah, sama ada oleh aplikasi atau oleh sesiapa yang memegang token pengguna. Polisi bucket menggunakan peraturan pemilikan yang sama seperti jadual: baca, muat naik dan padam hanya di mana `(storage.foldername(name))[1]` sama dengan `auth.uid()` pemanggil.",
        "Klien juga meminta perkara yang sama secara eksplisit. Muat naik dihantar dengan `x-upsert: false`, jadi jika sesuatu laluan sudah wujud, muat naik akan gagal dan bukannya menggantikannya. Oleh kerana setiap sandaran mendapat UUID baharu, perkara itu sepatutnya tidak berlaku, dan jika berlaku, gagal ialah hasil yang betul.",
        "Append-only tidak bermaksud tanpa had. Selepas muat naik berjaya, aplikasi menyimpan sepuluh sandaran terbaharu bagi peranti semasa dan memadam yang lebih lama, fail dahulu kemudian barisnya. Pemadaman dibenarkan oleh polisi; penyuntingan tidak.",
      ],
    },
    {
      "heading": "Memuat naik hanya apabila ada perubahan",
      "body": [
        "Sandaran berjalan selepas simpanan tempatan (di-debounce selama 20 saat supaya rentetan suntingan menjadi satu muat naik), apabila aplikasi masuk ke latar belakang, apabila sambungan kembali, dan atas permintaan melalui \"Backup Now\". Untuk mengelakkan bucket dipenuhi salinan yang serupa, aplikasi mengira hash SHA-256 bagi kandungan yang disandarkan, dengan setiap koleksi diisih mengikut id dan cap masa eksport dikecualikan, dan melangkau muat naik apabila ia sepadan dengan muat naik terakhir yang berjaya.",
        "Satu muat naik terdiri daripada dua permintaan: fail, kemudian baris metadata. Jika insert baris gagal selepas fail disimpan, aplikasi memadam fail yang baru dimuat naik, jadi bucket tidak pernah menyimpan fail yang tidak diketahui oleh jadual. Kegagalan tidak pernah menyekat penggunaan tempatan; ia hanya mengubah status yang ditunjukkan oleh skrin Account: menunggu internet, sandaran gagal dengan Retry, atau log keluar apabila sesi telah tamat.",
      ],
    },
    {
      "heading": "Memulihkan dengan menggabungkan, selepas salinan keselamatan tempatan",
      "body": [
        "Pemulihan memuat turun fail yang dipilih, menyahkodnya, dan menolaknya jika format sandarannya lebih baharu daripada yang difahami oleh aplikasi ini. Kemudian, sebelum menyentuh apa-apa, ia menulis salinan keselamatan tempatan bagi data semasa. Hanya jika itu berjaya barulah ia menggabungkan sandaran ke dalam stor mengikut id yang stabil, menggunakan pengimport yang sama seperti import JSON tempatan: rekod dipadankan mengikut id, orang tidak pernah digabungkan mengikut nama, kemungkinan pendua dilaporkan dan bukannya dilangkau, dan rekod yang disunting lebih baru pada peranti dikekalkan. Jika mana-mana langkah sebelum penggabungan gagal, tiada apa-apa yang dikenakan.",
        "Pemulihan juga enggan berjalan ketika aplikasi berada dalam mod selamat, iaitu keadaan yang dimasukinya apabila stor tempatan tidak dapat dibuka. Mod itu dan salinan pra-naik taraf di sebaliknya diterangkan dalam [Migrasi SwiftData Yang Tidak Boleh Kehilangan Data](/blog/swiftdata-versioned-schema-migration-without-losing-data).",
      ],
    },
    {
      "heading": "Memadam akaun, dan hadnya",
      "body": [
        "\"Delete Cloud Account\" membuang fail sandaran pengguna melalui API Storage, kemudian memanggil fungsi pangkalan data yang hanya memadam pemanggil:",
        {},
        "`security definer` membolehkan fungsi itu memadam daripada `auth.users`, yang tidak boleh disentuh terus oleh role pengguna, jadi ia dikunci ketat: `search_path` kosong, tiada argumen yang boleh menamakan pengguna lain, dan kebenaran execute hanya diberikan kepada pengguna yang log masuk. Baris metadata turut dipadam bersama pengguna melalui `on delete cascade`. Log keluar atau memadam akaun awan tidak pernah menyentuh data tempatan.",
        "Had-had ini disengajakan dan dinyatakan dalam aplikasi. Sandaran dilindungi oleh HTTPS, log masuk dan row-level security, dengan penyulitan semasa rehat oleh penyedia, tetapi ia tidak disulitkan hujung ke hujung: kunci yang hanya dipegang pengguna akan menjadikan kunci yang terlupa sebagai sandaran yang tidak boleh dipulihkan. Imej resit tidak disertakan. Projek percuma Supabase dijeda selepas tidak aktif, yang menjejaskan sandaran tetapi tidak pernah menjejaskan penggunaan tempatan. Dan sehingga SQL dijalankan pada projek sebenar, polisi-polisi itu ialah reka bentuk yang lulus ujian terhadap tiruan, bukan deployment yang terbukti; sejauh mana tiruan sebegitu boleh dipercayai ialah topik [Menguji Tanpa API Berbayar atau Perkakasan](/blog/testing-without-paid-apis-or-hardware-and-where-fakes-lie). Log masuk itu sendiri diterangkan dalam [Log Masuk Google pada iOS Melalui Supabase](/blog/supabase-google-sign-in-ios-pkce-without-google-sdk).",
      ],
    },
  ],
};
