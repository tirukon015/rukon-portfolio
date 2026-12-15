// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যখন Supabase session pooler ফুরিয়ে গেল: EMAXCONNSESSION postmortem",
  "description": "Vercel-এ একটি Next.js অ্যাপের admin page প্রায় ছয় মিনিট একটি সাধারণ error দেখাল। কারণ code নয়, Supabase-এর session-mode pooler-এর 15-client সীমায় পৌঁছানো।",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Vercel",
    "Connection pooling",
    "Incident response",
    "Next.js",
  ],
  "seoTitle": "Vercel-এ Supabase EMAXCONNSESSION: একটি postmortem",
  "sections": [
    {
      "heading": "লক্ষণ: একটি সাধারণ error page, অথচ কিছুই deploy হয়নি",
      "body": [
        "26 September 2026-এ RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি ও পরিচালিত operations system, তার admin page-গুলো content-এর বদলে অ্যাপের error boundary দেখাতে শুরু করল: \"Something went wrong. An error occurred while loading this page.\" Vercel runtime log-এ প্রথম ব্যর্থ request মালয়েশিয়ার সময় 11:39:11-এ, আর শেষটি 11:44:45-এ। প্রায় ছয় মিনিট Daily Production Report খোলা বা জমা দেওয়া যায়নি।",
        "এটি লেখা তাদের জন্য, যারা Vercel-এ Supabase-এর বিপরীতে একটি Next.js অ্যাপ চালান এবং এই error দেখে bug খুঁজতে যান। কোনো bug ছিল না। সেদিন কিছুই deploy হয়নি, আর কোনো schema বা ডেটা বদলায়নি। প্রতিটি তারিখ ব্যর্থ হয়েছে, এমনকি যে তারিখে কোনো report-ই নেই সেটিও। ব্যর্থতা নির্ভর করছিল কতগুলো connection খোলা তার ওপর, কোন query বা row জড়িত তার ওপর নয়।",
        "যে page-গুলো load হয়েছিল সেগুলোও ঠিক ছিল না। যেসব read throw না করে মান কমিয়ে দেওয়ার জন্য তৈরি (stock consumption, box count, setting), সেগুলো একই সময়ে নীরবে ফাঁকা মান ফেরত দিয়েছে। কিছু দিক থেকে লক্ষণের এই অর্ধেকটাই বেশি বিপজ্জনক ছিল।",
      ],
    },
    {
      "heading": "Error শুধু server log-এ ছিল",
      "body": [
        "Production-এ Next.js browser-এ পাঠানোর সময় server error message সরিয়ে ফেলে। Client পায় একটি digest, একটি সংখ্যা, আর error boundary \"database ব্যস্ত\" বলতে পারে না কারণ সে কখনো তা জানতেই পারে না। আসল বার্তা ছিল Vercel runtime log-এ, production আর একটি preview alias-এ হুবহু এক:",
        {},
        "দুটি probe বিষয়টি আলাদা করল। `/admin` load করা প্রতিটি তারিখে ব্যর্থ হলো। `/admin?new=1` load করা, যা শুধু report read বাদ দেয়, ঠিকঠাক render হলো, আর একই request-এর অন্য query সফল হলো। Pooler connect করার সময়েই, কোনো statement চলার আগে, নতুন connection প্রত্যাখ্যান করছিল, তাই কিছুই লেখা, হারানো বা নষ্ট হয়নি। Sign in কাজ করছিল কারণ session cookie memory-তে যাচাই হয় এবং কোনো database লাগে না।",
      ],
    },
    {
      "heading": "Session mode বনাম transaction mode",
      "body": [
        "Supabase-এর pooler, Supavisor, দুটি mode-এ কাজ করে। Code আর প্রতিটি deployment document ধরে নিয়েছিল port 6543-এর transaction pooler, যেখানে একটি client শুধু একটি transaction-এর সময়টুকু একটি server connection ধরে রাখে, তাই অনেক client অল্প কয়েকটি server connection ভাগ করে নেয়। Error-এর লেখা বলছিল connection serve হচ্ছিল session mode-এ, যেখানে প্রতিটি client connection তার পুরো জীবনকাল একটি server connection আটকে রাখে, অলস হোক বা ব্যস্ত।",
        {
          "head": [
            "",
            "Session mode",
            "Transaction mode",
          ],
          "rows": [
            [
              "Port",
              "5432",
              "6543",
            ],
            [
              "একটি client connection ধরে রাখে",
              "পুরো জীবনকাল একটি server slot",
              "একটি transaction-এর জন্য একটি server slot",
            ],
            [
              "আপনাকে কী সীমিত করে",
              "pool size (এখানে 15)",
              "client cap (এখানে 200) আর pool size",
            ],
            [
              "Prepared statement আর session SET",
              "কাজ করে",
              "এর ওপর নির্ভর করা যায় না",
            ],
          ],
        },
        "অ্যাপের Postgres client প্রতি server instance-এ সর্বোচ্চ 10টি connection অনুমতি দেয়। তাই session mode-এ একটি warm instance 15টি slot-এর 10টি ধরে রাখতে পারে, আর দুটি warm instance সীমা ছাড়িয়ে যেতে পারে। Project-এর settings page 15-এর pool size আর 200-এর client cap নিশ্চিত করেছে।",
      ],
    },
    {
      "heading": "একটি preview কেন production-কেও সঙ্গে নিয়ে ডুবল",
      "body": [
        "ওই pool-এ production একা ছিল না। Operator-দের ব্যবহৃত একটি preview alias একটি ভিন্ন build চালাচ্ছিল (stack trace ভিন্ন server chunk-এর উল্লেখ করছিল), তবু দুটিই একই মিনিটে একই 15-slot pool-এ আঘাত করল। তখন RPOMS-এর প্রতিটি Vercel deployment একই database connection string বহন করত, তাই preview-গুলো production-এর connection বাজেট থেকে নিত। Preview প্রথমে ব্যর্থ হয়, 11:39:11-এ, আর production তার পরে 11:39:34-এ।",
        "ঠিক কোন client-গুলো 15টি slot ধরে রেখেছিল তা আমি প্রমাণ করতে পারিনি। তার জন্য production database-এ `pg_stat_activity` বা pooler-এর নিজস্ব metric লাগে, আর ঘটনার সময় আমি production-এ query করিনি। সম্ভাব্য ছিল প্রতিটি সর্বোচ্চ 10টি connection সহ warm production আর preview instance, সঙ্গে একই project-এর বিপরীতে খোলা যেকোনো script বা SQL editor session। সৎ রেকর্ড কোনো দোষীর নাম না বলে এটাই বলে।",
        "এ কারণেই এই ঘটনা [এক storage interface, তিন backend](/blog/one-storage-interface-three-backends) লেখায় বর্ণিত guard-এর পাশে থাকার যোগ্য: যে preview production database খুলতে পারে, সে তার schema বদলানোর চেয়েও বেশি কিছু করতে পারে। সে এটিকে নিঃশেষ করে ফেলতে পারে।",
      ],
    },
    {
      "heading": "Page কেন ফাঁকা form না দেখিয়ে throw করল",
      "body": [
        "ব্যর্থ হলে report read-কে `null` ফেরত দিতে দিয়ে page render করতে দেওয়ার লোভ হয়। ঠিক এই আচরণটিই আমি আগে সরিয়ে দিয়েছিলাম। যে ব্যর্থ read দেখতে \"এই দিনের কোনো report নেই\"-এর মতো, তা আগে থেকেই থাকা একটি দিনের ওপর একটি ফাঁকা form খুলে দেয়, আর সেটি সেভ করলে আসল সংখ্যা মুছে যায়। তাই report read একটি নির্দিষ্ট \"report unavailable\" error throw করে, page-এর `Promise.all` reject হয়, আর Next.js নিকটতম error boundary render করে।",
        "ঘটনার সময় এই সিদ্ধান্তই সঠিক ছিল। ছয় মিনিটের একটি কুৎসিত error screen-এর কোনো খরচ নেই। Production-এর একটি দিনের নীরব overwrite-এর খরচ হতো এমন একটি সংশোধন, যার প্রয়োজন হয়তো কেউ টেরই পেত না। এর জবাবে কোনো application code বদলানো হয়নি।",
      ],
    },
    {
      "heading": "সমাধান ছিল configuration, সঙ্গে সেটি দেখার একটি উপায়",
      "body": [
        "Connection ছেড়ে দেওয়া হলে outage নিজে থেকেই কেটে গেল, যার মানে এটি আবার ফিরতে পারত। স্থায়ী সমাধান ছিল `DATABASE_URL`-কে transaction pooler-এর দিকে নির্দেশ করে আবার deploy করা, কারণ একটি Vercel variable build হওয়ার সময় deployment-এ স্থির হয়ে যায়। Variable-টি Sensitive হিসেবে চিহ্নিত ছিল, তাই কেউ পড়ে দেখতে পারছিল না এটি কোন port-এর নাম বলে; mode অনুমান করা হয়েছিল শুধু error-এর লেখা থেকে।",
        "এই অন্ধত্বই ছিল সেই অংশ যা আমি code-এ ঠিক করতে পারতাম। একটি ছোট module connection string-এর host আর port থেকে pooler mode-এর নাম বলে, আর কিছুই ফেরত দেয় না: কোনো host নয়, user নয়, password নয়, project reference নয়।",
        {
          "caption": "RPOMS source থেকে। hostAndPort new URL() ব্যবহার না করে শেষ @-এর পরে যা আছে তা নেয়।",
        },
        "এটি ইচ্ছে করেই `new URL()` ব্যবহার করে না। Escape না করা `#`, `/` বা `?` সহ password constructor-কে throw করায় না; বরং ভুল host ফেরত দেওয়ায়। Vercel deployment-এ mode session বা direct হলে Postgres client startup-এর সময় একটি warning log করে। Public health endpoint আর environment check script দুটিই এটি জানায়। যেভাবেই হোক, connect করা অপরিবর্তিত থাকে।",
        "আজ production health endpoint `\"pooler\":\"transaction\"` জানায়, তাই পরিবর্তনটি হয়ে গেছে এবং বাইরে থেকে দেখা যায়, আর মূল উদ্দেশ্য সেটাই ছিল।",
      ],
    },
    {
      "heading": "পরের বার আমি প্রথমে কী দেখব",
      "body": [
        {
          "items": [
            "Code-এর আগে server log পড়ুন। Browser কখনো শুধু একটি digest-ই পায়।",
            "যে port configure করেছেন বলে মনে করেন, তার সঙ্গে pooler mode মিলিয়ে দেখুন। `EMAXCONNSESSION` মানে session mode, আপনার documentation যা-ই বলুক।",
            "Client pool size গুণ প্রত্যাশিত warm instance-এর সংখ্যা যেন আপনি আসলে যে mode-এ আছেন তার সীমার নিচে থাকে।",
            "প্রতিটি environment-কে নিজস্ব database দিন, যাতে কোনো preview production-এর connection বাজেট খরচ করতে না পারে।",
            "Log-এ `EMAXCONNSESSION` বা `XX000` দেখা দিলে alert দিন, যাতে পরের বার কেউ screenshot পাঠানোর আগেই এটি ধরা পড়ে।",
          ],
        },
        "যে system থেকে এটি এসেছে তার বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে। তখন production site-এ শুধু dashboard আর Daily Production Report চালু ছিল, অন্য module-গুলো একটি write lock-এর পেছনে, এ কারণেই মূল প্রভাব ছিল একটি form যা ছয় মিনিট জমা দেওয়া যায়নি।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
