// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ubuntu-তে nginx ও systemd দিয়ে Node ও PostgreSQL service সেলফ-হোস্ট করা",
  "description": "print.rukon.dev-এর পেছনের deployment: PWA ও API-র জন্য একটি origin, শক্তিশালী systemd unit, atomic release, nginx header-এর ফাঁদ এবং একটি backup design।",
  "tags": [
    "nginx",
    "systemd",
    "PostgreSQL",
    "Node.js",
    "Ubuntu",
    "Deployment",
    "ব্যাকআপ",
  ],
  "seoTitle": "nginx ও systemd দিয়ে Node + PostgreSQL সেলফ-হোস্টিং",
  "sections": [
    {
      "heading": "কী host করা হচ্ছে, এবং কেন একটি origin",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) একটি label-printing PWA, যার একটি ঐচ্ছিক backend আছে: Google sign-in, workstation provisioning এবং configuration sync, Node.js 24 ও PostgreSQL-এ। এটি 29 September 2026 থেকে print.rukon.dev-এ live, nginx-এর পেছনে একটি সেলফ-হোস্টেড Ubuntu server-এ, যেখানে API একটি systemd service। এই app কেন managed platform-এর বদলে আমার নিজের server-এ চলে, তা আলোচনা করা হয়েছে [Vercel আর সেলফ-হোস্টেড Ubuntu server-এর মধ্যে বেছে নেওয়া](/blog/vercel-or-a-self-hosted-ubuntu-server-choosing-per-app) লেখায়। এই নিবন্ধটি কীভাবে, তা নিয়ে।",
        "কেন্দ্রীয় সিদ্ধান্ত হলো একটিমাত্র origin। nginx static app serve করে এবং `/api/` loopback-এ থাকা Node প্রসেসে proxy করে। PostgreSQL শুধু localhost-এ শোনে।",
        {
          "steps": [
            "https://print.rukon.dev/ -> বর্তমান release directory থেকে static ফাইল",
            "https://print.rukon.dev/api/... -> 127.0.0.1:8787-এ Node API",
            "Node API -> 127.0.0.1:5432-এ PostgreSQL, browser থেকে কখনো পৌঁছানো যায় না",
          ],
        },
        "একটি origin থাকায় browser-এর কোনো CORS লাগে না, session cookie `SameSite=Strict` থাকতে পারে, আর Content Security Policy বলতে পারে `connect-src 'self'`। দুটি origin হলে তিনটিই শিথিল করতে হতো।",
      ],
    },
    {
      "heading": "একটি systemd unit, যা ধরে নেয় প্রসেসটি আপোসকৃত হতে পারে",
      "body": [
        "API একটি নিবেদিত `rpoms` system user হিসেবে চলে, এর secret থাকে শুধু সেই user পড়তে পারে এমন একটি `.env` ফাইলে (mode 0600), যা `EnvironmentFile` দিয়ে লোড হয়। service বন্ধ হয়ে গেলে unit তিন সেকেন্ড পর আবার চালু করে, এবং PostgreSQL-এর পরে চালু হয়। ফাইলের বেশিরভাগই hardening: প্রসেসটির শুধু নিজের directory পড়তে এবং loopback-এ যোগাযোগ করতে হয়, আর কিছু নয়।",
        {
          "caption": "একটি অংশ; unit-টি kernel tunable, module, control group, ঘড়ি ও hostname-ও সুরক্ষিত রাখে।",
        },
        "deploy script-কে service restart করতে হয়, আর এটি চলে সুবিধাবিহীন user হিসেবে। সেই user-কে সাধারণ sudo না দিয়ে, একটি sudoers লাইন ঠিক তিনটি কমান্ড অনুমোদন করে: এই একটি unit-এর জন্য `systemctl restart`, `start` এবং `stop`।",
      ],
    },
    {
      "heading": "ভুল configuration থাকলে চালু হতে অস্বীকার করা",
      "body": [
        "ভুল configuration-ওয়ালা যে server তবুও চালু হয়, সেটি চালু না হওয়া server-এর চেয়ে খারাপ। `NODE_ENV=production` থাকলে server startup-এ নিজের configuration যাচাই করে, এবং নিচের কোনোটি সত্য হলে একটি স্পষ্ট বার্তা দিয়ে বন্ধ হয়ে যায়:",
        {
          "items": [
            "public origin `https://` নয়।",
            "session secret 32 অক্ষরের চেয়ে ছোট।",
            "কোনো `DATABASE_URL` নেই। development-এ ব্যবহৃত in-memory store restart-এ সবকিছু হারায়।",
            "secure cookie বন্ধ করা হয়েছে।",
            "bind address loopback নয়।",
          ],
        },
        "এগুলোর প্রতিটি এমন একটি সেটিং, যা development-এ বৈধ আর production-এ বিপজ্জনক, এবং নইলে প্রতিটিই নিঃশব্দে ব্যর্থ হতো। এটি শুরুতে database-কে ping করে, প্রতি request-এ journald-এ একটি লাইন log করে, প্রতি ঘণ্টায় মেয়াদোত্তীর্ণ session পরিষ্কার করে, এবং SIGTERM পেলে সুশৃঙ্খলভাবে বন্ধ হয়।",
      ],
    },
    {
      "heading": "Deploy: migrate, test, build, health-check, symlink বদল",
      "body": [
        "deploy script এমনভাবে লেখা যাতে নিরাপদে বারবার চালানো যায়। এটি branch শুধু fast-forward-এ pull করে, তারপর:",
        {
          "items": [
            "server-এর dependency install করে এবং database migration প্রয়োগ করে।",
            "app-এর dependency install করে এবং label template freeze test আলাদাভাবে চালায়; test ব্যর্থ হলে deploy থেমে যায়।",
            "server ও app build করে।",
            "API restart করে এবং সর্বোচ্চ দশ সেকেন্ড `/api/health` poll করে; কখনো সাড়া না দিলে শেষ 30টি journal লাইন print করে ব্যর্থ হয়।",
            "build করা app-টি commit ও সময় অনুযায়ী নাম দেওয়া একটি নতুন release directory-তে কপি করে।",
            "একটি অস্থায়ী symlink সেদিকে নির্দেশ করে এবং এক ধাপে `current`-এর ওপর rename করে।",
            "সবচেয়ে সাম্প্রতিক পাঁচটি ছাড়া বাকি সব release মুছে দেয়।",
          ],
        },
        "rename গুরুত্বপূর্ণ। nginx `/var/www/rpoms-print/current` থেকে serve করে। একটি live directory-তে ফাইল কপি করার মানে, কপির সময় লোড হওয়া কোনো workstation পুরোনো asset সহ একটি নতুন `index.html` পেতে পারে। একটি অস্থায়ী নামে `ln -sfn` এবং তারপর `mv -T` symlink-টিকে atomically প্রতিস্থাপন করে, তাই একটি request হয় পুরোনো release দেখে, নয়তো নতুনটি। পুরোনো release disk-এ থেকে যায়, তাই rollback মানে symlink আবার পেছনে নির্দেশ করা।",
        "migration হলো সাধারণ SQL ফাইল, যা একটি ছোট runner নামের ক্রম অনুযায়ী প্রয়োগ করে। প্রতিটি ফাইল একটি transaction-এ চলে এবং একটি `schema_migrations` table-এ লিপিবদ্ধ হয়, তাই একবারই প্রয়োগ হয়। ফাইলগুলো idempotent করেও লেখা, তাই table-টি তৈরি হওয়ার আগে তৈরি হওয়া একটি database-ও নিরাপদে হালনাগাদ হয়। তা প্রমাণ করতে CI একটি Postgres 16 service-এর বিপরীতে সব migration দুবার প্রয়োগ করে। deploy পাহারা দেওয়া freeze test-এর বিবরণ আছে [CI-তে একটি label design স্থির রাখা](/blog/freezing-label-templates-with-raster-hash-tests) লেখায়।",
      ],
    },
    {
      "heading": "nginx: জেনে রাখার মতো দুটি ফাঁদ",
      "body": [
        "প্রথমটি হলো একটি PWA-র cache header। service worker script, `index.html`, manifest এবং Workbox-এর runtime প্রতিটি লোডে revalidate করতে হয়, নইলে workstation অনির্দিষ্টকাল পুরোনো সংস্করণে থেকে যেতে পারে। `/assets/`-এর অধীনে Vite-এর hashed asset কখনো বদলায় না, তাই সেগুলো immutable হিসেবে এক বছরের জন্য cache করা হয়।",
        "দ্বিতীয়টি সহজেই চোখ এড়িয়ে যায়। nginx-এ একটি `location` block-এর ভেতরে একটি `add_header` server block থেকে উত্তরাধিকারসূত্রে পাওয়া প্রতিটি `add_header`-কে প্রতিস্থাপন করে; সেগুলোর সাথে যোগ হয় না। তাই `/sw.js` নিজস্ব `Cache-Control` header পাওয়া মাত্র নিঃশব্দে Content Security Policy, HSTS এবং অন্য সব security header হারিয়েছিল। সমাধান হলো security header-গুলো একটি snippet-এ রাখা এবং নিজস্ব header সেট করে এমন প্রতিটি location-এ তা `include` করা:",
        {},
        "repository-র একটি unit test যাচাই করে যে প্রতিটি security header site file ও snippet দুটোতেই হুবহু আছে। header-গুলো নিজেই একটি Web Bluetooth PWA সুরক্ষিত করা নিয়ে আলাদা একটি নিবন্ধের বিষয়।",
        "সাইটের বাকি অংশ গতানুগতিক, কিন্তু ভেবেচিন্তে করা: শুধু TLS 1.2 ও 1.3, port 80 থেকে HTTPS-এ redirect, sign-in ও provisioning-এ প্রতি IP-তে মিনিটে 10টি request আর API-র বাকি অংশে সেকেন্ডে 60টি rate limit, 6 MB body limit, এবং কোনো dotfile বা source map serve করা হয় না। প্রথম সেটআপে ক্রম গুরুত্বপূর্ণ, আর setup guide সে অনুযায়ী সংশোধন করা হয়েছে: প্রথম deploy-এর আগে systemd unit install করুন, এবং site চালু করার আগে TLS certificate ইস্যু করুন, কারণ certificate path না থাকলে `nginx -t` ব্যর্থ হয়।",
      ],
    },
    {
      "heading": "Backup, এবং এমন একটি restore যা এখনও পরীক্ষা করা হয়নি",
      "body": [
        "প্রতি রাতে একটি cron job service user হিসেবে একটি backup script চালায়। প্রতিটি backup একটি তারিখযুক্ত directory, যেহেতু এতে secret থাকে তাই একটি কঠোর umask দিয়ে তৈরি, যাতে থাকে:",
        {
          "items": [
            "database-এর একটি custom-format `pg_dump`।",
            "কেন্দ্রীয় template ও rule সাধারণ JSON হিসেবে export করা, যা PostgreSQL ছাড়াই পড়া যায়।",
            "server-এর `.env`, nginx site এবং systemd unit।",
            "যে git commit deploy করা হয়েছিল।",
            "সবকিছুর ওপর একটি `SHA256SUMS` ফাইল।",
          ],
        },
        "30 দিনের পুরোনো directory মুছে ফেলা হয়।",
        "restore script-এর দুটি mode আছে। `--verify` checksum যাচাই করে, একটি অস্থায়ী database তৈরি করে, তাতে dump restore করে, মূল table-গুলোর row সংখ্যা ও configuration সংস্করণ print করে, এবং বের হওয়ার সময় অস্থায়ী database-টি drop করে। এটি যেকোনো সময় চালানো নিরাপদ, এবং একটি backup ব্যবহারযোগ্য কি না জানার এটিই একমাত্র সৎ উপায়। database role-এর `CREATEDB` থাকার কারণও এটি: verify-কে অস্থায়ী database তৈরি করতে হয়। `--restore` আসল database প্রতিস্থাপন করে, তবে কেবল আপনি তার নাম টাইপ করার পর। এটি API বন্ধ করে, বাকি connection শেষ করে, database আবার তৈরি করে, restore করে, backup-এর চেয়ে নতুন যেকোনো migration আবার প্রয়োগ করে, API চালু করে এবং health যাচাই করে।",
        {
          "label": "অবস্থা",
          "text": "দুটি script-ই লেখা ও review করা হয়েছে, কিন্তু `restore.sh --verify` কখনো production server-এ চালানো হয়নি, তাই backup-গুলো restore করা যায় বলে কখনো প্রমাণিত হয়নি। সেই রান লিপিবদ্ধ না হওয়া পর্যন্ত backup-গুলো একটি design মাত্র, পরীক্ষিত পুনরুদ্ধার নয়।",
        },
        "একটি বৈশিষ্ট্য server restore-কে স্বাভাবিকের চেয়ে কম ভীতিকর করে: workstation-গুলো local-first। প্রতিটি নিজের template, rule, session এবং sync না হওয়া history রাখে, এবং restore হওয়া server-এর সাথে আবার sync শুরু করে। backup নেওয়ার পর provision করা একটি workstation restore হওয়া database-এর কাছে অচেনা; এটি একবার sign in করে আবার provision হয়। device token ও sync কীভাবে কাজ করে, তা আছে [provisioning নিবন্ধে](/blog/google-oidc-pkce-device-provisioning-revocable-tokens) এবং [conflict policy নিবন্ধে](/blog/local-first-sync-conflict-policy-offline-pwa)।",
      ],
    },
    {
      "heading": "Health এবং বিভ্রাট",
      "body": [
        "`/api/health` সংস্করণ, store PostgreSQL কি না, Google sign-in configure করা কি না এবং uptime ফেরত দেয়, আর database সাড়া না দিলে 503 ফেরত দেয়। deploy script এই একটি endpoint-এর জন্যই অপেক্ষা করে। API-র log থাকে journald-এ, আর edge-এর log দুটি nginx log ফাইলে।",
        "পুরো server বিভ্রাটেও প্রিন্টিং থামে না। provision করা workstation তাদের service worker cache ও IndexedDB থেকে চালু হয়, প্রিন্ট করে, এবং server ফিরে না আসা পর্যন্ত history queue-তে রাখে। এই app-এর জন্য, ওপরের hosting-এর যেকোনো খুঁটিনাটির চেয়ে এটিই বেশি গুরুত্বপূর্ণ।",
      ],
    },
  ],
};
