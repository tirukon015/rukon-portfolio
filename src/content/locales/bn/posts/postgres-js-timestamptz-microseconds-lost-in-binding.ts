// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "postgres.js আমার timestamptz parameter থেকে microsecond ফেলে দিল",
  "description": "একটি revision check প্রতিটি save প্রত্যাখ্যান করছিল, কারণ bound timestamptz একটি JavaScript Date-এর মধ্য দিয়ে গিয়ে microsecond হারাত। একটি বাড়তি ::text cast এটি ঠিক করল।",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "timestamptz",
    "Node.js",
    "ডিবাগিং",
  ],
  "seoTitle": "postgres.js timestamptz-এর microsecond কেটে ফেলে",
  "sections": [
    {
      "heading": "প্রতিটি save \"অন্য কেউ এই দিন save করেছেন\" বলে প্রত্যাখ্যাত",
      "body": [
        "RPOMS, একটি router-refurbishment line-এর জন্য আমার তৈরি operations system-এ, একটি দৈনিক report save করা একটি revision দিয়ে সুরক্ষিত: row-এর নিজস্ব `updated_at`, form load হওয়ার সময় text হিসেবে পড়া আর save-এর সময় তুলনা করা। সেই guard কীভাবে কাজ করে তা আছে [Postgres upsert-এ optimistic concurrency](/blog/optimistic-concurrency-postgres-upsert-revision-409)-এ। এই note হলো deploy হওয়ার পর কেন এটি প্রতিটি চেষ্টা প্রত্যাখ্যান করছিল, এমনকি reload-এর ঠিক পরে একজন মাত্র admin-এর চেষ্টাও।",
        "আপনি যদি postgres.js-কে microsecond নির্ভুলতার একটি timestamp string দেন এবং query-তে সেটিকে `timestamptz`-এ cast করেন, তাহলে এটি আপনার জন্যও প্রযোজ্য।",
      ],
    },
    {
      "heading": "যে তুলনা কখনো সত্য হতে পারত না",
      "body": [
        "Predicate ছিল:",
        {
          "caption": "postgres.js-এর tagged-template syntax; মানটি একটি bound parameter, interpolate করা text নয়।",
        },
        "Token ছিল `updated_at::text`, 29 অক্ষরের একটি string, যেমন `2026-09-06 04:57:54.791364+00`। Parameter-টি `timestamptz`-এ cast করা হয়েছিল বলে driver-কে একটি timestamp পাঠাতে বলা হয়েছিল, আর সেখানে পৌঁছাতে সে মানটিকে একটি JavaScript `Date`-এর মধ্য দিয়ে serialise করেছিল। `Date` millisecond পর্যন্ত রাখে। PostgreSQL মানটি দেখার আগেই microsecond চলে গিয়েছিল। Live database-এ read-only মাপ:",
        {
          "head": [
            "Parameter যেভাবে",
            "Server যা পেয়েছে",
          ],
          "rows": [
            [
              "`$1::text` হিসেবে",
              "`2026-09-06 04:57:54.791364+00` (29 অক্ষর)",
            ],
            [
              "`$1::timestamptz::text` হিসেবে",
              "`2026-09-06 04:57:54.791+00` (26 অক্ষর)",
            ],
          ],
        },
        "`.791364` আর `.791` এক নয়, তাই predicate মিথ্যা ছিল, upsert-এর update শাখা বাদ পড়ত, `RETURNING` কিছুই দিত না, আর save-কে conflict হিসেবে জানানো হতো। এটা একটি দুর্ভাগা দিন ছিল না: সদ্য পড়া revision 64টি report row-এর মধ্যে 0টিতে গৃহীত হয়েছিল। Prepared statement চালু রেখেও এটি একইভাবে ব্যর্থ হয়েছিল, তাই দোষ ছিল cast-এর, connection pooler-এর নয়।",
      ],
    },
    {
      "heading": "সমাধান: ::text::timestamptz",
      "body": [
        {},
        "মাঝের cast parameter-টিকে text হিসেবে type দেয়, তাই driver অক্ষরগুলো অক্ষত অবস্থায় পাঠায় আর PostgreSQL নিজেই সেগুলো parse করে, microsecond-সহ। এরপর 64টি row-ই গৃহীত হয়েছে, আর বিদ্যমান দিনে একটি পুরোনো revision ও একটি null revision তখনো প্রত্যাখ্যাত হয়েছে, দুটোই মাপা। Concurrency সুরক্ষা দুর্বল হয়নি; একটি লাইন বদলেছে এবং কোনো migration লাগেনি।",
        "`updated_at::text`-কে parameter-এর সঙ্গে তুলনা করলেও কাজ হয়, কিন্তু তাতে render করা text তুলনা হয়, আর rendering session-এর `TimeZone`-এর ওপর নির্ভর করে। `timestamptz`-এ cast করলে মুহূর্ত তুলনা হয়, আর token নিজের offset বহন করে, তাই দুই পাশ যেভাবেই render হোক এটি টিকে থাকে।",
      ],
    },
    {
      "heading": "Test আর আমার প্রথম রোগনির্ণয় দুটোই কেন এটি মিস করল",
      "body": [
        "Local development-এ file-ভিত্তিক store ব্যবহার হতো, যা guarded upsert implement করে না এবং একটি সাধারণ upsert-এ ফিরে যায়। প্রতিটি \"একই দিন দুবার save করো\" test এই statement একবারও না চলেই pass করেছিল।",
        "Cast খুঁজে পাওয়ার আগে আমি একটি NULL `updated_at`-কে দায়ী করেছিলাম এবং তার জন্য একটি সমাধান ship করেছিলাম। দেখা গেল live column `NOT NULL DEFAULT now()` এবং কোনো null row নেই, তাই সেই রোগনির্ণয় স্রেফ ভুল ছিল, আর source comment এখন তা-ই বলে। আসল কারণ খুঁজে পেয়েছিল live database-এর বিপরীতে চালানো দুটি ছোট read-only script: একটি save-এর তুলনাটি পুনরুৎপাদন করত, আর অন্যটি print করত প্রতিটি cast-এর অধীনে একটি bound parameter কীভাবে পৌঁছায়। কোনোটিতেই `INSERT`, `UPDATE`, `DELETE`, `TRUNCATE`, `DROP` বা `ALTER` নেই।",
        "এখন দুটি test এটিকে আটকে রাখে। একটি predicate-এর আকার assert করে এবং পুরোনো রূপে ব্যর্থ হয়। অন্যটি আসল postgres.js driver দিয়ে একটি in-process PostgreSQL-এর বিপরীতে আসল save function চালায়, কারণ defect-টি থাকে driver কীভাবে একটি bound parameter-এর type দেয় তার মধ্যে, আর একটি mock কিছুই প্রমাণ করত না। সেই test-এ seed দিতে গিয়ে একই শিক্ষা আবার পেলাম: `${SEED}::timestamptz` ঢোকার পথেও একইভাবে `.791` রাখে, আর এভাবেই test-এর প্রথম খসড়া bug-টি পুনরুৎপাদন করতে ব্যর্থ হয়েছিল।",
        {
          "label": "সাধারণ নিয়ম",
          "text": "কোনো মানকে microsecond পর্যন্ত টিকে থাকতে হলে সেটিকে text হিসেবে পাঠান এবং SQL-এ cast করুন। JavaScript Date-এর মধ্য দিয়ে যা যায়, তা বড়জোর millisecond।",
        },
        "এর পেছনের project হলো [RPOMS কেস স্টাডি](/work/rpoms)। শুধু production-এ ঘটা একটি database সমস্যা কীভাবে একটি বন্ধুসুলভ error screen-এর পেছনে লুকিয়ে থাকতে পারে তার আরেকটি উদাহরণের জন্য দেখুন [EMAXCONNSESSION postmortem](/blog/supabase-session-pooler-emaxconnsession-postmortem)।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
