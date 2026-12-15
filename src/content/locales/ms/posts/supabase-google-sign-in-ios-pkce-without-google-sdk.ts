// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Log Masuk Google di iOS melalui Supabase, dengan PKCE dan Tanpa Google SDK",
  "description": "Log masuk Google di iOS melalui Supabase dengan ASWebAuthenticationSession dan PKCE, tanpa Google SDK atau client secret, serta pepijat identiti yang akan ditolak RLS.",
  "tags": [
    "Supabase",
    "OAuth",
    "PKCE",
    "iOS",
    "Swift",
    "Keychain",
    "Row Level Security",
  ],
  "seoTitle": "Log Masuk Google Supabase di iOS Tanpa Google SDK",
  "sections": [
    {
      "heading": "Log masuk untuk aplikasi local-first",
      "body": [
        "[SpenDrop](/work/spendrop), penjejak perbelanjaan, dan [DriveKeep](/work/drivekeep), log bahan api dan penyelenggaraan, kedua-duanya aplikasi iOS yang berfungsi sepenuhnya pada telefon tanpa akaun. Kedua-duanya juga mempunyai log masuk pilihan, supaya data boleh di-backup atau disegerakkan ke Supabase di bawah row-level security. Saya mahukan log masuk Google tanpa menambah SDK log masuk Google, tanpa menyertakan sebarang rahsia dalam aplikasi, dan tanpa memegang kata laluan pengguna.",
        "Supabase Auth menjadikannya mungkin: ia menjalankan pertukaran OAuth Google di pihaknya, dan aplikasi hanya memerlukan sesi pelayar dan redirect kembali. Panduan ini menerangkan cara kedua-dua aplikasi melakukannya, perbezaan antara dua aliran yang digunakan, di mana token disimpan, dan kesilapan identiti yang akan menyebabkan setiap polisi menolak setiap permintaan. Ia untuk pembangun iOS yang menambah Supabase Auth dengan penyedia sosial.",
      ],
    },
    {
      "heading": "ASWebAuthenticationSession ialah keseluruhan pelayar",
      "body": [
        "`ASWebAuthenticationSession` Apple ialah cara yang disokong untuk menjalankan OAuth daripada aplikasi iOS. Ia memaparkan helaian pelayar sistem yang tidak boleh dibaca oleh aplikasi, mengikuti halaman penyedia, dan mengembalikan kawalan apabila pelayar di-redirect ke URL dengan skema callback aplikasi. Kedua-dua aplikasi menggunakannya dengan `prefersEphemeralWebBrowserSession = false`, jadi sesi Google sedia ada dalam Safari boleh digunakan semula, dan kedua-duanya memetakan pembatalan helaian oleh pengguna kepada ralat tersendiri supaya ia tidak dilaporkan sebagai kegagalan.",
        "Aplikasi membuka endpoint authorize Supabase, bukan Google: `/auth/v1/authorize?provider=google&redirect_to=<app scheme>`. Supabase me-redirect ke Google, Google kembali ke Supabase, dan Supabase akhirnya ke skema aplikasi, contohnya `spendrop://auth-callback`. URL redirect itu perlu ditambah ke senarai redirect yang dibenarkan dalam projek Supabase, dan penyedia Google diaktifkan di sana dengan kelayakan kliennya sendiri, yang tidak pernah meninggalkan Supabase. Aplikasi hanya menyertakan URL projek dan anon key awam, yang dalam SpenDrop dibaca daripada fail konfigurasi yang diabaikan oleh git.",
      ],
    },
    {
      "heading": "SpenDrop: authorization code dengan PKCE",
      "body": [
        "SpenDrop menggunakan aliran authorization code dengan PKCE (Proof Key for Code Exchange, RFC 7636). Sebelum membuka pelayar, ia mencipta verifier rawak dan hanya menghantar hash SHA-256nya, iaitu challenge. Redirect membawa kembali kod sekali guna, dan aplikasi menukar kod itu bersama verifier asal. Sesiapa yang memintas redirect mempunyai kod tetapi bukan verifier, jadi kod itu tidak berguna kepada mereka.",
        {
          "caption": "Daripada AuthService.swift SpenDrop (komen meringkaskan panggilan di sekelilingnya).",
        },
        "Callback disemak untuk `error` atau `error_description` dahulu, kemudian untuk `code` yang tidak kosong. Ujian termasuk challenge yang dikira untuk verifier contoh yang diterbitkan dalam RFC 7636, jadi hashing dan pengekodan base64url dikunci kepada standard dan bukannya kepada jangkaan saya sendiri.",
      ],
    },
    {
      "heading": "DriveKeep: token dalam fragmen URL",
      "body": [
        "DriveKeep, yang ditulis lebih awal, menggunakan aliran gaya implicit yang lebih ringkas. Ia membuka endpoint authorize yang sama tanpa code challenge, dan Supabase me-redirect ke `drivekeep://auth-callback#access_token=…&refresh_token=…&expires_in=3600`. Aplikasi menghuraikan fragmen itu, dengan query string sebagai sandaran, dan menyimpan sesi.",
        "Ia juga mengelakkan Google SDK dan sebarang client secret, dan di iOS redirect hanya sampai ke aplikasi yang memulakan sesi. Tetapi token itu sendiri bergerak dalam URL redirect, yang tepat perkara yang direka untuk dielakkan oleh PKCE. Jika saya menyatukan kedua-dua aplikasi, DriveKeep akan beralih ke aliran PKCE SpenDrop.",
      ],
    },
    {
      "heading": "Token dalam Keychain, dan apa yang berlaku apabila ia tamat tempoh",
      "body": [
        "Kedua-dua aplikasi tidak menyimpan token dalam UserDefaults atau pangkalan data. SpenDrop menyimpan access token, refresh token dan profil pengguna dalam Keychain dengan `kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`, yang menjauhkannya daripada backup dan peranti lain. Dalam DriveKeep, satu commit khusus memindahkan sesi dan konfigurasi Supabase ke dalam Keychain sahaja.",
        "SpenDrop memperbaharui access token setiap kali ia berada dalam lingkungan 60 saat sebelum tamat tempoh. Kes kegagalan adalah eksplisit: jika peranti luar talian, sesi dikekalkan; jika pelayan memulangkan ralat 5xx, ralat itu diteruskan; sebarang kegagalan pembaharuan lain bermakna refresh token tidak lagi sah, jadi aplikasi log keluar daripada awan dengan mesej. Log keluar, atau memadam akaun awan, tidak pernah menyentuh data tempatan, kerana dalam aplikasi local-first, awan ialah bahagian pilihan.",
        "DriveKeep mempelajari peraturan terakhir itu dengan cara yang sukar. Semasa menambah log masuk sebenar, saya mendapati pengendali log keluar lamanya mengosongkan data tempatan dan kemudian menulis rekod demo di atasnya, dan pembinaan semula awan menggantikan tatasusunan tempatan secara keseluruhan, membuang apa sahaja yang belum dimuat naik. Commit yang sama menjadikan log keluar memelihara data tempatan dan menjadikan pembinaan semula menggabungkan data sebaliknya.",
      ],
    },
    {
      "heading": "Identiti yang benar-benar boleh disemak oleh row-level security",
      "body": [
        "Sebelum commit itu, log masuk DriveKeep menghasilkan id pengguna pada telefon, iaitu hash SHA-256 alamat e-mel. Ia kelihatan seperti id yang stabil. Tetapi polisi row-level security Supabase membandingkan pemilik baris dengan `auth.uid()`, id pengguna yang disahkan dalam jadual `auth.users` Supabase sendiri, dibaca daripada JWT pada setiap permintaan. Hash yang dikira pada telefon tidak wujud dalam mana-mana pangkalan data, jadi setiap polisi akan menolak setiap penulisan.",
        "Pembetulannya ialah berhenti mereka identiti. Id pengguna kini datang daripada sesi Supabase, klien menghantar JWT live pada setiap permintaan dan memperbaharuinya apabila tamat tempoh, dan hanya kembali kepada anon key apabila benar-benar log keluar. Sesi disahkan semula semasa pelancaran sebelum apa-apa membaca id pengguna semasa. Polisi yang betul tetapi tidak akan sepadan dengan permintaan sebenar ialah perangkap yang berulang; [Setiap Polisi Betul, dan Setiap Polisi Tidak Berfungsi](/blog/every-policy-was-correct-and-every-policy-was-inert) menerangkan versi lain daripadanya dalam projek lain.",
      ],
    },
    {
      "heading": "Apa yang sudah dan belum disahkan",
      "body": [
        "Log masuk SpenDrop diliputi oleh 14 semakan pengesahan dalam test runner dalam aplikasinya, termasuk vektor RFC 7636, pertukaran kod Google, helaian yang dibatalkan atau ditolak, pemulihan sesi, pembaharuan, luar talian dan tamat tempoh, dan ia lulus pada simulator iOS 27 terhadap tiruan dalam memori HTTP API Supabase. Helaian Google sebenar dan projek Supabase live belum diuji. Aplikasi iOS DriveKeep langsung belum dibina untuk auditnya (mesin audit menjalankan Windows dan projek itu tiada target XCTest), jadi alirannya diterangkan daripada kod sumber. Kedua-dua aplikasi tiada di App Store.",
        "Untuk corak yang sama di web, dengan PKCE digunakan untuk menyediakan peranti, lihat [Google OIDC dengan PKCE untuk penyediaan peranti](/blog/google-oidc-pkce-device-provisioning-revocable-tokens). Apa yang dilakukan SpenDrop dengan sesi sebaik ia memilikinya diterangkan dalam artikel tentang backup awan append-only-nya.",
      ],
    },
  ],
};
