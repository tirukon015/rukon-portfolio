// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Row-এর নিজস্ব updated_at দিয়ে Postgres upsert-এ optimistic concurrency",
  "description": "দুজন admin একই দিন save করলে দ্বিতীয়জন নিঃশব্দে প্রথমজনের কাজ মুছে দিত। একটি guarded INSERT ... ON CONFLICT statement আর একটি 409 এটি ঠিক করল, তারপর এল দুটি bug।",
  "tags": [
    "PostgreSQL",
    "Concurrency",
    "Optimistic Locking",
    "postgres.js",
    "Next.js",
    "API ডিজাইন",
  ],
  "seoTitle": "Postgres upsert-এ optimistic locking (HTTP 409)",
  "sections": [
    {
      "heading": "যে হারানো update কেউ দেখেনি",
      "body": [
        "RPOMS, একটি router-refurbishment line-এর জন্য আমার তৈরি operations system, প্রতিটি তারিখের জন্য একটি করে Daily Production Report রাখে। এটি save করা ছিল তারিখ-ভিত্তিক একটি upsert, কোনো পূর্বশর্ত ছাড়া। দুজন admin একই দিন খুলতে পারতেন, প্রত্যেকে যা পড়েছেন তা থেকে নিজের হিসাব করতেন, আর প্রত্যেকে write করতেন। দ্বিতীয় write প্রথমটিকে পুরোপুরি প্রতিস্থাপন করত। কোনো error নেই, কোনো সতর্কতা নেই, কোনো log-এ কিছুই নেই। একজন admin-এর পুরো বিকেলের কাজ স্রেফ উধাও হয়ে যেত, আর super admin-এর ক্ষেত্রে, যিনি workforce row-এর শুধু-যোগ-করা নিয়মে বাঁধা নন, পুরো row-ই চলে যেত।",
        "সেপ্টেম্বর 2026-এ codebase-এর একটি read-only audit এটিকে finding CONC-01 হিসেবে তালিকাভুক্ত করে। এই লেখা তাঁদের জন্য যাঁদের একটি \"এই record save করো\" endpoint আছে যেখানে দুজন একসঙ্গে আঘাত করতে পারেন, আর এমন একটি database যা খুশিমনে দুটোই গ্রহণ করবে।",
      ],
    },
    {
      "heading": "Row-এ আগে থেকেই থাকা একটি revision ব্যবহার করুন",
      "body": [
        "Report table-এ আগে থেকেই একটি `updated_at timestamptz` column ছিল। প্রতিটি save-এ এটি লেখা হতো, কখনো পড়া হতো না। ফলে এটি বিনামূল্যের একটি concurrency token: form যখন একটি report load করে, তখন `updated_at`-ও text হিসেবে পায়, আর save করার সময় সেই মানটি `revision` হিসেবে ফেরত পাঠায়।",
        "এরপর save কেবল তখনই write করে যখন row-এ সেই মানটিই এখনো আছে। মাঝখানে অন্য কেউ save করলে `updated_at` সরে গেছে, আর write কিছুই করে না। Revision না থাকার অর্থ \"আমি এই দিনের কোনো report দেখিনি\", তাই একই নতুন দিন তৈরি করা দুজন admin-ও race না করে conflict-এ পড়েন।",
        {
          "steps": [
            "দিনটি load করা, revision হিসেবে updated_at-সহ",
            "Admin সম্পাদনা করেন",
            "Revision-সহ POST",
            "updated_at এখনো revision-এর সমান হলে তবেই upsert",
            "Row ফেরত এলে: save হয়েছে। Row না এলে: 409, reload",
          ],
        },
      ],
    },
    {
      "heading": "একটি statement: INSERT ... ON CONFLICT DO UPDATE ... WHERE",
      "body": [
        "PostgreSQL একটি upsert-এর update শাখাকে নিজস্ব `WHERE` রাখতে দেয়। শর্তটি মিথ্যা হলে conflicting row যেমন আছে তেমনই থাকে, আর `RETURNING` কিছুই ফেরত দেয় না। এতে একটি statement-এই একটি পূর্বশর্ত আর একটি write পাওয়া যায়, যা কোনো explicit transaction ছাড়াই atomic:",
        {
          "caption": "RPOMS store থেকে সরলীকৃত। শূন্য row ফেরত আসা মানে পূর্বশর্ত ব্যর্থ হয়েছে।",
        },
        "দুই অংশই গুরুত্বপূর্ণ। একেবারে নতুন তারিখে কোনো conflict নেই, তাই `INSERT` চলে আর `WHERE` কখনো মূল্যায়িত হয় না। বিদ্যমান তারিখে update চলে কেবল তখনই যখন revision এখনো মেলে। Row ফেরত এলে store `saved` জানায়, না এলে `conflict`।",
        "আমি ভেবেছিলাম এটিকে দুটি সম্পর্কিত settings write-এর (একটি batch baseline stamp আর একটি target override) সঙ্গে একটি transaction-এ মুড়ে দেব, কিন্তু শেষে তা করিনি। দুটিই ইতিমধ্যে আলাদাভাবে ব্যর্থ হওয়া সহ্য করে। Settings module-এর ভেতর দিয়ে একটি transaction handle চালালে, একটি transaction-mode pooler-এর পেছনে দশটির pool থেকে একটি connection তিনটি round trip জুড়ে আটকে থাকত, এমন একটি অবস্থা রক্ষা করতে যাকে কেউই অসামঞ্জস্যপূর্ণ হিসেবে পড়ে না।",
      ],
    },
    {
      "heading": "409 দিয়ে উত্তর দিন এবং মানুষটিকে বলুন কী করতে হবে",
      "body": [
        "Conflict কোনো server ব্যর্থতা নয়, আর একই payload আবার চেষ্টা করলে শুধু একই কাজ আবার overwrite হবে। Route একটি message-সহ 409 দিয়ে উত্তর দেয়, যা form হুবহু দেখায়:",
        {},
        "এটি ইচ্ছাকৃতভাবে 503 নয়। 503-এর অর্থ \"কিছু একটা ভেঙেছে, আবার চেষ্টা করুন\", আর সেটি আলাদা একটি পথ: save যে check-এর ওপর নির্ভর করে সেটি আদৌ পড়া না গেলে, route অনুমান না করে 503 দিয়ে প্রত্যাখ্যান করে।",
      ],
    },
    {
      "heading": "প্রথম bug: NULL updated_at একটি দিনকে save-অযোগ্য করে দিল",
      "body": [
        "Guard-টি predicate-এ `=` নিয়ে ship হয়েছিল, আর deployed save প্রথমবারের পর প্রতিটি চেষ্টায় conflict দিয়ে ব্যর্থ হতে শুরু করল। Log-এ দেখা গেল একটি সফলতা, তারপর পরপর ছয়টি ব্যর্থতা, যার মাঝে logout, নতুন login আর নতুন page load ছিল, তাই এটি কোনো পুরোনো browser tab-এর সমস্যা ছিল না।",
        "তখন আমার রোগনির্ণয় ছিল যে কিছু row-এ `updated_at` NULL, আর `= NULL` কখনো সত্য হয় না, তাই guard কখনো মিলতে পারে না। আমি তুলনাটিকে `IS NOT DISTINCT FROM`-এ বদলালাম, column default-এর ওপর ভরসা না করে দুটি upsert-কেই insert-এর সময় স্পষ্টভাবে `updated_at` সেট করালাম, আর একটি ভেতরের `catch` ঠিক করলাম যা 409 ও 503-কে চ্যাপ্টা করে একটি সাধারণ 500 \"Could not save the report.\"-এ পরিণত করছিল। শেষ অংশটির কারণেই screen কোনো কাজের কথা বলছিল না, অথচ log কারণটির নাম বলছিল।",
        "রোগনির্ণয়টি ভুল ছিল। Live column আগে থেকেই `NOT NULL DEFAULT now()` ছিল, আর null row ছিল শূন্যটি। `IS NOT DISTINCT FROM` পরিবর্তনটি রাখার মতোই ছিল, কিন্তু save ব্যর্থ হতেই থাকল, আর আসল কারণ ছিল cast।",
      ],
    },
    {
      "heading": "দ্বিতীয় bug: revision তার microsecond হারাল",
      "body": [
        "Revision token হলো `updated_at::text`, যেমন `2026-09-06 04:57:54.791364+00`। `$1::timestamptz` হিসেবে bind করলে driver এটিকে একটি JavaScript `Date`-এর মধ্য দিয়ে serialise করত, যা millisecond পর্যন্ত রাখে, ফলে database `.791364`-এর বদলে `.791`-এর সঙ্গে তুলনা করত। Live database-এ read-only মাপে দেখা গেল, সদ্য পড়া revision 64টি report row-এর মধ্যে 0টিতে গৃহীত হয়েছে। সমাধান হলো মাঝের cast, `::text::timestamptz`, যা অক্ষরগুলো অক্ষত পাঠায় এবং PostgreSQL-কে সেগুলো parse করতে দেয়।",
        "কোনো bug-ই local test-এ ধরা পড়েনি, কারণ development-এ ব্যবহৃত file-ভিত্তিক store-এ কোনো guarded upsert নেই, সেটি একটি সাধারণ upsert-এ ফিরে যায়। এখন test-এ guard একটি আসল PostgreSQL-এর বিপরীতে চলে, আর বিদ্যমান দিনে একটি পুরোনো revision ও একটি null revision দুটোই প্রত্যাখ্যাত হয় বলে assert করা হয়।",
        {
          "label": "সাধারণ শিক্ষা",
          "text": "যে concurrency guard কখনো কাজ করে না আর যেটি সবসময় কাজ করে, fake store-সহ unit test-এ দুটো একই রকম দেখায়। আসল database engine আর আসল driver-এর বিপরীতে predicate test করুন, এবং দুই দিকই assert করুন: নতুন revision save হয়, পুরোনোটি প্রত্যাখ্যাত হয়।",
        },
        "সিস্টেমটির বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে। একই audit-এর অন্য finding-গুলো, আর pool size কীভাবে এই সিদ্ধান্তকে প্রভাবিত করেছে, তা আছে [একটি storage interface, তিনটি backend](/blog/one-storage-interface-three-backends)-এ।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
