// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Kunci Supabase yang Salah Tidak Gagal. Ia Memulangkan 200 dan Sifar Baris.",
  "description": "Kunci publishable Supabase dalam slot pelayan untuk kunci rahsia: setiap bacaan berjaya tanpa baris, papan pemuka menunjukkan sifar, dan health check kata semuanya baik.",
  "tags": [
    "Supabase",
    "Row Level Security",
    "Konfigurasi",
    "Health Check",
    "Python",
  ],
  "seoTitle": "Kunci Publishable Supabase Memulangkan Hasil Kosong",
  "sections": [
    {
      "heading": "Simptom: pustaka kosong yang sebenarnya tidak kosong",
      "body": [
        "Jika pelayan anda yang menggunakan Supabase memulangkan HTTP 200 dengan tatasusunan kosong bagi jadual yang anda tahu mengandungi baris, dan operasi insert gagal dengan 401, semak kunci mana yang berada dalam pemboleh ubah persekitaran mana sebelum menyemak perkara lain. Ini nota ringkas tentang bagaimana perkara itu berlaku dalam [ResearchForge](/work/researchforge), projek universiti dengan backend FastAPI, dan mengapa pembetulannya ialah perubahan kod dan bukan sekadar kunci baharu.",
        "Papan pemuka yang di-deploy memaparkan \"Papers Analysed: 0, Research Gaps: 0, Saved Papers: 0\". Endpoint health melaporkan pustaka sebagai bersambung. Ia kelihatan seperti deployment baharu tanpa data. Keadaan itu bertahan selama dua sesi kerja, kerana tiada sesiapa menyiasat nombor yang kelihatan munasabah.",
      ],
    },
    {
      "heading": "Punca: kunci pelayar dalam slot pelayan",
      "body": [
        "Pemboleh ubah persekitaran itu dinamakan `SUPABASE_SERVICE_ROLE_KEY`, dan ia memegang kunci yang bermula dengan `sb_publishable_`: kunci awam Supabase yang selamat untuk pelayar. Namanya menyebut service role; nilainya adalah sebaliknya.",
        "Ia tidak gagal, dan itulah seluruh masalahnya. Jadual-jadual itu mempunyai polisi Row Level Security dalam bentuk `user_id = auth.uid()`. Dengan kunci publishable dan tanpa token pengguna, `auth.uid()` bernilai NULL, jadi tiada baris yang sepadan. Oleh itu PostgREST menjawab setiap SELECT dengan 200 dan sifar baris, dan menolak setiap INSERT dengan 401. Bacaan ialah separuh yang berbahaya: tiada apa-apa yang menimbulkan ralat, jadi antara muka memaparkan \"0\" seolah-olah ia fakta yang diukur tentang pustaka kosong, sedangkan hakikatnya pelayan tidak dapat melihat datanya sendiri.",
        {
          "label": "Bayangan cerminnya",
          "text": "Kecacatan ResearchForge yang dibetulkan pada hari berikutnya adalah sebaliknya: dengan kunci service-role yang tulen, setiap polisi dipintas dan pengguna dapat melihat terlalu banyak. Kisah itu ada dalam [Setiap Polisi Betul, dan Setiap Polisi Tidak Berfungsi](/blog/every-policy-was-correct-and-every-policy-was-inert). Di sini polisi berfungsi dan kunci tidak dapat melihat apa-apa. Kedua-duanya pengajaran yang sama: kelayakan yang anda gunakan untuk bersambung menentukan maksud polisi anda.",
        },
      ],
    },
    {
      "heading": "Pembetulan: semak jenis kunci sebelum membuat sebarang permintaan",
      "body": [
        "Menggantikan kunci ialah tindakan di papan pemuka. Perubahan kod pula menjadikan kegagalan itu mustahil disalah anggap sebagai data:",
        {
          "caption": "Dipermudahkan daripada src/config.py.",
        },
        "Apabila `has_database` bernilai false, `/health` melaporkan pustaka sebagai tidak bersambung, laluan pustaka menjawab 503 dengan menamakan jenis kunci yang diperlukan, dan keadaan \"Not connected\" sedia ada pada papan pemuka dipaparkan dan bukannya sifar. Tiada perubahan antara muka diperlukan; antara muka sudah tahu cara untuk menyatakan \"tidak bersambung\". Ia cuma diberitahu perkara yang salah.",
        "Semakan itu menolak satu awalan yang diketahui salah. Ia sengaja bukan senarai putih format yang diterima: projek yang dicipta sebelum format kunci Supabase yang lebih baharu masih memegang JWT `service_role` lama, dan merosakkannya untuk membetulkan masalah ini akan menukar satu gangguan dengan gangguan lain. 22 ujian merangkuminya, termasuk bahawa endpoint statistik memulangkan 503 dan bukannya sifar yang kelihatan sahih, dan bahawa kunci mahupun hos projek tidak muncul dalam sebarang mesej yang ditunjukkan kepada pengguna.",
      ],
    },
    {
      "heading": "Dua peraturan umum",
      "body": [
        "Health check patut melaporkan sama ada kebergantungan itu boleh digunakan, bukan sama ada sesuatu pemboleh ubah telah ditetapkan. \"Library: true\" di sebelah pelayan yang tidak dapat membaca apa-apa lebih teruk daripada tiada health check langsung, kerana ia mengalihkan siasatan daripada puncanya.",
        "Dan hasil kosong ialah satu dakwaan. \"Anda tiada kertas kajian\" menyatakan sesuatu tentang dunia; deployment yang tidak dapat melihat datanya tidak berhak menyatakannya. ResearchForge menjawab 503 apabila storan tidak tersedia, dan memaparkan \"Not connected\" dan bukannya 0, atas sebab itulah. Backend kemudiannya diubah untuk mencapai data pengguna sebagai pengguna yang log masuk dan bukannya dengan kunci pelayan langsung, seperti yang diterangkan dalam [kajian kes ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
