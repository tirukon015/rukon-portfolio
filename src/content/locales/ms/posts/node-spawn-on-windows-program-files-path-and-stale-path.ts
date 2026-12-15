// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Dua Pepijat Windows dalam Pelancar Node: \"C:\\Program\" dan PATH yang Belum Dikemas Kini",
  "description": "Pelancar satu arahan untuk Ollama, gateway dan cloudflared rosak dua kali di Windows: shell: true memecahkan laluan node pada ruang, dan pemasangan baharu tiada dalam PATH terminal.",
  "tags": [
    "Node.js",
    "Windows",
    "child_process",
    "cloudflared",
    "Ollama",
    "Penyahpepijatan",
  ],
  "seoTitle": "Node spawn di Windows: shell:true dan PATH Lapuk",
  "sections": [
    {
      "heading": "Pelancar, dan di mana ia rosak",
      "body": [
        "Nota ini untuk sesiapa yang menggunakan `child_process.spawn` Node di Windows untuk memulakan program lain. [RPOMS AI](/work/rpoms-ai) mempunyai satu arahan, `npm run inference`, yang memulakan tiga perkara mengikut urutan: Ollama, token gateway kecil di hadapannya, dan Cloudflare quick tunnel ke gateway itu. Kemudian ia mencetak nilai-nilai untuk ditampal ke dalam Vercel. Persediaannya diterangkan dalam [Mendedahkan Ollama Tempatan kepada Aplikasi Vercel](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway).",
        "Apabila ia mula-mula dijalankan pada hos inferens Windows pada 20 September 2026, dua kerosakan muncul, dan kedua-duanya ditemui dengan menjalankan arahan itu, bukan dengan membacanya.",
      ],
    },
    {
      "heading": "Pepijat pertama: shell: true dan laluan yang mengandungi ruang",
      "body": [
        "Helper asal menjalankan setiap proses anak dengan `shell: process.platform === \"win32\"`. Di Windows, nama arahan kosong seperti `cloudflared` memerlukan shell untuk mencarinya dalam PATH, jadi menghidupkan shell kelihatan munasabah.",
        "Namun, gateway dimulakan dengan executable Node sendiri, `process.execPath`. Pada pemasangan Windows biasa, laluannya ialah `C:\\Program Files\\nodejs\\node.exe`. Apabila Node menjalankan arahan melalui shell, ia menggabungkan arahan dan argumen menjadi satu baris arahan, dan laluan tanpa tanda petik terpecah pada ruangnya. cmd membaca arahan gateway sebagai program bernama `C:\\Program` dengan argumen, dan gateway tidak pernah bermula.",
        "Pembetulannya ialah menentukan `shell` mengikut arahan, bukan mengikut platform. Gunakan shell hanya untuk nama kosong yang memerlukan carian PATH. Jangan sekali-kali menggunakannya untuk laluan mutlak yang sudah anda pegang.",
        {
          "caption": "Dipermudahkan daripada scripts/start-inference.mjs.",
        },
      ],
    },
    {
      "heading": "Pepijat kedua: sudah dipasang, tetapi tiada dalam PATH terminal ini",
      "body": [
        "Selepas gateway dibaiki, gateway berjalan tetapi tunnel secara senyap tidak. cloudflared baru sahaja dipasang dengan winget, tetapi pemasang mengemas kini PATH yang akan dibaca oleh shell akan datang, bukan persekitaran terminal yang sudah terbuka. Apabila dipanggil dengan nama kosong dari terminal itu, `cloudflared` tidak ditemui.",
        "\"Tutup dan buka semula terminal anda\" ialah nasihat biasa. Tetapi menghapuskan langkah manual seperti itulah tujuan pelancar satu arahan. Jadi pelancar kini mencari cloudflared dengan cara yang sama ia mencari Ollama: cuba PATH dahulu, kemudian lokasi pemasangan yang diketahui, kemudian gagal dengan mesej yang menamakan arahan pemasangan.",
        {
          "caption": "Daripada scripts/start-inference.mjs. Laluan mutlak yang ditemui kemudian dijalankan tanpa shell, jadi pepijat pertama tidak boleh berulang.",
        },
        "Kedua-dua pembetulan saling mengukuhkan. Nama kosong melalui shell untuk carian. Laluan penuh yang telah ditemui, yang di Windows biasanya mengandungi ruang, tidak melalui shell.",
      ],
    },
    {
      "heading": "Menjadikan kegagalan senyap lebih ketara",
      "body": [
        "Kedua-dua pepijat mempunyai bentuk yang sama: satu bahagian stack berjalan dan bahagian seterusnya secara senyap tidak. Pelancar kini menyemak setiap peringkat sebelum memulakan yang seterusnya. Ia menunggu Ollama menjawab pada port-nya, mengesahkan model benar-benar sudah ditarik, dan menunggu gateway menjawab. 401 dikira sihat di situ, kerana ia bermakna gateway sedang berjalan dan menolak probe yang tidak disahkan. Ia hanya mencetak nilai Vercel selepas membaca alamat awam tunnel daripada output cloudflared, yang tiba melalui stderr. Setiap kegagalan menamakan langkah dan pembetulannya.",
        "Pengajaran yang lebih luas untuk skrip Node merentas platform adalah ringkas. `shell: true` bukanlah suis keserasian Windows yang tidak berbahaya. Ia mengubah cara argumen dihuraikan. Dan \"sudah dipasang\" tidak bermakna \"ada dalam PATH proses ini\". Hos Windows yang menjadi sasaran skrip ini diterangkan dalam [Menjalankan Qwen2.5-VL 7B pada Intel Iris Xe](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan). RPOMS AI tidak mempunyai model aktif dalam production dan belum digunakan pada foto barisan sebenar. Pelancar ini melayani hos ujian.",
      ],
    },
  ],
  "related": [
    {
      "label": "Projek RPOMS AI",
    },
  ],
};
