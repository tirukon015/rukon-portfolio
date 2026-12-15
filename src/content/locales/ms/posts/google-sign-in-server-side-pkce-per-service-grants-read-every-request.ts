// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Log Masuk Google Tanpa Pustaka Klien: PKCE di Sisi Pelayan dan Grant Dibaca pada Setiap Permintaan",
  "description": "RPOMS menambah log masuk Google melalui penyedia projek Supabase tanpa pustaka klien dalam bundle. Google membuktikan identiti; Super Admin memberi akses mengikut servis, dan pembatalan berkuat kuasa serta-merta.",
  "tags": [
    "OAuth",
    "PKCE",
    "Supabase Auth",
    "Kebenaran",
    "Next.js",
    "Kawalan Akses",
  ],
  "seoTitle": "Log Masuk Google dengan PKCE Pelayan dan Grant Setiap Servis",
  "sections": [
    {
      "heading": "Daripada log masuk peranan yang dikongsi kepada orang yang dinamakan",
      "body": [
        "[RPOMS](/work/rpoms) berjalan pada bulan-bulan pertamanya dengan log masuk kata laluan yang dikongsi mengikut peranan, yang disenaraikan oleh kajian kesnya sendiri sebagai satu had: jejak audit merekodkan peranan dan sesi, bukan orang. Apabila sistem berkembang dengan halaman Printing, stesen kerja Refining dan skrin Packaging yang digunakan oleh orang berbeza di lantai kerja, persoalannya menjadi bagaimana membenarkan orang yang dinamakan masuk tepat ke skrin yang diperlukan oleh kerjanya, tanpa sistem identiti kedua dan tanpa pustaka pengesahan di sisi klien dalam bundle yang dimuatkan oleh stesen kerja di lantai melalui sambungan yang lemah.",
        "Jawapannya memisahkan dua perkara yang sering digabungkan: siapa seseorang itu, dan apa yang boleh dilakukannya. Google menjawab yang pertama. RPOMS menjawab yang kedua, pada setiap permintaan.",
      ],
    },
    {
      "heading": "Identiti: Google melalui Supabase, PKCE di pelayan",
      "body": [
        "Log masuk dengan Google melalui penyedia Google yang dikonfigurasi pada projek Supabase, tetapi pertukaran authorization code dengan PKCE berlaku di pelayan. Pelayar dialihkan ke Google dan kembali; code verifier tidak pernah meninggalkan pelayan; tiada pustaka klien Supabase dihantar ke pelayar dan tiada apa ditambah ke bundle. Halaman log masuk direka semula dalam warna RPOMS sendiri tanpa dependency baharu dan tanpa imej.",
        "Apa yang dibuktikan Google ialah identiti, dan hanya identiti. Akaun baharu tertunda sehingga Super Admin meluluskannya, dan kelulusan itu memilih servis mana yang boleh dibuka oleh orang itu. RPOMS hanya mempercayai rekod identiti Google Supabase untuk e-mel, tidak pernah metadata yang boleh disunting pengguna. Satu tetapan pelayan menyenaraikan e-mel tepat yang menjadi Super Admin aktif apabila log masuk Google yang disahkan, diaudit, supaya pentadbir pertama boleh wujud tanpa ada sesiapa untuk meluluskannya.",
        {
          "label": "Dua cookie, satu sumber kebenaran",
          "text": "RPOMS menyimpan cookie sesi bertandatangannya sendiri. Cookie akaun membawa akaun dan satu epoch, dan status serta grant akaun dibaca pada setiap permintaan, jadi pembatalan atau akaun yang dilumpuhkan berkuat kuasa pada permintaan seterusnya. Log keluar daripada akaun menamatkan semua sesinya.",
        },
      ],
    },
    {
      "heading": "Kebenaran: mengikut servis, mengikut keupayaan",
      "body": [
        "Akses dimodelkan sebagai servis, setiap satu dengan keupayaan. Skrin Access Super Admin mempunyai empat tab: permintaan untuk diluluskan dengan servis yang dipilih atau ditolak; orang, menunjukkan kebenaran berkesan setiap orang dengan grant mengikut servis dan keupayaan, suis lumpuh, dan bendera Super Admin yang tidak boleh sekali-kali ditetapkan pada akaun sendiri; servis, yang boleh dimatikan untuk semua orang, disembunyikan daripada portal, atau disusun semula; dan sejarah, dibaca daripada log audit sedia ada.",
        "Pengasingan dikuatkuasakan di pelayan oleh satu gerbang yang digunakan oleh halaman Dashboard, Printing, Refining, Packaging dan Delivery serta laluan API-nya. Akaun Printing sahaja tidak melihat Accepting, Refining, Packaging atau Router History: bar tab Registry hanya menunjukkan tab yang boleh dibuka seseorang dan tiada langsung apabila tinggal satu, dan pautan silang mengikut peraturan yang sama. Printing lihat-sahaja ialah senarai sesi baca-sahaja. Permintaan akses menamakan keupayaan, kakitangan yang diluluskan boleh meminta lebih, dan kelulusan hanya memberikan apa yang ditanda.",
        {
          "items": [
            "Portal servis menyenaraikan apa yang boleh dibuka oleh orang ini, dengan alamat langsung seperti /printing dan /refining yang memastikan bookmark lama terus berfungsi.",
            "Log masuk kata laluan mengekalkan akses sebelumnya dengan tepat, dikodkan sebagai lalai peranan, jadi tiada apa yang berubah bagi peranan yang belum berpindah ke akaun.",
            "Servis yang dimatikan menolak semua orang, termasuk pentadbir, sehingga ia dihidupkan semula.",
          ],
        },
      ],
    },
    {
      "heading": "Mengapa jadual akaun adalah pilihan",
      "body": [
        "Jadual akaun, servis akaun dan tetapan servis hanya datang daripada fail migrasi yang disemak; aplikasi tidak pernah menciptanya pada pangkalan data yang dikongsi, selaras dengan peraturan keluaran yang melarang DDL runtime pada production. Ini menjadikan keseluruhan ciri pilihan pada masa deployment. Tanpa migrasi, log masuk kata laluan dan setiap halaman berfungsi seperti dahulu, log masuk Google dimatikan, dan cubaan mengubah akses ditolak dengan mesej dan bukannya gagal secara senyap.",
        "Membaca grant pada setiap permintaan menelan kos satu bacaan berindeks setiap permintaan dan memberikan sifat yang paling penting dalam sistem operasi: apabila seseorang meninggalkan line atau bertukar kerja, klik seterusnya selepas perubahan itulah yang ditolak. Model yang sama dibawa ke [Print Engine](/work/rpoms-print-engine), di mana Google juga penyedia identiti dan RPOMS pihak berkuasa yang menentukan siapa boleh mencetak.",
      ],
    },
  ],
};
