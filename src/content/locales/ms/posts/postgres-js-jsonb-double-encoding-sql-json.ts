// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "postgres.js Menyimpan Array JSON Saya sebagai String dalam Lajur jsonb",
  "description": "Menulis JSON.stringify(x)::jsonb melalui postgres.js mengekod nilai dua kali, jadi lajur jsonb memegang string, bukan array. Simptom, pembaikan sql.json() dan baris sedia ada.",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "jsonb",
    "Node.js",
    "Penyahpepijatan",
  ],
  "seoTitle": "Pengekodan Berganda jsonb postgres.js: Guna sql.json()",
  "sections": [
    {
      "heading": "Helaian penghantaran yang penuh dengan kurungan dan digit tunggal",
      "body": [
        "RPOMS, sistem operasi yang saya bina untuk barisan pembaikan semula router, menyimpan beberapa senarai sebagai `jsonb`: nombor siri dalam setiap kotak yang dihantar, baris alamat lokasi penghantaran, dan penghantaran mana yang diliputi oleh sesuatu pesanan penghantaran. Salah satu simptom awal ialah helaian penghantaran dengan satu lajur berisi kurungan dan digit tunggal di tempat yang sepatutnya ada nombor siri. Kod yang menyangka ia sedang melelar sebuah array sebenarnya sedang melelar sebuah string, satu aksara bagi setiap baris.",
        "Bahagian membaca cepat menjadi defensif: nilai `jsonb` yang kembali sebagai teks akan dihurai semula. Kemudian saya menemui satu cara nilai sebegitu sampai ke sana dari bahagian menulis, dan ia ialah tingkah laku postgres.js yang patut diketahui jika anda menulis `jsonb` dari Node.",
      ],
    },
    {
      "heading": "JSON.stringify ditambah ::jsonb mengekod dua kali",
      "body": [
        "Operasi tulis itu kelihatan munasabah:",
        {
          "caption": "Ilustrasi; operasi tulis dalam RPOMS mempunyai bentuk ini.",
        },
        "postgres.js sendiri menyirikan nilai JavaScript untuk parameter `jsonb`. Apabila diberi string yang sudah mengandungi JSON, ia mengekod string itu sebagai string JSON. PostgreSQL kemudian menyimpan nilai `jsonb` yang jenisnya `string`, memegang teks sebuah array, dan bukannya array itu sendiri. Tiada ralat berlaku. Bacaan dalam JavaScript mendapat string semula, dan apa-apa yang menyemak `Array.isArray` atau menggunakan operator `jsonb` melihat bentuk yang salah.",
        "Saya menemuinya semasa menyelesaikan audit kesediaan pelancaran pada September 2026 (ia menjadi dapatan F-40), pada lajur `delivery_orders` dan `delivery_locations`.",
      ],
    },
    {
      "heading": "Pembaikan: serahkan nilai kepada sql.json()",
      "body": [
        {
          "caption": "Daripada stor penghantaran RPOMS, dipendekkan.",
        },
        "`sql.json()` memberitahu driver bahawa nilai itu ialah JSON yang perlu dikod sekali sahaja. Array tiba sebagai array. Ada satu kerenah TypeScript: postgres.js menaip nilai JSON-nya dengan index signature yang tidak pernah dipenuhi oleh interface TypeScript, betapa ringkas pun medannya. Daripada melakukan cast di setiap tempat panggilan, stor itu mempunyai satu helper kecil yang membuat penegasan itu sekali, dengan komen yang menerangkan sebabnya.",
      ],
    },
    {
      "heading": "Hidup dengan baris yang sudah berada dalam bentuk yang salah",
      "body": [
        "Membaiki operasi tulis tidak membaiki baris yang ditulis sebelum perubahan itu, dan menulis semula baris tersebut di tempatnya bukan sesuatu yang saya mahu lakukan tanpa keperluan. Jadi lajur itu memegang dua bentuk, dan kod menyatakannya dengan jelas:",
        {
          "items": [
            "Bacaan menerima kedua-duanya. Satu helper menerima array, atau string yang boleh dihurai sebagai array JSON, dan menganggap string lain sebagai satu nilai tunggal dan bukannya membuangnya.",
            "Operator yang memeriksa struktur `jsonb`, seperti `@>` dan `?`, hanya melihat array yang disimpan dengan betul. Apabila sesuatu query perlu memadankan kedua-dua bentuk, keputusan dibuat dalam JavaScript selepas membaca setiap baris calon melalui helper yang bertoleransi itu.",
            "Apabila baris sedemikian ditulis semula, ia melalui `sql.json()`, jadi ia keluar dalam bentuk yang betul. Baris ditukar apabila ia disentuh.",
          ],
        },
        "Laluan pemadaman untuk sesuatu penghantaran ialah tempat perkara ini paling penting. Memadam penghantaran mengeluarkan id-nya daripada setiap pesanan penghantaran yang menyenaraikannya, dan senarai itu tepat salah satu lajur yang dikod dua kali, jadi query containment `jsonb` akan terlepas baris yang lebih lama.",
        {
          "label": "Cara menyemak pangkalan data anda sendiri",
          "text": "`SELECT jsonb_typeof(col), count(*) FROM t GROUP BY 1;` menunjukkan sama ada lajur yang anda jangka memegang array ada memegang sebarang string.",
        },
        "Seperti [pepijat mikrosaat timestamptz](/blog/postgres-js-timestamptz-microseconds-lost-in-binding), ini ialah kes di mana driver melakukan sesuatu yang munasabah dengan apa yang diberikan kepadanya, dan pepijatnya terletak pada apa yang diberikan. Sistem ini diterangkan dalam [kajian kes RPOMS](/work/rpoms).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
