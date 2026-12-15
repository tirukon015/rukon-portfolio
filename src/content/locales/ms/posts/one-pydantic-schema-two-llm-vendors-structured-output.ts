// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Satu Skema Pydantic, Dua Vendor LLM: Penghuraian Natif lwn Mod JSON",
  "description": "Model Pydantic yang sama memacu output berstruktur daripada penghuraian natif Anthropic dan mod JSON Groq. Melarang medan tambahan, mengesan pemotongan dan mengesahkan, bukan membaiki.",
  "tags": [
    "LLM",
    "Output Berstruktur",
    "Pydantic",
    "JSON Schema",
    "Anthropic",
    "Groq",
    "Python",
  ],
  "seoTitle": "Output Berstruktur Pydantic Merentas Vendor LLM",
  "sections": [
    {
      "heading": "Masalahnya: satu kontrak respons, dua API yang sangat berbeza",
      "body": [
        "[ResearchForge](/work/researchforge) meminta model menghasilkan tiga objek berstruktur bagi setiap kertas: ringkasan, analisis jurang penyelidikan dan kajian literatur. Ia boleh menghalakan panggilan itu kepada claude-opus-5 Anthropic atau qwen3.6-27b Groq, dan bahagian lain aplikasi tidak perlu peduli yang mana satu menjawab. Artikel ini menerangkan mekanik menjadikan satu set model Pydantic sebagai satu-satunya sumber kebenaran bagi kedua-duanya, untuk sesiapa yang menyambungkan output berstruktur merentas lebih daripada satu vendor.",
        "Mengapa skema mengandungi cara eksplisit untuk menolak, dan mengapa output yang gagal dibuang, dibincangkan dalam [Membuat LLM Mengaku Kertas Itu Tidak Menyatakannya](/blog/making-an-llm-admit-the-paper-does-not-say). Artikel ini tentang caranya.",
      ],
    },
    {
      "heading": "Model ketat: larang apa yang tidak anda minta",
      "body": [
        "Setiap model respons berkongsi satu konfigurasi:",
        {
          "caption": "Daripada src/schemas/analysis.py (satu penerangan dipendekkan).",
        },
        "`extra=\"forbid\"` melakukan dua tugas. Ia membuatkan `model_json_schema()` mengeluarkan `additionalProperties: false`, yang dijangka oleh mod output berstruktur yang ketat, dan ia membuatkan pengesahan menolak balasan yang membawa medan yang tiada siapa minta. Penerangan medan juga sebahagian daripada kontrak: ia berakhir dalam skema yang dibaca oleh model, jadi ia ditulis sebagai arahan.",
      ],
    },
    {
      "heading": "Anthropic: penghuraian natif yang dikekang oleh skema",
      "body": [
        "SDK Anthropic boleh menerima model Pydantic secara terus dan memulangkan instance yang telah disahkan:",
        {
          "caption": "Daripada src/rag/llm/anthropic_provider.py, terjemahan ralat ditinggalkan.",
        },
        "Penjanaan berkekang menghapuskan kegagalan yang paling biasa, iaitu balasan dalam bentuk prosa, berpagar, atau JSON yang hampir sah. Ia tidak menghapuskan keperluan untuk melihat mengapa model berhenti. `_check_stop_reason` menolak dua kes sebelum output dipercayai: `refusal`, di mana model enggan memproses dokumen, dan `max_tokens`, di mana balasan terpotong sebelum selesai. Balasan yang terpotong masih boleh tiba sebagai respons yang berjaya, jadi menyemak sebab berhenti bukan pilihan. Jika `parsed_output` tiada atau bukan instance model yang diminta, ia disahkan semula dan bukannya dipercayai.",
      ],
    },
    {
      "heading": "Groq: mod JSON, skema dalam prompt, kemudian pengesahan",
      "body": [
        "Groq menyediakan API yang serasi dengan OpenAI, dipanggil di sini dengan `httpx` dan bukannya SDK tambahan kerana satu endpoint tidak mewajarkan satu kebergantungan. Output yang dikekang oleh skema tidak tersedia untuk setiap model di sana, jadi penyedia itu melakukan tiga perkara:",
        {
          "steps": [
            "Minta response_format json_object, supaya balasan ialah JSON yang sah dari segi sintaks",
            "Tambah JSON Schema tepat daripada model_json_schema() pada system prompt",
            "Tolak finish_reason \"length\" sebagai terpotong",
            "Huraikan, kemudian output_model.model_validate()",
            "Sebarang kegagalan menimbulkan LLMResponseError",
          ],
          "caption": "Laluan berstruktur Groq dalam src/rag/llm/groq_provider.py.",
        },
        "Skema ditampal kata demi kata, bukan diterangkan dalam prosa, kerana penerangan ialah sumber kebenaran kedua yang akan menyimpang daripada model. Arahan yang ditambah juga memberitahu model supaya menggunakan cara skema itu sendiri untuk menolak, iaitu senarai kosong atau medan bukti tidak mencukupi, dan bukannya mereka-reka kandungan.",
        "Satu kelonggaran kecil: jika model membalut JSON yang sebaliknya sah dalam code fence Markdown, fence itu dibuang sebelum penghuraian. Itu persembahan, bukan kandungan. JSON di dalamnya tidak disentuh, dan jika ia tidak sah, panggilan itu tetap gagal. Tiada penyelamatan regex, tiada objek separa dan tiada pembaikan bagi output yang hampir betul, kerana analisis yang ditampal ialah analisis yang direka-reka.",
      ],
    },
    {
      "heading": "Membuktikan kunci dan model benar-benar berfungsi",
      "body": [
        "Setiap ujian automatik dijalankan terhadap penyedia palsu, yang memastikan suite itu percuma dan deterministik tetapi tidak membuktikan apa-apa tentang sama ada nama model yang dikonfigurasi wujud atau sama ada model itu boleh menghasilkan output berstruktur. Katalog Groq berubah, dan nama model lalai datang daripada spesifikasi dan bukannya daripada senarai model yang live.",
        "Jadi ada satu smoke test live opt-in bagi setiap penyedia, dilangkau melainkan `RESEARCHFORGE_LIVE_PROVIDER_TEST=1` ditetapkan dan kunci penyedia itu ada, supaya ia tidak sekali-kali dicetuskan secara tidak sengaja dalam CI. Setiap satunya ialah satu perjalanan pergi balik kecil melalui laluan berstruktur secara khusus, parse Anthropic dan JSON-kemudian-sahkan Groq, kerana model boleh lulus panggilan teks biasa tetapi masih gagal setiap panggilan berstruktur. Tiada kunci yang pernah dicetak; kegagalan menamakan pemboleh ubah persekitaran.",
      ],
    },
    {
      "heading": "Apa yang dilihat oleh bahagian kod yang lain",
      "body": [
        "Pemanggil memanggil `generate_structured(system=..., prompt=..., output_model=Summary)` dan menerima kembali `Summary` yang telah disahkan atau exception milik projek. Jenis SDK vendor hanya muncul di dalam modul setiap penyedia. Itulah yang membolehkan router memilih antara penyedia, seperti yang diterangkan dalam [Bila Tidak Patut Beralih kepada Penyedia AI Lain](/blog/when-not-to-fall-back-to-another-ai-provider), tanpa kod analisis mengetahui apa-apa tentang mana-mana satu daripadanya. Sistem penuh terdapat dalam [kajian kes ResearchForge](/work/researchforge/case-study).",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes ResearchForge",
    },
  ],
};
