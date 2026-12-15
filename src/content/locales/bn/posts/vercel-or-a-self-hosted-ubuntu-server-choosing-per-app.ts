// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vercel নাকি নিজের Ubuntu Server? অ্যাপ ধরে ধরে হোস্টিং বেছে নেওয়া",
  "description": "আটটি deploy করা অ্যাপ, তিন ধরনের হোস্টিং: পেজ ও serverless API-এর জন্য Vercel, stateful API-এর জন্য নিজের Ubuntu server, আর Vercel যে মডেল চালাতে পারে না তার জন্য একটি hybrid।",
  "tags": [
    "Vercel",
    "Self-Hosting",
    "Ubuntu",
    "nginx",
    "systemd",
    "Deployment",
  ],
  "seoTitle": "Vercel বনাম নিজের Ubuntu: অ্যাপ অনুযায়ী বাছাই",
  "sections": [
    {
      "heading": "প্রশ্নটি অ্যাপ অনুযায়ী, ডেভেলপার অনুযায়ী নয়",
      "body": [
        "\"আমি কি Vercel ব্যবহার করব, নাকি নিজের server?\" সাধারণত এমনভাবে জিজ্ঞেস করা হয় যেন এর একটিই উত্তর আছে। আমার deploy করা সিস্টেমগুলোতে এর উত্তর তিনটি। বেশিরভাগ চলে Vercel-এ। একটি চলে nginx, systemd ও PostgreSQL-সহ নিজের হোস্ট করা একটি Ubuntu server-এ। একটি hybrid: web অ্যাপ Vercel-এ, ভারী অংশটি আমার নিয়ন্ত্রণে থাকা একটি মেশিনে, একটি tunnel দিয়ে পৌঁছানো।",
        "এই লেখা সেই ডেভেলপারদের জন্য, যাঁরা একটি নির্দিষ্ট অ্যাপের জন্য একই বাছাই বিবেচনা করছেন। আমি মেনে চলেছি এমন কোনো নিয়ম কোনো একক নথিতে লেখা নেই; নিচে যা আছে তা হলো deployment-গুলো পাশাপাশি রাখলে যে pattern দেখা দেয়, প্রতিটি আসলে যে বৈশিষ্ট্যগুলোর ওপর নির্ভর করে সেগুলোসহ।",
      ],
    },
    {
      "heading": "কোনটি কোথায় চলে",
      "body": [
        {
          "head": [
            "অ্যাপ",
            "হোস্টিং",
            "যার ওপর নির্ভর করে",
          ],
          "rows": [
            [
              "e-waste platform-এর হোমপেজ (static)",
              "Vercel, Vite preset",
              "Static ফাইল, hash করা asset ও font-এর জন্য দীর্ঘস্থায়ী immutable caching, vercel.json থেকে security header",
            ],
            [
              "এই পোর্টফোলিও",
              "Vercel",
              "Static পেজ ও কয়েকটি route handler (যোগাযোগ form, CV access); নির্ধারিত সময়ের নিবন্ধের জন্য ঘণ্টায় ঘণ্টায় revalidation",
            ],
            [
              "ResearchForge",
              "Vercel, একটি প্রজেক্টে দুটি service",
              "rewrite দিয়ে একটি origin-এর পেছনে একটি Next.js frontend ও একটি FastAPI backend; auth ও Postgres-এর জন্য Supabase",
            ],
            [
              "rukon-link",
              "Vercel",
              "managed Supabase Postgres-সহ Next.js; দেশ/শহরভিত্তিক analytics-এর জন্য Vercel-এর edge header",
            ],
            [
              "DriveKeep web",
              "Vercel",
              "sign-in ছাড়া একটি Next.js web অ্যাপ",
            ],
            [
              "RPOMS",
              "Vercel + Supabase",
              "managed Postgres-এর বিপরীতে serverless Next.js",
            ],
            [
              "RPOMS AI",
              "Vercel + আমার নিয়ন্ত্রণে থাকা একটি মেশিন",
              "Web অ্যাপ Vercel-এ; vision মডেল Ollama-তে, একটি token-সুরক্ষিত gateway ও একটি HTTPS tunnel-এর পেছনে",
            ],
            [
              "RPOMS Print Engine",
              "নিজের হোস্ট করা Ubuntu",
              "nginx, systemd-এর অধীনে একটি Node API, localhost-এ PostgreSQL, deploy/backup/restore script",
            ],
          ],
          "caption": "প্রতিটি repository-র README বা deployment নথি থেকে নেওয়া। RPOMS AI-এর production-এ কোনো মডেল সক্রিয় নেই।",
        },
      ],
    },
    {
      "heading": "যেখানে Vercel স্পষ্টতই মানানসই",
      "body": [
        "Vercel-এর সারিগুলোর সবকিছুর আকার একই: request/response কাজ, state একটি managed database-এ বা একেবারেই নেই, এবং request-গুলোর মাঝে চালু থাকতে হয় এমন কোনো process নেই। এগুলোর জন্য Vercel পুরো কয়েক শ্রেণির কাজ সরিয়ে দেয়: TLS, git থেকে deploy, প্রতি branch-এ preview deployment, এবং static output-এর সামনে একটি CDN।",
        "e-waste platform-এর পেজ চরম উদাহরণ। এটি একটি static build, তাই হোস্টিং মানে কেবল ভালো cache header-সহ ফাইল পরিবেশন: `vercel.json` `/assets/*` ও `/fonts/*`-কে দীর্ঘস্থায়ী immutable caching দেয়, কারণ Vite ওই ফাইলনামগুলো hash করে, এবং মৌলিক security header যোগ করে। ResearchForge আরও আকর্ষণীয়: একটি Python backend ও একটি Next.js frontend একটি Vercel প্রজেক্টে দুটি service হিসেবে deploy করা, rewrite দিয়ে `/api/*` ও `/health` FastAPI-তে এবং বাকি সব Next.js-এ পাঠানো। এই ব্যবস্থার বিস্তারিত আছে [একটি Vercel Origin-এ দুটি Service হিসেবে FastAPI ও Next.js](/blog/fastapi-and-nextjs-as-two-services-on-one-vercel-origin) লেখায়।",
        "preview deployment একটি শক্তি, কিন্তু ধারালো প্রান্তসহ। প্রতিটি branch একটি live deployment পায়, এবং প্রতিটিই আপনার কোড চালায় তার environment variable যে database-এর নাম দেয় তার বিপরীতে। preview ও production যদি একটি database ভাগ করে, তাহলে একটি preview production বদলে দিতে পারে। RPOMS-এ এর ফলে একটি environment guard এসেছে যা এই জোড়া প্রত্যাখ্যান করে, যার বর্ণনা আছে [একটি Storage Interface, তিনটি Backend](/blog/one-storage-interface-three-backends) লেখায়।",
      ],
    },
    {
      "heading": "কেন একটি অ্যাপ নিজস্ব Ubuntu server-এ থাকে",
      "body": [
        "RPOMS Print Engine একটি ব্রাউজার অ্যাপ যা Web Bluetooth দিয়ে লেবেল প্রিন্ট করে। প্রিন্টিং নিজে কখনো কোনো server ছোঁয় না। ঐচ্ছিক backend-টি একাধিক station-এর বহরের জন্য: Google sign-in, device provisioning, অনুমোদন ও synchronisation, একটি PostgreSQL store-সহ। এটি 29 September 2026 থেকে print.rukon.dev-এ নিজের হোস্ট করা একটি Ubuntu server-এ live আছে।",
        "deployment-টি ছোট ও সুস্পষ্ট। nginx একটি release directory থেকে built PWA পরিবেশন করে এবং `/api/`-কে `127.0.0.1:8787`-এ bind করা একটি Node process-এ proxy করে। PostgreSQL শুধু localhost-এ শোনে, তাই database কখনো মেশিনের বাইরে থেকে পৌঁছানো যায় না। API একটি নিবেদিত user হিসেবে একটি শক্ত করা systemd unit-এর অধীনে চলে (`NoNewPrivileges`, `ProtectSystem=strict`, `PrivateTmp`, একটি system-call filter, কোনো capability নেই) এবং ব্যর্থ হলে restart হয়। production-এ `http://` origin, ছোট session secret, database URL না থাকা, অনিরাপদ cookie বা non-loopback bind থাকলে server চালু হতে অস্বীকার করে।",
        {
          "steps": [
            "ব্রাউজার https://print.rukon.dev/ request করে",
            "nginx বর্তমান release থেকে static PWA পরিবেশন করে",
            "/api/-এর request 127.0.0.1:8787-এ Node-এর কাছে proxy করা হয়",
            "Node 127.0.0.1:5432-এ PostgreSQL পড়ে ও লেখে",
          ],
          "caption": "একটি host, একটি origin। database কখনো উন্মুক্ত হয় না।",
        },
        "deploy pull, migrate, build করে API restart করে, তারপর একটি `current` symlink-কে নতুন release directory-তে atomic-ভাবে বদলে static সাইট পাল্টে দেয়, সাম্প্রতিকতম পাঁচটি release রেখে। একটি রাতের backup একটি custom-format `pg_dump` নেয়, সঙ্গে host পুনর্নির্মাণের জন্য প্রয়োজনীয় কনফিগারেশন, 30 দিন সংরক্ষণসহ। একটি restore script আছে, একটি verify mode-সহ যা একটি অস্থায়ী database-এ restore করে row গোনে, কিন্তু এই deployment-এ এখনো কোনো restore চালানো হয়নি, এবং একটি না চালানো পর্যন্ত আমি backup-গুলোকে প্রমাণিত বলব না।",
        "এতে যা পাওয়া যায় তা হলো নিয়ন্ত্রণ: একটি দীর্ঘস্থায়ী process, তার পাশেই একটি database, nginx-এ header ও rate limit, এবং প্রতি invocation-এ কোনো বিল নেই। এর খরচ হলো ওপরের সবকিছু রক্ষণাবেক্ষণের দায়িত্ব আমার: OS update, certificate, disk space, এবং backup নিজেও।",
      ],
    },
    {
      "heading": "যেভাবেই হোক, একটি origin",
      "body": [
        "Ubuntu ও Vercel deployment শেষ পর্যন্ত একটি বিষয়ে একমত হয়েছে: frontend ও API একই origin-এ সাড়া দেয়। Vercel-এ ResearchForge তা করে rewrite দিয়ে; Ubuntu-তে Print Engine তা করে একটি nginx location দিয়ে। দুটিতেই লাভ একই। frontend একটি relative path দিয়ে API কল করে, যা custom domain, platform subdomain ও প্রতিটি preview URL-এ অপরিবর্তিতভাবে কাজ করে। অ্যাপের নিজস্ব call-এর জন্য কনফিগার করার মতো কোনো CORS preflight নেই। আর একটি session cookie `SameSite=Strict` থাকতে পারে, কারণ এটি কখনো cross-site পাঠানো হয় না। এর বদলে frontend-কে একটি absolute API origin-এর দিকে নির্দেশ করলে অন্য প্রতিটি host একটি cross-origin caller হয়ে যেত, এবং CSP-এর `connect-src` ও server-এর অনুমোদিত origin-এ পরিবর্তন লাগত।",
      ],
    },
    {
      "heading": "Hybrid: যখন platform workload চালাতে পারে না",
      "body": [
        "RPOMS AI-এর দরকার ছিল কয়েক গিগাবাইটের একটি vision মডেল, যা Vercel চালাতে পারে না। নথিভুক্ত setup পেইড GPU host পুরোপুরি এড়িয়ে যায় (এর গাইডে লেখা \"Nothing here costs money\"): web অ্যাপ Vercel-এ থাকে এবং একটি token-সুরক্ষিত gateway ও একটি HTTPS tunnel দিয়ে আমার নিয়ন্ত্রণে থাকা একটি মেশিনে Ollama-র মাধ্যমে একটি বিনামূল্যের, open-source মডেল কল করে। গুরুত্বপূর্ণ নকশাগত বৈশিষ্ট্য হলো ব্যর্থতা: ওই মেশিন বা tunnel বন্ধ থাকলে সাইট চলতে থাকে, ছবিগুলো তবুও মান-যাচাই হয়ে save হয়, আর উত্তর হয় \"মানুষের যাচাই দরকার\"। production-এ কোনো মডেল সক্রিয় নেই, তাই এই পথটি তৈরি ও নথিভুক্ত, দৈনিক ব্যবহারে নয়। gateway-টির বর্ণনা আছে [একটি Token Gateway দিয়ে Vercel-এর কাছে Local Ollama উন্মুক্ত করা](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway) লেখায়।",
      ],
    },
    {
      "heading": "pattern-টি, একটি মোটামুটি নিয়ম হিসেবে",
      "body": [
        {
          "items": [
            "Static output বা managed database-সহ request/response API: Vercel-এর মতো একটি platform, আর বাঁচানো সময় অ্যাপে খরচ করুন।",
            "যে process চালু থাকতেই হবে, যে database আপনি তার পাশে চান, বা যে network নিয়ম আপনি নিজের হাতে রাখতে চান: আপনার পরিচালিত একটি ছোট server, অপারেশনের কাজ script হিসেবে লিখে রাখা।",
            "যে workload platform একেবারেই চালাতে পারে না: web স্তর platform-এ রাখুন, আর ভারী অংশটি একটি সরু, authenticated ইন্টারফেসের পেছনে রাখুন যা সাইট বন্ধ না করেই বন্ধ করা যায়।",
            "host যা-ই হোক, না করার কারণ না থাকলে frontend ও API একটি origin থেকে পরিবেশন করুন।",
          ],
        },
        "nginx ও systemd-এর বিস্তারিতসহ নিজের হোস্ট করা deployment-টি [RPOMS Print Engine কেস স্টাডি](/work/rpoms-print-engine/case-study)-র অংশ।",
      ],
    },
  ],
};
