// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "FastAPI থেকে সরাসরি Supabase-এর PostgREST কল করা: যে খুঁটিনাটি mock বলবে না",
  "description": "সাধারণ httpx দিয়ে Supabase-এর PostgREST-এর সাথে কথা বলা একটি Python backend। embedded ordering, header-এ count, 200 ফেরত দেওয়া delete, সংরক্ষিত অক্ষর, আর mock test কী প্রমাণ করে, কী করে না।",
  "tags": [
    "PostgREST",
    "Supabase",
    "Python",
    "httpx",
    "FastAPI",
    "টেস্টিং",
  ],
  "seoTitle": "Python থেকে PostgREST: ফাঁদ ও test",
  "sections": [
    {
      "heading": "কেন সরাসরি PostgREST-এর সাথে কথা বলা",
      "body": [
        "Supabase PostgreSQL-কে প্রকাশ করে PostgREST-এর মাধ্যমে, যা schema থেকে তৈরি একটি REST API। অফিসিয়াল client library-গুলো এটিকে মুড়ে রাখে, কিন্তু [ResearchForge](/work/researchforge)-এ FastAPI backend এটিকে সাধারণ `httpx` দিয়ে কল করে, যা আগে থেকেই একটি dependency ছিল, একটি storage-নিরপেক্ষ repository interface-এর পেছনে। এতে ডেটা layer ছোট ও স্পষ্ট থাকে, আর এর মানে PostgREST-এর প্রতিটি নিয়ম কোডকে নিজেকেই ঠিকঠাক মানতে হয়। এখানে গুরুত্বপূর্ণগুলোর একটি তালিকা দেওয়া হলো, তাঁদের জন্য যাঁরা Python বা অন্য কোনো ভাষা থেকে একই কাজ করছেন।",
        "request করা হয় সাইন-ইন করা ব্যবহারকারী হিসেবে: `apikey` header-এ প্রজেক্টের anon key এবং `Authorization`-এ সেই ব্যক্তির access token, তাই প্রতিটি query-তে Row Level Security প্রযোজ্য হয়। key ও token কখনো কোনো error বার্তায় আসে না।",
      ],
    },
    {
      "heading": "একটি embedded resource-এর ordering ও limit",
      "body": [
        "library প্রতিটি paper-এর সবচেয়ে সাম্প্রতিক বিশ্লেষণ embed করে paper-গুলোর তালিকা দেখায়। প্রথম সংস্করণে ordering রাখা হয়েছিল select-এর ভেতরে:",
        {},
        "PostgREST একটি embedded resource-এর ordering ও limit করে আলাদা query parameter দিয়ে, resource-এর নাম prefix হিসেবে দিয়ে, কখনো select-এর বন্ধনীর ভেতরে নয়। select প্রত্যাখ্যাত হলো, repository সাধারণ ব্যর্থতাটিকে ডিজাইন অনুযায়ী হুবহু 502-এ map করল, আর production-এ My Papers, workspace এবং সেভ করার একটি অংশ সবই ব্যর্থ হলো। সমাধান:",
        {
          "caption": "src/db/supabase.py থেকে, বিশ্লেষণ embed করা তিনটি call site-এই প্রয়োগ করা।",
        },
        "সংশোধিত রূপটি test-এর পাশাপাশি live PostgREST instance-এর বিপরীতেও যাচাই করা হয়েছে: পুরোনো select ফেরত দেয় 400 PGRST100 আর নতুনটি 200। তিনটি regression test সরাসরি parameter-এর আকার নিশ্চিত করে, কারণ একটি mock ভুল syntax প্রত্যাখ্যান করতে পারে না, আর এটি ইতিমধ্যে একবার production-এ পৌঁছে গিয়েছিল।",
      ],
    },
    {
      "heading": "যে নিয়মগুলো সহজেই ভুল হয়",
      "body": [
        {
          "head": [
            "আচরণ",
            "repository যা করে",
          ],
          "rows": [
            [
              "মোট count body-তে থাকে না",
              "`Prefer: count=exact` পাঠায় এবং `Content-Range` header থেকে মোট পড়ে, যাতে পেজটি গুনে \"40-এর মধ্যে 12\" কম দেখাতে না পারে",
            ],
            [
              "কিছুই না মেলা একটি DELETE 404 নয়, একটি খালি তালিকাসহ 200 ফেরত দেয়",
              "খালি ফলাফলকে not-found হিসেবে গণ্য করে, তাই অন্য কারও paper মুছতে গেলে তা \"আপনার library-তে নেই\" হিসেবে দেখায়",
            ],
            [
              "filter মানের ভেতরে , . : ( ) সংরক্ষিত অক্ষর",
              "search input থেকে এগুলো সরিয়ে দেয়, যাতে \"et al., 2019\" একটি syntax error বা injected filter না হয়ে একটি search হয়",
            ],
            [
              "foreign-key লঙ্ঘন আসে 23503 হিসেবে",
              "এটিকে conflict-এ map করে: এটিই সেই `ON DELETE RESTRICT` যা কোনো সেভ করা review যে paper-এর ওপর নির্ভর করে তা মুছতে দেয় না",
            ],
            [
              "একটি অনুপস্থিত কলাম 42703 দিয়ে পুরো request ব্যর্থ করে",
              "এক schema ধাপ নিচে নেমে আবার চেষ্টা করে, কেবল এই code-এর জন্য",
            ],
          ],
        },
        "শেষ row-টির জন্য আলাদা একটি নিবন্ধ আছে, [যখন কোড migration-এর আগেই প্রকাশ হয়](/blog/schema-skew-degrade-one-migration-at-a-time), কারণ এটি ঠিক করতে দুবার চেষ্টা লেগেছিল।",
      ],
    },
    {
      "heading": "দুটি write মানে একটি transaction নয়",
      "body": [
        "একটি paper সেভ করলে একটি `papers` row লেখা হয়, তারপর একটি `analyses` row, আর একাধিক paper-এর একটি review সেভ করলে review লেখা হয়, তারপর paper-গুলোর সাথে তার link। REST-এ এগুলো আলাদা request। দ্বিতীয়টি ব্যর্থ হলে প্রথমটি ইতিমধ্যে সফল হয়ে গেছে, আর ব্যবহারকারী দেখেন একটি ভাঙা library entry: বিশ্লেষণ ছাড়া একটি paper, বা এমন review যাতে কোনো paper-এর নাম নেই।",
        "তাই repository ক্ষতিপূরণ করে। দ্বিতীয় write ব্যর্থ হলে এটি প্রথমটি মুছে দেয় এবং error আবার raise করে, তাই সেভ হয় ঘটেছে, নয়তো ঘটেনি। এটিকে যা তা-ই বলা সৎ: সর্বোচ্চ চেষ্টার একটি rollback, transaction নয়। ক্ষতিপূরণের delete নিজেই ব্যর্থ হলে তা error হিসেবে log হয়। একক ব্যবহারকারীর library entry-র জন্য এই আপস গ্রহণযোগ্য; টাকার ক্ষেত্রে তা হতো না, এবং কাজটি তখন একটি database ফাংশনে থাকা উচিত হতো।",
      ],
    },
    {
      "heading": "37টি mock test কী প্রমাণ করে, আর কী করে না",
      "body": [
        "কিছুদিন Supabase layer কখনো চলেইনি। endpoint test-গুলো চলত একটি in-memory repository-র বিপরীতে যা একই interface পূরণ করত, যা API ও তার status code প্রমাণ করত কিন্তু এই layer সঠিক request তৈরি করে কি না বা উত্তরগুলো ঠিকভাবে পড়ে কি না, সে সম্পর্কে কিছুই বলত না।",
        "37টি test সেই ফাঁক বন্ধ করেছে `httpx.MockTransport` ব্যবহার করে, PostgREST যেভাবে নথিভুক্ত করে সেই আকারে উত্তর ফেরত দিয়ে। এগুলো ওপরের বিষয়গুলো নিশ্চিত করে: দুটি auth header সেট করা এবং কখনো ফাঁস না হওয়া, `Content-Range` থেকে count পড়া, সংরক্ষিত অক্ষর সরানো, দ্বিতীয় write ব্যর্থ হলে rollback, 23503-এর conflict হওয়া, খালি delete-এর not-found হওয়া, এবং একটি review-এর paper-গুলো ব্যবহারকারীর বাছাইয়ের ক্রমে ফেরত আসা, কোনো id অনুপস্থিত থাকলে পুরো request ব্যর্থ হওয়াসহ।",
        {
          "label": "mock-এর সীমা",
          "text": "এই test-গুলো প্রমাণ করে যে PostgREST-এর নথিভুক্ত আচরণ ধরে নিলে কোডটি সঠিক। এগুলো প্রমাণ করে না যে live database সেভাবেই আচরণ করে। embedded-ordering bug-টিই এর প্রমাণ: এই test-গুলো থাকার পরও এটি production-এ পৌঁছেছিল, কারণ একটি mock যা বলা হয় তা-ই ফেরত দেয় এবং আসল সার্ভার যে syntax প্রত্যাখ্যান করে তা প্রত্যাখ্যান করতে পারে না।",
        },
        "একটি বিশ্বস্ত fake আর আসল সিস্টেমের মধ্যে এই ফাঁকটিই আছে [প্রতিটি policy সঠিক ছিল, আর প্রতিটি policy নিষ্ক্রিয় ছিল](/blog/every-policy-was-correct-and-every-policy-was-inert) লেখার পেছনে, যেখানে test-গুলো Row Level Security stub করেছিল এবং তাই দেখতে পায়নি যে এটি bypass হচ্ছে। নথিভুক্ত আচরণের বিপরীতে unit test, সাথে একটি fake-কে যা নকল করতে হয় তার একটি ছোট live যাচাই, এই সমন্বয়টিই টিকে থেকেছে।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
