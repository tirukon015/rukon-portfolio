// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যে reference ডেটা কেউ সম্পাদনা করতে পারে না: Postgres trigger, hash pinning ও append-only ইতিহাস",
  "description": "একটি AI সিস্টেম যে উদাহরণগুলোর বিপরীতে মাপা হয় তা রক্ষা করা: UPDATE ও DELETE ফিরিয়ে দেওয়া trigger, টেস্টে যাচাই করা SHA-256 hash, append-only ইতিহাস, আর এগুলো কী আটকায় না।",
  "tags": [
    "PostgreSQL",
    "ট্রিগার",
    "ডেটার অখণ্ডতা",
    "Append-only",
    "Vitest",
    "PGlite",
  ],
  "seoTitle": "trigger দিয়ে Postgres-এ অপরিবর্তনীয় row",
  "sections": [
    {
      "heading": "কিছু row কেন কখনও বদলানো উচিত নয়",
      "body": [
        "এই লেখাটি তাঁদের জন্য, যাঁদের সিস্টেম নিজেকে একটি নির্দিষ্ট রেকর্ডের সেটের বিপরীতে মাপে: একটি test oracle, একটি reference set, যে মূল্যতালিকার ভিত্তিতে চুক্তি সই হয়েছে। সেই রেকর্ডগুলো সম্পাদনা করা গেলে তাদের বিপরীতে করা প্রতিটি পরিমাপ আর যাচাই করা যায় না।",
        "[RPOMS AI](/work/rpoms-ai)-এ সেই স্থির বিন্দু হলো তেরোটি reference ছবি, প্রতিটির সঙ্গে ক্লায়েন্টের নিজস্ব রায়। গ্রহণযোগ্যতার মানদণ্ডের লিখিত ভিত্তি পুরোটাই এগুলো, এবং প্রতিটি মডেল এদের বিপরীতে [qualify](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide) করা হয়। কোনো কিছু যদি নিঃশব্দে একটি রায়ও বদলাতে পারে, তাহলে মডেল একটুও না বদলেই তাকে আরও ভালো দেখানো সম্ভব। তাই এগুলো কয়েক স্তরে সুরক্ষিত, এবং প্রতিটি স্তর ভুল হওয়ার একটি আলাদা পথ ঢাকে।",
      ],
    },
    {
      "heading": "প্রথম স্তর: UPDATE ও DELETE ফিরিয়ে দেওয়া একটি trigger",
      "body": [
        "reference-গুলো থাকে একটি `protected` flag-যুক্ত টেবিলে। একটি row-level trigger সুরক্ষিত row-এর যেকোনো update বা delete প্রত্যাখ্যান করে:",
        {
          "caption": "db/migrations/003_surface_checker.sql থেকে।",
        },
        "পরীক্ষাটি পড়ে `OLD.protected`, `NEW` নয়। এতে স্পষ্ট ফাঁকটি বন্ধ হয়: আপনি আগে একটি row-কে `protected = false`-এ update করে তারপর সম্পাদনা করতে পারবেন না, কারণ প্রথম update-টিই একটি সুরক্ষিত row-এর update। অসুরক্ষিত row, অর্থাৎ ভবিষ্যতের সম্ভাব্য reference set-এর খসড়া সংযোজন, সম্পাদনাযোগ্য থাকে। seed insert ব্যবহার করে `ON CONFLICT (item) DO NOTHING`, তাই migration আবার চালালে কখনও কিছু overwrite হয় না।",
        "একই প্যাটার্ন, সবচেয়ে সরল রূপে, আরও দুটি টেবিল পাহারা দেয়। dataset snapshot, যা মূল্যায়নে ব্যবহৃত যাচাইকৃত উদাহরণের স্থির তালিকা, এবং knowledge-change ইতিহাস, দুটোরই trigger আছে যা কোনো শর্ত ছাড়াই যেকোনো update বা delete-এ error তোলে। এই টেবিলগুলোর জন্য append-only-ই পুরো নিয়ম।",
      ],
    },
    {
      "heading": "দ্বিতীয় স্তর: কোডে pin করা এবং ডিস্ক থেকে যাচাই করা hash",
      "body": [
        "database trigger row রক্ষা করে, কিন্তু ছবিগুলো নিজে থাকে repository-তে। প্রতিটি মূল ছবির SHA-256 `gold-reference.ts`-এ pin করা, আর test suite ডিস্ক থেকে প্রতিটি ছবির ফাইল পড়ে hash করে। টেস্টের নিজস্ব comment কারণটা বলে: যে reference set কেউ টের না পেয়েই বদলে ফেলা যায় তা reference set নয়, আর \"immutable\" লেখা একটি comment কিছুই রক্ষা করে না।",
        "টেস্টগুলো ছবির চারপাশের কাঠামোও পরীক্ষা করে: ঠিক তেরোটি উদাহরণ, 1 থেকে 13 পর্যন্ত ফাঁকহীন নম্বর, তিনটি গৃহীত ও দশটি প্রত্যাখ্যাত, এবং উৎস spreadsheet-এর প্রতিটি row ঠিক একবার মেলানো। duplicate row-ই হলো ভুল extraction লুকানোর উপায়। অ্যাডমিনিস্ট্রেটরের References পেজ প্রতিবার লোড হওয়ার সময় hash-গুলো সরাসরি আবার যাচাই করে, তাই বদলানো ফাইল শুধু CI-তে নয়, চালু সিস্টেমেও দেখা যায়।",
        "মূল ছবিগুলোর pixel-এ টীকা আঁকা আছে, তাই মূল্যায়নে ব্যবহার হয় টীকা মুছে ফেলা উৎপন্ন কপি। সেই কপিগুলোও hash-pinned। উৎপাদনটি একটি script, যা আবার চালানো যায়, কিন্তু এর আউটপুট pin করা hash-এর সঙ্গে মিলতে হবে। কেউ নিঃশব্দে \"একটু ভালো\" মূল্যায়ন-ছবি আবার তৈরি করতে পারেন না।",
      ],
    },
    {
      "heading": "তৃতীয় স্তর: কোনো code path রায় লেখে না",
      "body": [
        "সবচেয়ে শক্তিশালী সুরক্ষা হলো একটি অনুপস্থিতি। প্রত্যাশিত রায় হলো ক্লায়েন্টের উত্তর, এবং ইচ্ছাকৃতভাবে codebase-এর কোথাও এমন কোনো function নেই যা এটি লেখে। কোনো AI prediction, পর্যালোচকের কাজ বা ruleset-এর পরিবর্তন একে বদলাতে পারে না। পর্যালোচনার ফল যায় একটি আলাদা append-only review ইতিহাসে, আর কোনো check-এ AI-এর নিজস্ব ফলও কখনও overwrite হয় না।",
        "দুটি উৎস নথি থাকার সময়ও একই চিন্তা প্রয়োগ হয়েছিল: মূল workbook এবং তার একটি HTML export। দুটোই রেকর্ড করা আছে, একটি স্পষ্ট মিলিয়ে দেখাসহ। তেরোটি রায়ই মিলেছে, আর whitespace স্বাভাবিক করার পর নোটগুলোও মিলেছে। conflict-এর তালিকা খালি কারণ এগুলো মেলে, কেউ পরীক্ষা করেনি বলে নয়। তালিকাটি আছে যাতে ভবিষ্যতের কোনো অমিল ক্লায়েন্টের সিদ্ধান্তের জন্য সামনে আসে। কোডের কিছুই কোনো একটিকে বিজয়ী বেছে নেয় না।",
      ],
    },
    {
      "heading": "আসল Postgres engine-এর বিপরীতে trigger টেস্ট করা",
      "body": [
        "trigger-এ সূক্ষ্ম ভুল করা সহজ, আর না থাকলে চোখে পড়ে না, তাই সেগুলো একটি আসল PostgreSQL engine-এর বিপরীতে টেস্ট করা হয়: PGlite, WebAssembly-তে compile করা Postgres, যা Vitest-এর ভেতরে চলে। database টেস্টগুলো reference seed করে তারপর নিশ্চিত করে যে রায় বদলানো একটি UPDATE এবং একটি DELETE, দুটোই \"protected\" বার্তাসহ ব্যর্থ হয়। এগুলো আরও নিশ্চিত করে যে dataset snapshot update বা delete করলে \"immutable\" দিয়ে ব্যর্থ হয়, এবং knowledge ইতিহাস append-only। সাধারণ সেটআপ আছে [PGlite দিয়ে Vitest-এ Postgres টেস্ট করা](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js) নিবন্ধে।",
        "প্রথমবার database ব্যবহারের সময় migration স্বয়ংক্রিয়ভাবে প্রয়োগ হয়। এগুলো একটি `schema_migrations` টেবিলে ট্র্যাক করা হয় এবং `pg_advisory_xact_lock` দিয়ে পরপর চালানো হয়, তাই একসঙ্গে চালু হওয়া দুটি instance একই ফাইল দুবার প্রয়োগ করতে পারে না। সেই সমস্যা নিয়ে আছে [race ছাড়া cold start-এ schema সেটআপ](/blog/schema-setup-on-cold-start-without-a-race)।",
      ],
    },
    {
      "heading": "এটি কীসের বিরুদ্ধে সুরক্ষা দেয় না",
      "body": [
        "এগুলো অ্যাপ্লিকেশনের bug ও অসাবধান সম্পাদনার বিরুদ্ধে পাহারা, দৃঢ়প্রতিজ্ঞ কোনো database মালিকের বিরুদ্ধে নয়। অ্যাপ্লিকেশন টেবিলের মালিক হিসেবে সংযুক্ত হয়, আর মালিক trigger drop করতে পারেন। PostgreSQL-এ row-level trigger `TRUNCATE`-এও চালু হয় না, এবং migration-গুলো এর জন্য আলাদা কোনো পাহারা যোগ করে না। সেখানে শেষ ভরসা hash টেস্ট: বদলানো বা হারানো reference suite ব্যর্থ করে এবং References পেজে দেখা দেয়। কিন্তু এগুলো কারসাজি শনাক্ত করে। প্রতিরোধ করে না।",
        "একটি ছোট অভ্যন্তরীণ সিস্টেমের জন্য এই আপস যুক্তিসংগত। লক্ষ্য ছিল, যে সংখ্যা দিয়ে একটি মডেলের বিচার হয় তা কেউ টের না পেয়ে সরে যেতে পারবে না। database যাঁরা চালান তাঁদের বিরুদ্ধে কারসাজি-প্রতিরোধ লক্ষ্য ছিল না। RPOMS AI deploy করা আছে, কিন্তু প্রোডাকশনে কোনো মডেল সক্রিয় নেই এবং লাইনের আসল ছবিতে এটি ব্যবহার করা হয়নি। এই সুরক্ষাগুলো মূল্যায়নের ভিত্তি পাহারা দেয়, যা আজ ব্যবহৃত অংশ।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রজেক্ট",
    },
  ],
};
