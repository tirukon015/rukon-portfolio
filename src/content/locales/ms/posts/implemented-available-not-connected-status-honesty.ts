// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Dilaksanakan, Tersedia, Tidak Disambungkan: Menulis Status Jujur dalam Dokumen Projek",
  "description": "\"Ia wujud dalam repositori\" dan \"ia berjalan dalam production\" ialah dakwaan berbeza. Model status tiga keadaan yang saya guna dalam projek saya, dengan baris sebenar.",
  "tags": [
    "Dokumentasi",
    "Status Projek",
    "Amalan Kejuruteraan",
    "Portfolio",
    "TypeScript",
  ],
  "seoTitle": "Status Projek yang Jujur: Dilaksanakan vs Dibina vs Live",
  "sections": [
    {
      "heading": "Masalahnya: \"siap\" membawa tiga maksud berbeza",
      "body": [
        "Sesuatu ciri boleh siap dalam kod, diuji, digabungkan dan di-deploy, tetapi masih tidak digunakan. Ia boleh di-deploy tetapi dimatikan. Ia boleh ditulis tetapi hanya pernah dijalankan pada simulator. Apabila halaman projek, README atau CV meringkaskan semua itu sebagai \"dibina\" atau \"siap\", pembaca teknikal yang menyemak akan menemui jurangnya, dan selepas itu mereka meragui segala yang lain pada halaman tersebut.",
        "Artikel ini untuk pembangun yang mendokumenkan sistem mereka sendiri, untuk portfolio, serahan atau laporan status. Ia menerangkan model kecil yang saya gunakan untuk memisahkan dakwaan-dakwaan itu, dengan entri sebenar daripada projek saya.",
      ],
    },
    {
      "heading": "Tiga keadaan, ditakrifkan oleh apa yang benar dalam production",
      "body": [
        "Setiap projek di laman ini mempunyai jadual status, dan setiap baris mempunyai salah satu daripada tiga keadaan. Jenisnya sengaja dikecilkan, dan komennya membawa peraturan itu:",
        {
          "caption": "Daripada src/content/projects.ts di laman ini.",
        },
        {
          "head": [
            "Keadaan",
            "Dipaparkan sebagai",
            "Maksud",
          ],
          "rows": [
            [
              "implemented",
              "Dilaksanakan",
              "Live dan sedang digunakan. Peraturan kerjanya ringkas: dilaksanakan bermaksud live.",
            ],
            [
              "available",
              "Dibina, belum live",
              "Kod wujud dan telah diuji, tetapi ada sesuatu di antaranya dan penggunaan sebenar: kunci, suis, pengesahan perkakasan yang belum dibuat, deployment yang belum dibuat.",
            ],
            [
              "not-connected",
              "Tidak disambungkan",
              "Belum dibina, belum disambungkan atau belum diaktifkan. Memasukkannya memang tujuannya: ia menandakan sempadan dakwaan.",
            ],
          ],
        },
        "Medan `detail` adalah wajib. Keadaan sahaja hanyalah label; butiran menjelaskan sebabnya, dalam satu atau dua ayat yang boleh disemak pembaca.",
      ],
    },
    {
      "heading": "Baris sebenar, dan mengapa setiap satu berada di tempatnya",
      "body": [
        "Model ini hanya berbaloi apabila jawapannya tidak selesa. Ini ialah baris daripada halaman projek yang live.",
        {
          "items": [
            "RPOMS, sistem operasi untuk barisan pembaikan semula router: papan pemuka dan laporan pengeluaran harian adalah dilaksanakan, live dalam production. Modul daftar nombor siri, pembungkusan, penghantaran dan dokumen, tenaga kerja dan inventori adalah tersedia: lengkap, tetapi ditahan di sebalik kunci tulis peringkat deployment sementara menunggu kelulusan program, dan production memaparkan skrin-skrin itu sebagai dalam pembangunan sehingga itu. Demo akan membuatkannya kelihatan live. Ia tidak live, dan jadual itu menyatakannya. Kunci itu sendiri diterangkan dalam [Kunci Tulis Production dalam Middleware Next.js](/blog/production-write-lock-read-only-mode-nextjs-middleware).",
            "RPOMS AI, sistem pemeriksaan foto: penyemak awam dan kawasan pentadbir adalah dilaksanakan. Inferens hos sendiri melalui gateway adalah tersedia: disahkan hujung ke hujung pada perkakasan tempatan, boleh digunakan hanya semasa mesin dan tunnel itu berjalan. \"Model aktif dalam production\" adalah tidak disambungkan: tiada model diaktifkan dalam pangkalan data production, jadi semakan production menjawab bahawa semakan AI tidak tersedia. \"Penggunaan pada barisan pembaikan semula\" juga tidak disambungkan.",
            "RPOMS Print Engine: imbas-untuk-cetak, baris gilir dan templat adalah dilaksanakan, disahkan pada pencetak sebenar sekali dengan satu label. Pencetakan berterusan pada pencetak fizikal adalah tersedia, bukan dilaksanakan, kerana larian berbilang label hanya pernah dibuat terhadap pencetak simulasi.",
            "SpenDrop, penjejak perbelanjaan iOS: sandaran Supabase pilihan adalah tersedia, dengan nota bahawa ia diuji terhadap pelayan simulasi dan polisinya belum pernah dijalankan pada projek live.",
            "Laman utama platform e-sisa: satu baris adalah tidak disambungkan, dan ia bukan kod langsung. Peraturan kelayakan kutipan percuma dinyatakan dalam dua cara dalam salinan yang diluluskan pelanggan; ia telah dibangkitkan untuk keputusan pelanggan dan dibawa seperti yang dibekalkan.",
            "rukon-link: pemberitahuan untuk permintaan hubungan baharu adalah tidak disambungkan, dengan butiran \"Not built: new requests appear only in the admin inbox.\"",
          ],
        },
        "Dua daripada baris itu membawa kebanyakan nilainya. Baris RPOMS AI menghalang pembaca daripada menganggap sistem AI yang telah di-deploy sedang membuat keputusan pada barisan pengeluaran. Baris Print Engine menghalang \"diuji\" daripada dibaca sebagai \"diuji pada perkakasan\". Penaakulan di sebalik perbezaan kedua itu ada dalam [Menguji Tanpa API Berbayar atau Perkakasan](/blog/testing-without-paid-apis-or-hardware-and-where-fakes-lie).",
      ],
    },
    {
      "heading": "Kejujuran berlaku dalam kedua-dua arah",
      "body": [
        "Hanyutan status tidak semestinya dakwaan berlebihan. Apabila saya mengaudit kandungan laman ini berbanding projek yang telah di-deploy pada September 2026, entri ResearchForge sebenarnya merendahkan sistem itu: ia menyatakan tiada akaun, tiada apa-apa disimpan dan tiada pangkalan data disambungkan. Endpoint kesihatan yang di-deploy melaporkan pengesahan identiti dan pustaka kedua-duanya didayakan, jadi akaun, pustaka setiap akaun dan provenans yang direkodkan dipindahkan ke dilaksanakan. Audit yang sama mendapati artikel platform e-sisa masih menyatakan pembinaan sedang berjalan selepas ia telah di-deploy.",
        "\"Belum lagi\" yang sudah lapuk sama salahnya dengan \"siap\" yang terlalu awal, dan ia menjejaskan kredibiliti di mata pembaca yang sama. Pembetulannya dalam kedua-dua kes adalah sama: sahkan semula berbanding sistem yang sedang berjalan, bukan berbanding apa yang dinyatakan halaman itu sebelumnya.",
      ],
    },
    {
      "heading": "Menjadikannya sukar untuk hanyut",
      "body": [
        "Model status hanya berfungsi jika mengemas kininya menjadi sebahagian daripada kerja. Tiga tabiat menjadikannya lebih berkemungkinan.",
        "Pertama, keadaan itu terletak bersebelahan penerangan yang dihuraikannya. Di laman ini, jadual status setiap projek berada dalam objek yang sama dengan kajian kesnya, jadi menyunting satu tanpa melihat yang satu lagi terasa janggal.",
        "Kedua, ada peraturan bertulis. Arahan untuk bekerja pada repositori ini menyatakan bahawa keadaan status mesti jujur dan dilaksanakan bermaksud live, di samping \"no invented metrics or features\". Menuliskannya bermakna ia terpakai pada setiap suntingan, bukan hanya pada suntingan yang dibuat pada hari yang teliti.",
        "Ketiga, bukti dimasukkan dalam butiran. \"Released to production on 28 September 2026, with CI passing on main\" boleh disemak. \"Production-ready\" tidak boleh. Jika saya tidak dapat menulis ayat yang boleh disemak untuk sesuatu baris, baris itu mungkin berada dalam keadaan yang salah.",
        "Tiga keadaan yang sama boleh digunakan dalam README, dokumen serahan atau laporan mingguan. Labelnya kurang penting berbanding komitmen bahawa pembaca boleh tahu, bagi setiap keupayaan, sama ada ia sedang berjalan, sudah dibina dan menunggu, atau tiada. [Kajian kes RPOMS AI](/work/rpoms-ai/case-study) ialah contoh paling jelas halaman yang kebanyakan nilainya terletak pada perbezaan itu.",
      ],
    },
  ],
};
