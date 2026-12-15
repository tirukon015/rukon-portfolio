// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Serverless-এ পাবলিক endpoint-এর rate limiting, ঠিকানার HMAC দিয়ে key করা",
  "description": "Vercel-এ একটি বেনামি upload endpoint-এর জন্য দুটি স্তর: একটি সৎ in-memory burst limiter, আর Postgres-এ HMAC দিয়ে key করা টেকসই ঘণ্টাভিত্তিক গণনা, যাতে ঠিকানা কখনো সংরক্ষিত না হয়।",
  "tags": [
    "Rate Limiting",
    "Serverless",
    "Vercel",
    "PostgreSQL",
    "HMAC",
    "গোপনীয়তা",
  ],
  "seoTitle": "IP-এর HMAC দিয়ে key করা serverless rate limiting",
  "sections": [
    {
      "heading": "Redis ছাড়া, ঠিকানা সংরক্ষণ ছাড়া rate limiting",
      "body": [
        "লেখাটি তাদের জন্য, যাদের serverless প্ল্যাটফর্মে একটি পাবলিক endpoint আছে এবং যারা নতুন কোনো datastore যোগ না করে এবং ভিজিটরদের IP ঠিকানার লগ না রেখে অপব্যবহার ধীর করতে চান। [RPOMS AI](/work/rpoms-ai)-এর ছবি পরীক্ষকের কোনো অ্যাকাউন্ট লাগে না, এটি প্রতিটি upload decode করে এবং একটি vision মডেলকে কল করতে পারে, তাই সাইটে এটিই সবচেয়ে সুরক্ষার যোগ্য endpoint ছিল।",
        "এটি দুটি স্তর ব্যবহার করে, কারণ সহজ একক স্তর, অর্থাৎ memory-তে একটি counter, serverless-এ দেখতে যা মনে হয় তা বোঝায় না। এই সীমাগুলোর চারপাশের upload যাচাইয়ের কথা আছে [একটি পাবলিক ছবি upload শক্ত করা](/blog/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding) লেখায়।",
      ],
    },
    {
      "heading": "প্রথম স্তর: একটি in-memory sliding window, যা নিজের সীমা স্বীকার করে",
      "body": [
        "প্রথম পরীক্ষাটি function-এর memory-তে একটি `Map`-এ রাখা sliding-window limiter। ডিফল্টভাবে এটি যেকোনো 5 মিনিটে প্রতি ঠিকানায় 12টি পরীক্ষা অনুমোদন করে, যা একটি environment variable দিয়ে বদলানো যায়। এর header মন্তব্যটিই সবচেয়ে কাজের অংশ, কারণ এটি সোজাসুজি বলে দেয় এটি কী। Serverless প্ল্যাটফর্মে window থাকে একটি warm instance-এর memory-তে, তাই counter একটি deployment-এ একটি নয়, প্রতি instance-এ একটি। অনেক cold start জুড়ে ছড়িয়ে থাকা একটি client কার্যত বেশি সীমা পায়।",
        "তবুও এটি রাখার মূল্য আছে। এটি সাধারণ ক্ষেত্রটি থামায়, অর্থাৎ একটিমাত্র client একটি endpoint-এ বারবার আঘাত করছে, আর request path-এ কোনো network call ছাড়াই। পরে একটি shared counter এর জায়গা নিলেও interface বদলায় না। নকশার দুটি খুঁটিনাটি সহজেই চোখ এড়িয়ে যায়:",
        {
          "items": [
            "প্রত্যাখ্যাত চেষ্টা রেকর্ড করা হয় না। রেকর্ড করা হলে যে client বারবার আঘাত করতেই থাকে, সে নিজের window চিরকাল সামনে ঠেলে দিত, আর আক্রমণ চলতে থাকা অবস্থায় lockout কখনো উঠত না। এতে একই ঠিকানা ব্যবহারকারী একজন বৈধ ব্যবহারকারীও শাস্তি পান, আর আক্রমণকারী তাকে আটকে রাখার একটি উপায় পেয়ে যায়।",
            "Memory সীমিত। নইলে key বদলাতে থাকা একজন আক্রমণকারী map-টিকে সীমাহীনভাবে বাড়াতে পারত, ফলে throttle-ই instance-কে নিঃশেষ করার একটি উপায় হয়ে যেত। Map-এ সর্বোচ্চ 10,000টি key রাখা যায়। যেহেতু একটি `Map` insertion-এর ক্রম রাখে এবং প্রতিটি অনুমোদিত রিকোয়েস্ট তার key আবার insert করে, সবচেয়ে পুরোনো idle key-গুলো আগে বাদ পড়ে। সীমা পেরোলে limiter ভুলে যায়। Process মারা যায় না।",
          ],
        },
        {
          "caption": "src/lib/rate-limit.ts থেকে।",
        },
      ],
    },
    {
      "heading": "দ্বিতীয় স্তর: ডেটাবেসে একটি টেকসই ঘণ্টাভিত্তিক গণনা",
      "body": [
        "আসল সীমা থাকে Postgres-এ। প্রতিটি পরীক্ষা আগে থেকেই একটি সারি হিসেবে সংরক্ষিত হয়, তাই টেকসই সীমা কেবল এই client-এর সাম্প্রতিক সারিগুলোর গণনা: ডিফল্টভাবে ঘণ্টায় 40টি, এটিও বদলানো যায়। Sync-এ রাখার মতো আলাদা কোনো counter টেবিল নেই।",
        {
          "caption": "countRecentChecks-এর পেছনের query (parameter সরলীকৃত), যা (client_hash, created_at DESC)-এর ওপর একটি index দিয়ে সমর্থিত।",
        },
        "যেহেতু এটি সব instance জুড়ে সারি গোনে, আক্রমণকারী যত cold start-ই ঘটাক, এটি টিকে থাকে। এর খরচ প্রতি রিকোয়েস্টে একটি indexed query, যা endpoint এমনিতেই করে, কারণ সে পরীক্ষাটি লিখতে যাচ্ছে।",
      ],
    },
    {
      "heading": "HMAC দিয়ে key করা, কখনো ঠিকানা দিয়ে নয়",
      "body": [
        "টেকসই স্তরের জন্য ডেটাবেসে সংরক্ষিত, প্রতি client-এর একটি স্থির key দরকার। IP ঠিকানা সংরক্ষণ করলে কে পরীক্ষক ব্যবহার করেছে তার একটি লগ তৈরি হতো। তার বদলে key হলো server-এর session secret দিয়ে ঠিকানার HMAC-SHA256, 32টি hex অক্ষরে ছেঁটে দেওয়া:",
        {
          "caption": "src/app/api/check/route.ts থেকে (template string-কে concatenation হিসেবে লেখা)।",
        },
        "একটি IPv4 ঠিকানার সাধারণ SHA-256 যথেষ্ট হতো না, কারণ ঠিকানা মাত্র প্রায় চারশো কোটি, আর প্রতিটিই আগে থেকে hash করে রাখা যায়। Secret ছাড়া keyed HMAC এভাবে উল্টানো যায় না। `client:` prefix secret-এর এই ব্যবহারকে অন্য ব্যবহার, যেমন session sign করা, থেকে আলাদা করে। একই primitive, ছদ্মনাম দেওয়ার বদলে sign করার কাজে, দেখা যায় [লাইব্রেরি ছাড়া HMAC-signed session cookie](/blog/hmac-signed-session-cookies-without-a-library) লেখায়।",
        "ঠিকানাটি নিজে আসে `X-Forwarded-For` থেকে। সাধারণভাবে ওই header জাল করা যায়, কিন্তু Vercel-এ প্ল্যাটফর্ম নিজে এটি সেট করে এবং সবচেয়ে বাঁয়ের এন্ট্রিটিই আসল client। এমন header না থাকলে key একটিমাত্র ধ্রুব মানে ফিরে যায়। ফলে proxy ছাড়া একটি deployment কাউকে না থামিয়ে বরং সবাইকে একসঙ্গে throttle করে, যা রক্ষণশীল ব্যর্থতা।",
      ],
    },
    {
      "heading": "ব্যর্থতার ধরন, সোজাসুজি বলা",
      "body": [
        {
          "head": [
            "পরিস্থিতি",
            "আচরণ",
          ],
          "rows": [
            [
              "Burst সীমা অতিক্রম",
              "body পড়ার আগেই Retry-After সহ 429",
            ],
            [
              "ঘণ্টাভিত্তিক সীমা অতিক্রম",
              "সাধারণ একটি বার্তাসহ 429",
            ],
            [
              "গণনার জন্য ডেটাবেসে পৌঁছানো যাচ্ছে না",
              "পরীক্ষা তবুও চলে, কিন্তু কিছু সংরক্ষিত হয় না এবং কোনো id ফেরত আসে না",
            ],
            [
              "একটি client থেকে অনেক cold start",
              "Burst সীমা দুর্বল হয়; ঘণ্টাভিত্তিক সীমা তবুও টিকে থাকে (যতক্ষণ ডেটাবেস চালু)",
            ],
          ],
        },
        "তৃতীয় সারিটি একটি ইচ্ছাকৃত বিনিময়। ডেটাবেস বন্ধ থাকলে endpoint fail closed-ও হয় না, কিছু সংরক্ষণও করে না। ওই সময়ে টেকসই সীমা বন্ধ থাকে, আর শুধু in-memory সীমাই endpoint-কে রক্ষা করে। যে টুলের production-এ কোনো সক্রিয় মডেল নেই এবং এখনো লাইনে সত্যিকারের ব্যবহার নেই, তার জন্য প্রতিটি রিকোয়েস্ট প্রত্যাখ্যান করার চেয়ে পেজটি চালু রাখা বেশি কাজের বলে বিবেচিত হয়েছে। সত্যিকারের ট্রাফিক থাকা সিস্টেম ভিন্ন সিদ্ধান্ত নিতে পারে। Rate limit খরচের সুরক্ষাও নয়: খরচের সীমা টানতে আলাদা একটি টেকসই counter লাগত, আর আজ তেমন কিছু প্রয়োগ করা হয় না।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রজেক্ট",
    },
  ],
};
