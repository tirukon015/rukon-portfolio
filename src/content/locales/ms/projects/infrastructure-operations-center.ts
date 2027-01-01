// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Infrastructure Operations Center: Pemantauan Pelayan Dihoskan Sendiri",
  "seoDescription": "Pusat operasi dihoskan sendiri untuk pelayan, laman web dan sandaran: peta live, senarai tugas setiap pelayan, insiden dengan punca, terminal pelayar dan akses berasaskan peranan.",
  "fullName": "Infrastructure Operations Center: pemantauan, insiden dan operasi pelayan dihoskan sendiri",
  "tagline": "Satu skrin untuk memantau pelayan, laman web dan sandaran syarikat, melihat apa yang perlu dilakukan, dan melakukannya.",
  "summary": "Pusat operasi rangkaian dan infrastruktur yang dihoskan sendiri, saya bina untuk majikan saya pada Disember 2026. Ia menunjukkan setiap pelayan pada peta live dengan sambungan dan sandarannya, menyimpan senarai tugas bagi setiap pelayan (kemas kini, mula semula, perkhidmatan gagal, cakera penuh, sijil), membuka insiden yang menyatakan mengapa sesuatu gagal, dan membolehkan operator mengemas kini pelayan atau membuka terminal daripada pelayar, dalam had hak yang dibenarkan oleh peranan mereka. Aplikasi Node.js dan React di atas PostgreSQL, dengan Prometheus, Alertmanager, Blackbox Exporter dan Grafana di belakang log masuknya sendiri, dijalankan dengan Docker Compose. Dikeluarkan sebagai 1.0.0 pada 24 Disember 2026 dan memantau tiga pelayan sebenar.",
  "hrOverview": {
    "valueProposition": "Pusat operasi dihoskan sendiri yang memantau pelayan, laman web dan sandaran, menerangkan kegagalan dan membolehkan operator bertindak daripada pelayar dengan hak bagi setiap pelayan.",
    "role": "Pembangun Tunggal",
    "roleScope": "Seni bina, API Fastify dan enjin status, UI operator React, skema PostgreSQL, konfigurasi Prometheus dan Alertmanager, agen pelayan, deployment Docker Compose, keselamatan dan dokumentasi",
    "context": "Syarikat teknologi Malaysia yang mantap, Cyberjaya. Perkakas operasi dalaman untuk pelayan syarikat.",
    "highlights": [
      "Membina dan mengeluarkan versi 1.0.0 dalam dua hari (23 dan 24 Disember 2026), dalam production pada tiga pelayan sebenar",
      "Setiap permintaan API dan Grafana melalui log masuk aplikasi sendiri; Grafana tiada borang log masuk sendiri",
      "Insiden merekodkan bukti di belakangnya: PromQL, masa sampel dan angka sejurus sebelum kegagalan",
      "67 daripada 67 semakan penerimaan dan simulasi kegagalan lulus, termasuk HTTP 500 simulasi yang dikesan dalam 28 saat",
      "Tiada kata laluan, kunci, pelayan atau alamat dalam repositori: pemasang menjananya pada mesin",
    ],
    "technologies": [
      "Node.js",
      "Fastify",
      "React",
      "Vite",
      "PostgreSQL",
      "Prometheus",
      "Alertmanager",
      "Grafana",
      "Docker Compose",
    ],
  },
  "role": "Pembangun Tunggal",
  "roleScope": "Seni bina, API Fastify dan enjin status, UI operator React, skema PostgreSQL, konfigurasi Prometheus dan Alertmanager, agen pelayan, deployment Docker Compose, keselamatan dan dokumentasi",
  "period": "Disember 2026 – kini (1.0.0 dikeluarkan 24 Disember 2026)",
  "affiliation": "Syarikat teknologi Malaysia yang mantap",
  "home": {
    "line": "Pusat operasi dihoskan sendiri: peta pelayan live, senarai tugas setiap pelayan, insiden dengan punca dan terminal pelayar.",
    "points": [
      "Node.js, React dan PostgreSQL dengan Prometheus, Alertmanager dan Grafana di belakang satu log masuk",
      "Senarai tugas setiap pelayan: kemas kini, mula semula, perkhidmatan gagal, cakera dan sijil",
      "Insiden yang merekodkan mengapa sesuatu gagal, bersama angka sejurus sebelumnya",
      "67 daripada 67 semakan penerimaan lulus; 1.0.0 dikeluarkan 24 Disember 2026",
    ],
  },
  "tech": [
    "Node.js",
    "Fastify",
    "React",
    "Vite",
    "PostgreSQL",
    "Prometheus",
    "Alertmanager",
    "Blackbox Exporter",
    "Grafana",
    "Docker Compose",
    "Cloudflare Tunnel",
  ],
  "techGroups": [
    {
      "label": "Aplikasi",
      "items": [
        "Node.js 22",
        "Fastify 5",
        "React dengan Vite",
        "Terminal WebSocket melalui SSH",
      ],
    },
    {
      "label": "Pemantauan",
      "items": [
        "Prometheus",
        "Alertmanager",
        "Blackbox Exporter (HTTP, TCP, ICMP, DNS)",
        "Pengeksport node dan PostgreSQL",
        "Grafana di belakang proksi auth",
      ],
    },
    {
      "label": "Data",
      "items": [
        "PostgreSQL 17",
        "Inventori, insiden dan log audit",
        "Sandaran harian yang disemak",
      ],
    },
    {
      "label": "Operasi",
      "items": [
        "Docker Compose dengan rangkaian dalaman",
        "Cloudflare Tunnel, tiada port masuk",
        "Agen pelayan untuk Debian dan Ubuntu",
      ],
    },
  ],
  "highlights": [
    "Keupayaan yang tidak dikonfigurasi untuk sesuatu pelayan ditunjukkan sebagai tidak dipantau; ia tidak pernah dikira sebagai sihat",
    "Insiden dibuka dengan sendirinya, dikumpulkan mengikut kebergantungan, dan tidak boleh diselesaikan selagi semakan masih gagal",
    "Butang Update mengemas kini satu pelayan atau semua, satu demi satu, dan tidak pernah memulakan semula pelayan",
    "Sebab mula semula dilaporkan: seseorang, gangguan bekalan elektrik, memori, cakera atau rangkaian, bersama angka sejurus sebelumnya",
    "Akses setiap pelayan: lihat sahaja, pembantu, operator, admin, atau tepat hak yang ditanda",
  ],
  "workflow": [
    "Pelayan ditambah dan agennya dipasang",
    "Prometheus dan probe mengumpul angkanya",
    "Enjin status menukarnya menjadi keadaan dengan bukti",
    "Kegagalan membuka insiden dan memberi amaran; kerja muncul dalam senarai tugas",
    "Operator bertindak daripada pelayar: kemas kini, terminal, akui, selesaikan",
  ],
  "sections": [
    {
      "heading": "Gambaran keseluruhan",
      "body": [
        "Syarikat menjalankan beberapa pelayan yang membawa sistem perniagaan, laman web dan sandarannya. Sebelum projek ini, mengetahui sesuatu rosak bermakna seseorang menyedarinya. Pusat operasi meletakkan semuanya pada satu skrin: peta live pelayan bersama sambungan dan pelayan sandarannya, senarai tugas setiap pelayan, insiden, graf prestasi dan semakan sandaran, bersaiz untuk paparan dinding 24 hingga 35 inci.",
        "Ia dipasang pada mesin Linux dengan Docker dan plugin Compose. Pemasangan baharu hanya mengenali mesin tempat ia berjalan; setiap pelayan, laman web, peranti rangkaian dan tugas sandaran ditambah oleh seseorang, dan tiada apa-apa daripadanya ialah data contoh.",
      ],
      "note": "Perisian dalaman syarikat. Halaman ini menerangkan reka bentuk dan tingkah lakunya; hos, alamat, kelayakan dan data tidak ditunjukkan.",
    },
    {
      "heading": "Seni bina",
      "body": [
        "Aplikasi ini ialah API Fastify dengan enjin status dan antara muka operator React. Ia menyimpan inventori, insiden dan log audit dalam PostgreSQL, meminta angka daripada Prometheus dalam PromQL, dan menulis sasaran yang dibaca oleh Prometheus dan Blackbox Exporter. Alertmanager menghantar amaran kembali kepada aplikasi melalui webhook yang disahkan.",
        "Kontena berada pada rangkaian Docker dalaman tanpa port yang diterbitkan kecuali port aplikasi, yang mendengar pada alamat loopback di belakang Cloudflare Tunnel. Grafana hanya dicapai melalui aplikasi, yang menyalurkan pengguna yang telah log masuk, jadi setiap permintaan API dan papan pemuka melalui log masuk yang sama. Angka kontena datang daripada pengeksport baca sahaja aplikasi sendiri melalui proksi soket yang hanya membenarkan bacaan.",
      ],
    },
    {
      "heading": "Status, insiden dan senarai tugas",
      "body": [
        "Keadaan pelayan diperoleh daripada bukti, dan bukti itu ditunjukkan: pertanyaan, masa sampel dan keadaan sasaran. Keupayaan yang tidak dikonfigurasi ditunjukkan sebagai tidak dipantau dan bukan sihat. Apabila semakan gagal, insiden dibuka dengan sendirinya, dikumpulkan bersama kegagalan yang menjadi kebergantungannya, dan kekal terbuka selagi semakan gagal; pemulihan menandakannya sebagai dikurangkan, dan seseorang menyelesaikannya dengan punca akar.",
        "Senarai tugas setiap pelayan disuap oleh agen yang melaporkan kemas kini tertunggak, mula semula yang diperlukan, perkhidmatan gagal, cakera yang penuh dan sijil yang akan tamat, setiap satu bersama arahan yang membantu. Sebab mula semula menyatakan siapa yang memulakan semula pelayan, atau sama ada ia gangguan bekalan elektrik, memori, cakera atau rangkaian, bersama angka sejurus sebelumnya.",
      ],
    },
    {
      "heading": "Bertindak daripada pelayar",
      "body": [
        "Operator boleh mengemas kini satu pelayan atau semua, satu demi satu; kemas kini tidak pernah memulakan semula pelayan. Terminal dalam pelayar membuka tab dan pecahan pada beberapa pelayan serentak. Apa yang boleh dilakukan setiap orang ditetapkan bagi setiap pelayan: lihat sahaja, pembantu, operator, admin, atau tepat hak yang ditanda, dan setiap tindakan ditulis ke log audit.",
        "Log masuk melalui kata laluan atau Google. Pemberitahuan dihantar melalui e-mel atau Telegram setelah dikonfigurasi, bersama bunyi pada paparan dinding, tetingkap penyelenggaraan yang menunjukkan pelayan sebagai dalam penyelenggaraan dan bukan mati, serta API.",
      ],
    },
    {
      "heading": "Pengujian dan keluaran",
      "body": [
        "Suite penerimaan dan simulasi kegagalan meliputi kawalan akses, onboarding, telemetri live, insiden, amaran dan penyelenggaraan. Pada larian akhir 67 daripada 67 semakan lulus: HTTP 500 simulasi menukar sasaran kepada kritikal dalam 28 saat, pengeksport yang berhenti dikesan, dan insiden tidak dapat diselesaikan selagi semakannya masih gagal. Segala yang dicipta oleh suite ditanda sebagai data ujian dan dibuang pada penghujungnya.",
        "Versi 1.0.0 dikeluarkan pada 24 Disember 2026. Repositori tidak menyimpan kata laluan, kunci, pelayan atau alamat: pemasang menjana kata laluan pada mesin dan menunjukkan log masuk pertama sekali sahaja, dan nilai tapak berada dalam fail yang diabaikan git. Pusat operasi menyandarkan dirinya setiap malam dan mengesahkan pemulihan setiap minggu.",
      ],
    },
  ],
  "status": [
    {
      "label": "Operations center 1.0.0",
      "detail": "Dikeluarkan 24 Disember 2026 dan memantau tiga pelayan sebenar dengan agen dipasang.",
    },
    {
      "label": "Penerimaan dan simulasi kegagalan",
      "detail": "67 daripada 67 semakan lulus pada larian akhir.",
    },
    {
      "label": "Sistem perniagaan dan laman web",
      "detail": "Sistem perniagaan dan laman web syarikat belum berada dalam inventori; endpointnya belum diberikan.",
    },
    {
      "label": "Pemberitahuan e-mel dan Telegram",
      "detail": "Dibina dan diuji; dimatikan sehingga tetapan mel dan Telegram syarikat dimasukkan.",
    },
  ],
  "facts": [
    {
      "label": "semakan penerimaan lulus",
      "value": "67/67",
    },
    {
      "label": "pelayan sebenar dipantau",
      "value": "3",
    },
  ],
  "limitations": [
    "Perisian dalaman syarikat: tiada alamat awam, tangkapan skrin atau data.",
    "Semua probe bermula daripada hos pusat operasi sendiri, dan ia tidak dapat melaporkan gangguan dirinya sendiri; semakan masa hidup luaran disyorkan.",
    "Satu instans, tanpa ketersediaan tinggi; sandaran kekal pada hosnya sehingga salinan luar tapak disediakan.",
    "Kemas kini pelayan meliputi Debian dan Ubuntu; peranti rangkaian SNMP, pengeksport Windows dan log telah disediakan tetapi belum digunakan.",
  ],
  "confidentialNotice": "Dibina untuk infrastruktur syarikat itu sendiri. Reka bentuk, tingkah laku dan keputusan ujian diterangkan; pelayan, alamat, kelayakan dan data ditinggalkan.",
  "roadmap": [
    "Tambah sistem perniagaan dan laman web ke dalam inventori.",
    "Hidupkan pemberitahuan e-mel dan Telegram serta salinan sandaran luar tapak.",
    "Gunakan peranti rangkaian SNMP dan log.",
  ],
  "links": [
    {
      "label": "Kajian kes Neks Cloud",
    },
  ],
};
