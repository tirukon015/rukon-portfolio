// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "কে কী upload করেছে তা রেকর্ড না করে content hash দিয়ে LLM বিশ্লেষণ cache করা",
  "description": "ব্যয়বহুল LLM বিশ্লেষণের একটি শেয়ার করা cache, যার key extract করা টেক্সটের hash। key কীভাবে বাছা হয়, কী কখনো cache হয় না, আর cache টেবিলে কেন কোনো user কলাম নেই।",
  "tags": [
    "LLM",
    "Caching",
    "SHA-256",
    "Supabase",
    "Row Level Security",
    "গোপনীয়তা",
    "Python",
  ],
  "seoTitle": "LLM ফলাফলের জন্য content-hash caching",
  "sections": [
    {
      "heading": "সমস্যা: একই উত্তরের জন্য দুবার টাকা দেওয়া",
      "body": [
        "[ResearchForge](/work/researchforge)-এ একটি paper বিশ্লেষণ করতে লাগে তিনটি structured model call, আর একটি পূর্ণ paper-এর জন্য প্রায় দেড় মিনিট। দ্বিতীয় কেউ একই paper upload করলে, বা একই ব্যক্তি অন্য নামে আবার upload করলে, সঠিক আচরণ হলো প্রথম ফলাফলটি পুনর্ব্যবহার করা। এই নিবন্ধটি তাঁদের জন্য যাঁরা একটি LLM pipeline-এর সামনে result cache যোগ করছেন, এবং এটি মূলত দুটি উপায় নিয়ে যেভাবে তা ভুল হতে পারে: কাউকে এমন paper-এর বিশ্লেষণ দেখানো যা তিনি upload করেননি, এবং cache-কে কে কী পড়েছেন তার রেকর্ডে পরিণত করা।",
      ],
    },
    {
      "heading": "কী দুটি upload-কে একই paper বানায়",
      "body": [
        "ফাইলের নাম নয়। একটি paper আসে `attention.pdf`, `Attention Is All You Need.pdf` এবং `1706.03762v7 (1).pdf` হিসেবে, অথচ দুটি অসম্পর্কিত খসড়ার নামই হতে পারে `paper.pdf`। PDF-এর byte-ও নয়: একটি ফাইল আবার সেভ করলে, তার metadata সরালে বা অন্য mirror থেকে download করলে byte বদলে যায়, অথচ paper একই থাকে।",
        "পরিচয়টি হলো ইচ্ছাকৃতভাবে সামান্য normalisation-এর পর extract করা টেক্সটের একটি SHA-256:",
        {
          "caption": "src/services/content_hash.py থেকে।",
        },
        "NFKC ligature, full-width character ও non-breaking space-কে তাদের সাধারণ রূপে নিয়ে আসে, আর একই paper-এর দুটি export সবচেয়ে বেশি এখানেই আলাদা হয়। whitespace গুটিয়ে আনা হয় কারণ extractor প্রায় এলোমেলোভাবে এটি তৈরি করে। আর এটুকুই। এটি ছোট হাতের অক্ষরে নেয় না, যতিচিহ্ন সরায় না বা সংখ্যা বাদ দেয় না, কারণ প্রতিটি normalisation ধাপ একটি সিদ্ধান্ত যে দুটি ভিন্ন জিনিস একই। একটি cache hit মিস হলে খরচ একটি বিশ্লেষণ। একটি মিথ্যা hit কাউকে এমন paper-এর বিশ্লেষণ দেখায় যা তিনি upload করেননি।",
        "encoding UTF-8-এ স্থির রাখা হয়েছে কারণ ডেভেলপমেন্ট হয়েছিল Windows-এ আর deployment Linux-এ। দ্রুততর non-cryptographic hash-এর বদলে SHA-256, কারণ একটি collision হলে এক paper-এর বিশ্লেষণ অন্যটির জন্য দেখানো হতো, আর তিনটি model call-এর পাশে একটি নথি একবার hash করার খরচ কিছুই না।",
      ],
    },
    {
      "heading": "key-তে একটি version থাকে, এক জায়গায় ঘোষিত",
      "body": [
        "cache key হলো `(content_hash, analysis_version)` জোড়া। `ANALYSIS_VERSION` hash ফাংশনের পাশে থাকে এবং prompt, schema বা pipeline এমনভাবে বদলালে বাড়ানো হয় যাতে পুরোনো ফলাফল ভুল হয়ে যায়। পুরোনো row মোছা হয় না; সেগুলো শুধু আর মেলে না, তাই version বাড়ানো সঙ্গে সঙ্গে উল্টানো যায়। একটি test নিশ্চিত করে যে version ঠিক এক জায়গাতেই ঘোষিত, কারণ এর উদ্দেশ্যই হলো একটি পরিবর্তন একবারে প্রতিটি entry অবসরে পাঠায়।",
        "আরও দুটি জিনিস কখনো key হয় না। normalise করার পর 200 অক্ষরের কম কোনো extraction বিশ্লেষণ করা হয় কিন্তু cache করা হয় না, কারণ বিভিন্ন নথির প্রায় খালি extraction একই মানে hash হতো। আর শুধু সম্পূর্ণ, schema-যাচাইকৃত বিশ্লেষণই লেখা হয়: rate limit, timeout, provider বিভ্রাট, ত্রুটিপূর্ণ উত্তর এবং অপাঠযোগ্য PDF কিছুই লেখে না। একটি cache করা ব্যর্থতা ওই paper-এর ভবিষ্যতের প্রতিটি upload-এ দেখানো হতো, এক মিনিটের সমস্যাকে স্থায়ী ভুল উত্তরে পরিণত করে।",
      ],
    },
    {
      "heading": "একটি শেয়ার করা cache যা বলতে পারে না কে কী upload করেছে",
      "body": [
        "ResearchForge-এর বাকি অংশ সাইন-ইন করা ব্যবহারকারী হিসেবে PostgreSQL-এ পৌঁছায়, তাই Row Level Security প্রতিটি read ও write একটি অ্যাকাউন্টে সীমিত রাখে; এটা ঠিকঠাক করার গল্প আছে [প্রতিটি policy সঠিক ছিল, আর প্রতিটি policy নিষ্ক্রিয় ছিল](/blog/every-policy-was-correct-and-every-policy-was-inert) লেখায়। cache হলো একমাত্র ইচ্ছাকৃত ব্যতিক্রম, এবং যুক্তিটি উল্টো দিকে চলে।",
        "একটি কাজের cache গঠনগতভাবেই শেয়ার করা: ব্যবহারকারী A-র বিশ্লেষণ থেকে ব্যবহারকারী B উপকৃত হন। প্রতি-ব্যবহারকারী policy তা ভেঙে দিত। সব authenticated ব্যবহারকারীর জন্য একটি read policy হতো আরও খারাপ, কারণ যেকোনো অ্যাকাউন্ট টেবিলটি গুনে দেখতে পারত এবং যে কারও upload করা প্রতিটি paper-এর বিশ্লেষণ পড়তে পারত, অপ্রকাশিত কাজসহ। তাই `analysis_cache`-এ Row Level Security চালু, কোনো policy-ই নেই, কোনো browser key এটি স্পর্শ করতে পারে না, এবং backend এতে পৌঁছায় service-role key দিয়ে, যা কখনো সার্ভার ছেড়ে যায় না। এটি প্রতি-ব্যবহারকারী repository থেকে আলাদা একটি ছোট class, তাই দুটি access model গুলিয়ে ফেলা সম্ভব নয়।",
        {
          "items": [
            "টেবিলে কোনো user কলাম নেই, এবং কখনো যোগ হওয়া চলবে না। অনুপস্থিতিই নিশ্চয়তা: এটি \"কে এটি upload করেছে\" বলতে পারে না কারণ এটি কখনো তা রেকর্ডই করেনি।",
            "operation কেবল দুটি, একটি lookup আর একটি write, দুটোরই key এমন একটি hash যা caller-এর কাছে আছে বলে প্রমাণিত। আপনি কেবল সেই paper-এর বিশ্লেষণ পেতে পারেন যা আপনার কাছে আগে থেকেই আছে।",
            "প্রত্যেক ব্যবহারকারী তবুও নিজের library-তে নিজের ব্যক্তিগত কপি সেভ করেন। পুনর্ব্যবহার ঘটে cache-এ; মালিকানা থাকে library-তে।",
          ],
        },
      ],
    },
    {
      "heading": "Concurrency, ব্যর্থতা এবং উৎস-তথ্য",
      "body": [
        "দুজন একই নতুন paper একসাথে upload করলে দুজনেই miss করবেন এবং দুজনেই বিশ্লেষণ করবেন। একটি মডেল এক মিনিট চলার সময় lock ধরে রাখার বদলে টেবিলে আছে `UNIQUE (content_hash, analysis_version)` এবং write PostgREST-এর `Prefer: resolution=ignore-duplicates` ব্যবহার করে, তাই প্রতিযোগিতায় হেরে যাওয়া পক্ষ কিছুই করে না, এটি কোনো error বা duplicate row নয়।",
        "প্রতিটি cache method নরমভাবে ব্যর্থ হয়। পৌঁছানো না গেলে, ভুল কনফিগার থাকলে বা অপাঠযোগ্য row থাকলে সবই miss হয়ে যায়, আর paper সাধারণভাবে বিশ্লেষণ হয়। একটি ভাঙা cache upload-কে ধীর করা উচিত, কখনো ভাঙা নয়।",
        "একটি পুনর্ব্যবহৃত ফলাফল যে run-এ তৈরি হয়েছিল তার উৎস-তথ্য রাখে: provider, model, fallback চালু হয়েছিল কি না এবং মূল প্রক্রিয়াকরণের সময়। একটি `cache_hit` flag পুনর্ব্যবহারকে নতুন run থেকে আলাদা করে। cache hit-এর সময়কে প্রক্রিয়াকরণের সময় হিসেবে জানালে কাজের আসল খরচ ভুলভাবে উপস্থাপিত হতো, আর বর্তমানে কনফিগার করা মডেলের নাম দিলে কে এটি লিখেছে তা ভুলভাবে উপস্থাপিত হতো। উৎস-তথ্য আদৌ কেন গুরুত্বপূর্ণ, তা আলোচিত হয়েছে [কখন অন্য AI provider-এ fallback করা উচিত নয়](/blog/when-not-to-fall-back-to-another-ai-provider) লেখায়।",
      ],
    },
    {
      "heading": "deploy করা সিস্টেমে cache কীভাবে যাচাই করা হয়েছে",
      "body": [
        "একটি ছোট test নথি production-এর বিপরীতে তিনবার upload করা হয়েছিল: ব্যবহারকারী A দিয়ে, আবার ব্যবহারকারী A দিয়ে, তারপর ব্যবহারকারী B দিয়ে। শুধু দ্রুত response প্রমাণ করে না যে কোনো model call হয়নি, তাই চারটি সংকেত যাচাই করা হয়েছিল।",
        {
          "head": [
            "Request",
            "Latency",
            "cache_hit",
            "Model call হয়েছে",
          ],
          "rows": [
            [
              "প্রথম upload, ব্যবহারকারী A",
              "32.4 s",
              "false",
              "হ্যাঁ, তিনটি structured call",
            ],
            [
              "একই নথি, ব্যবহারকারী A",
              "3.2 s",
              "true",
              "না",
            ],
            [
              "একই নথি, ব্যবহারকারী B",
              "2.7 s",
              "true",
              "না",
            ],
          ],
          "caption": "live deployment-এ নিয়ন্ত্রিত cache test।",
        },
        "flag ও latency ছাড়াও, দুটি hit-এই সংরক্ষিত প্রক্রিয়াকরণের সময় মূল 29,823 ms-এ ছিল, যা কেবল দ্রুত একটি নতুন run নকল করতে পারত না, এবং row-এর hit counter বেড়েছিল। তখনো ঠিক একটি cache row ছিল, প্রত্যেক ব্যবহারকারীর নিজের library entry ছিল, ব্যবহারকারী B id দিয়ে ব্যবহারকারী A-র paper খুলতে পারেননি, এবং ব্যবহারকারী B-র response-এ ব্যবহারকারী A-কে শনাক্ত করার মতো কিছুই আসেনি।",
        "প্রজেক্টের কোথাও কোনো খরচ সাশ্রয়ের দাবি করা হয়নি; hit counter পুনর্ব্যবহার গোনে এবং তা থেকে কিছুই বের করা হয় না। cache একটি আসল সমস্যা ঘটিয়েছিল, ব্যবহারের সময় নয়, evaluation-এর সময়: যেহেতু এর key configuration নয়, কনটেন্ট, তাই যেখানে একটি নতুন run মাপা হচ্ছিল সেখানে এটি দুবার একটি সংরক্ষিত ফলাফল ফেরত দিয়েছিল। cache ডিজাইন অনুযায়ীই আচরণ করেছিল; পরিমাপটি ঠিক করতে হয়েছিল আগে সংশ্লিষ্ট row-গুলো মুছে ফেলে।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
