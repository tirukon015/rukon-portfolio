// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "কিছুই বদলায়নি, তবু production বন্ধ: pause হওয়া free-tier database",
  "description": "কোনো deploy বা config পরিবর্তন ছাড়াই admin sign-in 503 দিচ্ছিল, কিছুই save হচ্ছিল না। credential ছাড়া একটি request-এ database outage আর ভুল credential আলাদা করা যায়।",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Incident",
    "Vercel",
    "Runbook",
    "Debugging",
  ],
  "seoTitle": "Supabase Free Tier pause: outage নির্ণয়",
  "sections": [
    {
      "heading": "লক্ষণ: \"Admin-এ ঢুকতে পারছি না\"",
      "body": [
        "এই ছোট নোটটি তাঁদের জন্য, যাঁরা free-tier hosted Postgres-এ একটি ছোট app চালান এবং নিজেদের দিক থেকে কোনো পরিবর্তন ছাড়াই সেটিকে ব্যর্থ হতে দেখেন। 20 September 2026-এ [RPOMS AI](/work/rpoms-ai)-এর production admin sign-in-এর জবাবে 503, \"Sign-in is temporarily unavailable\" দিতে শুরু করে। একই সময়ে প্রতিটি public photo check `saved: false` সহ এবং কোনো id ছাড়া ফিরে আসছিল।",
        "ঝামেলার দিকটি ছিল এই যে \"Admin-এ ঢুকতে পারছি না\"-এর দুটি সম্পূর্ণ ভিন্ন কারণ আছে, যা login form থেকে একই রকম দেখায়: ভুল credential, অথবা এমন একটি database যাতে পৌঁছানো যাচ্ছে না। একটি আরও সাবধানে টাইপ করলেই ঠিক হয়। অন্যটি application থেকে একেবারেই ঠিক করা যায় না।",
      ],
    },
    {
      "heading": "কিছুই বদলায়নি",
      "body": [
        "প্রমাণ deployment-কে বাদ দিয়ে দিল। 16:27-এ write সফল হয়েছিল। 17:55-এর মধ্যে database-এ পৌঁছানো যাচ্ছিল না। এই দুই সময়ের মধ্যে কোনো deployment database code-এ হাত দেয়নি, এবং Vercel-এর প্রতিটি environment variable উপস্থিত ও অপরিবর্তিত ছিল। Code ও configuration যখন অপরিবর্তিত থাকে অথচ আচরণ বদলায়, তখন কারণটি তাদের বাইরে।",
        "সবচেয়ে সম্ভাব্য কারণ, এবং সেই সময়ে এভাবেই record করা হয়েছিল, ছিল database project নিজেই। একটি free-tier Supabase project কিছু সময় নিষ্ক্রিয় থাকার পর pause হয়ে যায়, এবং dashboard থেকে হাতে resume করতে হয়। দুই দিন পর, 22 September-এ, production database আবার পৌঁছানো যাচ্ছে এবং write করছে বলে যাচাই করা হয়।",
      ],
    },
    {
      "heading": "সাইটটি কেন ভেঙে না পড়ে আংশিক সচল ছিল",
      "body": [
        "Application-টি database ছাড়াও কাজ চালিয়ে যাওয়ার মতো করে তৈরি, আর সেটাই outage-টিকে ভুল বোঝা সহজ করে দিয়েছিল। প্রতিটি database call একটি function-এর মধ্য দিয়ে যায়, যা বাকি migration একবার চালায় এবং তারপর একটি client return করে। Database-এ পৌঁছানো না গেলে সেই function একটি raw driver error-এর বদলে নির্দিষ্ট `DatabaseUnavailableError` throw করে।",
        "Sign-in route সেই error ধরে এবং একটি নিরপেক্ষ বার্তাসহ 503 return করে। Public check এটিকে ভিন্নভাবে ধরে। Rate-limit count ব্যর্থ হলেও check চলতে থাকে: photo-র quality check ও analysis তখনো হয়, কিন্তু কিছুই সংরক্ষিত হয় না, এবং response-এ লেখা থাকে `saved: false`। ব্যবহারকারীরা উত্তর পেতে থাকলেন, যা তাঁদের জন্য ভালো। কিন্তু এতে যিনি sign in করার চেষ্টা করছিলেন না, তাঁর কাছ থেকে outage-টি লুকিয়েও রইল।",
      ],
    },
    {
      "heading": "একটি request যা দুটি ক্ষেত্রকে আলাদা করে",
      "body": [
        "Runbook-এ এখন একটি request আছে, যার জন্য কোনো আসল credential লাগে না। অস্তিত্বহীন একটি account দিয়ে sign-in post করুন:",
        {},
        {
          "head": [
            "Response",
            "অর্থ",
          ],
          "rows": [
            [
              "401, বার্তা: \"Invalid username or password.\"",
              "Database উত্তর দিয়েছে। এটি ব্যবহারকারীকে খুঁজেছে এবং কিছু পায়নি। সমস্যাটি credential-এ।",
            ],
            [
              "503, বার্তা: \"Sign-in is temporarily unavailable.\"",
              "Database-এ পৌঁছানো যায়নি। কোনো credential-ই কাজ করবে না।",
            ],
          ],
        },
        "এটি কাজ করে কারণ একটি ব্যর্থ lookup-এর জন্যও একটি সচল database লাগে। একই Origin header যোগ করা হয়, কারণ API cross-origin write প্রত্যাখ্যান করে।",
        "সমস্যা database-এ হলে runbook-এ যাচাইয়ের ক্রম হলো: প্রথমে Supabase dashboard, project pause হয়েছে কি না, যা সবচেয়ে সাধারণ কারণ; তারপর কোনো usage বা connection limit-এ পৌঁছানো হয়েছে কি না; তারপর production environment-এ `DATABASE_URL` এখনো আছে কি না, কারণ সেটি সরিয়ে ফেললেও একই 503 আসে। Runbook-এর নোটটি সোজাসাপ্টা এবং সঠিক: application-এর কোনো কিছুই এটি ঠিক করতে পারে না, এর সমাধান হয় Supabase-এ।",
      ],
    },
    {
      "heading": "কোন database দেখছেন তা জানা",
      "body": [
        "একটি সম্পর্কিত পরিবর্তন অনুসন্ধানকে দ্রুত করেছে। Startup-এ app এখন database-এর পরিচয় log করে, অর্থাৎ host ও hosted project reference, যা credential বাদ দিয়ে connection string থেকে parse করা হয়, এবং admin dashboard-এও একই তথ্য দেখায়। RPOMS AI এমন একটি আলাদা সিস্টেমের পাশে থাকে, যার নিজস্ব database আছে। App আসলে কোন project-এর সাথে যুক্ত তা একটি log line থেকে নিশ্চিত করতে পারলে \"আমি কি আদৌ ঠিক জিনিসটা দেখছি\" ধরনের পুরো এক শ্রেণির বিভ্রান্তি দূর হয়। ভিন্ন ধরনের একটি connection ব্যর্থতা [session pooler postmortem](/blog/supabase-session-pooler-emaxconnsession-postmortem)-এ আলোচনা করা হয়েছে।",
        "Testing পর্যায়ে থাকা একটি tool-এর জন্য free tier একটি যুক্তিসঙ্গত পছন্দ। RPOMS AI-এর production-এ কোনো model সক্রিয় নেই এবং আসল line-এর photo-তে এটি ব্যবহার করা হয়নি। কিন্তু নিজে থেকে pause হয়ে যাওয়া free-tier project-এর জন্য দরকার হয় নিয়মিত traffic, একটি scheduled keep-alive, অথবা এরকম একটি runbook entry, যাতে পরের জন অ্যাপ্লিকেশনের code-এ এক ঘণ্টা নষ্ট না করেন।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রকল্প",
    },
  ],
};
