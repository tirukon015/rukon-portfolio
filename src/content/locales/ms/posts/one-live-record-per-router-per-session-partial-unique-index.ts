// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Satu Rekod Hidup bagi Setiap Router bagi Setiap Sesi: Indeks Unik Separa, Bukan Kunci",
  "description": "Pengimbas kod bar boleh menghantar nombor siri yang sama dua kali dalam beberapa milisaat. Stesen kerja Refining RPOMS menangkapnya dengan satu indeks unik separa.",
  "tags": [
    "PostgreSQL",
    "Indeks Separa",
    "Konkurensi",
    "Idempotensi",
    "Pengimbasan Kod Bar",
    "Next.js",
  ],
  "seoTitle": "Indeks Unik Separa Menggantikan Kunci Imbasan PostgreSQL",
  "sections": [
    {
      "heading": "Stesen kerja dan dua masalah penduanya",
      "body": [
        "Stesen kerja Refining dalam [RPOMS](/work/rpoms) ialah skrin yang mengutamakan imbasan. Seorang refiner memilih namanya, seorang pemeriksa dan satu kategori, lalu mula mengimbas router; imbasan pertama membuka sesi, setiap imbasan mendaftarkan router di bawah sesi itu, dan halaman Printing menghantar label untuk setiap imbasan yang disimpan kepada [Print Engine](/work/rpoms-print-engine). Tiada apa-apa yang ditaip, jadi data hanya sebersih input pengimbas.",
        "Pengimbas menghasilkan dua jenis pendua. Pengimbas USB boleh menghantar nombor siri yang sama dua kali dalam beberapa milisaat apabila picunya melantun atau operator mengimbas semula label yang tidak berbunyi. Dan dua orang boleh mengimbas router yang sama, dalam sesi yang sama pada dua peranti atau dalam sesi berasingan. Yang pertama mesti disimpan sekali dan dicetak sekali; yang kedua mesti dikendalikan oleh peraturan yang dinyatakan, kerana peraturan yang jelas, iaitu menyekatnya di mana-mana, ternyata salah.",
      ],
    },
    {
      "heading": "Cubaan pertama: bergilir-gilir mengikut nombor siri",
      "body": [
        "Pembetulan pertama membuatkan simpanan bagi nombor siri yang sama bergilir-gilir. Setiap imbasan mengambil kunci baris yang dikunci pada nombor siri untuk hari itu, jadi pendua serentak menunggu simpanan pertama dan kemudian melihatnya. Ia betul, dan ia diukur, tetapi ia meletakkan kunci pada laluan utama setiap imbasan untuk melindungi daripada kes yang berlaku beberapa kali dalam satu syif. Kunci juga tidak memberitahu jurutera seterusnya apa-apa: peraturannya terletak dalam kod yang mengambil kunci, bukan dalam skema.",
        "Penggantinya ialah satu pengisytiharan dan bukannya prosedur. Jadual imbasan membawa indeks unik pada sesi dan nombor siri, dihadkan oleh klausa WHERE kepada baris yang belum dibuang. Satu rekod hidup bagi setiap router bagi setiap sesi kini ialah fakta yang dikuatkuasakan oleh pangkalan data, dan membuang imbasan lalu mengimbasnya semula dibenarkan kerana baris yang dibuang keluar daripada indeks.",
        {
          "caption": "Dua indeks unik separa membawa peraturannya: satu rekod hidup bagi setiap router bagi setiap sesi, dan satu sesi terbuka bagi setiap refiner.",
        },
      ],
    },
    {
      "heading": "Apa yang direkodkan oleh simpanan, dan apa yang dicetak",
      "body": [
        "Satu imbasan ialah satu pernyataan: masukkan rekod, dan jika berlaku konflik dengan indeks hidup, kira ulangan itu pada rekod sedia ada dan bukannya mencipta rekod lain. Respons menyatakan yang mana satu berlaku. Ini penting kerana keputusan untuk mencetak dibuat berdasarkan apa yang direkodkan oleh simpanan, sebelum apa-apa dihantar: imbasan pertama dalam sesi disimpan dan labelnya dihantar; router yang sama diimbas semula dalam sesi yang sama dikira dan tidak dihantar, dan skrin menyatakan pendua, tidak dicetak.",
        "Ukuran yang membuktikannya ialah imbasan serentak. Pada PostgreSQL 17 dengan dua puluh imbasan serupa dilepaskan serentak ke dalam satu sesi, tepat satu rekod wujud dan tepat satu permintaan label keluar; sembilan belas yang lain ialah ulangan padanya. Permintaan yang dihantar semula direkodkan sekali dan jawapannya tidak menghantar apa-apa yang baharu. Print again dan Retry ialah permintaan baharu pada rekod yang sama, jadi cetakan semula tidak pernah mencipta rekod kedua dan setiap permintaan kekal dalam sejarah cetakan.",
      ],
    },
    {
      "heading": "Peraturan yang dibuang sebelum keluaran",
      "body": [
        "Versi terdahulu kerja ini juga menahan router yang telah diimbas hari ini dalam sesi lain, dengan indeks unik kedua untuknya. Keputusan pemilik pada 17 Oktober ialah mencetak label router dalam beberapa sesi memang dikehendaki: router yang kembali ke barisan kemudian pada hari itu mendapat label baharu. Kedua-dua peraturan dan indeksnya dibuang sebelum apa-apa digunakan di mana-mana.",
        "Oleh itu, skop pendua hanyalah sesi semasa. Tiada apa-apa yang membaca imbasan hari ini, sesi lain atau Registry untuk menyekat cetakan, yang juga memastikan pernyataan imbasan kekal kecil; pautan Registry ialah bacaan berasingan yang berindeks. Indeks separa kedua menguatkuasakan satu sesi terbuka bagi setiap refiner, jadi sesi tidak boleh dimulakan dua kali untuk orang yang sama selagi satu sesi belum selesai.",
        {
          "label": "Diukur",
          "text": "Pada rig PostgreSQL dengan lebih 3,000 rekod, build production, larian berselang-seli: setiap halaman dan imbasan itu sendiri dalam lingkungan 1.4 ms daripada build sebelumnya pada larian kedua. Pada B1 Pro sebenar: imbasan pertama mencetak satu label, dan ulangan dalam sesi yang sama tidak menghantar sebarang permintaan.",
        },
      ],
    },
  ],
};
