// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Menulis Halaman yang Boleh Dipetik dengan Tepat oleh Enjin Jawapan AI: GEO pada Reka Bentuk Terkunci",
  "description": "Melaksanakan keperluan GEO pada reka bentuk terkunci: uji soalan pelawat, jadikan jawapan berdiri sendiri, nyatakan sumber dakwaan, dan bawa percanggahan kepada pemilik.",
  "tags": [
    "GEO",
    "Carian AI",
    "Ketepatan Kandungan",
    "SEO Teknikal",
    "Perniagaan Tempatan",
    "Malaysia",
  ],
  "seoTitle": "GEO dalam Amalan: Menjadikan Halaman Boleh Dijawab AI",
  "location": "Cyberjaya, Malaysia",
  "sections": [
    {
      "heading": "Keperluannya: boleh dijawab, bukan sekadar boleh mendapat kedudukan",
      "body": [
        "Halaman utama platform e-sisa, untuk perkhidmatan pengumpulan dan kitar semula e-sisa di Malaysia, disertakan dengan dokumen keperluan yang mengandungi bahagian bertajuk \"GEO / AI search readability\". Ia meminta kandungan sedia ada mudah difahami oleh enjin carian dan sistem AI, menggunakan jawapan yang jelas dan langsung kepada soalan seperti apa yang dikumpul oleh Malaysia's No. 1 E-Waste Recycling Company, di mana ia mengumpul, bagaimana kutipan berfungsi, apa yang layak untuk kutipan percuma, sama ada elektronik rosak diterima, apa yang berlaku selepas pengumpulan, bagaimana peranti yang menyimpan data dikendalikan dan sama ada perniagaan turut dilayan.",
        "Pada masa yang sama ia menetapkan dua kekangan: lakukannya terutamanya dengan memperbaiki salinan dan tajuk sedia ada, dan jangan menghasilkan halaman yang berulang dari segi visual semata-mata untuk menambah kata kunci. Lebih daripada itu, reka bentuknya telah dikunci. Klien telah meluluskan satu fail reka bentuk sebagai muktamad, dan arahannya ialah melancarkan reka bentuk itu sebagaimana adanya.",
        "Artikel ini untuk pembangun dan pemilik kandungan yang diminta menjadikan halaman \"sedia AI\" dan mahukan sesuatu yang lebih konkrit daripada senarai kata kunci. Ia menerangkan bagaimana keperluan itu dilaksanakan dan disemak. Ia tidak membuat sebarang dakwaan tentang cara mana-mana sistem AI telah menjawab soalan tentang Malaysia's No. 1 E-Waste Recycling Company sejak itu; perkara itu tidak pernah diukur.",
      ],
    },
    {
      "heading": "Jadikan keperluan itu satu ujian",
      "body": [
        "\"Jadikan kandungan boleh dibaca AI\" tidak boleh disemak. \"Adakah halaman ini menjawab soalan ini dengan sendirinya?\" boleh. Audit pematuhan keperluan dalam repositori melakukan perkara itu: sembilan soalan, setiap satu dipadankan dengan bahagian yang sepatutnya menjawabnya, setiap satu ditanda sama ada jawapannya berdiri sendiri.",
        {
          "head": [
            "Soalan",
            "Dijawab secara berdiri sendiri?",
          ],
          "rows": [
            [
              "Apakah yang dikumpul oleh Malaysia's No. 1 E-Waste Recycling Company?",
              "Ya, bahagian elektronik yang diterima",
            ],
            [
              "Adakah Malaysia's No. 1 E-Waste Recycling Company menerima elektronik rosak?",
              "Ya, tajuk bahagian ganjaran dan FAQ",
            ],
            [
              "Apakah yang layak untuk kutipan percuma?",
              "Tidak: bercanggah",
            ],
            [
              "Di manakah Malaysia's No. 1 E-Waste Recycling Company mengumpul?",
              "Ya, bahagian kawasan perkhidmatan",
            ],
            [
              "Bagaimanakah kutipan berfungsi?",
              "Ya, langkah-langkah cara ia berfungsi",
            ],
            [
              "Bagaimanakah saya membuat tempahan?",
              "Ya, seruan tindakan dan langkah pertama",
            ],
            [
              "Apakah yang berlaku selepas pengumpulan?",
              "Ya, bahagian proses",
            ],
            [
              "Bagaimanakah data dikendalikan?",
              "Ya, bahagian data",
            ],
            [
              "Adakah Malaysia's No. 1 E-Waste Recycling Company melayan perniagaan?",
              "Ya, bahagian perniagaan",
            ],
          ],
          "caption": "Daripada audit pematuhan keperluan, seksyen 4.13, diparafrasakan.",
        },
        "Lapan lulus. Satu yang gagal bukan gagal kerana kekurangan kandungan. Ia gagal kerana halaman itu menyatakan dua perkara yang berbeza, iaitu penemuan yang lebih penting dan dibincangkan di bawah.",
      ],
    },
    {
      "heading": "Tulis blok yang tetap bermakna apabila dipetik bersendirian",
      "body": [
        "Enjin jawapan jarang memetik sesebuah halaman. Ia memetik petikan. Jadi unit penulisan yang berguna ialah blok yang masih masuk akal apabila segala yang di sekelilingnya tiada.",
        "Contoh paling jelas pada halaman itu ialah blok tentang pelupusan berbanding kitar semula. Ia mentakrifkan kedua-dua istilah, menyatakan perbezaannya, dan menerangkan mengapa ia penting, di dalam blok itu sendiri. Sistem yang hanya mengekstrak blok itu masih menghasilkan jawapan yang betul; ia tidak bergantung pada tajuk dua bahagian sebelumnya untuk membekalkan subjeknya.",
        "Tajuk melakukan kerja yang sama pada skala yang lebih besar. Halaman itu mempunyai satu `h1`, satu `h2` bagi setiap bahagian dan `h3` pada kad, jadi setiap jawapan berada di bawah tajuk yang menamakan subjeknya, dan setiap soalan FAQ ialah `h3` tersendiri. FAQ dilanjutkan berdasarkan bantahan yang benar-benar dibangkitkan pelanggan dan bukannya senarai kata kunci: soalan tentang elektronik yang diterima, peranti yang tidak disenaraikan, cara tempahan berfungsi, pengumpulan untuk perniagaan dan apa yang berlaku selepas pengumpulan telah ditambah, menjadikannya enam belas soalan, yang kemudiannya dicerminkan oleh data berstruktur. Bahagian itu diterangkan dalam [Data Berstruktur untuk Perniagaan Kitar Semula Tempatan](/blog/structured-data-for-a-local-recycling-business).",
      ],
    },
    {
      "heading": "Nyatakan sumber setiap dakwaan, kerana dakwaan tanpa sumber dan dakwaan rekaan kelihatan sama",
      "body": [
        "Bagi orang yang membaca halaman utama, \"pemenang anugerah\" ialah sedikit bermegah. Bagi sistem yang menyusun jawapan, dakwaan tanpa sumber dan dakwaan rekaan tidak dapat dibezakan: kedua-duanya tidak menyatakan siapa yang membuatnya atau di mana ia boleh disemak. Dokumen keperluan menetapkan peraturan untuk dakwaan pengiktirafan secara eksplisit: gunakan pengiktirafan dan kata-kata yang disahkan jika disokong, dan apa-apa yang tidak disokong oleh sumber mesti disahkan sebelum diterbitkan, atau dibuang atau dilembutkan.",
        "Dalam amalan, ini bermaksud menstruktur semula dakwaan pengiktirafan supaya membawa tiga perkara: siapa yang mengiktiraf pencapaian itu, bila, dan di mana ia boleh disahkan. Audit itu juga menandakan ulasan: reka bentuk menggunakan ulasan bernama, manakala dokumen keperluan membekalkan petikan tanpa nama, dan menukar teks baharu di bawah nama sebenar akan menyandarkan kata-kata kepada orang yang salah. Perkara itu dibawa kepada klien untuk diputuskan.",
        "Peraturan kerja di seluruh halaman ialah: sahkan, lembutkan, atau tinggalkan. Tiada dakwaan anugerah, statistik, pensijilan, testimoni atau liputan diperkenalkan yang tidak disokong oleh bahan sumber, dan dakwaan mutlak seperti \"100% selamat\" tidak digunakan tanpa sokongan.",
      ],
    },
    {
      "heading": "Percanggahan dibawa kepada klien, bukan ke dalam kod",
      "body": [
        "Semakan konsistensi kandungan menemui enam percanggahan atau dakwaan tidak disokong. Dua daripadanya menunjukkan mengapa perkara ini lebih penting bagi pembaca mesin berbanding pembaca manusia.",
        "Yang pertama ialah peraturan kutipan percuma. Salinan menyatakannya dalam dua cara yang tidak serasi di tempat yang berbeza, dan audit mencatat bahawa dokumen keperluan itu sendiri menyatakan kedua-duanya. Pelawat manusia mungkin perasan dan bertanya. Enjin jawapan akan memilih satu dan menyatakannya dengan yakin. Ia dibangkitkan untuk keputusan klien dan bukannya diselesaikan oleh pembangun, kerana memilih tafsiran sesuatu peraturan perniagaan bukan keputusan pembangun. Ia masih terbuka, dan kedua-dua kenyataan dikekalkan sebagaimana yang dibekalkan. Inilah soalan dalam jadual di atas yang gagal, dan ia akan terus gagal sehingga salinan itu selaras dengan dirinya sendiri.",
        "Yang kedua ialah angka utama yang nampaknya mengelirukan dua unit: nombor besar yang dipaparkan sebagai wang yang dibayar, sedangkan sumber yang dipetik melaporkannya sebagai berat yang dikitar semula. Pada halaman, itu kesilapan taip yang menunggu untuk disedari. Apabila dipetik oleh mesin, ia menjadi kenyataan palsu yang yakin tentang perniagaan itu. Mengesannya sebelum diterbitkan lebih penting daripada mana-mana perubahan markup dalam projek itu.",
        {
          "label": "Apa yang tidak dapat dibetulkan oleh kerja GEO",
          "text": "Tiada jumlah struktur yang dapat menjadikan halaman yang bercanggah boleh dijawab. Jika dua bahagian tidak sependapat, hasil paling berguna daripada kerja itu ialah senarai percanggahan, yang dihantar kepada orang yang boleh membuat keputusan.",
        },
      ],
    },
    {
      "heading": "Melakukannya dalam reka bentuk yang terkunci",
      "body": [
        "Setiap perubahan di atas perlu muat dalam reka bentuk yang tidak boleh diubah. Ini menolak jalan pintas biasa iaitu menambah bahagian \"Jawapan\" baharu. Audit merancang setiap perubahan pada tahap itu: salinan di dalam blok sedia ada, kata-kata tajuk, baris baharu dalam senarai FAQ sedia ada, baris petikan sumber di dalam kad anugerah sedia ada, dan anchor navigasi untuk bahagian yang didapati tidak boleh dicapai dari menu oleh semakan pautan dalaman. Bagaimana kunci reka bentuk membentuk keseluruhan build diterangkan dalam [Membina Semula Prototaip Alat Reka Bentuk sebagai Laman Web Produksi](/blog/rebuilding-a-design-prototype-as-a-production-website).",
        "Pendekatan ini boleh digunakan secara umum: catat soalan yang ditanya oleh pelawat sebenar, semak setiap satu terhadap halaman, jadikan blok jawapan berdiri sendiri, lampirkan sumber pada setiap dakwaan, dan anggap percanggahan sebagai penemuan untuk pemilik dan bukannya masalah untuk ditutup. Build penuh, termasuk apa yang masih terbuka, ada dalam [kajian kes National E-Waste Circularity Platform](/work/e-waste-circularity-platform/case-study).",
      ],
    },
  ],
};
