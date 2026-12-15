// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Daripada Aliran Kerja Manual kepada Aliran Kerja Digital",
  "description": "Apa yang sebenarnya berubah apabila proses manual, berasaskan kertas atau hamparan, menjadi perisian, dan apa yang tidak patut berubah.",
  "tags": [
    "Automasi",
    "Transformasi Digital",
  ],
  "sections": [
    {
      "heading": "Apakah yang terlibat dalam memindahkan aliran kerja manual kepada digital?",
      "body": [
        "Artikel ini tentang peralihan praktikal daripada proses manual (hamparan, borang kertas, serahan secara lisan) kepada proses digital, dan apa yang sebenarnya diperlukan untuk peralihan itu berjaya.",
      ],
    },
    {
      "heading": "Mengapa memindahkan aliran kerja operasi daripada manual kepada digital?",
      "body": [
        "Mendigitalkan aliran kerja dengan buruk lebih teruk daripada membiarkannya manual: ia menambah sistem yang perlu dilawan orang dan bukannya proses yang mereka fahami. Matlamatnya bukan mendigitalkan semata-mata, tetapi menghapuskan geseran yang spesifik dan nyata.",
      ],
    },
    {
      "heading": "Bagaimana ia berjalan dalam RPOMS",
      "body": [
        "RPOMS dibina untuk operasi baik pulih router yang saya sokong, satu modul pada satu masa, registry, kemudian pembungkusan, kemudian penghantaran, supaya setiap bahagian dapat disemak berbanding cara lantai kerja sebenarnya beroperasi sebelum bahagian seterusnya dimulakan. Pelancaran diperingkatkan dengan cara yang sama tetapi tidak sama dengan urutan pembinaan: hari ini Daily Production Report ialah modul yang digunakan setiap hari, manakala modul registry, pembungkusan, penghantaran, tenaga kerja dan inventori sudah lengkap tetapi berada di sebalik kunci tulis peringkat deployment sehingga program meluluskannya; sehingga itu, production memaparkan skrin tersebut sebagai sedang dibangunkan. Sesuatu modul dilancarkan dengan dinamakan secara sengaja, bukan secara tidak sengaja.",
        "Pendekatan yang sama diteruskan dengan setiap keluaran. Pada November 2026, prestasi setiap pekerja dipindahkan keluar dari hamparan: sasaran berbanding kerja yang disiapkan bagi setiap pekerja dan jenis kerja, ditulis dalam pernyataan pangkalan data yang sama dengan simpanan Daily Report, di-deploy di sebalik suis yang dihidupkan bersama migrasinya.",
        "Satu perbezaan manual perlu kekal utuh selepas pendigitalan. Di lantai kerja, menerima router dan membungkusnya ialah kerja berbeza yang dilakukan oleh orang berbeza, jadi sistem tidak pernah merekodkan pembungkus sebagai penerima router, walau betapa mudahnya satu medan tunggal. Mengekalkan perbezaan itu ialah beza antara sistem yang memodelkan proses dan sistem yang meratakannya.",
      ],
    },
    {
      "heading": "Pertimbangan utama",
      "body": [
        "Digitalkan proses seperti yang sebenarnya berjalan dahulu. Tambah baik selepas itu, apabila perisian sudah mencerminkan realiti.",
        "Lancarkan secara berperingkat jika boleh. Line pengeluaran tidak boleh berhenti untuk menerima pakai sistem sekali gus.",
        "Kekalkan bahagian proses manual yang berfungsi. Matlamatnya ialah menghapuskan geseran, bukan menggantikan segala-galanya secara lalai. Cara memilih langkah mana yang hendak diserahkan kepada perisian diterangkan dalam [Menggantikan Kerja Manual Berulang dengan Perisian](/blog/replacing-repetitive-manual-work-with-software).",
      ],
    },
    {
      "heading": "Kesimpulan",
      "body": [
        "Aliran kerja digital yang berjaya kelihatan seperti aliran kerja manual yang digantikannya, tanpa masalah spesifik yang menjadikannya tidak boleh diharap.",
      ],
    },
  ],
  "related": [
    {
      "label": "Kajian kes RPOMS",
    },
  ],
};
