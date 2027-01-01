// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Neks Cloud: Self-Hosted ব্যক্তিগত ক্লাউড ড্রাইভ",
  "seoDescription": "একটি কার্যকর self-hosted ক্লাউড ড্রাইভ: 20 GB পর্যন্ত resumable আপলোড, নিজে তৈরি authentication, সুরক্ষিত Docker deployment ও restore-পরীক্ষিত backup।",
  "fullName": "Neks Cloud: Self-Hosted ব্যক্তিগত ক্লাউড ড্রাইভ",
  "tagline": "20 GB পর্যন্ত resumable আপলোড ও ব্রাউজারে ভিডিও প্লেব্যাকসহ একটি self-hosted ক্লাউড ড্রাইভ, যা আমার নিজের সার্ভারে চলে।",
  "summary": "একটি ব্যক্তিগত ক্লাউড ড্রাইভ, যা অন্য কারও সার্ভারে নয়, আমার নিজের হোম সার্ভারে চলে: ফোল্ডার, resumable chunked আপলোড, trash, preview, সার্চ, প্রতি ব্যবহারকারীর কোটা এবং একটি admin অংশ, সঙ্গে ভিডিও প্লেব্যাক যা প্রয়োজনমতো remux বা transcode করে। এটি PostgreSQL 17-এর ওপর একটি Next.js 16 অ্যাপ্লিকেশন, নিজস্ব authentication সহ এবং কোনো third-party স্টোরেজ সেবা ছাড়া, Docker Compose দিয়ে deploy করা এবং বাইরে থেকে একটি Cloudflare Tunnel-এর মাধ্যমে পৌঁছানো যায়। 1 ডিসেম্বর 2026-এর প্রজেক্ট রেকর্ডে আসল PostgreSQL-এর বিপরীতে 127টির মধ্যে 127টি টেস্ট pass দেখায়। এটি একটি AI coding agent দিয়ে তৈরি এবং বর্তমানে এর ব্যবহারকারী একজন: আমি।",
  "hrOverview": {
    "valueProposition": "একটি কার্যকর self-hosted ক্লাউড ড্রাইভ: 20 GB পর্যন্ত resumable আপলোড, নিজে তৈরি authentication, সুরক্ষিত Docker deployment, এবং এমন backup যা restore করে যাচাই করা হয়েছে।",
    "role": "একক ডেভেলপার (AI-সহায়তায়)",
    "roleScope": "চাহিদা, সীমাবদ্ধতা, রিভিউ ও পরিচালনা: Next.js 16 অ্যাপ্লিকেশন, PostgreSQL schema, স্টোরেজ স্তর, authentication, Docker deployment, tunnel ও backup। একটি AI coding agent দিয়ে তৈরি।",
    "context": "স্বাধীন প্রজেক্ট, আমার নিজের সার্ভারে self-hosted।",
    "highlights": [
      "Resumable chunked আপলোড, যা কখনও কোনো ফাইল মেমরিতে buffer করে না; সার্ভার-নিয়ন্ত্রিত offset ও compare-and-set আপডেটের কারণে retry বা একযোগে আসা request কোনো ফাইল নষ্ট করতে পারে না",
      "কোনো auth লাইব্রেরি ছাড়া authentication: Argon2id পাসওয়ার্ড, server-side session, CSRF সুরক্ষা, এবং PKCE সহ Google sign-in, সঙ্গে এমন একটি linking নিয়ম যা আগে থেকে দখল করা (pre-hijacked) অ্যাকাউন্ট প্রতিরোধ করে",
      "সুরক্ষিত deployment: non-root, read-only container, সব capability বাদ দেওয়া, এবং ডেটাবেস একটি internal network-এ, কোনো published port ছাড়া",
      "প্রয়োজনমতো ভিডিও: ব্রাউজার অনুযায়ী direct play, remux বা transcode বেছে নেওয়া হয়, প্রথম সেকেন্ড থেকেই seek করা যায়",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL 17",
      "Drizzle ORM",
      "Docker Compose",
      "FFmpeg",
    ],
  },
  "role": "একক ডেভেলপার (AI-সহায়তায়)",
  "period": "2026",
  "affiliation": "স্বাধীন প্রজেক্ট",
  "facts": [
    {
      "label": "ডিফল্ট ফাইল সাইজ সীমা, 8 MB-এর resumable chunk-এ আপলোড",
      "value": "20 GB",
    },
    {
      "label": "আসল PostgreSQL-এর বিপরীতে pass করা টেস্ট (প্রজেক্ট রেকর্ড, 1 ডিসেম্বর 2026)",
      "value": "127",
    },
    {
      "label": "internal Docker network-এর বাইরে published ডেটাবেস port",
      "value": "0",
    },
  ],
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "PostgreSQL 17",
    "Drizzle ORM",
    "Docker",
    "FFmpeg",
  ],
  "techGroups": [
    {
      "label": "অ্যাপ্লিকেশন",
      "items": [
        "Next.js 16 App Router (standalone output সহ)",
        "React 19",
        "TypeScript (strict)",
        "Tailwind CSS 4",
        "Radix UI",
        "TanStack Query",
        "Zod",
      ],
    },
    {
      "label": "ডেটা ও স্টোরেজ",
      "items": [
        "PostgreSQL 17",
        "SQL migration সহ Drizzle ORM",
        "Trigram সার্চ index",
        "provider interface-এর পেছনে লোকাল-ডিস্ক স্টোরেজ",
      ],
    },
    {
      "label": "Authentication",
      "items": [
        "Argon2id পাসওয়ার্ড hashing",
        "Server-side session",
        "CSRF সুরক্ষা ও rate limiting",
        "PKCE সহ Google OpenID Connect",
        "SMTP যাচাই ও পাসওয়ার্ড রিসেট",
      ],
    },
    {
      "label": "মিডিয়া",
      "items": [
        "FFprobe ও FFmpeg",
        "hls.js সহ HLS",
        "VAAPI ও Quick Sync হার্ডওয়্যার encoding, একটি পরীক্ষামূলক encode দিয়ে যাচাইকৃত",
      ],
    },
    {
      "label": "Deployment ও পরিচালনা",
      "items": [
        "Docker Compose",
        "Cloudflare Tunnel",
        "Backup ও restore স্ক্রিপ্ট",
        "আসল PostgreSQL-এর বিপরীতে Vitest",
      ],
    },
  ],
  "highlights": [
    "20 GB পর্যন্ত ফাইল 8 MB chunk-এ এমন একটি tunnel দিয়ে আপলোড হয় যা 100 MB-এর বেশি request body প্রত্যাখ্যান করে, এবং যেখানে থেমেছিল সেখান থেকে আবার শুরু হয়",
    "কোটা যাচাই ও একই নামের সমাধান একটি row lock দিয়ে প্রতি ব্যবহারকারীর জন্য ক্রমানুসারে চলে, ফলে একসঙ্গে দুটি আপলোড একই কোটার ফাঁক গলে ঢুকতে পারে না",
    "ফাইলগুলো opaque key-এর অধীনে সংরক্ষিত হয়, প্রথমে একটি staging এলাকায় লেখা হয়, flush করা হয়, তারপর rename করে জায়গামতো বসানো হয়; ফলে rename ও move কখনও ডিস্কে হাত দেয় না এবং কোনো পাঠক কখনও অর্ধেক ফাইল দেখে না",
    "একটি backup, ইচ্ছাকৃত মুছে ফেলা ও restore মহড়ায় ফাইলটি byte-এর হিসাবে হুবহু ফেরত এসেছে বলে লিপিবদ্ধ আছে",
  ],
  "workflow": [
    "খালি সার্ভারে তৈরি প্রথম অ্যাকাউন্টটি administrator হয়; এরপর administrator-এর নির্ধারণ অনুযায়ী রেজিস্ট্রেশন খোলা থাকে বা অনুমোদন সাপেক্ষে হয়",
    "ব্যবহারকারী drag and drop করে ফাইল আপলোড করেন; প্রতিটি ফাইল chunk-এ পাঠানো হয় এবং বাতিল, retry বা resume করা যায়",
    "শেষ হলে সার্ভার ফাইলের checksum করে, কনটেন্ট থেকে এর ধরন শনাক্ত করে এবং ফোল্ডারে যোগ করে",
    "ব্রাউজারেই ফাইলের preview দেখা যায়: ছবি, PDF, অডিও, টেক্সট, Markdown, CSV, JSON ও ভিডিও",
    "মুছে ফেলা আইটেম trash-এ যায় এবং restore বা স্থায়ীভাবে মুছে ফেলা যায়",
    "একজন administrator অ্যাকাউন্ট, কোটা, স্টোরেজ এবং administrator-এর কাজের একটি audit log পরিচালনা করেন",
  ],
  "sections": [
    {
      "heading": "কেন একটি ক্লাউড ড্রাইভ বানানো",
      "body": [
        "আমি চেয়েছিলাম আমার ফাইলগুলো আমার নিজের হার্ডওয়্যারে থাকুক, যেকোনো জায়গা থেকে পৌঁছানো যাক, কোনো সাবস্ক্রিপশন ছাড়া এবং অন্য কারও বেঁধে দেওয়া স্টোরেজ সীমা ছাড়া। আমি এমন একটি প্রজেক্টও চেয়েছিলাম যেখানে সফটওয়্যার চালানোর আকর্ষণহীন অংশগুলো ঠিকঠাক করার দায় আমার: authentication, স্টোরেজ, deployment, backup ও restore।",
        "Neks Cloud তারই ফল। আজ এটি একটি হোম সার্ভারে চলে। স্টোরেজ একটি ছোট provider interface-এর পেছনে রাখা, যাতে পরে এটি একটি নির্দিষ্ট স্টোরেজ মেশিন বা S3-সামঞ্জস্যপূর্ণ সেবায় সরানো যায়; এখন শুধু লোকাল-ডিস্ক provider আছে।",
      ],
    },
    {
      "heading": "খারাপ সংযোগেও টিকে থাকা আপলোড",
      "body": [
        "সার্ভারে পৌঁছানো হয় একটি Cloudflare Tunnel দিয়ে, যা 100 MB-এর বেশি যেকোনো request body প্রত্যাখ্যান করে, তাই বড় ফাইলকে টুকরো টুকরো করে আসতে হয়। আপলোড 8 MB chunk-এ ভাগ হয়ে সরাসরি ডিস্কে stream হয়। সার্ভার প্রতিটি আপলোডের জন্য একটি সংখ্যা রাখে, যত byte নিরাপদে পৌঁছেছে, এবং ঠিক সেই offset-এই কেবল একটি chunk গ্রহণ করে। ফলে হারিয়ে যাওয়া response, retry বা ডুপ্লিকেট request একই byte দুবার লিখতে পারে না।",
        "শেষ chunk পৌঁছালে সার্ভার একটি SHA-256 checksum হিসাব করে, ফাইলের নামের ওপর ভরসা না করে প্রথম কয়েকটি byte থেকে ফাইলের ধরন শনাক্ত করে, এবং যে transaction আপলোড session সরায় সেই একই transaction-এ ফাইলের রেকর্ড তৈরি করে। সেই transaction ব্যর্থ হলে সংরক্ষিত object মুছে ফেলা হয়, যাতে কিছুই পরিত্যক্ত না থাকে। পূর্ণ ডিজাইনটি লেখা আছে [offset যাচাইসহ resumable আপলোড](/blog/resumable-chunked-uploads-offset-check-compare-and-set) নিবন্ধে।",
      ],
    },
    {
      "heading": "লাইব্রেরি ছাড়া authentication",
      "body": [
        "পাসওয়ার্ড Argon2id দিয়ে hash করা হয় এবং session সার্ভারে সংরক্ষিত থাকে, তাই sign out করলে বা কোনো অ্যাকাউন্ট নিষ্ক্রিয় করলে তা সঙ্গে সঙ্গে কার্যকর হয়। Session cookie HttpOnly, Secure ও SameSite, এবং state পরিবর্তনকারী request-এ CSRF যাচাই থাকে। প্রতিটি request-এ ডেটাবেস থেকে administrator-এর ভূমিকা পড়া হয়।",
        "Google sign-in PKCE, একটি signed state মান এবং একটি nonce সহ OpenID Connect code flow ব্যবহার করে। বিদ্যমান কোনো লোকাল অ্যাকাউন্ট স্বয়ংক্রিয়ভাবে একটি Google পরিচয়ের সঙ্গে যুক্ত হয় কেবল তখনই, যখন লোকাল ইমেইলটি যাচাইকৃত এবং ওই ঠিকানার জন্য Google কর্তৃত্বশীল (একটি Gmail ঠিকানা, বা মিলে যাওয়া একটি Workspace ডোমেইন)। অন্যথায় ব্যবহারকারী পাসওয়ার্ড দিয়ে sign in করে settings থেকে Google যুক্ত করেন। নিয়মটি আছে যাতে কেউ নিজের নয় এমন একটি ঠিকানা দিয়ে রেজিস্টার করে সেটির আসল মালিকের Google দিয়ে sign in করার অপেক্ষায় থাকতে না পারে।",
      ],
      "note": "Google sign-in চালু আছে: 3 ডিসেম্বর 2026 অনুযায়ী লাইভ sign-in পেজে এটি দেওয়া আছে। এর স্বয়ংক্রিয় টেস্টগুলো একটি simulated provider-এর বিপরীতে চলে, এবং Google-এর বিপরীতে দেখানোর মতো কোনো লিপিবদ্ধ end-to-end যাচাই আমার কাছে নেই। ইমেইল যাচাই ও পাসওয়ার্ড রিসেট বাস্তবায়িত, কিন্তু সর্বশেষ প্রজেক্ট রেকর্ডের সময় সার্ভারে কনফিগার করা ছিল না।",
      "figures": [
        {
          "alt": "Neks Cloud-এর sign-in পেজ: ওপরে লোগো, তার নিচে একটি কার্ডে ইমেইল ও পাসওয়ার্ডের ঘর, পাসওয়ার্ড ভুলে যাওয়ার লিংক, একটি Sign in বোতাম এবং একটি Continue with Google বোতাম।",
          "caption": "লাইভ sign-in পেজ, 3 ডিসেম্বর 2026-এ নেওয়া। sign-in-এর পেছনের স্ক্রিনগুলোতে আমার নিজের ফাইল আছে, তাই দেখানো হয়নি।",
        },
      ],
    },
    {
      "heading": "ব্রাউজার decode করতে পারে না এমন ভিডিও চালানো",
      "body": [
        "ভিডিও খোলে একটি আলাদা player লাইব্রেরিতে, যা Neks Cloud build করা package হিসেবে ব্যবহার করে। প্রতিটি ফাইলের জন্য সার্ভার ঠিক করে সেটি যেমন আছে তেমন পরিবেশন করবে, শুধু container বদলাবে, নাকি H.264-এ re-encode করবে, ব্রাউজার কী চালাতে পারে বলে জানায় তার ওপর নির্ভর করে।",
        "একটি transcode শুরু থেকেই seek করা যায়: সার্ভার সঙ্গে সঙ্গে ছয় সেকেন্ডের segment-এর একটি পূর্ণ playlist প্রকাশ করে এবং প্রতিটি segment প্রথমবার চাওয়া হলে encode করে; seek করার পর দর্শকের অবস্থান থেকে encoder আবার শুরু করে। হার্ডওয়্যার encoding ব্যবহার হয় কেবল তখনই, যখন start-up-এর সময় মেশিনে এক সেকেন্ডের একটি পরীক্ষামূলক encode সফল হয়। সেই ডিজাইনের বর্ণনা আছে [seek করা যায় এমন on-demand transcoding](/blog/seekable-on-demand-video-transcoding-fixed-segment-grid) নিবন্ধে।",
      ],
    },
    {
      "heading": "Deployment ও পুনরুদ্ধার",
      "body": [
        "stack-এ দুটি container। অ্যাপ্লিকেশনটি একটি read-only filesystem-এ non-root ব্যবহারকারী হিসেবে চলে, প্রতিটি Linux capability বাদ দিয়ে। PostgreSQL একটি internal Docker network-এ থাকে, host-এ কোনো port published নয়। start-এর সময় একটি advisory lock-এর অধীনে ডেটাবেস migration চলে, এবং একটি health endpoint ডেটাবেস ও স্টোরেজ দুটোর অবস্থাই জানায়।",
        "স্ক্রিপ্টগুলো ডেটাবেস, ফাইল ও কনফিগারেশনের backup নেয় এবং সেগুলো restore করে। প্রজেক্ট রেকর্ডে একটি মহড়ার বর্ণনা আছে, যেখানে একটি ফাইলের backup নেওয়া, স্থায়ীভাবে মুছে ফেলা ও restore করা হয়, এবং সেটি byte-এর হিসাবে হুবহু ফেরত আসে, আর স্টোরেজ সামঞ্জস্য যাচাইয়ে কিছুই অনুপস্থিত পাওয়া যায়নি।",
      ],
    },
    {
      "heading": "কীভাবে তৈরি হয়েছে",
      "body": [
        "Neks Cloud নভেম্বর 2026-এর শেষে কয়েক দিনে তৈরি হয়েছে, যেখানে বেশিরভাগ কোড লিখেছে একটি AI coding agent। আমার অংশ ছিল চাহিদা ও সীমাবদ্ধতা নির্ধারণ, ফলাফল রিভিউ করা, এবং নিজের সার্ভারে এটি ইনস্টল করে চালানো। আমি এখানে এটা বলছি কারণ repository-র ইতিহাসও একই কথা বলে, এবং কারণ এই পেজে বর্ণিত ইঞ্জিনিয়ারিং কোডেই আছে, তা যে-ই টাইপ করুক না কেন।",
      ],
    },
  ],
  "status": [
    {
      "label": "ড্রাইভ: ফোল্ডার, আপলোড, preview, trash, সার্চ",
      "detail": "1 ডিসেম্বর 2026 থেকে একটি Cloudflare Tunnel-এর পেছনে আমার নিজের সার্ভারে চলছে, একটি অ্যাকাউন্ট নিয়ে।",
    },
    {
      "label": "প্রশাসন: ভূমিকা, রেজিস্ট্রেশন মোড, কোটা, audit log",
      "detail": "চলমান অ্যাপ্লিকেশনের অংশ। অ্যাকাউন্ট মাত্র একটি, তাই একাধিক ব্যবহারকারীর আচরণ টেস্টে প্রমাণিত, ব্যবহারে নয়।",
    },
    {
      "label": "remux ও on-demand transcode সহ ভিডিও প্লেব্যাক",
      "detail": "deploy করা image-এ অন্তর্ভুক্ত। player-এর সংস্করণ 0.1.0 এবং Neks Cloud-ই এর একমাত্র ব্যবহারকারী।",
    },
    {
      "label": "Google sign-in",
      "detail": "3 ডিসেম্বর 2026 অনুযায়ী লাইভ sign-in পেজে দেওয়া আছে। স্বয়ংক্রিয় টেস্টে একটি simulated provider ব্যবহৃত হয়; Google-এর বিপরীতে কোনো লিপিবদ্ধ end-to-end যাচাই নেই।",
    },
    {
      "label": "ইমেইল যাচাই ও পাসওয়ার্ড রিসেট",
      "detail": "বাস্তবায়িত এবং ডেভেলপমেন্টের সময় একটি আসল SMTP সার্ভারের বিপরীতে যাচাই করা। 1 ডিসেম্বর 2026-এর প্রজেক্ট রেকর্ড অনুযায়ী লাইভ সার্ভারে কনফিগার করা নেই।",
    },
    {
      "label": "S3-সামঞ্জস্যপূর্ণ বা রিমোট স্টোরেজ provider",
      "detail": "provider interface আছে; শুধু লোকাল ডিস্ক বাস্তবায়িত।",
    },
  ],
  "limitations": [
    "একজন ব্যবহারকারী। এখানকার কিছুই দ্বিতীয় কোনো আসল মানুষ ব্যবহার করে দেখেননি।",
    "কোনো শেয়ারিং বা পাবলিক লিংক নেই, two-factor authentication নেই, ফোল্ডার আপলোড নেই এবং ফোল্ডারকে ZIP হিসেবে ডাউনলোড করার ব্যবস্থা নেই।",
    "Rate limiting ও upload guard মেমরিতে থাকে, তাই কেবল একটি অ্যাপ্লিকেশন instance সমর্থিত।",
    "কোনো CI নেই। Lint, typecheck ও টেস্ট হাতে চালানো হয়; 127টির মধ্যে 127টি সংখ্যাটি প্রজেক্টের নিজস্ব 1 ডিসেম্বর 2026-এর রেকর্ড থেকে, এবং এরপর টেস্ট স্যুট বড় হয়েছে।",
    "Trash-এ কোনো স্বয়ংক্রিয় সংরক্ষণসীমা (retention) নেই, এবং session নির্দিষ্টভাবে 30 দিন থাকে।",
    "repository-টি private।",
  ],
  "roadmap": [
    "লাইভ সার্ভারে Google sign-in ও ইমেইলের একটি end-to-end যাচাই লিপিবদ্ধ করা",
    "শেয়ারিং লিংক",
    "একটি নির্দিষ্ট স্টোরেজ সার্ভারের জন্য স্টোরেজ provider",
  ],
  "links": [
    {
      "label": "নিবন্ধ: resumable আপলোড",
    },
    {
      "label": "নিবন্ধ: seek করা যায় এমন ভিডিও transcoding",
    },
    {
      "label": "Infrastructure Operations Center কেস স্টাডি",
    },
  ],
};
