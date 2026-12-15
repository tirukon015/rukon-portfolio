// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একটি release কিছুই মোছেনি তা প্রমাণ: row-count gate ও পুরো database-এর সংরক্ষণ test",
  "description": "RPOMS কীভাবে যাচাই করে যে release বা migration-এ কোনো ব্যবসায়িক data হারায়নি: কমলেই fail করা row-count gate, read-only script, আর প্রতিটি table-এর প্রতিটি row মেলানো test।",
  "tags": [
    "PostgreSQL",
    "Migrations",
    "ডেটার অখণ্ডতা",
    "Release Engineering",
    "PGlite",
    "Node.js",
  ],
  "seoTitle": "একটি release production data হারায়নি তা প্রমাণ করা",
  "sections": [
    {
      "heading": "\"কোনো data হারায়নি\" একটি বাক্য নয়, প্রমাণ হওয়া উচিত",
      "body": [
        "RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি operations system, প্রোগ্রামের production record-এর একমাত্র কপি ধরে রাখে। 2026 সালের September-এ যখন আমি একটি code audit-এর কাজ করছিলাম, শর্ত ছিল কোনো ব্যবসায়িক data মোছা, সরানো, reset বা overwrite করা যাবে না। রিপোর্টে \"কোনো data হারায়নি\" লেখা সহজ। এই লেখাটি সেই যাচাইগুলো নিয়ে, যেগুলো দিয়ে আমি release-এর আগে ও পরে, এবং প্রতিটি push-এ চলা একটি test-এ, কথাটি প্রমাণসহ বলতে পারি।",
        "এটি তাঁদের জন্য, যাঁরা DBA, staging কপি বা managed backup ছাড়াই একটি ছোট production database-এ schema পরিবর্তন ship করেন।",
      ],
    },
    {
      "heading": "প্রথমে স্থির প্রমাণ: যোগ হওয়া লাইনগুলো grep করা",
      "body": [
        "কিছু চালানোর আগে remediation branch-এর diff নেওয়া হয়েছিল, এবং যোগ হওয়া প্রতিটি লাইন data ধ্বংসকারী statement-গুলোর সঙ্গে মিলিয়ে দেখা হয়েছিল: `TRUNCATE`, `DROP TABLE`, `DROP COLUMN`, `DROP DATABASE`, `DROP SCHEMA`, এবং বিদ্যমান কোনো column-এর যেকোনো `ALTER`। একটিও পাওয়া যায়নি। branch-টি ব্যবসায়িক data-র বিরুদ্ধে ঠিক একটি `DELETE` যোগ করেছিল, এবং সেটি যে statement-এর জায়গা নিয়েছিল তার চেয়ে কঠোরভাবে সংকীর্ণ ছিল।",
        "codebase-এ আগে থেকে থাকা delete-গুলোও audit করা হয়েছিল। সবগুলোই ছিল authorisation-এর পেছনে থাকা, ব্যবহারকারীর শুরু করা, একটি-record-এর operation, যেমন একজন super admin-এর একটি রিপোর্ট মোছা। কোনোটিই cleanup job ছিল না, এবং কোনোটিই নিজে থেকে চলত না। প্রতিটি schema পরিবর্তন ছিল শুধু সংযোজন: constant default সহ একটি নতুন column, migration-এ concurrently তৈরি নতুন index, এবং একটি marker row।",
      ],
    },
    {
      "heading": "Gate: কোনো ব্যবসায়িক count কমতে পারবে না",
      "body": [
        "runtime যাচাইটি একটি script, যা প্রতিটি ব্যবসায়িক table-এর row count এবং গুরুত্বপূর্ণ মোটগুলো রেকর্ড করে: completed, accepted, packaging ও retired সংখ্যা, box-এ ভরা router, delivery, এবং stock adjustment-এর নিট পরিমাণ। table-গুলো hard-coded তালিকা থেকে নয়, catalog থেকে খুঁজে নেওয়া হয়, তাই পরে যোগ হওয়া table নিজে থেকেই অন্তর্ভুক্ত হয়।",
        {},
        "নিয়মটি ইচ্ছা করেই অসম। কোনো count বাড়া মানে স্বাভাবিক কাজ, warehouse চলছে। কোনো count কমলে, বা কোনো পরিমাপ উধাও হলে, তুলনাটি non-zero exit দিয়ে fail করে, কী কমেছে আর কতটা তা জানিয়ে, যাতে একটি deployment ধাপ সেখানেই থেমে যেতে পারে। deployment checklist এটিকে gate বলে: non-zero exit হলে থামুন, তদন্ত করুন, এবং promote করবেন না।",
        "একটি সহযোগী script প্রতিটি table, column, index ও constraint print করে, যাতে আগের ও পরের ছবির diff নেওয়া যায়; পার্থক্য শুধু সেই column ও index-গুলো হওয়া উচিত, যেগুলো release যোগ করতে চেয়েছিল।",
      ],
    },
    {
      "heading": "প্রতিটি schema পরিবর্তনের জন্য পুরো database-এর সংরক্ষণ test",
      "body": [
        "count প্রমাণ করে যে কিছু উধাও হয়নি। তা প্রমাণ করে না যে কিছু বদলায়নি। router-model configuration release-এর জন্য একটি test in-process PostgreSQL-এর বিরুদ্ধে আরও শক্ত কাজটি করে:",
        {
          "steps": [
            "base schema তৈরি করা, তারপর app নিজে যে table-গুলো তৈরি করে সেগুলো",
            "migration-এর নিজস্ব rollback block দিয়ে নতুন feature সরিয়ে ফেলা",
            "জটিল ক্ষেত্রসহ প্রতিটি table ভরা",
            "প্রতিটি table-এর প্রতিটি row-এর ছবি তোলা",
            "হাতে চালানো migration ও app-এর cold start, দুভাবেই পরিবর্তন প্রয়োগ করা",
            "assert করা যে প্রতিটি table-এ ঠিক আগের row-গুলোই আছে, মানে মানে মিলিয়ে",
          ],
        },
        "জটিল ক্ষেত্রগুলো ছিল সেগুলো, যেখানে পরিবর্তনটি ভুল করতে পারত: একটি model-এর জন্য দুটি detection rule, দুই বানানে লেখা একটি model নাম, এমন একটি rule যা অস্তিত্বহীন model-এর নাম দেয়। অনুমোদিত পার্থক্য শুধু পরিবর্তনটি নিজেই: নতুন column-গুলো (rule link কেবল সেখানে ভরা, যেখানে একটি rule ঠিক একটি model-এর নাম দেয়), দুটি index, একটি foreign key এবং তিনটি schema marker। release-এর আগে এটাও দেখানো হয়েছিল যে ইচ্ছা করে একটি stock write ঢোকালে test fail করে, তাই pass করা run-এর একটা অর্থ আছে।",
        "in-process database কীভাবে কাজ করে তা আছে [Vitest-এ PGlite দিয়ে আসল PostgreSQL SQL test করা](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js) লেখায়।",
      ],
    },
    {
      "heading": "যে operator script লিখতে পারে না, এবং কোথায় যুক্ত তা জানায়",
      "body": [
        "production ছোঁয়া script-গুলো তখনই নিরাপদ, যখন সেগুলো স্পষ্টভাবে নিরাপদ, তাই সেগুলো তিনটি নিয়ম মানে।",
        {
          "items": [
            "server পর্যায়ে read-only। এগুলোতে কোনো `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`, `DROP` বা `ALTER` নেই, এবং connection-ও খোলে `default_transaction_read_only = on` দিয়ে, তাই পরে কেউ write যোগ করলেও PostgreSQL নিজেই তা প্রত্যাখ্যান করবে।",
            "কোন database ছোঁয়া হতে যাচ্ছে তা জানানো। প্রতিটি script connect করার আগে `Database: host:port/db` print করে, কিন্তু কখনো password নয়, যাতে কোনো credential terminal, screenshot বা log-এ না পৌঁছায়।",
            "app-এর মতোই configuration load করা, শুধু বিপজ্জনক file-টি বাদে। বিশ লাইনের একটি loader Next.js-এর অগ্রাধিকার মেনে `.env.local` তারপর `.env` পড়ে, যেখানে আসল environment-এ আগে থেকে থাকা variable জেতে। `.env.production` ইচ্ছা করেই পড়া হয় না, যাতে হাতে চালানো script কেবল একটি file নামের কারণে নিঃশব্দে production-এ পৌঁছে না যায়।",
          ],
        },
        "loader-টি dotenv package নয়, বিশ লাইনের, এমন একটি কারণে যা ব্যাপকভাবে প্রযোজ্য: secret পড়ে এমন dependency না রাখাই ভালো। restore script, একমাত্র যে script লেখে, আরও এক ধাপ এগিয়ে production project-এর নাম থাকা যেকোনো target প্রত্যাখ্যান করে।",
      ],
    },
    {
      "heading": "এটি যা প্রমাণ করে না",
      "body": [
        "remediation রিপোর্ট লেখার সময় সেই environment-এ কোনো connection string ছিল না, তাই count script-গুলো review ও syntax-check করা হয়েছিল, কিন্তু তখনো live database-এর বিরুদ্ধে চালানো হয়নি। রিপোর্টে সেটাই বলা হয়েছিল, এবং সেগুলো চালানোকে deployment checklist-এর এক ও নয় নম্বর ধাপ করা হয়েছিল। যে gate কখনো আসল data-র বিরুদ্ধে চলেনি, সেটি একটি পরিকল্পনা মাত্র।",
        "count ও সংরক্ষণ test এমন মানও ধরতে পারে না, যা আপাতদৃষ্টিতে সঠিক কোনো feature production-এ ভুল কারণে বদলে দেয়। এগুলো একটি ন্যূনতম ভিত্তি, যা একটি পরীক্ষিত backup ও ধ্বংসাত্মক কাজের audit log-এর পাশাপাশি থাকবে। এই যাচাইগুলো যে release-কে সমর্থন করেছিল তার বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে, এবং এর পেছনের index সিদ্ধান্তগুলো [কেন আমার app আর deploy-এর সময় index তৈরি করে না](/blog/never-create-indexes-from-application-startup) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
