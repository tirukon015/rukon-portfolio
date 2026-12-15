// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Simpanan Bawah Satu Milisaat: Mereka Bentuk Outbox Local-First dan Enjin Sync dalam SwiftData",
  "description": "Bagaimana SpenDrop mencapai latensi simpanan 0.240 ms pada peranti dalam SwiftData sambil menyegerak di latar belakang dengan Supabase PostgreSQL menggunakan corak outbox kekal.",
  "tags": [
    "SwiftData",
    "iOS",
    "Swift",
    "Local-First",
    "Penyegerakan Luar Talian",
    "Supabase",
    "Prestasi",
  ],
  "seoTitle": "Outbox Sync Local-First SwiftData: Simpanan Bawah 1 ms",
  "sections": [
    {
      "heading": "Keperluan UX: menaip serta-merta tanpa latensi rangkaian",
      "body": [
        "Dalam penjejak perbelanjaan peribadi seperti [SpenDrop](/work/spendrop), kelajuan ialah keperluan produk yang utama. Apabila pengguna membahagikan bil restoran antara empat rakan atau menyemak jumlah resit yang diekstrak, antara muka mesti bertindak balas tanpa sebarang tersekat-sekat kecil. Seni bina tradisional yang mengutamakan cloud menghantar mutasi HTTP pada setiap ketikan butang, memaksa UI sama ada memaparkan spinner pemuatan atau mengurus rollback state optimistik yang rumit.",
        "Aplikasi mudah alih yang benar-benar local-first menulis terus ke cakera pada peranti dahulu. Rangkaian dianggap sebagai saluran penyegerakan latar belakang yang tak segerak, bukannya prasyarat yang menyekat interaksi pengguna.",
      ],
    },
    {
      "heading": "Seni bina: perakam simpanan SwiftData dan outbox kekal",
      "body": [
        "Untuk memisahkan interaksi pengguna daripada I/O rangkaian, SpenDrop melaksanakan **Corak Outbox Kekal** terus dalam kitaran hayat persistence SwiftData.",
        {
          "steps": [
            "Pengguna mengesahkan suntingan perbelanjaan dalam borang SwiftUI",
            "Konteks main actor menulis mutasi ke stor SwiftData",
            "SaveRecorder memintas simpanan konteks dan menjana OutboxRecord",
            "Actor penyegerakan latar belakang membaca baris gilir outbox yang tertunda",
            "Mutasi digabungkan ke dalam payload batch upsert",
            "Pengangkutan rangkaian melaksanakan POST ke backend Supabase jauh",
            "Pada 200 OK, baris gilir outbox menanda rekod sebagai telah disegerakkan",
          ],
          "caption": "Aliran data daripada simpanan SwiftData tempatan kepada penyegerakan jauh di latar belakang.",
        },
        "`SaveRecorder` tersuai disambungkan pada notifikasi `ModelContext.didSave`. Setiap kali entiti `Expense`, `Account` atau `Split` dimasukkan atau dikemas kini, perakam itu men-serialize kunci primer entiti, nama jadual dan medan yang diubah ke dalam `OutboxRecord` yang disimpan dalam bekas SQLite tempatan yang sama. Oleh sebab entiti dan log outbox-nya ditulis dalam transaksi tempatan yang sama, tulisan outbox tidak boleh menjadi tidak segerak dengan state tempatan.",
      ],
    },
    {
      "heading": "Keputusan penanda aras: latensi simpanan 0.240 ms pada peranti",
      "body": [
        "Dalam SpenDrop PR #5, kami memasang instrumentasi pada saluran simpanan merentasi 27 suite ujian automatik dan sesi perkakasan sebenar. Kami mengukur jumlah masa yang berlalu pada main thread antara memanggil `context.save()` dan memulangkan kawalan kepada render loop SwiftUI.",
        {
          "head": [
            "Konfigurasi",
            "Purata Latensi Simpanan",
            "Sekatan Rangkaian",
            "Keselamatan Data",
          ],
          "rows": [
            [
              "Tempatan Sahaja (Sync Dimatikan)",
              "0.233 ms",
              "0.0 ms",
              "SQLite ACID pada peranti",
            ],
            [
              "Outbox Local-First (Sync Dihidupkan)",
              "0.240 ms",
              "0.0 ms (Actor Latar Belakang Tak Segerak)",
              "Outbox Kekal + Sandaran Jauh",
            ],
            [
              "Panggilan API Cloud-First Konvensional",
              "180.00 – 650.00 ms",
              "180 – 650 ms (thread Main/Worker)",
              "Terdedah kepada gangguan luar talian",
            ],
          ],
          "caption": "Perbandingan latensi pada peranti, ditanda aras pada perkakasan Apple.",
        },
        "Overhead menambah satu rekod outbox hanyalah **7 mikrosaat** (0.007 ms). Main thread tidak pernah menunggu jabat tangan HTTP, rundingan SSL atau kunci pelayan jauh.",
      ],
    },
    {
      "heading": "Menggabungkan mutasi: mengelakkan banjir rangkaian",
      "body": [
        "Bahaya biasa dalam sistem local-first ialah banjir mutasi. Jika pengguna melaraskan jumlah perbelanjaan empat kali dengan pantas, enjin sync yang naif akan menghantar empat permintaan HTTP PUT berasingan ke pelayan.",
        "Actor latar belakang SpenDrop melaksanakan penggabungan mutasi. Sebelum menghantar permintaan rangkaian, actor itu memeriksa baris gilir outbox yang tertunda dan menggabungkan suntingan berulang yang menyasarkan ID entiti yang sama. Dalam penilaian penanda aras kami, 25 suntingan pantas pengguna digabungkan menjadi hanya 5 payload HTTP yang disatukan, sekali gus mengurangkan penggunaan lebar jalur dan perebutan baris dalam pangkalan data jauh.",
      ],
    },
    {
      "heading": "Penyelesaian konflik: Last-Writer-Wins yang deterministik",
      "body": [
        "Apabila menyegerak merentasi beberapa peranti (contohnya iPhone dan Web), konflik diselesaikan menggunakan strategi **Last-Writer-Wins (LWW)** yang deterministik, disokong oleh cap masa ISO `updated_at` dalam UTC dan penomboran halaman tarikan berasaskan kursor.",
        "Sebelum menggunakan perubahan outbox tempatan ke cloud, actor sync menjalankan query kursor yang mengambil sebarang rekod yang diubah pada pangkalan data jauh sejak cap masa sync tempatan yang terakhir. Jika rekod jauh mempunyai cap masa `updated_at` yang lebih baharu daripada suntingan tempatan yang tertunda, perubahan tempatan mengalah, sekali gus memelihara integriti data merentasi pembahagian yang dikongsi.",
      ],
    },
  ],
};
