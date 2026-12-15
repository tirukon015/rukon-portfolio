// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "90 দিন analytics রাখা: pg_cron দিয়ে আগে roll up, তারপর মুছে ফেলা",
  "description": "বিস্তারিত analytics event নির্দিষ্ট সময় রাখা হয়, তারপর একটি নির্ধারিত PostgreSQL ফাংশন দৈনিক মোটে সারসংক্ষেপ করে মুছে দেয়। retention সেটিং, job এবং time-zone-এর আপস।",
  "tags": [
    "PostgreSQL",
    "pg_cron",
    "ডেটা retention",
    "Supabase",
    "গোপনীয়তা",
    "Analytics",
  ],
  "seoTitle": "pg_cron rollup দিয়ে analytics ডেটা retention",
  "sections": [
    {
      "heading": "সমস্যা: চিরকাল রেখে দেওয়া analytics একসময় দায় হয়ে দাঁড়ায়",
      "body": [
        "[rukon-link](/work/rukon-link), আমার QR লিংক পেজ, পেজ ভিউ ও লিংক ক্লিক রেকর্ড করে ডিভাইস, referrer, আনুমানিক অবস্থান এবং একটি hash করা নেটওয়ার্ক ঠিকানাসহ। এই বিস্তারিত তথ্য কয়েক সপ্তাহ কাজে লাগে, তারপর বেশিরভাগই ঝুঁকি: সুরক্ষার জন্য আরও ডেটা, অথচ তা থেকে পাওয়ার কিছু নেই। এর privacy পেজ প্রতিশ্রুতি দেয় যে বিস্তারিত analytics প্রায় 90 দিন পর মুছে ফেলা হয় এবং শুধু দৈনিক মোট রাখা হয়। এই নিবন্ধে দেখানো হয়েছে PostgreSQL-এর ভেতরেই সেই প্রতিশ্রুতি কীভাবে রক্ষা করা হয়, তাঁদের জন্য যাঁরা এমন একটি retention policy চান যা কোনো application server জেগে না থাকলেও চলে।",
      ],
    },
    {
      "heading": "ডেটা হিসেবে retention, admin panel থেকে সম্পাদনযোগ্য",
      "body": [
        "retention-এর মেয়াদগুলো একটি ছোট key/value settings টেবিলে `jsonb` হিসেবে থাকে, migration-এ `on conflict do nothing` দিয়ে seed করা, যাতে আবার চালালেও কোনো বদলানো মান কখনো overwrite না হয়:",
        {
          "head": [
            "সেটিং",
            "Default",
            "admin ফর্মে অনুমোদিত",
            "অর্থ",
          ],
          "rows": [
            [
              "analytics_retention_days",
              "90",
              "7 থেকে 730",
              "বিস্তারিত event কতদিন রাখা হয়",
            ],
            [
              "contact_retention_days",
              "0",
              "0 থেকে 3,650",
              "যোগাযোগের অনুরোধ কতদিন রাখা হয়; 0 মানে হাতে মুছে ফেলা পর্যন্ত",
            ],
          ],
        },
        "admin settings পেজটি একটি server action, যা সেভ করার আগে সাইন-ইন করা admin যাচাই করে এবং সংখ্যাগুলো validate করে। settings পেজে একটি বাটনও আছে যা purge সঙ্গে সঙ্গে চালায় এবং কতগুলো event ও অনুরোধ মুছেছে তা জানায়।",
      ],
    },
    {
      "heading": "purge: আগে সারসংক্ষেপ, তারপর মুছে ফেলা",
      "body": [
        "একটি PL/pgSQL ফাংশন, `link_purge()`, কাজটি করে। এটি দুটি সেটিং পড়ে, একটি দিনের শুরুতে cutoff হিসাব করে, তারপর cutoff-এর চেয়ে পুরোনো সবকিছু একটি দৈনিক টেবিলে roll up করে মুছে ফেলে:",
        {
          "caption": "rukon-link migration-এর link_purge() থেকে।",
        },
        "insert এবং delete একই ফাংশন কলের ভেতরে চলে বলে দুটো একই transaction-এ থাকে: হয় দুটোই ঘটে, নয়তো কোনোটিই নয়, তাই গণনা না করে কোনো event কখনো মোছা হয় না। `link_key`-কে coalesce করে খালি string করা হয়, কারণ এটি primary key-র অংশ এবং null হতে পারে না। যোগাযোগের retention মেয়াদ সেট করা থাকলে পুরোনো যোগাযোগের অনুরোধও মুছে ফেলা হয়। ফাংশনটি কতগুলো row মুছেছে তা ফেরত দেয়।",
        "যা টিকে থাকে তা ইচ্ছাকৃতভাবেই মোটা দাগের: প্রতিদিন, প্রতি event type এবং প্রতি লিংকে event-এর সংখ্যা ও আলাদা visitor-এর সংখ্যা। কোনো hash, user agent, referrer বা অবস্থান রাখা হয় না।",
      ],
    },
    {
      "heading": "pg_cron দিয়ে schedule করা, এবং এটি ছাড়াও টিকে থাকা",
      "body": [
        "Supabase-এ `pg_cron` extension আছে, তাই job-টি database-এর ভেতরেই একটি schedule অনুযায়ী চলে, কোনো বাইরের cron service বা জাগিয়ে তুলতে হয় এমন ফাংশন ছাড়াই। migration এটিকে schedule করে, এবং এমনভাবে লেখা যে ব্যর্থ না হয়ে সীমিতভাবে চলতে থাকে:",
        {
          "caption": "migration থেকে সরলীকৃত।",
        },
        "একই নামের বিদ্যমান job আগে unschedule করায় migration আবার চালানো নিরাপদ হয়। `pg_cron` না থাকলেও migration একটি notice দিয়ে সফল হয়, এবং admin panel-এর ম্যানুয়াল বাটন সেই ফাঁক পূরণ করে। job-টি প্রতিদিন 03:15 UTC-তে চলে, যা মালয়েশিয়ায় 11:15, এবং dashboard ফাংশনের মতোই এটি কেবল সার্ভারের service role-কে grant করা।",
      ],
    },
    {
      "heading": "time-zone ও গণনার আপস, সোজাসুজি বলা",
      "body": [
        "dashboard মালিকের time zone, Asia/Kuala_Lumpur-এ কাজ করে। purge তা করে না। `created_at::date` এবং `date_trunc('day', now())` দুটোই database session-এর time zone ব্যবহার করে, যা Supabase-এ বদলানো না হলে UTC। তাই roll up করা একটি \"দিন\" হলো UTC দিন, dashboard-এর স্থানীয় দিন থেকে আট ঘণ্টা সরে থাকা। এটা লেখার আগে আমি যাচাই করেছি কোথায় এর প্রভাব পড়ে, এবং আজকের হিসাবে প্রায় কোথাও পড়ে না: dashboard প্রতিটি range-এর জন্য বিস্তারিত event পড়ে, আর দৈনিক টেবিলটি শুধু সর্বকালের মোট পেজ ভিউয়ে যোগ করতে ব্যবহৃত হয়, যেখানে কোনো event কোন দিনের অধীনে রাখা হলো তাতে কিছু যায় আসে না।",
        "তবুও দুটি পরিণতি জেনে রাখা ভালো। retention মেয়াদের চেয়ে পেছনে যাওয়া কোনো dashboard range মুছে ফেলা দিনগুলোর জন্য কিছুই দেখায় না, কারণ chart শুধু বিস্তারিত event পড়ে; মোটগুলো রাখা হয়েছে, কিন্তু সেগুলো দিনভিত্তিকভাবে এখনো কিছুই দেখায় না। আর `visitors` কলামটি প্রতি UTC দিনে আলাদা। দিনগুলো যোগ করলে, অথবা বিরল ক্ষেত্রে upsert বিদ্যমান row-তে যোগ করলে, পাওয়া যায় দিনভিত্তিক ভিজিটের যোগফল, দিনজুড়ে আলাদা মানুষের সংখ্যা নয়। rollup কখনো কোনো chart-এ গেলে purge-এর উচিত dashboard-এর মতো একই স্থানীয় time zone অনুযায়ী ভাগ করা, এবং chart-এর উচিত জানানো যে যোগ করা visitor সংখ্যার অর্থ কী।",
        "roll up করে মুছে ফেলা সহজ, এবং এটি একটি গোপনীয়তার প্রতিশ্রুতিকে কারও মনে রাখার ওপর নয়, database-এর মাধ্যমে কার্যকর করে। বিস্তারিত সংখ্যাগুলো কীভাবে হিসাব হয় তা আছে [পুরো একটি analytics dashboard-এর জন্য একটি SQL ফাংশন](/blog/one-postgres-function-for-a-whole-analytics-dashboard) লেখায়, আর কোনো ব্যবসায়িক প্রশ্ন কোন ক্যালেন্ডারে করা হয় সেই প্রশ্নটি আছে [ব্যবসার দিন আর সার্ভারের দিন এক নয়](/blog/the-business-day-is-not-the-server-day) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
