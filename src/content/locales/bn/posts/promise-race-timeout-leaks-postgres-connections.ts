// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Promise.race timeout query বাতিল করে না, আর তাতেই আমার connection pool খালি হয়ে গিয়েছিল",
  "description": "Promise.race দিয়ে বানানো read deadline চলতে থাকা query-কে ফেলে চলে যায়, আর query তার pooled connection ধরে রাখে। Vercel-এ এটি কীভাবে নিজেকে বাড়িয়ে তুলেছিল, আর কোন সীমাগুলো এটি ঠিক করেছে।",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "Connection Pooling",
    "Vercel",
    "Timeout",
    "Node.js",
  ],
  "seoTitle": "Promise.race timeout কেন Postgres connection লিক করে",
  "sections": [
    {
      "heading": "দ্রুত একটি ডেটাবেস থেকেও প্রতি রিকোয়েস্টে আট সেকেন্ড",
      "body": [
        "RPOMS, একটি রাউটার রিফার্বিশমেন্ট লাইনের জন্য আমার তৈরি অপারেশনস সিস্টেম, Vercel-এ চলে এবং postgres.js দিয়ে Supabase PostgreSQL-এর সঙ্গে কাজ করে। প্রতিটি read-এর আট সেকেন্ডের deadline আছে; এর যুক্তি আছে [একটি স্টোরেজ ইন্টারফেস, তিনটি ব্যাকএন্ড](/blog/one-storage-interface-three-backends) লেখায়। ২০২৬ সালের আগস্টের শেষে আমি লাইভ সাইট মেপে দেখি `/admin` টানা ষোলোটি রিকোয়েস্টে 8.2 সেকেন্ডে উত্তর দিচ্ছে, আর এর ভেতরের প্রতিটি read deadline-এ গিয়ে হাল ছেড়ে দিচ্ছে। অথচ `/api/settings`, যা ঠিক একই settings query অন্য একটি function-এ, তাই অন্য একটি pool-এ চালাত, প্রায় এক সেকেন্ডের পাঁচ ভাগের এক ভাগ সময়ে উত্তর দিচ্ছিল।",
        "ডেটাবেস কখনো ধীর ছিল না। একটি pool এমন connection-এ ভরে গিয়েছিল যেগুলো উত্তর দিতে পারত না। লেখাটি তাদের জন্য, যারা ডেটাবেস কলকে `Promise.race` timeout-এ মুড়ে ধরে নিয়েছেন যে timeout কিছু একটা মুক্ত করে দেয়।",
      ],
    },
    {
      "heading": "Promise.race আসলে কী করে",
      "body": [
        "Deadline helper-টি query-কে একটি timer-এর সঙ্গে প্রতিযোগিতায় নামায় এবং timer জিতলে একটি fallback ফেরত দেয়:",
        {
          "caption": "মূল deadline-এর গঠন, সরলীকৃত।",
        },
        "এখানে কিছুই query বাতিল করে না। পেজ তার fallback নিয়ে এগিয়ে যায়, কিন্তু query তখনও চলছে এবং এর connection তখনও pool থেকে ধার করা অবস্থায় আছে। একটি code audit পরিণতিটা এক লাইনে বলেছিল: এমন দশটি দশ connection-এর একটি pool খালি করে দেয়, এদের পেছনের সবকিছু অপেক্ষা করে ও timeout হয়, আর তাদের প্রত্যেকে নিজেও একটি করে slot লিক করে। ব্যর্থতা নিজেকেই বাড়িয়ে তোলে।",
      ],
    },
    {
      "heading": "আটকে থাকা query-গুলো কোথা থেকে এসেছিল",
      "body": [
        "ধীর query-গুলো আসলে ধীর query ছিল না। Vercel-এর Fluid Compute দুটি রিকোয়েস্টের মাঝে একটি instance-কে freeze করে, সঙ্গে তার timer-গুলোকেও, ফলে যে timer একটি idle connection-কে অবসরে পাঠাত সেটি চলে না। এদিকে pooler যেসব connection-কে idle মনে করে সেগুলো বন্ধ করে দেয়। Instance যখন আবার সচল হয়, তখন সে এমন socket ধরে থাকে যেগুলোকে খোলা ভাবে কিন্তু আসলে খোলা নয়। এর একটিতে পাঠানো query এমন উত্তরের অপেক্ষায় থাকে যা কখনো আসবে না, আর TCP keep-alive বিষয়টি ধরতে function-কে যতক্ষণ বাঁচতে দেওয়া হয় তার চেয়ে অনেক বেশি সময় নেয়।",
        {
          "steps": [
            "Idle connection নিয়ে instance freeze হয়",
            "Pooler সেগুলো বন্ধ করে দেয়",
            "Instance সচল হয়; client তখনও socket-গুলোকে বিশ্বাস করে",
            "মৃত socket-এ পাঠানো query কখনো ফেরে না",
            "Deadline পার হয়; connection ধার করা অবস্থায়ই থাকে",
            "Pool ভরে যায়; সুস্থ query-গুলোও লাইনে দাঁড়িয়ে timeout হয়",
          ],
        },
      ],
    },
    {
      "heading": "চারটি সীমা, প্রতিটি একটি করে ফাঁক বন্ধ করে",
      "body": [
        "কোনো একটি সেটিং একা এটি ঠিক করে না, কারণ application স্তরের timeout driver বা server পর্যন্ত পৌঁছাতে পারে না। Pool এখন প্রতিটি স্তরে সীমাবদ্ধ:",
        {
          "head": [
            "সেটিং",
            "আগে",
            "এখন",
            "কেন",
          ],
          "rows": [
            [
              "`max_lifetime`",
              "10 মিনিট",
              "60 s",
              "মৃত socket জমানো pool জীবনের বেশিরভাগ সময় পার করে নয়, এক মিনিটে সেরে ওঠে",
            ],
            [
              "`idle_timeout`",
              "—",
              "5 s",
              "freeze হওয়ার সময় instance কদাচিৎ কোনো connection ধরে রাখে",
            ],
            [
              "`connect_timeout`",
              "10 s",
              "5 s",
              "ব্যর্থ connect 8 s deadline-এর পরে নয়, ভেতরেই error তোলে",
            ],
            [
              "`statement_timeout`",
              "নেই",
              "7 s",
              "app deadline-এর নিচে থেকে server সীমা ছাড়ানো query শেষ করে দেয়",
            ],
            [
              "`idle_in_transaction_session_timeout`",
              "নেই",
              "10 s",
              "খুলে আটকে যাওয়া transaction তার slot ধরে রাখতে পারে না",
            ],
          ],
        },
        "Connect timeout-এর খুঁটিনাটি সহজেই চোখ এড়িয়ে যায়। দশ সেকেন্ডে এটি কখনো আগে চলত না: read আট সেকেন্ডে হাল ছেড়ে দিত, তার promise ফেলে দিত এবং connection ধার করা অবস্থায় রেখে দিত, ফলে প্রতিবার আটকে যাওয়ায় একটি pool slot হারাত, এমন কোনো error উঠত না যা pool ফিরিয়ে নিতে পারে। পাঁচে এটি deadline-এর ভেতরে পড়ে।",
        "Statement timeout ইচ্ছাকৃতভাবে application deadline-এর নিচে রাখা হয়েছে, যাতে প্রতিযোগিতায় ডেটাবেস জেতে। Server যখন একটি query বাতিল করে, driver-এর promise reject হয়, connection সরাসরি pool-এ ফিরে যায়, আর caller খালি ফলাফলের মতো দেখতে একটি fallback-এর বদলে লগ করার মতো একটি সত্যিকারের error পায়।",
        {
          "caption": "RPOMS Postgres client থেকে, মন্তব্য বাদ দিয়ে। প্রতিটি মান environment variable দিয়ে override করা যায়।",
        },
      ],
    },
    {
      "heading": "যে অংশ pooler-এর ওপর নির্ভর করে",
      "body": [
        "Server-পাশের দুটি timeout startup parameter হিসেবে পাঠানো হয়। যে pooler এগুলো এগিয়ে দেয়, সে প্রতিটি connection-এ এগুলো প্রয়োগ করে। Supabase-এর pooler transaction mode-এ এগুলো গ্রহণ করে কি না তা আমি যাচাই করিনি, আর সেপ্টেম্বরের incident নোটে এটি অপরীক্ষিত হিসেবে লেখা আছে। যদি না করে, application deadline বরাবরের মতো শেষ রক্ষাকবচ হিসেবে থাকেই, তাই আগের চেয়ে খারাপ কিছু হয় না, তবে তখন লিকের সমাধান কেবল lifetime ও connect সীমার মতোই কার্যকর।",
        "যাচাইটি deployment-এ একটিমাত্র statement: `SHOW statement_timeout;`। যে রিলিজ এই সেটিংগুলো বদলায়, তার যেকোনো চেকলিস্টে এটি থাকা উচিত।",
        {
          "items": [
            "JavaScript timeout একটি promise ফেলে দেয়; এটি connection মুক্ত করে না।",
            "Application deadline-এর নিচে server-পাশের `statement_timeout` রাখুন, এবং যাচাই করুন pooler এটি এগিয়ে দেয় কি না।",
            "`connect_timeout` read deadline-এর ভেতরে রাখুন, যাতে ব্যর্থ connect লিক হওয়া slot না হয়ে error হয়।",
            "যেসব প্ল্যাটফর্ম instance freeze করে, সেখানে connection lifetime ও idle সময় কঠোরভাবে সীমিত করুন; কাছের ডেটাবেসে আবার connect করতে কয়েক মিলিসেকেন্ড লাগে।",
          ],
        },
        "Pool-এর আকার আর pooler mode-ও সমান গুরুত্বপূর্ণ; যেদিন এ দুটি মেলেনি তার কথা আছে [EMAXCONNSESSION postmortem](/blog/supabase-session-pooler-emaxconnsession-postmortem)-এ। সিস্টেমটির বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
