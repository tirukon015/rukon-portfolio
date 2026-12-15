// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "RPOMS AI: vision মডেলে router-এর বাহ্যিক পরিদর্শন",
  "fullName": "RPOMS AI: router-এর বাহ্যিক পরিদর্শন, যেখানে AI পর্যবেক্ষণ করে আর নিয়ম সিদ্ধান্ত নেয়",
  "tagline": "ছবিভিত্তিক একটি পরিদর্শন, যেখানে একটি vision মডেল ক্ষতির বর্ণনা দেয় আর একটি deterministic rule engine সিদ্ধান্ত নেয়।",
  "summary": "Refurbish করা router-এর জন্য AI-সহায়িত একটি visual পরিদর্শন সিস্টেম, যা RPOMS-এর মতো একই National Device Circularity Programme-এর জন্য তৈরি কিন্তু এর থেকে সম্পূর্ণ আলাদা রাখা। Router-এর casing-এর একটি ছবি একটি quality gate পার হয়, একটি self-hosted vision মডেল (Ollama-তে Qwen2.5-VL 7B) কেবল যা দেখে তা-ই জানায়, এবং একটি versioned, deterministic rule engine প্রোগ্রামের লিখিত বাহ্যিক মানদণ্ড প্রয়োগ করে Acceptable, Not acceptable বা Unclear উত্তর দেয়। একটি qualification gate এমন কোনো verdict দিতে দেয় না যা মডেলটি reference set-এ প্রমাণ করেনি। Supabase-এ Next.js 16 ও PostgreSQL, 247টি automated test। Public checker deploy করা আছে; production-এ এখনো কোনো মডেল সক্রিয় নয়, এবং আসল line-এর ছবিতে এটি ব্যবহার হয়নি।",
  "hrOverview": {
    "valueProposition": "ক্লায়েন্টের ছবিভিত্তিক বাহ্যিক মানদণ্ডকে একটি traceable পরিদর্শন-সিদ্ধান্তে রূপ দেয়, যেখানে AI পর্যবেক্ষণ করে কিন্তু কখনো সিদ্ধান্ত নেয় না।",
    "role": "একক ডেভেলপার",
    "roleScope": "Architecture, vision pipeline, rule engine, মূল্যায়ন, self-hosted inference ও deployment",
    "context": "Enterprise Device Circularity Programme (Cyberjaya, মালয়েশিয়া)",
    "highlights": [
      "Vision মডেলের output-এ কোনো verdict field নেই: এটি ধরন, সংখ্যা, বিস্তার ও দৃশ্যমানতা জানায়, আর একটি pure, versioned rule engine সিদ্ধান্ত নেয়",
      "Qualification gate: মডেল কেবল সেই verdict-গুলোই দিতে পারে যা এটি তেরোটি reference ছবিতে প্রমাণ করেছে, বাকি সবকিছু Unclear",
      "কোনো মডেল call করার আগেই quality gate ঝাপসা, অন্ধকার, অতিরিক্ত উজ্জ্বল, glare-ভরা বা frame-এর বাইরে থাকা ছবি প্রত্যাখ্যান করে",
      "বিনামূল্যের self-hosted inference: token-যাচাইকারী gateway ও একটি tunnel-এর পেছনে Ollama, যেখানে Vercel deployment থেকে পৌঁছানো হয়",
      "সৎভাবে মূল্যায়িত: gate-এর অধীনে reference-গুলোতে 2টি সঠিক ও 0টি ভুল verdict, বাকি 11টি Unclear",
      "Vitest ও in-process PostgreSQL (PGlite) দিয়ে 247টি automated test",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Ollama",
      "Qwen2.5-VL",
      "Zod",
      "Vitest",
    ],
  },
  "role": "একক ডেভেলপার",
  "roleScope": "Architecture, vision pipeline, rule engine, মূল্যায়ন, self-hosted inference ও deployment",
  "period": "September 2026 (deploy করা; মডেল এখনো সক্রিয় নয়)",
  "affiliation": "Enterprise Systems ও Refurbishment Programme",
  "facts": [
    {
      "label": "automated test",
      "value": "247",
    },
    {
      "label": "gate-এর অধীনে ভুল verdict, 13টি reference-এ",
      "value": "0",
    },
  ],
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "PostgreSQL ও Supabase",
    "Ollama",
    "Qwen2.5-VL 7B",
    "Zod",
    "Vitest + PGlite",
  ],
  "techGroups": [
    {
      "label": "অ্যাপ্লিকেশন",
      "items": [
        "Next.js 16 (App Router-সহ)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Zod",
      ],
    },
    {
      "label": "ডেটা",
      "items": [
        "PostgreSQL (Supabase-এ)",
        "postgres.js",
        "Local কাজ ও test-এর জন্য PGlite",
        "Row Level Security",
        "অপরিবর্তনীয় reference টেবিল",
      ],
    },
    {
      "label": "Vision ও সিদ্ধান্ত",
      "items": [
        "Qwen2.5-VL 7B (Apache-2.0 লাইসেন্স)",
        "Ollama",
        "কেবল পর্যবেক্ষণের output contract",
        "নির্ধারণমূলক (deterministic) rule engine",
        "Qualification gate",
        "ছবির quality gate",
      ],
    },
    {
      "label": "Inference hosting",
      "items": [
        "Self-hosted GPU/iGPU (Vulkan দিয়ে)",
        "Token-যাচাইকারী inference gateway",
        "Cloudflare tunnel",
        "Vercel",
      ],
    },
    {
      "label": "নিরাপত্তা ও মান",
      "items": [
        "scrypt ও Google OAuth দিয়ে admin sign-in",
        "HMAC-signed session",
        "Rate limiting",
        "Vitest",
        "GitHub",
      ],
    },
  ],
  "highlights": [
    "মডেলকে জিজ্ঞেস করা হয় এটি কী দেখছে, কখনোই router পাস করবে কি না তা নয়: এর output schema-তে verdict-এর কোনো field নেই",
    "মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানির মানদণ্ড একটি pure rule engine প্রয়োগ করে, যার version প্রতিটি সিদ্ধান্তের সঙ্গে রেকর্ড হয়, তাই যেকোনো verdict-কে এর পেছনের নিয়ম ও পর্যবেক্ষণ পর্যন্ত trace করা যায়",
    "কোনো সংখ্যাগত threshold বানানো হয়নি: লিখিত মানদণ্ড যেখানে অস্পষ্ট, সেখানে উত্তর ডিজাইন অনুযায়ীই Unclear",
    "একটি qualification gate মডেল যা প্রমাণ করেছে তাকে মডেল যা বলতে পারবে তাতে রূপ দেয়, এবং এটি সরিয়ে দিলে ছয়টি ক্ষতিগ্রস্ত router পাস হয়ে যেত",
    "ছবিগুলো browser-এ ছোট করে আবার encode করা হয়, যা location ডেটা মুছে দেয়, এবং কেবল একজন administrator-কেই দেখানো হয়",
    "Inference-এ কোনো খরচ নেই: local hardware-এ একটি open-weight মডেল, যেখানে token যাচাই করা একটি gateway-এর মাধ্যমে পৌঁছানো হয়",
  ],
  "workflow": [
    "Router-এর একটি পাশের ছবি তুলুন",
    "Quality gate",
    "Vision মডেল পর্যবেক্ষণ করে",
    "মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানির নিয়ম সিদ্ধান্ত নেয়",
    "Qualification gate",
    "Acceptable, Not acceptable বা Unclear",
  ],
  "sections": [
    {
      "heading": "সংক্ষিপ্ত বিবরণ",
      "body": [
        "RPOMS AI একটি ছবি থেকে refurbish করা router-এর বাহ্যিক অবস্থা যাচাই করে। কেউ casing-এর একটি পাশের ছবি তোলেন, আর সিস্টেম প্রোগ্রামের লিখিত গ্রহণযোগ্যতার মানদণ্ড অনুযায়ী একটি ছোট ব্যাখ্যাসহ ACCEPTABLE, NOT ACCEPTABLE বা UNCLEAR উত্তর দেয়। Public পৃষ্ঠা থেকে link না করা একটি admin অংশে আছে পরিদর্শন ও review, reference set, মডেলের configuration ও lifecycle, settings এবং একটি audit log।",
        "এটি RPOMS ecosystem-এর অংশ, কিন্তু RPOMS-এর সঙ্গে কিছুই ভাগ করে না: নিজস্ব repository, নিজস্ব database ও নিজস্ব deployment। সিদ্ধান্ত pipeline-এর ডিজাইন থেকে শুরু করে মূল্যায়ন ও inference setup পর্যন্ত আমি একাই এটি তৈরি করেছি।",
      ],
    },
    {
      "heading": "সমস্যা",
      "body": [
        "প্রোগ্রামের বাহ্যিক গ্রহণযোগ্যতার মানদণ্ড আছে কেবল একটি spreadsheet-এ তেরোটি annotate করা উদাহরণ-ছবি হিসেবে, প্রতিটির সঙ্গে একটি নোট ও একটি হ্যাঁ বা না। নোটগুলোতে লম্বা, একাধিক, ন্যূনতম ও ছোট-এর মতো শব্দ আছে, কিন্তু পেছনে কোনো সংখ্যা নেই।",
        "এগুলো একটি vision মডেলকে দিয়ে router পাস করবে কি না জিজ্ঞেস করলে আত্মবিশ্বাসী verdict পাওয়া যেত, কিন্তু তার পেছনে trace করার মতো কিছু থাকত না। লক্ষ্য ছিল এমন একটি সিদ্ধান্ত যা ব্যাখ্যা, পুনরুৎপাদন ও audit করা যায়, এবং যা অনুমান না করে Unclear বলে।",
      ],
    },
    {
      "heading": "সিদ্ধান্ত কীভাবে নেওয়া হয়",
      "body": [
        "Public check ও মূল্যায়নের run একটিই pipeline function ভাগ করে। প্রথমে একটি quality gate, যেখানে কোনো মডেল জড়িত নয়, এমন ছবি প্রত্যাখ্যান করে যা খুব ছোট, ঝাপসা, অন্ধকার, অতিরিক্ত উজ্জ্বল, glare-ভরা, অথবা যেখানে কোনো router বা কোনো সমতল পৃষ্ঠ দেখা যায় না। তারপর vision মডেল কেবল পর্যবেক্ষণ জানায়: দাগের ধরন, কয়টি, কত বড় ও কতটা দৃশ্যমান। এর output contract-এ কোনো verdict field নেই।",
        "একটি deterministic rule engine ওই পর্যবেক্ষণগুলোর ওপর মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানির category-গুলো প্রয়োগ করে, এবং প্রতিটি সিদ্ধান্ত রেকর্ড করে কোন rule version-এর অধীনে এটি নেওয়া হয়েছে। শেষে একটি qualification gate verdict-টিকে সক্রিয় মডেল reference set-এ যা প্রমাণ করেছে তার সঙ্গে তুলনা করে: মডেল কেবল তখনই accept করতে পারে যদি সেখানে এর কোনো ভুল accept না থাকে এবং অন্তত দুটি সঠিক accept থাকে। যা এটি অর্জন করেনি তা UNCLEAR হয়ে যায়, যা public ব্যবহারকারী হাতে যাচাই করার অনুরোধ হিসেবে দেখেন।",
        "তেরোটি reference hash দিয়ে নির্দিষ্ট করা এবং database trigger দিয়ে সুরক্ষিত, যা update ও delete প্রত্যাখ্যান করে। মূল ছবিগুলোতে আঁকা annotation থাকায় মূল্যায়নের জন্য annotation-মুক্ত copy তৈরি করা হয়েছে, সেগুলোও hash দিয়ে নির্দিষ্ট।",
      ],
    },
    {
      "heading": "নিজস্ব hardware-এ inference",
      "body": [
        "অ্যাপ্লিকেশন Vercel-এ চলে; মডেল চলে না। Inference চলে local hardware-এ Ollama-র মাধ্যমে, token যাচাই করা একটি ছোট gateway-এর পেছনে, যেখানে একটি Cloudflare tunnel দিয়ে পৌঁছানো হয়। মডেলটি Qwen2.5-VL 7B, open-weight ও Apache-2.0 licensed, তাই পরিদর্শনে নিজে কোনো খরচ নেই।",
        "টাকার জায়গায় খরচ হয়েছে সময়। CPU-তে একটি নতুন ছবিতে 119 সেকেন্ড লাগত। Vulkan দিয়ে integrated GPU চালু করায় median 41 সেকেন্ডে নেমে আসে (38 থেকে 82), আর মডেল যে ছবি দেখে তা 896 pixel-এ সীমিত করায়, যে মাপে এটি মূল্যায়িত হয়েছিল, পূর্ণ আকারের একটি phone ছবিও 60 সেকেন্ডের function সীমার মধ্যে থাকে।",
      ],
    },
    {
      "heading": "মূল্যায়ন",
      "body": [
        "Annotation সরানো তেরোটি reference-এ মডেলের কাঁচা পর্যবেক্ষণ নিয়মের মধ্য দিয়ে চালালে পাওয়া যায় 3টি সঠিক, 6টি ভুল accept, 1টি ভুল reject এবং 3টি unclear। কোনো unit accept করার জন্য এটি যথেষ্ট ভালো নয়, এবং সিস্টেম তা লুকিয়ে না রেখে জানিয়ে দেয়।",
        "Qualification gate-এর অধীনে সর্বশেষ run (22 September 2026) দেয় 2টি সঠিক প্রত্যাখ্যান, 0টি ভুল verdict এবং 11টি Unclear। Gate সরিয়ে দিলে একটি সঠিক গ্রহণের বিনিময়ে ছয়টি ক্ষতিগ্রস্ত router পাস হয়ে যেত। চারটি মান-কমানো নিয়ন্ত্রণ-ছবি (glare, ঝাপসা, খুব অন্ধকার frame ও একটি ফাঁকা frame) সবগুলোই মডেলে পৌঁছানোর আগে quality gate-এ আটকে গেছে।",
      ],
      "note": "তেরোটি reference একটি ন্যূনতম ভিত্তি, পরিসংখ্যানগত প্রমাণ নয়, তাই কোনো accuracy সংখ্যা দাবি করা হয়নি। Reference ছবিগুলো ক্লায়েন্টের উপাদান এবং এখানে দেখানো হয়নি।",
    },
    {
      "heading": "নিরাপত্তা ও ডেটা",
      "body": [
        "Public check-এর জন্য কোনো account লাগে না। এটি কেবল JPEG বা PNG গ্রহণ করে, magic bytes দিয়ে যাচাই করা, সর্বোচ্চ 4 MB, একই origin থেকে, এবং address-এর HMAC দিয়ে নির্ধারিত burst ও ঘণ্টাভিত্তিক rate limit-সহ। Upload-এর আগে browser প্রতিটি ছবি ছোট করে আবার encode করে, যা EXIF ও location ডেটা মুছে দেয়।",
        "ছবিগুলো PostgreSQL-এ সংরক্ষিত হয় এবং কেবল admin-সুরক্ষিত একটি route দিয়ে দেখানো হয়। Admin-রা scrypt-hashed password বা allow-list-এ থাকা Google দিয়ে sign in করেন; session হলো HMAC-signed, HttpOnly cookie যা বারো ঘণ্টা পর মেয়াদোত্তীর্ণ হয়, প্রতিটি request-এ role আবার পড়া হয়, এবং অননুমোদিত request 404 পায়। প্রতিটি টেবিলে Row Level Security চালু।",
      ],
    },
    {
      "heading": "Testing",
      "body": [
        "16টি ফাইল জুড়ে Vitest দিয়ে 247টি automated test, PGlite ব্যবহার করে, অর্থাৎ WebAssembly-তে compile করা PostgreSQL, তাই database server ছাড়াই schema, trigger ও query test করা হয়। আরও দুটি test একটি live মডেল call করে এবং কোনো মডেল endpoint configure করা না থাকলে নিজে থেকেই skip হয়।",
      ],
    },
  ],
  "status": [
    {
      "label": "Public checker ও admin অংশ",
      "detail": "Supabase-এ PostgreSQL-সহ Vercel-এ deploy করা।",
    },
    {
      "label": "Quality gate, rule engine ও qualification gate",
      "detail": "Deploy করা code-এ আছে এবং test suite দিয়ে কভার করা।",
    },
    {
      "label": "Gateway-এর মাধ্যমে self-hosted inference",
      "detail": "20 ও 22 September 2026 তারিখে local hardware-এ শুরু থেকে শেষ পর্যন্ত যাচাই করা। কেবল inference মেশিন ও tunnel চালু থাকলেই পাওয়া যায়।",
    },
    {
      "label": "Production-এ সক্রিয় মডেল",
      "detail": "Production database-এ এখনো কোনো মডেল সক্রিয় করা হয়নি, তাই production-এ check করলে বর্তমানে উত্তর আসে যে AI check পাওয়া যাচ্ছে না।",
    },
    {
      "label": "Refurbishment line-এ ব্যবহার",
      "detail": "আসল line-এর ছবিতে এখনো ব্যবহার হয়নি; যাচাই করা verdict-সহ কোনো আসল পরিদর্শন-ছবি মূল্যায়ন করা হয়নি।",
    },
    {
      "label": "Training ও স্থায়ী inference host",
      "detail": "Dataset versioning ও মডেল lifecycle-এর কাঠামো তৈরি; training ইচ্ছাকৃতভাবে সংযুক্ত করা হয়নি, এবং একটি নির্দিষ্ট server-এ স্থানান্তর শুরু হয়নি।",
    },
  ],
  "limitations": [
    "এই কাজে মডেলটি দুর্বল: reference-গুলোতে এটি কখনো কোনো dent বা tape-এর অবশিষ্টাংশ জানায়নি।",
    "Inference কেবল local মেশিন ও tunnel চালু থাকলেই পাওয়া যায়, এবং একবারে একটি বিশ্লেষণ handle করে।",
    "তেরোটি কম-resolution reference একটি ন্যূনতম ভিত্তি, পরিসংখ্যানগত প্রমাণ নয়; কোনো accuracy সংখ্যা দাবি করা হয়নি।",
    "মডেল ছবি দেখে লম্বা দিকে 896 pixel-এ, যা ছোট দাগ লুকিয়ে ফেলতে পারে।",
    "Repository-টি private। অনুরোধে access দেওয়া যেতে পারে।",
  ],
  "roadmap": [
    "Production-এ একটি মডেল সক্রিয় করা এবং inference একটি নির্দিষ্ট, সবসময় চালু server-এ সরানো।",
    "মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানির প্রশিক্ষিত একজন reviewer-এর verdict-সহ workshop-এর আসল ছবি সংগ্রহ করা, এবং সেগুলোর ওপর আবার মূল্যায়ন করা।",
    "প্রতিটি verdict-এর জন্য যথেষ্ট যাচাই করা উদাহরণ থাকলেই কেবল train বা fine-tune করা।",
  ],
  "confidentialNotice": "RPOMS AI একটি ক্লায়েন্ট প্রোগ্রামের জন্য মালিকানাধীন কাজ। যে মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানির reference ছবিগুলোর ওপর এটি মূল্যায়িত, সেগুলো ক্লায়েন্টের উপাদান এবং এই পৃষ্ঠায় দেখানো হয়নি।",
  "links": [
    {
      "label": "GitHub প্রোফাইল (RPOMS AI repository private)",
    },
    {
      "label": "লেখাটি পড়ুন",
    },
  ],
};
