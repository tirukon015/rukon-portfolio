// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Membina Skrin Web Sekitar Pengimbas Kod Bar: Kekunci Enter, Tampalan Excel dan Bunyi Bip Yang Membekukan Halaman",
  "description": "Cara skrin imbasan RPOMS mengendalikan pengimbas kod bar: imbasan yang diakhiri Enter, lajur Excel yang ditampal, satu carian berkelompok, dan bunyi bip yang tidak lagi menyekat.",
  "tags": [
    "Pengimbas Kod Bar",
    "Web Audio",
    "React",
    "Prestasi",
    "TypeScript",
    "Operasi",
  ],
  "seoTitle": "Aplikasi Web Pengimbas Kod Bar: Imbasan, Tampalan dan Bip",
  "sections": [
    {
      "heading": "Masalahnya: skrin yang dipacu pengimbas, bukan tetikus",
      "body": [
        "Skrin Registry dan Pack dalam RPOMS, sistem operasi yang saya bina untuk barisan baik pulih penghala, digunakan dengan pengimbas kod bar pegang tangan. Operator mengimbas penghala satu demi satu, kadangkala ratusan dalam satu sesi, dan hanya melihat skrin apabila ia mengeluarkan bunyi. Ini mengubah apa yang perlu dikuasai oleh halaman web itu: menerima input dengan pantas, mengesahkan setiap imbasan serta-merta, dan memastikan imbasan yang disekat mustahil terlepas pandang.",
        "Artikel ini meliputi bahagian-bahagian yang tidak jelas: bagaimana pengimbas sebenarnya menghantar input, apa yang berlaku apabila seseorang menampal lajur dari Excel sebaliknya, cara menyemak banyak nombor siri tanpa banyak permintaan, dan bunyi bip yang membekukan halaman. Ia untuk pembangun yang membina skrin dipacu imbasan dalam pelayar.",
      ],
    },
    {
      "heading": "Pengimbas ialah papan kekunci yang menekan Enter",
      "body": [
        "Pengimbas pegang tangan biasa dalam mod papan kekunci bertindak sebagai papan kekunci. Ia menaip aksara kod bar ke dalam medan yang sedang fokus dan kemudian menghantar Enter. Ia tidak pernah mencetuskan peristiwa tampal. Jadi medan imbasan ialah input biasa, dan imbasan lengkap apabila Enter tiba. Nilai dinormalkan dengan cara yang sama di semua tempat, membuang sebarang ruang kosong yang ditambah oleh pengimbas, sebelum ia diklasifikasikan berdasarkan peraturan pengesanan model yang diterangkan dalam [Mengesan Model Peranti Daripada Nombor Sirinya](/blog/serial-number-model-detection-by-prefix-rules).",
        "Registry mempunyai mod Rapid untuk sesi panjang. Setiap imbasan disusun di bawah medan dan disemak pada skrin, tetapi tiada apa-apa disimpan sehingga operator menekan Finish, yang menghantar keseluruhan kelompok dalam satu permintaan. Operator mendapat maklum balas bagi setiap imbasan dan pelayan menerima satu penulisan.",
      ],
    },
    {
      "heading": "Menampal lajur dari Excel",
      "body": [
        "Operator juga mempunyai senarai nombor siri dalam hamparan, dan mereka akan menampal lajur ke dalam medan imbasan. Pelayar akan memasukkan keseluruhan papan keratan ke dalam satu input sebagai satu rentetan panjang. RPOMS mengendalikan kes itu secara berasingan, dan hanya kes itu.",
        {
          "caption": "src/lib/serial-paste.ts. MAX_PASTE_SERIALS ialah 100.",
        },
        "Excel memisahkan baris dengan CRLF dan sel dengan tab, dan mengakhiri salinan dengan pemisah baris, jadi kedua-duanya dipisahkan dan yang kosong digugurkan. Aksara lebar sifar juga dibuang. Tampalan sifar atau satu nombor siri diserahkan kepada pelayar, jadi ia berkelakuan sama seperti imbasan. Dua hingga 100 nombor siri dinilai dengan peraturan yang sama seperti imbasan, dalam susunan yang sama: pengesanan model, kemudian pendua berbanding daftar, sesi semasa dan bahagian awal tampalan yang sama. Skrin dikemas kini sekali dan bukannya 100 kali. Lebih daripada 100 ditolak terus dengan mesej yang menghala ke import CSV, yang mempunyai semakan berperingkat yang sewajarnya untuk senarai besar.",
      ],
    },
    {
      "heading": "Satu carian untuk banyak nombor siri",
      "body": [
        "Senarai yang ditampal, dan sebarang imbasan yang tidak dapat disemak kerana rangkaian terputus, memerlukan jawapan daripada daftar: adakah nombor siri ini sudah diterima, adakah ia dalam kotak? Satu permintaan bagi setiap nombor siri bermakna 100 permintaan. Sebaliknya, senarai itu dihantar ke laluan import sedia ada dalam mod semak sahaja, yang menjawab keseluruhan senarai dengan satu pernyataan pada kunci nombor siri. Nombor siri berulang hanya ditanya sekali, dan senarai kosong tidak membuat sebarang permintaan.",
        "Kes kegagalan sama pentingnya dengan kes kejayaan. Jika carian tidak kembali, setiap nombor siri yang terjejas ditanda belum disemak. Ia tidak pernah dipaparkan sebagai tidak diterima, kerana itu akan memberitahu operator sesuatu yang palsu tentang penghala sebenar.",
      ],
    },
    {
      "heading": "Cache imbasan yang muat dalam halaman",
      "body": [
        "Skrin Pack menyemak setiap imbasan serta-merta kerana halaman tiba bersama cache setiap penghala yang diterima tetapi belum dalam kotak, yang boleh mencecah ribuan baris. Sebagai senarai objek `{ serial, model }`, setiap baris mengulang kedua-dua nama kunci dan nama model yang dikongsi oleh hampir setiap baris lain, yang merupakan sebahagian besar bait. Cache kini menghantar setiap nama model sekali, dan setiap nombor siri menunjuk kepada modelnya melalui indeks.",
        {},
        "Kandungannya ialah baris yang sama dalam susunan yang sama; hanya pengekodan yang berubah. Di sisi klien, ia dikembangkan menjadi Map daripada kunci nombor siri kepada model.",
      ],
    },
    {
      "heading": "Bunyi bip yang membekukan halaman",
      "body": [
        "Imbasan yang disekat (pendua, nombor siri tidak sah atau kotak penuh) mengeluarkan bunyi bip pendek, kerana operator melihat penghala, bukan skrin. Versi pertama mencipta `AudioContext` baharu untuk setiap bip dan menutupnya selepas itu. Mencipta konteks membuka peranti audio, dan apabila peranti itu telah melahu, ia diukur menyekat thread utama lebih daripada 200 ms. Imbasan yang ditanda boleh membekukan skrin tepat pada saat operator memerlukannya bertindak balas.",
        "Kini terdapat satu konteks untuk keseluruhan halaman, dicipta sekali dan diguna semula, jadi setiap bip hanya menjadualkan oscillator dan gain node. Konteks dibuka pada tekanan kekunci atau tekanan penuding pertama di halaman, semasa masa melahu, jadi kos sekali itu tidak pernah jatuh pada bip. Interaksi pertama itu juga memenuhi peraturan autoplay pelayar. Bip yang kurang daripada 120 ms jaraknya digabungkan, jadi tampalan yang menanda beberapa baris berbunyi sekali dan bukannya tersekat-sekat.",
        {
          "caption": "Dipermudahkan daripada src/lib/beep.ts.",
        },
        "Di mana audio tidak tersedia, bip tidak melakukan apa-apa dan tanda visual menyampaikan mesej itu dengan sendirinya.",
      ],
    },
    {
      "heading": "Had yang melindungi kerja fizikal",
      "body": [
        "Skrin Pack juga menguatkuasakan had yang wujud kerana kotak, bukan perisian. Tampalan mesti muat dalam baki ruang kotak semasa; ia tidak pernah dipecahkan merentas kotak dan tidak pernah memulakan kotak seterusnya. Tutup automatik hanya berlaku apabila kotak mengandungi tepat kapasitinya, tidak kurang dan tidak lebih, dan hanya apabila tiada apa-apa yang masih disemak. Satu sesi pembungkusan menutup paling banyak sepuluh kotak. Setiap peraturan ialah fungsi tulen yang kecil, jadi skrin, laluan dan ujian semuanya bertanya soalan yang sama.",
        "Skrin dipacu imbasan ialah tempat hujah dalam [Kenapa Perisian Dalaman Memerlukan UX Yang Baik](/blog/why-internal-software-needs-good-ux) menjadi konkrit. Modul Registry dan Pack ialah sebahagian daripada [RPOMS](/work/rpoms); ia sudah lengkap, tetapi ditahan di sebalik kunci tulis production sementara program melalui proses kelulusan.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
