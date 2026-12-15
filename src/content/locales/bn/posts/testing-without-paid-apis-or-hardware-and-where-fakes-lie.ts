// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "পেইড API বা হার্ডওয়্যার ছাড়া টেস্টিং, আর যেখানে Fake মিথ্যা বলেছিল",
  "description": "Fake LLM provider, একটি simulated লেবেল প্রিন্টার ও in-process Postgres আমার test suite-কে বিনামূল্যে ও অফলাইন রাখে। প্রতিটি কী প্রমাণ করেছে, আর তিন জায়গায় fake কোথায় ব্যর্থ হয়েছে।",
  "tags": [
    "টেস্টিং",
    "Test Double",
    "PGlite",
    "LLM",
    "Web Bluetooth",
    "Supabase",
  ],
  "seoTitle": "LLM, প্রিন্টার ও Database-এর Fake: তাদের সীমাবদ্ধতা",
  "sections": [
    {
      "heading": "শর্ত: কোনো API বিল নয়, টেবিলে কোনো হার্ডওয়্যার নয়",
      "body": [
        "আমার কয়েকটি প্রজেক্ট এমন জিনিসের ওপর নির্ভর করে যা একটি test suite-এর ছোঁয়া উচিত নয়। ResearchForge দুটি পেইড LLM provider কল করে। RPOMS Print Engine Bluetooth দিয়ে একটি NIIMBOT লেবেল প্রিন্টার চালায়। RPOMS AI সবকিছু PostgreSQL-এ রাখে। SpenDrop Supabase-এ backup নেয়। প্রতিটি টেস্ট রানে আসল জিনিস চালালে টাকা খরচ হতো, Bluetooth-এর নাগালে একটি প্রিন্টার লাগত, বা এমন একটি live database লাগত যার ক্ষতি আমি করে ফেলতে পারি।",
        "তাই প্রতিটি প্রজেক্টে fake আছে। এই লেখা তাঁদের জন্য, যাঁরা একই ধরনের test double তৈরি করছেন। এখানে বলা আছে প্রতিটি কী, এটি সত্যিই কী প্রমাণ করেছে, এবং আরও কাজের কথা, ঠিক কোন জায়গায় একটি পাস করা suite তবুও আমাকে ভুল অবস্থায় রেখেছিল।",
      ],
    },
    {
      "heading": "আদেশ পেলেই ব্যর্থ হয় এমন fake LLM provider",
      "body": [
        "ResearchForge দুটি LLM provider-এ চলে। মালিক একটিকে primary হিসেবে বেছে নেন, অন্যটি fallback হয়। এটিকে নিরাপদ রাখার নিয়মগুলোতে সূক্ষ্ম ভুল করা সহজ: শুধু retry-যোগ্য ব্যর্থতায় fallback করা, প্রতি analysis-এ সর্বোচ্চ একবার fallback করা এবং এরপর বদলানো অবস্থাতেই থাকা, এবং যে provider কনফিগার করা ছিল তার বদলে যে provider আসলে ফলাফল তৈরি করেছে সেটি রেকর্ড করা। শেষ নিয়মটি একাডেমিক সততার জন্য গুরুত্বপূর্ণ: যে সংরক্ষিত analysis একটি মডেলকে কৃতিত্ব দেয় অথচ লিখেছে অন্যটি, তা একটি বানানো উৎস-রেকর্ড।",
        "router টেস্টগুলো কোনো নেটওয়ার্ক বা API key ব্যবহার করে না। দুটি provider-ই fake:",
        {
          "caption": "ResearchForge-এর tests/test_router.py থেকে, type hint বাদ দিয়ে।",
        },
        "যেহেতু fake-টি router-কে যে error class শ্রেণিবদ্ধ করতে হয় ঠিক সেটিই (rate limit, credential error, ত্রুটিপূর্ণ response) নির্দিষ্ট সংখ্যকবার raise করতে পারে, তাই fallback logic-এর প্রতিটি শাখায় চাইলেই পৌঁছানো যায়। একটি আসল provider দিয়ে এসব শাখার বেশিরভাগ ইচ্ছাকৃতভাবে ট্রিগার করা অসম্ভব হতো। এ ধরনের fake ভালো কাজ করে: যা টেস্ট হচ্ছে তা আমার routing logic, আর fake-কে শুধু সেই logic যে input দেখে তার একটি বিশ্বস্ত উৎস হতে হয়।",
      ],
    },
    {
      "heading": "একটি simulated প্রিন্টার যা প্রতিটি পেজ পুনর্গঠন করে",
      "body": [
        "Print Engine-এর simulated প্রিন্টার আরও অনেক দূর যায়। `FakeB1Pro` আসল সংযোগের মতো একই Bluetooth transport ইন্টারফেস implement করে এবং প্রজেক্ট যেভাবে নথিভুক্ত করেছে সেভাবে প্রিন্টার protocol-এ কথা বলে। এটি engine-এর পাঠানো প্রতিটি frame parse করে এবং প্রতিটি পেজকে একটি bitmap-এ পুনর্গঠন করে, যাতে একটি টেস্ট যা প্রিন্ট হয়েছে তার সঙ্গে যা render হয়েছে তা মিলিয়ে দেখতে পারে। বিভিন্ন option দিয়ে টেস্ট একে নির্দিষ্ট উপায়ে ভুল আচরণ করাতে পারে: পেজ শেষ হওয়ার ঠিক পরে error রিপোর্ট করা, প্রিন্ট হওয়া পেজের counter কখনো না বাড়ানো, বা একটি পেজের পর link ছেড়ে দেওয়া।",
        "এর বিপরীতে suite যাচাই করে identification, ভুল মডেল প্রত্যাখ্যান, হুবহু bytes, error code, power-off ও reconnect, একবারে একটি transaction, একটি connect দিয়ে পাঁচটি লেবেলে connection পুনর্ব্যবহার, বহু-পেজের job এবং retry flag। একটি fake clock আসল সময়ের জন্য অপেক্ষা না করে write-গুলোর মধ্যে ন্যূনতম ব্যবধান টেস্ট করে। backend-এর integration টেস্টগুলো একই মনোভাবে একটি in-memory store ও একটি fake Google identity provider ব্যবহার করে।",
        "প্রজেক্টের নিজস্ব টেস্টিং নোট এক লাইনে সীমাটি বলে দেয়: simulated প্রিন্টার প্রমাণ করে আমাদের দিক সামঞ্জস্যপূর্ণ; শুধু আসল হার্ডওয়্যারই প্রমাণ করে প্রিন্টার একমত। এটিই প্রথম জায়গা যেখানে fake সাহায্য করতে পারে না। engine-টি আসল প্রিন্টারে একবার যাচাই করা হয়েছিল: সংযোগ, identification এবং প্রতিটি acknowledgement-সহ একটি router লেবেল। 10, 25, 50 ও 100 লেবেলের রান simulator-এর বিপরীতে শুরু থেকে শেষ পর্যন্ত চলে; বাস্তব প্রিন্টারে সেগুলো পরবর্তী validation ধাপ, ফলাফল নয়। [Print Engine কেস স্টাডি](/work/rpoms-print-engine/case-study) এটি সেভাবেই রেকর্ড করেছে।",
      ],
    },
    {
      "heading": "fake database-এর বদলে একটি আসল Postgres engine",
      "body": [
        "database-এর ক্ষেত্রে ভালো পদক্ষেপ ছিল fake বানানো বন্ধ করা। RPOMS AI-এর integration টেস্টগুলো PGlite চালু করে, যা process-এর ভেতরে চলার জন্য compile করা একটি PostgreSQL engine, একে একটি local socket-এ উন্মুক্ত করে, এবং application-এর সাধারণ `DATABASE_URL`-কে এর দিকে নির্দেশ করে। এরপর টেস্টগুলো production যে postgres.js driver ও migration ব্যবহার করে, সেগুলো দিয়েই চলে।",
        {
          "caption": "RPOMS AI-এর src/lib/db/db.test.ts থেকে সরলীকৃত।",
        },
        "এটি এমন জিনিস ধরে যা একটি in-memory mock পারে না: যে migration প্রয়োগ হয় না, যে constraint একটি row প্রত্যাখ্যান করে, যে SQL আসল parser প্রত্যাখ্যান করে, এবং driver-এর সীমানায় type-এর আচরণ। কৌশলটির পূর্ণ বিবরণ আছে [PGlite ও postgres.js দিয়ে Vitest-এ Postgres টেস্ট করা](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js) লেখায়।",
      ],
    },
    {
      "heading": "যেখানে fake মিথ্যা বলেছিল",
      "body": [
        "দ্বিতীয় যে জায়গায় fake আমাকে ব্যর্থ করেছিল, সেটি নিয়েই আমি সবচেয়ে বেশি ভাবি। ResearchForge-এর ownership টেস্টগুলো একটি stub দিয়ে Row Level Security-র মডেল তৈরি করেছিল। প্রতিটি টেস্ট পাস করেছিল। production-এ backend এমন একটি privileged key দিয়ে সংযুক্ত হতো যা RLS bypass করে, তাই প্রতিটি policy সঠিক ছিল কিন্তু একটিও কার্যকর ছিল না। stub-টি তা-ই ধারণ করেছিল যা আমি বিশ্বাস করতাম database করে, আর ঠিক সেটিই ভুল ছিল। deploy করা সিস্টেমে দুজন ভিন্ন ব্যক্তি হিসেবে চালানো live script লেগেছিল এটি দেখাতে। পূর্ণ বিবরণ আছে [প্রতিটি Policy সঠিক ছিল, এবং প্রতিটি Policy নিষ্ক্রিয় ছিল](/blog/every-policy-was-correct-and-every-policy-was-inert) লেখায়, আর একটি HTTP mock কীভাবে PostgREST-এর আচরণ লুকিয়ে রাখে তা আছে [Python থেকে PostgREST কল করা: Mock যা ধরতে পারে না](/blog/calling-postgrest-from-python-what-mocks-miss) লেখায়।",
        "তৃতীয়টি SpenDrop-এর ঐচ্ছিক cloud backup। এর sign-in, upload ও Row Level Security policy একটি simulated server-এর বিপরীতে টেস্ট করা হয়েছিল। এগুলো এখনো কোনো live Supabase প্রজেক্টের বিপরীতে চালানো হয়নি, এবং প্রজেক্টের status ঠিক এই কথাগুলোই বলে। যতক্ষণ না চালানো হয়, সৎ দাবি হলো client আমার তৈরি server মডেলের বিপরীতে সঠিক আচরণ করে।",
        {
          "head": [
            "Fake",
            "যা প্রমাণ করে",
            "যা প্রমাণ করে না",
          ],
          "rows": [
            [
              "Fake LLM provider",
              "Routing, fallback ও উৎস-নির্ধারণের logic",
              "যে আসল provider-গুলো fake-এর অনুকরণ করা error-ই ফেরত দেয়",
            ],
            [
              "Simulated B1 Pro",
              "engine-এর protocol পরিচালনা সামঞ্জস্যপূর্ণ",
              "যে বাস্তব প্রিন্টার বড় পরিমাণেও একমত",
            ],
            [
              "PGlite",
              "আসল engine-এ migration, SQL ও driver-এর আচরণ",
              "hosted platform-এর আচরণ, যেমন role, key ও RLS context",
            ],
            [
              "RLS stub",
              "database সম্পর্কে কিছুই না",
              "production-এ বিচ্ছিন্নতা সম্পর্কে যেকোনো কিছু",
            ],
            [
              "Simulated ব্যাকআপ server",
              "client-এর request প্রবাহ",
              "live Supabase-এর policy",
            ],
          ],
        },
      ],
    },
    {
      "heading": "যে নিয়মগুলো আমি এখন মেনে চলি",
      "body": [
        "একটি fake নিরাপদ যখন এটি আমার নিজের logic-এর input-এর বিকল্প হয়, যেমন LLM fake। এটি ঝুঁকিপূর্ণ যখন এটি অন্য কারও মালিকানাধীন নিরাপত্তা বা সঠিকতার নিশ্চয়তার বিকল্প হয়, যেমন RLS stub। ঝুঁকিপূর্ণ ধরনের ক্ষেত্রে, যেখানে সম্ভব process-এর ভেতরে আসল engine বেছে নিন, যেমন PGlite; না হলে লিখে রাখুন fake কোন দাবি সমর্থন করতে পারে আর কোনটি পারে না, এবং সেই সীমারেখা আমার মাথায় না রেখে প্রজেক্টের status table-এ রাখুন।",
        "দ্বিতীয় নিয়মটি শব্দচয়ন নিয়ে। কোনো বিশেষণ ছাড়া \"টেস্ট করা\" পাঠককে আসল পরিস্থিতি ধরে নিতে প্ররোচিত করে। \"simulated প্রিন্টারের বিপরীতে টেস্ট করা\" বা \"একটি simulated server-এর বিপরীতে টেস্ট করা\" লিখতে তিনটি শব্দ বেশি লাগে, আর দাবিটি সত্য থাকে।",
      ],
    },
  ],
};
