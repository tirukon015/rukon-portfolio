// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Configuration-এর স্বাস্থ্য গণনা করুন, সংরক্ষণ নয়: তিন module-এ একটি model record",
  "description": "RPOMS কীভাবে একটি router model-এর তিনটি সংজ্ঞা একটি record-এ মিলিয়েছে, এবং issue table নয়, একটি pure function দিয়ে ভাঙা configuration চিহ্নিত করে।",
  "tags": [
    "মাস্টার ডেটা",
    "ডেটার মান",
    "কনফিগারেশন",
    "TypeScript",
    "PostgreSQL",
  ],
  "seoTitle": "শেয়ার করা master data-র জন্য গণনা করা configuration health check",
  "sections": [
    {
      "heading": "সমস্যা: একটি router model, তিনটি সংজ্ঞা",
      "body": [
        "RPOMS-এ, একটি router-refurbishment লাইনের জন্য আমার তৈরি operations system-এ, একটি router model আগে তিন জায়গায় বর্ণিত হতো। Inventory-তে নামসহ একটি stock variant ছিল। serial registry-তে detection rule ছিল, যা text হিসেবে একটি model-এর নাম দিত। Ecommerce module-এ প্রতিটি request নম্বরে print হওয়া একটি ছোট code ছিল। তিনটিকে কিছুই একসঙ্গে বাঁধেনি, তাই সেগুলো আলাদা হয়ে যাচ্ছিল।",
        "এই বিচ্যুতি একটি আসল bug তৈরি করেছিল। detection rule-এ একটি model-এর বানান ছিল `TPLink EX230V`, অথচ inventory-তে, এবং সেখান থেকে তৈরি প্রতিটি request-এ, একই model-এর বানান ছিল `TP-Link EX230V`। transfer যাচাই নাম মেলাত শুধু case ও spacing উপেক্ষা করে, তাই rule-গুলো সঠিকভাবে চিহ্নিত করা একটি router তার নিজের model-এর request-এর জন্যই প্রত্যাখ্যাত হয়েছিল। এই লেখায় বর্ণনা করছি আমি কীভাবে সংজ্ঞাগুলো মিলিয়েছি, এবং system এখন কীভাবে ভুল scan ঘটার আগেই configuration সমস্যা জানায়। এটি তাঁদের জন্য, যাঁরা এমন master data রক্ষণাবেক্ষণ করেন যা একাধিক module পড়ে।",
      ],
    },
    {
      "heading": "একটি record, এবং \"একই model\"-এর জন্য একটি নিয়ম",
      "body": [
        "একটি router model এখন inventory-তে একটি row, এবং তার id-ই তার পরিচয়। detection rule সেই row-কে id দিয়ে নির্দেশ করে, এবং request code row-টিতেই সংরক্ষিত থাকে। মানুষ এখনো নামই টাইপ করেন, তাই একটি শেয়ার করা function ঠিক করে কখন দুটি নাম একই model বোঝায়:",
        {
          "caption": "src/lib/model-identity.ts ফাইল।",
        },
        "key-টি case, space ও যতিচিহ্ন ভাঁজ করে ফেলে, তাই `TPLink EX230V`, `TP-Link EX230V` ও `tp link ex230v` একটি model, অথচ দুটি ভিন্ন model নম্বর দুটিই থাকে। একটি নাম একাধিক model-এর সঙ্গে মিললে function অনুমান না করে কিছুই ফেরত দেয় না। কেউ নতুন model নাম যোগ করলে আগে বিদ্যমান model-গুলোর সঙ্গে মেলানো হয়, তাই ভিন্ন বানান দ্বিতীয় model তৈরি না করে আগে থেকে থাকা model-এর সঙ্গে যুক্ত হয়।",
        "এই key ইচ্ছা করেই একটি পুরোনো key থেকে আলাদা, যা ঐতিহাসিক stock লাইনগুলোকে দলবদ্ধ করে এবং যতিচিহ্ন রাখে। সেটিকে প্রশস্ত করলে এমন stock লাইন মিশে যেত, যেগুলো সবসময় আলাদাভাবে রিপোর্ট হয়ে এসেছে। নতুন key configuration-এর জন্য পরিচয় নির্ধারণ করে, এবং অতীত কীভাবে রিপোর্ট হয় তার কিছুই বদলায় না।",
      ],
    },
    {
      "heading": "স্বাস্থ্য হলো configuration-এর একটি pure function",
      "body": [
        "দ্বিতীয় অর্ধেক হলো configuration কখন ভাঙা তা ধরা। সাধারণ পদ্ধতি হলো একটি issues table: সমস্যা শনাক্ত করা, একটি row লেখা, এবং কাউকে সেটি resolved চিহ্নিত করতে দেওয়া। তখন সেই table-কে যে data সে বর্ণনা করে তার সঙ্গে sync রাখতে হয়, এবং এটি ঠিক সেভাবেই বিচ্যুত হয়, যা থামানোই ছিল এই কাজের উদ্দেশ্য।",
        "RPOMS কোনো issue সংরক্ষণ করে না। `computeConfigHealth(variants, rules)` router model ও detection rule নেয় এবং যত সমস্যা দেখতে পায় সব ফেরত দেয়। যে request-এর দরকার তার প্রতিটিতে এটি চলে, এবং যে configuration একটি issue তৈরি করেছিল তা ঠিক হওয়ার মুহূর্তেই issue-টি উধাও হয়। কোনো \"resolved চিহ্নিত করুন\" বাটন নেই, এবং সত্যের সঙ্গে দ্বিমত করতে পারে এমন কিছুও নেই।",
        {
          "head": [
            "Issue",
            "এর অর্থ",
          ],
          "rows": [
            [
              "ডুপ্লিকেট model",
              "দুটি inventory model আসলে ভিন্ন বানানে লেখা একটি model",
            ],
            [
              "Serial prefix নেই",
              "কোনো detection rule এই model-এর নাম দেয় না",
            ],
            [
              "Serial length নেই",
              "model-এর rule-গুলো যেকোনো দৈর্ঘ্যের serial গ্রহণ করে",
            ],
            [
              "Rule কোনো পরিচিত model-এর নাম দেয় না",
              "একটি rule-এর model text কোনো inventory model-এ resolve হয় না, বা একাধিকটিতে হয়",
            ],
            [
              "পরস্পরবিরোধী rule",
              "একই prefix ও length-এর দুটি rule ভিন্ন model-এর নাম দেয়",
            ],
            [
              "Request code যাচাই হয়নি / নেই / অবৈধ",
              "code-টি কেবল একটি প্রস্তাব, নিরাপদে প্রস্তাব করা যায় না, বা আকার ভুল",
            ],
          ],
          "caption": "আটটি issue code, দলবদ্ধ। সবগুলোই কেবল configuration issue।",
        },
        "operational প্রত্যাখ্যান ইচ্ছা করেই বাদ রাখা হয়েছে: অজানা serial, কম stock বা পূর্ণ মাসের উত্তর দেয় সেই action, যা সেই মুহূর্তে এর মুখোমুখি হয়েছিল, এবং এগুলো কখনো এখানে badge হয় না।",
        "প্রতিটি issue-এর `module:code:subject` আকারের একটি স্থির id আছে, যেখানে subject হলো model, rule, বা পরস্পরবিরোধী rule-এর সেট। একটি মূল সমস্যা যত screen-এই দেখাক, একটি id, এবং badge id গোনে, তাই দুটি model-এর মধ্যে একটি বিরোধ দুবার গোনা হয় না। function-টি browser-এর সঙ্গে শেয়ার করা। যে screen-গুলো issue ঠিক করে, সেগুলো navigation badge-এর ব্যবহৃত একই function আবার চালায়, তাই একটি সংশোধন তালিকা খালি করে badge দেখানো অবস্থায় রেখে দিতে পারে না।",
      ],
    },
    {
      "heading": "Issue কোথায় দেখা যায়, এবং কে ঠিক করেন",
      "body": [
        "Issue দেখা যায় Super Admin configuration tab-গুলোতে, প্রভাবিত প্রতিটি module-এর ওপরে এক লাইনের একটি strip হিসেবে যা জানায় কতগুলো আছে ও কোথায় ঠিক করতে হবে, এবং একটি Needs attention তালিকায়, যেখানে প্রতিটি entry-র পাশে সংশোধনের পথ। strip-টি একটি status region, তাই সংশোধনের পর screen reader focus না সরিয়ে নতুন সংখ্যা ঘোষণা করে। প্রতিটি configuration write কেবল Super Admin-এর জন্য।",
        "Request code অন্য setting-গুলোর চেয়ে কঠোর নিয়ম মানে, কারণ এগুলো document-এ print হয়। সম্মত table থেকে আসা code, বা একজন Super Admin-এর টাইপ করে save করা code, নিশ্চিত হিসেবে গণ্য। program-এর model-এর নাম থেকে প্রস্তাবিত code গণ্য হয় কেবল একজন Super Admin সেটি গ্রহণ করলে। code নিশ্চিত না হওয়া পর্যন্ত Ecommerce দল কোনো model-এর জন্য request তৈরি করতে পারে না। যে প্রস্তাব অন্য model-এর code-এর সঙ্গে সংঘর্ষ ঘটাবে, তা একেবারেই দেওয়া হয় না।",
      ],
    },
    {
      "heading": "Screen যা প্রত্যাখ্যান করা উচিত, database-কেও তা প্রত্যাখ্যান করতে দেওয়া",
      "body": [
        "যে model-কে এখনো detection rule নির্দেশ করে, তা মোছা যাওয়া উচিত নয়, নইলে সেই rule-গুলো নিঃশব্দে অনাথ হয়ে যাবে। screen তা প্রত্যাখ্যান করে। database-ও করে: rule-থেকে-model link একটি `ON DELETE RESTRICT` সহ foreign key। এটি `NOT VALID` হিসেবে যোগ করে তারপর validate করা হয়েছিল, এবং বিদ্যমান rule কেবল সেখানে link করা হয়েছিল, যেখানে rule-এর model নাম ঠিক একটি model-এর সঙ্গে মিলেছিল। বাকি সব অনুমান না করে unlinked রাখা হয়েছিল, এবং health issue হিসেবে দেখা যায়।",
        "schema পরিবর্তনটি ছিল শুধু সংযোজন: নতুন nullable column, একটি index ও constraint-টি। release-এর আগে একটি test প্রতিটি table ভরা production-আকৃতির একটি database তৈরি করে, migration প্রয়োগ করে, এবং assert করেছিল যে প্রতিটি বিদ্যমান মান পরে হুবহু একই আছে। feature-টি 28 September 2026-এর release-এ production-এ গিয়েছিল। এর configuration screen কেবল Super Admin-এর জন্য, এবং registry-র মতো এদের write-ও production write lock-এর পেছনে আছে।",
      ],
    },
    {
      "heading": "যা সাধারণভাবে প্রযোজ্য",
      "body": [
        {
          "items": [
            "শেয়ার করা master data-কে একটি record ও একটি পরিচয় দিন, এবং প্রতিটি module-কে id দিয়ে সেটি নির্দেশ করান।",
            "\"একই জিনিস\" একবারই সংজ্ঞায়িত করুন, এমন একটি pure function-এ যা browser ও server দুটোই ব্যবহার করে, এবং দুটি প্রার্থী থাকলে বেছে নিতে অস্বীকার করুন।",
            "data-র মানের issue সংরক্ষণ না করে data থেকে গণনা করুন। সংরক্ষিত issue বিচ্যুত হয়; গণনা করা issue হতে পারে না।",
            "configuration issue-কে operational প্রত্যাখ্যান থেকে আলাদা রাখুন।",
            "screen-এর নিয়মকে database constraint দিয়ে সমর্থন করুন, এবং যে link অনুমান করতে হবে তা কখনো backfill করবেন না।",
          ],
        },
        "এটি যে detection rule যাচাই করে, তার বর্ণনা আছে [serial number থেকে একটি device model শনাক্ত করা](/blog/serial-number-model-detection-by-prefix-rules) লেখায়, এবং request code দেখা যায় [যে মাসিক request নম্বর কখনো বাদ পড়ে না](/blog/gapless-monthly-request-numbers-in-postgres) লেখায়। দুটোই [RPOMS](/work/rpoms)-এর অংশ।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
