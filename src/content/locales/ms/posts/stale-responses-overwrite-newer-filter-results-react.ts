// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Respons Tidak Mengikut Urutan Semasa Penapis Berubah: Hanya Permintaan Terbaharu Boleh Menulis",
  "description": "Penapis yang dikenakan semasa berubah menghantar beberapa fetch serentak, dan yang luas dan perlahan sering tiba terakhir. Tiket bagi setiap permintaan dalam ref React menyelesaikannya.",
  "tags": [
    "React",
    "Race Condition",
    "Fetch",
    "Next.js",
    "Frontend",
  ],
  "seoTitle": "Halang Fetch Lapuk Menulis Ganti Hasil Baharu dalam React",
  "sections": [
    {
      "heading": "Tiada apa yang nampak salah, dan senarai itu untuk penapis yang salah",
      "body": [
        "Daftar router dalam RPOMS, sistem operasi yang saya bina untuk barisan baik pulih router, menyenaraikan router yang diterima dengan penapis untuk nombor siri, model, orang dan tarikh. Penapis dikenakan semasa berubah dan bukannya melalui butang hantar, jadi menaip nombor siri atau mengklik melalui dropdown menghantar permintaan bagi setiap langkah. Beberapa permintaan berjalan serentak, dan ia tidak kembali mengikut urutan ia dihantar.",
        "Lebih teruk, urutannya condong ke arah yang salah. Query awal yang luas, contohnya nombor siri separa dua aksara, perlahan tepat kerana ia sepadan dengan banyak rekod. Query sempit yang mengikutinya pantas. Jadi hasil yang luas cenderung tiba selepas yang sempit, dan menulis ganti senarai, jumlah keseluruhan, saiz halaman dan nombor siri yang diserlahkan dengan hasil untuk penapis yang sudah ditinggalkan oleh admin. Tiada apa yang kelihatan rosak. Skrin hanya menunjukkan jawapan kepada soalan yang lebih lama.",
        "Audit kod pada September 2026 menyenaraikan ini sebagai FE-02. Nota ini untuk sesiapa yang kotak carian atau panel penapisnya menghantar fetch bagi setiap perubahan.",
      ],
    },
    {
      "heading": "Tiket bagi setiap permintaan",
      "body": [
        "Pembetulannya ialah pembilang dalam ref. Setiap permintaan mengambil nombor seterusnya sebelum dihantar, dan respons hanya boleh menulis ke skrin jika nombornya masih yang terkini:",
        {
          "caption": "Daripada panel accepted-routers RPOMS.",
        },
        "Ref dan bukannya state, kerana semakan mesti melihat nilai semasa pada saat respons tiba, bukan nilai yang ditangkap semasa callback dicipta, dan menambahnya tidak boleh menyebabkan render.",
        "Semakan dibuat dua kali: selepas respons dihuraikan dan sebelum sebarang state ditetapkan, dan sekali lagi dalam laluan ralat. Kegagalan daripada permintaan yang telah digantikan bukan kegagalan penapis semasa, dan memaparkan toast ralat untuk query yang tiada siapa tunggu lagi ialah satu pembohongan kecil tersendiri.",
      ],
    },
    {
      "heading": "Mengapa tidak AbortController?",
      "body": [
        "Membatalkan fetch yang lebih awal ialah satu lagi jawapan biasa, dan ia berfungsi. Saya memilih untuk membaca jawapan lewat dan membuangnya. Permintaan itu sudah pun dibayar kosnya, pelayan akan menyelesaikan query tersebut walau bagaimanapun, dan membatalkan di tengah jalan tidak memberi apa-apa faedah untuk senarai sebesar ini. Tiket juga lebih mudah dibuat dengan betul: ia meliputi setiap state yang akan ditetapkan oleh respons dalam satu perbandingan, dan tiada exception fetch yang dibatalkan untuk dibezakan daripada ralat rangkaian sebenar.",
        "Di mana komponen memuatkan data dalam effect, codebase sudah menggunakan corak standard yang lain, iaitu bendera `cancelled` yang ditetapkan dalam cleanup effect. Itu mengendalikan komponen yang di-unmount atau inputnya berubah. Tiket mengendalikan sesuatu yang tidak dikendalikan oleh cleanup: beberapa panggilan daripada callback yang sama bertindih sementara komponen kekal mounted.",
      ],
    },
    {
      "heading": "Kos berkaitan pada skrin yang sama",
      "body": [
        "Audit yang sama menemui masalah frontend yang lebih senyap dalam borang laporan harian: jam satu saat berada di dalam komponen borang, jadi setiap detik me-render semula keseluruhan borang, termasuk setiap baris tenaga kerja, tanpa satu pun di-memo. Pembetulannya ialah mengeluarkan jam itu ke dalam komponen kecilnya sendiri, supaya detik hanya me-render semula jam dan tiada yang lain. Menaip pada borang berubah daripada satu reconciliation keseluruhan borang setiap saat kepada tiada langsung.",
        {
          "items": [
            "Jika fetch dihantar bagi setiap ketukan kekunci atau setiap perubahan, anggap respons tiba tidak mengikut urutan.",
            "Beri setiap permintaan tiket daripada ref dan hanya benarkan yang terkini menulis state, termasuk state ralat.",
            "Gunakan bendera cleanup untuk unmount, dan tiket untuk panggilan yang bertindih; kedua-duanya menyelesaikan masalah berbeza.",
          ],
        },
        "Daftar ini diterangkan dalam [kajian kes RPOMS](/work/rpoms), dan mengapa kegagalan antara muka kecil seperti ini penting di lantai operasi ada dalam [Mengapa Perisian Dalaman Memerlukan UX yang Baik](/blog/why-internal-software-needs-good-ux).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
