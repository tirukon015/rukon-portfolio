// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "300 সেকেন্ড ঝুলে থাকা page: Supabase-এর transaction pooler দিয়ে postgres.js pipelining",
  "description": "Router Retest & Distribution-এর production postmortem: Vercel-এ কিছু Next.js page কেন শেষ হতো না, transaction pooler-এ postgres.js pipelining-এর ভূমিকা, আর এখন যে তিনটি সীমা অপেক্ষা থামায়।",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "Supabase",
    "Supavisor",
    "Vercel",
    "Next.js",
    "Incident Postmortem",
  ],
  "seoTitle": "Supabase-এর transaction pooler-এর পেছনে postgres.js pipelining hang",
  "sections": [
    {
      "heading": "কী ঘটেছিল?",
      "body": [
        "[Router Retest & Distribution system](/work/router-retest-distribution) হলো Vercel-এ চলা একটি Next.js application, যা postgres.js দিয়ে Supabase-এ নিজস্ব PostgreSQL database-এর সঙ্গে কথা বলে। Production-এ প্রথম login-এর কয়েক মিনিট পর dashboard তার loading skeleton দেখাল এবং আর কখনো শেষ হলো না।",
        "পরের দুই মিনিটের request log-এ সাতটি request ছিল যা \"Task timed out after 300 seconds\" দিয়ে শেষ হয়েছিল: তিনটি dashboard load, দুটি distribution page, account page, আর login page-এ দুটি request। একই মিনিটে একই page-গুলোর অন্য request এক সেকেন্ডেরও অনেক কম সময়ে 200 ফেরত দিয়েছিল, আর health endpoint, যা একটি আসল query চালায়, 4 ms-এ উত্তর দিয়ে যাচ্ছিল।",
        {
          "label": "সংক্ষিপ্ত উত্তর",
          "text": "postgres.js default হিসেবে ব্যস্ত connection-এ query pipeline করে, আর Supabase-এর transaction-mode pooler pipelining সমর্থন করে না। একটি pipelined connection এমন একটি message-এর অপেক্ষায় পড়ে থাকতে পারত যা কখনো আসেনি; postgres.js-এ কোনো query timeout নেই, তাই যে request-ই ওই connection পেয়েছে, সে Vercel 300 সেকেন্ডে function বন্ধ না করা পর্যন্ত অপেক্ষা করেছে।",
        },
      ],
    },
    {
      "heading": "প্রথমে কী কী বাদ দেওয়া হয়েছিল?",
      "body": [
        "প্রতিটি স্পষ্ট ব্যাখ্যা বাদ দেওয়ার আগে প্রমাণের বিপরীতে যাচাই করা হয়েছিল:",
        {
          "head": [
            "অনুমান",
            "বিপক্ষের প্রমাণ",
          ],
          "rows": [
            [
              "ধীর বা index-বিহীন query",
              "Database-এ একজন user ছিল এবং কোনো operational row ছিল না; একই মিনিটে একই page-গুলো এক সেকেন্ডের কম সময়ে উত্তর দিয়েছিল।",
            ],
            [
              "Database permission-এর অভাব",
              "কোথাও কোনো permission error নেই; application role প্রতিটি page চালিয়েছে।",
            ],
            [
              "একটি transaction দ্বিতীয় একটি pool connection ধার নিচ্ছে",
              "প্রতিটি transaction callback নিজস্ব transaction handle ব্যবহার করেছে; সাধারণ local PostgreSQL-এ 5-connection pool-এর বিপরীতে 24টি একযোগে authenticated page load সবই 200 ফেরত দিয়েছে।",
            ],
            [
              "Region বা environment-এর অমিল",
              "প্রতিটি function একই connection string নিয়ে database-এর region-এই চলেছে।",
            ],
            [
              "Client-side loop বা error",
              "কোনো console error নেই; server-rendered stream স্রেফ কখনো শেষ হয়নি।",
            ],
          ],
          "caption": "মূল কারণ পাওয়ার আগে বাদ দেওয়া অনুমানগুলো।",
        },
      ],
    },
    {
      "heading": "Transaction pooler-এর পেছনে pipelining কেন ভেঙে যায়?",
      "body": [
        "Dashboard একসঙ্গে ছয়টি query পাঠায়, তার overview আরও নয়টি আর layout দুটি। পাঁচটি connection-এর pool-এ বাড়তিগুলো postgres.js-এর ভেতরে queue-তে দাঁড়াত, আর postgres.js queue-তে থাকা query-গুলো এখনো ব্যস্ত connection-এ pipeline করে পাঠায়, default হিসেবে প্রতি connection-এ 100টি পর্যন্ত। Login-পরবর্তী prefetch-এর সময় একটি instance এক সেকেন্ডে 24টি page render করেছিল, সবই একটি পাঁচ-connection pool দিয়ে।",
        "Supabase-এর transaction-mode pooler (Supavisor, port 6543) একটি server connection একটি client-কে দেয় শুধু একটি transaction-এর সময়টুকুর জন্য, আর Supabase-এর নিজস্ব postgres.js documentation সতর্ক করে যে transaction mode-এর সঙ্গে pipelining মিললে query ঝুলে যেতে পারে বা অমিল row ফেরত আসতে পারে। এটি এটাও উল্লেখ করে যে pipelining বন্ধ করার কোনো কার্যকর switch নেই: `max_pipeline: 0` transaction ভেঙে দেয়।",
        "Database log আটকে থাকা অবস্থা নিশ্চিত করেছিল। একটি ঝুলে থাকা page request শুরু হওয়ার ঠিক 300 সেকেন্ড পরে PostgreSQL একটি খোলা transaction-সহ client connection-এ অপ্রত্যাশিত end of file log করেছিল: যে মুহূর্তে Vercel function বন্ধ করল আর তার socket বন্ধ হলো।",
        {
          "steps": [
            "Prefetch-এর ঝাঁক: একটি instance-এ অনেক সমান্তরাল query",
            "postgres.js ব্যস্ত connection-এ queue-তে থাকা query pipeline করে",
            "Transaction pooler pipelined message-গুলোর ক্রম গুলিয়ে ফেলে",
            "একটি backend এমন message-এর অপেক্ষা করে যা কখনো আসে না",
            "কোনো query timeout নেই: ওই connection-এর প্রতিটি request 300 s অপেক্ষা করে",
          ],
          "caption": "কীভাবে একটি আটকে থাকা connection সাতটি timed-out request হয়ে উঠল।",
        },
      ],
    },
    {
      "heading": "কারণটি অনুমান না করে কীভাবে নিশ্চিত করা হলো?",
      "body": [
        "একটি instance গরম করার পর production-এ একটি নিয়ন্ত্রিত test: 30টি একযোগে health request, প্রতিটি একটি `select 1`। আঠাশটি আধা সেকেন্ডের কম সময়ে উত্তর দিয়েছে, একটি 3.9 সেকেন্ড আর একটি 14.1 সেকেন্ড নিয়েছে, যে instance একসঙ্গে তিনটি request সামলাচ্ছিল তাতে। একটি তুচ্ছ query কেবল তখনই আটকেছে যখন shared pool-এ query queue-তে দাঁড়িয়েছে, যা pipelining-এর পথ। ক্রমিক request, দশ মিনিট idle থাকার পরের request (ছয়টি probe, 0.16 থেকে 0.44 সেকেন্ড), আর সাধারণ local PostgreSQL-এ একই load কখনো আটকায়নি।",
      ],
    },
    {
      "heading": "সমাধান কী ছিল?",
      "body": [
        "প্রথমে configuration পরিবর্তন: application এখন Supabase-এর session-mode pooler দিয়ে connect করে, যেখানে প্রতিটি client connection-এর পুরো জীবনকাল একটি server connection-এর মালিক থাকে, তাই pipelining ও prepared statement কাজ করে। Session mode একযোগে client-এর সংখ্যা database-এর compute tier-এর pool size-এ সীমিত রাখে, এখানে 15, তাই প্রতি instance-এর pool তিনে নামানো হয়েছে। এতে পাঁচটি instance-এর জায়গা থাকে, যা 30টি একযোগে request-এ দেখা প্রায় তিনটির চেয়ে বেশি।",
        "Code পরিবর্তন নিশ্চিত করে যে ভবিষ্যতে এই ধরনের কোনো ব্যর্থতা platform-এর সীমা পর্যন্ত অপেক্ষা করতে পারবে না:",
        {
          "items": [
            "একটি watchdog প্রতিটি await করা query-কে একটি timeout-এর সঙ্গে race করায় (default হিসেবে 15 সেকেন্ড, transaction-এর জন্য 30)। Timeout হলে request একটি স্পষ্ট `DB_TIMEOUT` error আর অফুরন্ত skeleton-এর বদলে একটি \"please try again\" page দিয়ে ব্যর্থ হয়।",
            "একই timeout pool-টিকে recycle করে: shared pool ফেলে দেওয়া হয়, background-এ বন্ধ করা হয়, আর পরের request নতুন connection খোলে, তাই একটি মৃত connection আর কখনো দেওয়া হয় না। কোনো cancel request পাঠানো হয় না, কারণ postgres.js cancellation-কে অনির্ভরযোগ্য বলে document করে, আর pool তো এমনিতেই প্রতিস্থাপিত হচ্ছে।",
            "Vercel-এ connection-এর জীবনচক্র: 10 সেকেন্ডের idle timeout আর 10 মিনিটের সর্বোচ্চ আয়ু, আর একটি query শেষ হওয়ার পর idle connection বন্ধ না হওয়া পর্যন্ত Next.js `after()` দিয়ে instance-কে সচল রাখা হয়। Fluid Compute instance থেমে থাকার সময় খোলা রাখা একটি pooled socket আবার চালু হলে মৃত থাকে; Vercel-এর `attachDatabasePool` `pg`-এর জন্য এটাই করে, যা postgres.js সমর্থন করে না।",
            "একটি platform-স্তরের শেষ রক্ষা: প্রতিটি page ও route handler-এ `maxDuration = 60`, যাতে watchdog কোনো ক্ষেত্র মিস করলেও কিছুই 300 সেকেন্ড ধরে চলতে না পারে।",
          ],
        },
        "কোনো schema, privilege, Row Level Security বা data পরিবর্তন জড়িত ছিল না।",
      ],
    },
    {
      "heading": "postgres.js-এ watchdog কীভাবে implement করা হয়েছে?",
      "body": [
        "postgres.js query lazy: query await না করা পর্যন্ত কিছুই চলে না, আর query fragment কখনো নিজে await হয় না। Watchdog `sql` function-কে একটি `Proxy`-তে মুড়ে দেয়, প্রতিটি ফেরত আসা query-তে `then` প্রতিস্থাপন করে, আর timer শুরু করে কেবল যখন query সত্যিই await করা হয়, তাই fragment আর `sql.json`-এর মতো helper অক্ষত অবস্থায় পার হয়ে যায় এবং আসল database error অপরিবর্তিত অবস্থায় বেরিয়ে আসে।",
        {
          "caption": "Watchdog-এর মূল অংশ: একটি timer যা সবসময় clear হয়, আর মেয়াদ শেষে pool recycle।",
        },
        "`finally`-তে timer clear করা গুরুত্বপূর্ণ: যে timeout কখনো clear হয় না, তা query উত্তর দেওয়ার পরও event loop-কে ব্যস্ত রাখে। একটি আলাদা লেখায় আছে [একটি `Promise.race` timeout কী করে না](/blog/promise-race-timeout-leaks-postgres-connections): এটি অপেক্ষা থামায়, query নয়, আর সে কারণেই pool পুনর্ব্যবহার না করে recycle করা হয়।",
      ],
    },
    {
      "heading": "সমাধান কীভাবে যাচাই করা হলো?",
      "body": [
        "একটি নতুন integration test একটি আসল embedded PostgreSQL-এর বিপরীতে চলে: দ্রুত query, fragment আর helper আগের মতোই আচরণ করে, একটি ছোট timeout-এ `pg_sleep(2)` 1.5 সেকেন্ডের কম সময়ে `DB_TIMEOUT` দিয়ে ব্যর্থ হয়, transaction সীমিত থাকে, আর আসল error অপরিবর্তিত অবস্থায় পার হয়। পুরো suite, 163টি test, lint, typecheck আর একটি production build-সহ pass করেছে।",
        "Deployment-এর পর production-এ দশটি একযোগে health request সবই সফল হয়েছে, database latency 88 থেকে 134 ms-এর মধ্যে, সুরক্ষিত page-গুলো সঙ্গে সঙ্গে login page-এ redirect করেছে, আর কোনো route-এ কোনো request 300 সেকেন্ডের timeout-এ পৌঁছায়নি।",
      ],
    },
    {
      "heading": "Supabase-এর সঙ্গে postgres.js ব্যবহার করলে কী যাচাই করবেন?",
      "body": [
        {
          "items": [
            "Connection string কোন pooler mode ব্যবহার করে। Transaction mode (port 6543) আর postgres.js pipelining একসঙ্গে চলে না; session mode (port 5432) বা সরাসরি connection চলে।",
            "কোনো database অপেক্ষা সীমিত কি না। postgres.js-এ `connect_timeout` আছে কিন্তু কোনো query timeout নেই, তাই একটি ঝুলে থাকা query host যতক্ষণ অনুমতি দেয় ততক্ষণ অপেক্ষা করে।",
            "একটি timed-out connection আবার দেওয়া হতে পারে কি না। একই socket pool-এ থেকে গেলে শুধু অপেক্ষা থামানো যথেষ্ট নয়।",
            "Platform-এর নিজস্ব সর্বোচ্চ সীমা কত, আর একটি কম `maxDuration` একটি অদৃশ্য পাঁচ মিনিটের hang-কে একটি দৃশ্যমান এক মিনিটের error-এ পরিণত করবে কি না।",
          ],
        },
        "সম্পর্কিত RPOMS incident, যেখানে shift বদলের সময় একই pooler-এর connection ফুরিয়ে গিয়েছিল, তার বিবরণ আছে [Serverless scale-এ connection-pool নিঃশেষ হওয়া](/blog/supabase-connection-pool-exhaustion-supavisor-production)-এ।",
      ],
    },
  ],
  "related": [
    {
      "label": "Router Retest & Distribution প্রকল্প",
    },
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
