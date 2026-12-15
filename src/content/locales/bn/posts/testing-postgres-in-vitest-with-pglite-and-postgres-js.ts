// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "PGlite ও আসল Driver দিয়ে Vitest-এ আসল PostgreSQL SQL টেস্ট",
  "description": "কোনো Postgres server নেই, Docker নেই, production নিষিদ্ধ। loopback socket-এর পেছনে PGlite আসল postgres.js driver-কে Vitest ও CI-তে আসল SQL চালাতে দিয়েছে।",
  "tags": [
    "PGlite",
    "Vitest",
    "PostgreSQL",
    "postgres.js",
    "টেস্টিং",
    "CI",
  ],
  "seoTitle": "PGlite দিয়ে Vitest-এ আসল Postgres SQL টেস্ট করুন",
  "sections": [
    {
      "heading": "যে bug কোনো mock ধরতে পারত না",
      "body": [
        "RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি অপারেশনস সিস্টেম, production-এ PostgreSQL-এ চলে, কিন্তু অনেক দিন এর টেস্টগুলো PostgreSQL ছুঁয়েও দেখেনি। local development-এ একটি file-based store ব্যবহার হতো, আর টেস্টগুলো সেটির ওপরেই চলত। তারপর রিপোর্ট save-এর একটি revision check production-এ প্রতিটি চেষ্টা প্রত্যাখ্যান করল, অথচ প্রতিটি local টেস্ট পাস করছিল, কারণ file store সেই guarded statement-টি implement-ই করেনি। কারণটি দেখা গেল [postgres.js কীভাবে একটি timestamptz parameter bind করে](/blog/postgres-js-timestamptz-microseconds-lost-in-binding)।",
        "একটি mock কিছুই প্রমাণ করত না: ত্রুটিটি ছিল driver কীভাবে একটি bound parameter-এর type ঠিক করে আর server কীভাবে তা parse করে, তার মধ্যে। আমার দরকার ছিল আসল engine ও আসল driver। মেশিনে কোনো PostgreSQL ছিল না, Docker-ও না, আর production-এর ওপর টেস্ট করা গ্রহণযোগ্য ছিল না। এই লেখা একই অবস্থায় থাকা তাঁদের জন্য, যাঁরা database server না চালিয়ে আসল SQL-এর integration টেস্ট চান।",
      ],
    },
    {
      "heading": "loopback socket-এর পেছনে PGlite",
      "body": [
        "PGlite হলো WebAssembly-তে compile করা PostgreSQL, যা process-এর ভেতরে ও memory-তে চলে। একা এর নিজস্ব query API আছে, যার মানে হতো production যে client ব্যবহার করে তার থেকে ভিন্ন একটি client টেস্ট করা। সহযোগী `@electric-sql/pglite-socket` package একটি PGlite instance-কে একটি local port-এ PostgreSQL wire protocol দিয়ে পরিবেশন করে, তাই আসল postgres.js client ঠিক Supabase-এর সঙ্গে যেভাবে সংযুক্ত হয়, সেভাবেই এর সঙ্গে সংযুক্ত হয়।",
        {
          "caption": "RPOMS টেস্ট setup থেকে সরলীকৃত। কোনো password নেই, TLS নেই, loopback ছাড়া অন্য কোথাও কোনো route নেই।",
        },
        "production থেকে ভিন্ন একমাত্র option হলো `ssl`, যা বাদ দেওয়া হয়েছে কারণ loopback socket-এ এটি নেই। `prepare: false` রয়ে গেছে, কারণ production একটি transaction-mode pooler দিয়ে সংযুক্ত হয় এবং আমি চেয়েছিলাম টেস্টগুলো একই driver setting ব্যবহার করুক।",
      ],
    },
    {
      "heading": "টেস্ট database-কে application কোডের হাতে দেওয়া",
      "body": [
        "application তার client পায় একটিমাত্র module থেকে। টেস্টে সেই module-কে এমন একটি দিয়ে বদলে দেওয়া হয় যা PGlite-নির্ভর client ফেরত দেয়, তাই আসল store function-গুলো অপরিবর্তিত অবস্থায় চলে:",
        {},
        "`vi.hoisted` গুরুত্বপূর্ণ, কারণ `vi.mock` import-গুলোর ওপরে hoist হয়। mock factory চলার আগেই holder-টি থাকে, আর socket server চালু হলে `beforeAll` সেটি পূরণ করে। এরপর application-এর নিজস্ব cold-start schema কোড টেস্ট database-এ তার table-গুলো ঠিক সেভাবেই তৈরি করে, যেভাবে একটি নতুন deployment-এ করত।",
      ],
    },
    {
      "heading": "বিচ্ছিন্নতা যাচাই করা হয়, ধরে নেওয়া হয় না",
      "body": [
        "যে test harness একটি বিপথগামী environment variable-এর কারণে production-এর দিকে তাক করা যেতে পারে, তা না থাকার চেয়েও খারাপ। তাই setup নিজের তৈরি URL যাচাই করে: এতে `127.0.0.1` থাকতে হবে এবং `supabase` বা `pooler`-এর মতো শব্দ থাকা চলবে না। save-guard চেকের দ্বিতীয় একটি implementation-সহ একটি আলাদা script-ও আছে, যা `DATABASE_URL` সেট থাকলে চালু হতে অস্বীকার করে এবং loopback নয় এমন যেকোনো host প্রত্যাখ্যান করে।",
        "অনুকরণযোগ্য আরেকটি অভ্যাস হলো টেস্টকে ship করা কোডের সঙ্গে বেঁধে রাখা। save-guard টেস্ট store-এর source ফাইল পড়ে, function body কেটে বের করে, এবং যাচাই করে যে এতে ঠিক করা predicate আছে, ভাঙাটি নেই। application অন্য কিছু বললে টেস্ট পাস করতে পারে না, আর ঠিক এই ব্যর্থতাই মূল bug-টিকে ship হতে দিয়েছিল।",
      ],
    },
    {
      "heading": "এতে কী কী টেস্টযোগ্য হলো",
      "body": [
        "পুরো প্রজেক্টে মোট 958টি টেস্টের মধ্যে এখন 17টি টেস্ট ফাইল PGlite-এর ওপর আসল SQL চালায়। এগুলো এমন আচরণ কভার করে যা একটি fake store উপস্থাপন করতে পারে না:",
        {
          "items": [
            "optimistic-concurrency upsert: নতুন revision save হয়, আর বিদ্যমান দিনের পুরোনো revision ও null revision প্রত্যাখ্যাত হয়",
            "যে transaction-গুলোর পেছনে কিছুই থাকা চলবে না, জোর করে ঘটানো একটি ledger ব্যর্থতা-সহ যা stock balance অপরিবর্তিত রাখে",
            "একটি delivery delete যা একটি transaction হিসেবে চলে",
            "jsonb `||` দিয়ে একটিমাত্র statement-এর ভেতরে merge করা setting",
            "request নম্বর দেওয়া ও পুনর্ব্যবহারের নিয়ম, একটি case table থেকে দুটি store-এর মধ্য দিয়েই চালানো",
            "গতির জন্য করা query পরিবর্তন, যা আগে যা ফেরত দিত ঠিক তা-ই ফেরত দেয় বলে প্রমাণিত",
            "একটি schema পরিবর্তনের জন্য পুরো database সংরক্ষণের টেস্ট",
          ],
        },
        "শেষেরটি production-এর আকারের একটি database তৈরি করে, প্রতিটি table পূরণ করে, হাতে চালানো migration ও application-এর নিজস্ব cold start দুটো দিয়েই একটি পরিবর্তন প্রয়োগ করে, এবং যাচাই করে যে এরপরও প্রতিটি বিদ্যমান মান হুবহু একই।",
      ],
    },
    {
      "heading": "database ছাড়া CI-তে চালানো",
      "body": [
        "PGlite একটি npm dependency বলে GitHub Actions workflow-এ কোনো service container লাগে না। এটি প্রতিটি push-এ `npm ci`, typecheck, lint, টেস্ট, একটি production build ও `npm audit --audit-level=high` চালায়, এবং এর header-এ স্পষ্ট লেখা: কোনো database লাগে না; Postgres-নির্ভর টেস্টগুলো process-এর ভেতরে PGlite-এ চলে।",
        "PGlite import করা না গেলে PostgreSQL টেস্টগুলো fail না করে skip করে। এটি শুরু হয়েছিল একটি ব্যবহারিক সিদ্ধান্ত হিসেবে (প্রথমে PGlite `package.json`-এ save না করেই ইনস্টল করা হয়েছিল), এবং এখনো এর মানে, যে মেশিনে এটি নেই সেখানে suite-এর বাকি অংশ চলে। এখন এটি একটি ঘোষিত dev dependency, তাই CI সবসময় এগুলো চালায়।",
        {
          "label": "সীমাবদ্ধতা",
          "text": "PGlite হলো WebAssembly-তে single-connection PostgreSQL। এটি আসল engine ও আসল SQL, কিন্তু এটি Supavisor নয়, তাই pooler-এর আচরণ, connection-এর সীমা ও statement_timeout-এর মতো startup parameter এখনো একটি আসল deployment-এ যাচাই করতে হয়।",
        },
        "প্রজেক্টটির বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে। এই টেস্টগুলো যে concurrency guard রক্ষা করে, তার ব্যাখ্যা আছে [একটি Postgres Upsert-এর জন্য Optimistic Concurrency](/blog/optimistic-concurrency-postgres-upsert-revision-409) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
