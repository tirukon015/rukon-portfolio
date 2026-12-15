// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Satu Nilai Bersemak, Bukan Dua Boolean: Menjadikan Konfigurasi Salah Mustahil Disimpan",
  "description": "Dua flag hidup/mati membenarkan keadaan tanpa tingkah laku yang betul: kedua-duanya mati. Menyimpan set yang didayakan sebagai satu nilai berkekangan CHECK dan mengesahkan keadaan akhirnya.",
  "tags": [
    "PostgreSQL",
    "Pemodelan Data",
    "Pengesahan",
    "Konfigurasi",
    "FastAPI",
  ],
  "seoTitle": "Keadaan Tidak Sah yang Mustahil Disimpan dengan CHECK Postgres",
  "sections": [
    {
      "heading": "Masalahnya: dua suis, empat keadaan, satu daripadanya mengarut",
      "body": [
        "[ResearchForge](/work/researchforge) boleh menganalisis kertas kajian dengan dua penyedia AI, Anthropic dan Groq. Pemilik memilih yang mana menjadi utama, yang satu lagi menjadi sandaran automatik, dan pemilik juga boleh mematikan sesuatu penyedia sepenuhnya. Storan yang jelas untuk \"adakah setiap penyedia didayakan\" ialah dua tetapan boolean. Dua boolean mempunyai empat gabungan, dan satu daripadanya, kedua-duanya mati, tiada tingkah laku yang betul: setiap analisis akan gagal. Ini nota reka bentuk ringkas tentang menjauhkan keadaan itu daripada pangkalan data dan bukannya bergantung pada kod untuk ingat menyemaknya.",
      ],
    },
    {
      "heading": "Simpan set itu, dan kekang set itu",
      "body": [
        "Tetapan pemilik disimpan dalam jadual kunci/nilai. Daripada dua baris boolean, ada satu baris, `enabled_ai_providers`, yang memegang set penyedia yang didayakan, dengan kekangan CHECK yang menyenaraikan setiap nilai yang sah dan tiada pilihan kosong:",
        {
          "caption": "Daripada migrasi 006 (dibalut dengan kawalan supaya selamat dijalankan semula).",
        },
        "Menghalang \"kedua-duanya mati\" merentasi dua baris akan memerlukan trigger, atau kod aplikasi yang perlu diingat untuk dipanggil oleh setiap penulis. Satu nilai dengan senarai tertutup menjadikan keadaan buruk itu mustahil disimpan: pangkalan data menolaknya, termasuk daripada baris yang disunting secara manual dalam papan pemuka Supabase. Kekangan itu membawa komen yang menyatakan perkara itu dengan tepat, supaya orang seterusnya yang membaca skema tahu set kosong dikecualikan dengan sengaja.",
        "Kekangan itu dikunci pada `key`, jadi tetapan lain dalam jadual yang sama tidak terjejas. Ia ditambah bersama kekangan terdahulu yang mengehadkan penyedia utama kepada dua nilai, dan bukannya menulis semula kekangan itu; PostgreSQL menerapkan kedua-duanya, jadi tiada satu pun boleh melemahkan yang lain. Migrasi itu memasukkan nilai lalai, kedua-duanya didayakan, dengan `ON CONFLICT DO NOTHING`, jadi menerapkannya tidak mengubah tingkah laku dan tidak pernah menulis ganti pilihan pemilik.",
      ],
    },
    {
      "heading": "Sahkan konfigurasi yang akan terhasil",
      "body": [
        "Satu peraturan merentasi dua baris dan pangkalan data tidak menguatkuasakannya: penyedia utama mesti salah satu daripada yang didayakan. Peraturan itu terletak dalam API, dan cara ia disemak adalah penting.",
        "Mengesahkan setiap medan secara berasingan akan menolak permintaan yang sangat munasabah: \"jadikan Claude utama dan matikan Groq\". Jika diambil satu demi satu, mematikan Groq semasa ia utama adalah tidak sah. Jadi endpoint terlebih dahulu mengira konfigurasi yang akan terhasil daripada nilai semasa dan permintaan, kemudian menyemak invarian terhadap keadaan yang terhasil itu:",
        {
          "items": [
            "Sekurang-kurangnya satu penyedia kekal didayakan. (CHECK sudah menjamin ini; API juga menyemaknya supaya ia boleh memberikan penjelasan.)",
            "Penyedia utama berada dalam set yang didayakan. Jika tidak, penolakan itu menamakan pembetulannya: jadikan penyedia lain sebagai utama dahulu, kemudian nyahdayakan yang ini.",
          ],
        },
        "Hanya selepas itu nilai yang berubah ditulis. Satu kaveat yang jujur: penyedia utama dan set yang didayakan ialah dua baris yang ditulis oleh dua permintaan berasingan, bukan satu transaksi. Kegagalan antara kedua-dua penulisan boleh meninggalkan gabungan yang akan ditolak oleh API, dan tiada apa-apa dalam pangkalan data yang menghalangnya. Set kosong adalah mustahil; peraturan kedua ini hanya sekuat laluan kod yang menulisnya.",
      ],
    },
    {
      "heading": "Dikuatkuasakan di tempat ia digunakan juga",
      "body": [
        "Idea yang sama diteruskan ke dalam kod yang menggunakan tetapan itu. Penghala penyedia dibina bagi setiap permintaan daripada set yang didayakan, dan penyedia yang dinyahdayakan tidak pernah dibina, jadi tiada cabang dalam penghala boleh mencapainya, sama ada sebagai utama atau sandaran. Penyedia utama yang dinyahdayakan dilaporkan sebagai ralat konfigurasi, kerana tiada apa-apa yang boleh berjalan. Sandaran yang dinyahdayakan langsung bukan ralat; analisis berjalan pada penyedia utama sahaja dan, jika penyedia utama gagal, ralatnya sendiri dipaparkan dan bukannya kerja itu berpindah secara senyap ke vendor yang dikecualikan oleh pemilik.",
        "Satu ujian menegaskan bahawa bilangan panggilan penyedia yang dinyahdayakan ialah sifar walaupun penyedia utama gagal dengan ralat yang biasanya akan mencetuskan sandaran. Bagaimana skop sandaran itu sendiri ditetapkan diterangkan dalam [Bila Tidak Beralih ke Penyedia AI Lain](/blog/when-not-to-fall-back-to-another-ai-provider).",
        "Corak ini tidak khusus untuk penyedia AI. Apabila sepasang flag mempunyai gabungan yang tidak dapat dikendalikan oleh sistem anda, simpan gabungan itu sebagai satu nilai, kekangkannya dalam pangkalan data, dan sahkan keadaan yang terhasil dan bukannya setiap medan. Maklumat lanjut tentang sistem ini ada dalam [kajian kes ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
