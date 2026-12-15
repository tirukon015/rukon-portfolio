// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "পুরো একটি analytics ড্যাশবোর্ডের জন্য একটি SQL function",
  "description": "ছোট একটি analytics ড্যাশবোর্ডের প্রতিটি অঙ্ক, মোট, ফাঁকহীন time series ও র‍্যাঙ্ক করা breakdown, একটি PostgreSQL function থেকে একটি JSON ডকুমেন্ট হিসেবে, মালিকের time zone-এ।",
  "tags": [
    "PostgreSQL",
    "SQL",
    "Supabase",
    "অ্যানালিটিক্স",
    "JSONB",
    "টাইম জোন",
  ],
  "seoTitle": "একটি Postgres function-এ পুরো ড্যাশবোর্ড",
  "sections": [
    {
      "heading": "সমস্যা: এক ডজন সংখ্যা, এক ডজন round trip",
      "body": [
        "[rukon-link](/work/rukon-link), আমার QR লিংক পেজ, এর admin ড্যাশবোর্ড একটি নির্বাচিত সময়সীমার জন্য view, visit, unique visitor, link click আর contact request দেখায়, সঙ্গে একটি traffic chart, প্রতিটি link-এর অঙ্ক, আর source, device, operating system, browser, দেশ ও শহর অনুযায়ী র‍্যাঙ্ক করা breakdown। স্বাভাবিক উপায়ে বানালে সেটি server থেকে এক ডজন query, প্রতিটি database-এ একটি round trip। এই লেখায় দেখিয়েছি আমি যে বিকল্প ব্যবহার করেছি: একটি PostgreSQL function, `link_dashboard`, যা সবকিছু হিসাব করে একটিমাত্র `jsonb` ডকুমেন্ট হিসেবে ফেরত দেয়। লেখাটি তাঁদের জন্য যাঁরা Supabase বা সাধারণ PostgreSQL-এ ছোট একটি ড্যাশবোর্ড বানাচ্ছেন।",
      ],
    },
    {
      "heading": "signature: ঢোকে লোকাল ক্যালেন্ডারের তারিখ, বেরোয় একটি JSON ডকুমেন্ট",
      "body": [
        {},
        "input হলো ক্যালেন্ডারের তারিখ, অন্তর্ভুক্তিমূলক, ড্যাশবোর্ড পড়া মানুষটি যেভাবে বোঝেন, সঙ্গে তিনি যে time zone-এ আছেন। \"আজ\" মানে Kuala Lumpur-এর আজ, UTC-র আজ নয়। Next.js server মালিকের time zone থেকে সময়সীমা বের করে (আজ, গতকাল, সাত বা ত্রিশ দিন, এই মাস, বা এক বছরে সীমিত একটি কাস্টম সীমা, যাতে একটি টাইপো পুরো টেবিল স্ক্যান করতে না পারে) এবং Supabase-এর RPC দিয়ে function-টি একবার call করে।",
        "`language sql` আর `stable` PostgreSQL-কে জানায় যে function-টি কেবল পড়ে। `set search_path = public` নাম খোঁজার পদ্ধতি স্থির করে দেয়, যা যেকোনো function-এর জন্য একটি বিবেচক অভ্যাস, যাতে caller-এর search path দিয়ে একে অন্যদিকে ঘোরানো না যায়।",
      ],
    },
    {
      "heading": "লোকাল তারিখকে নির্দিষ্ট মুহূর্তে রূপান্তর",
      "body": [
        "প্রথম CTE তারিখগুলোকে timestamp-এর একটি half-open সীমায় রূপান্তর করে, আর একটি bucket-এর আকার বেছে নেয়:",
        {},
        "`date::timestamp at time zone p_tz` মধ্যরাতকে সেই zone-এর লোকাল সময় হিসেবে পড়ে এবং নির্দিষ্ট মুহূর্তটি ফেরত দেয়। শেষ সীমা হলো `p_to`-এর পরের দিনের শুরু, তাই filter হয় `created_at >= t0 and created_at < t1`, মধ্যরাতে কোনো off-by-one নেই, কোনো `23:59:59` নেই। একটি দিন chart হয় ঘণ্টা ধরে, এর চেয়ে লম্বা যেকোনো কিছু দিন ধরে। এটি সেই একই ধারণা যা নিয়ে লিখেছি [ব্যবসার দিন আর server-এর দিন এক নয়](/blog/the-business-day-is-not-the-server-day) লেখায়: query লেখার আগে ঠিক করুন প্রশ্নটি কোন ক্যালেন্ডারে করা হচ্ছে।",
      ],
    },
    {
      "heading": "কোনো bucket বাদ না পড়া একটি time series",
      "body": [
        "কেবল বিদ্যমান row থেকে বানানো chart traffic-হীন ঘণ্টা বা দিনগুলো বাদ দেয়, আর bar-গুলো এমনভাবে কাছাকাছি চলে আসে যেন শান্ত সময়টি কখনো ছিলই না। `generate_series` সীমার প্রতিটি bucket তৈরি করে, আর page view-গুলো এর সঙ্গে left-join করা হয়:",
        {
          "caption": "rukon-link migration থেকে। খালি bucket শূন্য হিসেবে ফেরে।",
        },
        "bucketing-ও হয় লোকাল সময়ে: `created_at at time zone p_tz` truncate করার আগে প্রতিটি সংরক্ষিত মুহূর্তকে লোকাল ঘড়ির সময়ে ফিরিয়ে আনে, তাই Kuala Lumpur-এ 00:30-এর একটি event সঠিক দিনে পড়ে।",
      ],
    },
    {
      "heading": "মানুষ গোনা, আর ডকুমেন্ট তৈরি",
      "body": [
        "একজন unique visitor হলো `count(distinct coalesce(visitor_id, ip_hash))`: থাকলে ভিজিটরের browser storage-এর random id, নইলে দৈনিক salted IP hash। visit হলো আলাদা আলাদা session id। দুটিই আনুমানিক, আর ড্যাশবোর্ড অন্য কিছু হওয়ার ভান করে না।",
        "শেষ `select` `jsonb_build_object` দিয়ে একটি object তৈরি করে: পাঁচটি মোটের একটি overview, series, প্রতিটি link-এর click আর contact request তাদের unique user সহ, আর প্রতিটি breakdown লেবেল ও সংখ্যার একটি `jsonb_agg` হিসেবে, সাজানো ও সীমিত (শীর্ষ দশটি source, দেশ ও শহর, শীর্ষ আটটি browser ও operating system)। অনুপস্থিত মান বাদ না দিয়ে \"Unknown\" বা \"Direct / Unknown\" লেবেল দেওয়া হয়, আর `coalesce(..., '[]'::jsonb)` খালি সীমার জন্য null নয়, খালি array ফেরত দেয়, ফলে frontend-এ কোনো বিশেষ ক্ষেত্র নেই। সর্বকালের page-view মোট বর্তমান event-গুলোকে পুরোনো event মুছে ফেলার পর রাখা দৈনিক মোটের সঙ্গে যোগ করে।",
      ],
    },
    {
      "heading": "টেবিলগুলোর মতোই সুরক্ষিত",
      "body": [
        "function-টি `public`, `anon` আর `authenticated` থেকে revoke করা এবং কেবল `service_role`-কে grant করা, ঠিক যেমন এটি যে টেবিলগুলো পড়ে, যেগুলোতে Row Level Security চালু এবং কোনো policy নেই। কেবল Next.js server, caller যে সাইন-ইন করা admin তা যাচাইয়ের পর, এটি call করতে পারে। server ফলাফল ফেরত দেয় `Cache-Control: private, no-store` দিয়ে।",
        "এর বিনিময় হলো logic থাকে SQL-এ, যা অনেকের কাছে TypeScript-এর চেয়ে কম পরিচিত, আর বদলায় deploy-এ নয়, migration-এ। যে ড্যাশবোর্ডের সব অঙ্ক একটি টেবিল থেকে আসে এবং একে অপরের সঙ্গে মিলতে হয়, তার জন্য এক round trip-এ একটি সামঞ্জস্যপূর্ণ snapshot সার্থক ছিল। আমি এর benchmark করিনি; এই পেজের traffic-এ যেকোনো পদ্ধতিই দ্রুত হতো। event-গুলো কীভাবে টেবিলে আসে, তা আছে [Cookie ছাড়া First-Party Analytics](/blog/cookieless-first-party-analytics-with-a-daily-salted-ip-hash) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
