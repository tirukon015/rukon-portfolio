// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Backup ছাড়া plan-এ database backup, আর একমুখী staging refresh",
  "description": "Free plan-এর একটি production Supabase database-এর জন্য আমার তৈরি পদ্ধতি ও script: read-only JSON export, শুধু staging-এ restore, আর নাম গোপন রাখা refresh।",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Backup",
    "Disaster recovery",
    "Staging",
    "Node.js",
  ],
  "seoTitle": "Free plan-এ Supabase backup করা",
  "sections": [
    {
      "heading": "একমাত্র কপি ছিল live database",
      "body": [
        "24 September 2026-এ RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি operations system, তার backup document শুরু হয়েছিল একটি অস্বস্তিকর অবস্থা দিয়ে: production database-এর কোনো backup ছিল না। Supabase project-টি ছিল Free plan-এ, যাতে কোনো project backup নেই, repository-র কোনো কিছু কখনো একটি backup নেয়নি, আর programme-এর রেকর্ডের একমাত্র কপি ছিল live database নিজেই।",
        "এই লেখায় সেই পরিস্থিতির জন্য আমার লেখা পদ্ধতি আর script-এর বর্ণনা আছে। এটি একটি design আর একটি runbook, আর কোনটি পরীক্ষা করা হয়েছে আর কোনটি হয়নি সে বিষয়ে আমি সুনির্দিষ্ট থাকব। এটি তাদের জন্য, যারা free database tier-এ একটি আসল system চালাচ্ছেন এবং paid plan আসার আগে তার নিচে একটি ন্যূনতম ভিত্তি দরকার।",
      ],
    },
    {
      "heading": "প্রতিটি table-এর একটি read-only export",
      "body": [
        "`npm run db:export` public schema-র প্রতিটি table `backups/<timestamp>/<table>.json`-এ লেখে, সঙ্গে row count সহ একটি `manifest.json`। এটি শুধু `information_schema` আর প্রতিটি table-এর বিপরীতে `SELECT` পাঠায়। Table-গুলোর তালিকা দেওয়া থাকে না, খুঁজে বের করা হয়, তাই পরের কোনো release-এ যোগ হওয়া table script edit না করেই ধরা পড়ে। Output folder git-ignored, কারণ operational ডেটা repository-তে থাকার কথা নয়।",
        {
          "caption": "Connection string শুধু command-এ যায়, আর কোথাও নয়।",
        },
        "এরপর runbook একজন মানুষকে মোটামুটি প্রত্যাশার সঙ্গে manifest মিলিয়ে পড়তে বলে, যেমন report কয়েক দশকে আর stock adjustment কয়েকশোতে। যে table-এ ডেটা আছে বলে জানা, সেখানে শূন্য row মানে export ভুল, আর নির্দেশনা হলো থেমে সেটা জানানো। এরপর folder-টি encrypt করে machine-এর বাইরে কপি করা হয়, অন্তত ত্রিশ দিনেরটা রাখা হয়, আর deployment-এর আগের export রাখা হয় যতদিন সেই deployment production-এ থাকে। প্রতিটি export তার তারিখ, row count, অবস্থান আর কে নিয়েছেন তা সহ রেকর্ড করা হয়।",
      ],
    },
    {
      "heading": "যে backup কখনো restore হয়নি, তা শুধুই একটি আশা",
      "body": [
        "এই লাইনটি runbook-এ আছে কারণ এই অংশটিই সবচেয়ে বেশি বাদ পড়ে। Restore প্রমাণ করতে গিয়ে production-এ হাত দেওয়া চলবে না, তাই restore script এমনভাবে তৈরি যে সেটি তা পারেই না। এটি আলাদা একটি staging connection variable পড়ে, production project-এর নাম বলে এমন যেকোনো target প্রত্যাখ্যান করে, একটি স্পষ্ট `--confirm-staging` flag চায়, আর কখনো audit log কপি করে না। এর বিকল্প হলো export-টি একটি local in-process PostgreSQL-এ load করা।",
        "মূল export script তার header-এ বলে যে restore ইচ্ছে করেই এর কোনো flag নয়: ডেটা ফিরিয়ে আনা একটি runbook সহ সিদ্ধান্ত, কোনো script-এর option নয়। এ কারণেই export আর restore আলাদা connection variable সহ আলাদা command।",
      ],
    },
    {
      "heading": "একমুখী staging refresh",
      "body": [
        "একই দুটি script মিলে তৈরি হয় `npm run staging:refresh -- --confirm-staging`, যা production একটি staging database-এ কপি করে:",
        {
          "steps": [
            "Production read-only export (staging string দেওয়া হয় না)",
            "Staging load, parent আগে child পরে (production string দেওয়া হয় না)",
            "--keep-names না থাকলে নাম বদলে \"Employee N\"",
            "Session id ফাঁকা; audit log কখনো কপি নয়",
            "--keep-export না থাকলে export folder মুছে ফেলা",
          ],
        },
        "প্রতিটি ধাপ শুধু তার প্রয়োজনীয় connection string পায়, তাই export ধাপ ভুল করে staging-এ লিখতে পারে না এবং load ধাপ production ছুঁতে পারে না। ব্যবসায়িক তারিখ created আর updated timestamp-এর পাশে অপরিবর্তিত থাকে, তাই পেছনের তারিখের entry staging-এও পেছনের তারিখেরই থাকে। Id যেমন আছে তেমন কপি হয় আর table load হয় নির্ভরতার ক্রমে, তাই delivery তার box আর request তার event রেখে দেয়। Schema stamp-ও কপি হয়, তাই staging-এর code production-এর stamp-গুলোই দেখে এবং প্রথম request-এ আবার build করে না।",
        "এটি প্রত্যাখ্যান করে অনুপস্থিত source বা target, source-এর সমান target, production-এর নাম বলা target, আর confirmation flag ছাড়া যেকোনো run। প্রতিটি প্রত্যাখ্যান পরীক্ষা করা হয়েছে। Design অনুযায়ীই কোনো উল্টো পথ নেই।",
      ],
    },
    {
      "heading": "যা পরীক্ষা করা হয়নি, আর এটি কী নয়",
      "body": [
        {
          "label": "অবস্থা",
          "text": "এই refresh যে staging database-কে target করে তা এখনও নেই: আরেকটি database project তৈরি plan-এর সীমা আর account permission-এর কারণে আটকে ছিল। তাই refresh তৈরি হয়েছে এবং এর প্রত্যাখ্যানগুলো পরীক্ষা করা হয়েছে, কিন্তু এটি কখনো শুরু থেকে শেষ পর্যন্ত চলেনি, আর production export-এর staging-এ restore দেখানো হয়নি।",
        },
        "Export-টি point-in-time recovery নয়, আর এটি role ও extension-এর মতো database-level setting ধরে না। Runbook-এর নিজের সুপারিশ হলো paid plan-এ একটি managed দৈনিক backup সঙ্গে এই export, আর তার পরের ধাপ হিসেবে রাতে নির্ধারিত export; শুধু এই export হলো ন্যূনতম ভিত্তি। Runbook এটাও বলে কখন একটি নিতে হবে: schema stamp বদলায় এমন প্রতিটি production deployment-এর আগে, এবং যেকোনো অনুমোদিত migration-এর আগে।",
        "Release-এর সময় এর পাশাপাশি যে check চলে, একটি row-count gate আর পুরো database-এর preservation test, সেগুলো আছে [একটি release কিছুই মোছেনি তা প্রমাণ করা](/blog/data-preservation-check-before-production-release) লেখায়, আর preview-কে production ব্যবহার করা থেকে আটকানো guard আছে [Vercel preview deployment-কে production database থেকে দূরে রাখা](/blog/stop-vercel-preview-deployments-using-production-database) লেখায়। System-টির বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
