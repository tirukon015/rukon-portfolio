// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "কাজ একবারই গোনা: পরিমাণে হস্তান্তর, serial ধরে ফেরত গ্রহণ",
  "description": "Router Retest & Distribution system কীভাবে পরিমাণে দেওয়া ও serial ধরে ফেরত কাজ রেকর্ড করে, point শুধু এক দিকে রাখে, এবং row lock-সহ PostgreSQL trigger দিয়ে অতিরিক্ত ফেরত ঠেকায়।",
  "tags": [
    "PostgreSQL",
    "Data Modelling",
    "Trigger",
    "Concurrency",
    "অপারেশনস Software",
    "Refurbishment",
  ],
  "seoTitle": "কাজ একবার গোনা: PostgreSQL-এ পরিমাণে বাইরে, serial-এ ফেরত",
  "sections": [
    {
      "heading": "Floor-এর workflow দেখতে কেমন?",
      "body": [
        "একটি router পরিষ্কার ও retest লাইনে একজন supervisor কর্মীদের হাতে router-এর batch তুলে দেন, কর্মীরা সেগুলো পরিষ্কার করেন, এবং supervisor প্রতিটি তার চূড়ান্ত category-সহ ফেরত গ্রহণ করেন। [Router Retest & Distribution system](/work/router-retest-distribution) দুই দিকই রেকর্ড করে, এবং ওই রেকর্ড থেকে দুটি দৈনিক report আসে: প্রতি ব্যক্তির পরিষ্কারের অর্জন (লক্ষ্যের বিপরীতে point) এবং sorting (কতগুলো router চূড়ান্ত হয়েছে, deliver হয়েছে এবং এখনো পাওয়া যাচ্ছে)।",
        "প্রথম সংস্করণে যাওয়ার পথে এবং ফেরার পথে দুবারই প্রতিটি serial scan করা হতো। পরে workflow নতুন করে সাজানো হয়, যাতে হস্তান্তরে প্রতিটি cleaning level-এর শুধু একটি পরিমাণ রেকর্ড হয় এবং router ফিরে এলে serial scan শুরু হয়।",
      ],
    },
    {
      "heading": "কেন পরিমাণে দেওয়া, কিন্তু serial ধরে গ্রহণ?",
      "body": [
        "হস্তান্তরের সময় গুরুত্বপূর্ণ হলো একজন ব্যক্তি প্রতিটি cleaning level-এর কতগুলো router নিয়েছেন; ঠিক কোন কোন unit, তাতে কারো কাজ বা point বদলায় না। ফেরতের সময় পরিচয় গুরুত্বপূর্ণ: প্রতিটি router-কে ঠিক একবার নিবন্ধিত হতে হবে, একটি model পেতে হবে, পরিদর্শন, category নির্ধারণ, পরে pack ও deliver হতে হবে।",
        "তাই দুই দিক দুটি ভিন্ন রেকর্ড:",
        {
          "head": [
            "রেকর্ড",
            "সূক্ষ্মতা",
            "Point বহন করে?",
            "মূল তথ্য",
          ],
          "rows": [
            [
              "Distribution",
              "প্রতি কর্মী, level ও submission-এ একটি row",
              "হ্যাঁ, তৈরির সময় স্থির",
              "কর্মী, cleaning level, পরিমাণ, প্রতি router-এ point, মোট point, কাজের তারিখ",
            ],
            [
              "Receipt",
              "ফেরত আসা প্রতিটি serial-এ একটি row",
              "না, নকশা অনুযায়ী",
              "router, কে সম্পন্ন করেছেন, কে পরিদর্শন করেছেন, চূড়ান্ত category, তারিখ",
            ],
          ],
          "caption": "বাইরে যাওয়া কাজ ও ফেরত আসা কাজ আলাদাভাবে model করা।",
        },
        "একজন supervisor একই ব্যক্তির জন্য এক submission-এ এক level-এ পাঁচটি ও আরেক level-এ তিনটি router দিতে পারেন; এটি প্রতি level-এ একটি row হিসেবে, সব row একসাথে, point একবারে গুনে save হয়।",
      ],
    },
    {
      "heading": "এতে point দুবার গোনা কীভাবে বন্ধ হয়?",
      "body": [
        "Receipt table-এ কোনো point column নেই। পরিষ্কারের অর্জন হিসাব হয় শুধু distribution থেকে, আর sorting শুধু receipt থেকে, তাই পরে দুটি table যেভাবেই join করা হোক, কোনো report একই router-এর point দুবার যোগ করতে পারে না। এটি একটি কাঠামোগত নিশ্চয়তা, application কোডের এমন কোনো নিয়ম নয় যা ভবিষ্যতের কোনো query ভুলে যেতে পারে।",
        "Point নিজেও একইভাবে সুরক্ষিত। database একটি check constraint দিয়ে `total_points = quantity × points_per_router` প্রয়োগ করে, এবং একটি update trigger কোনো distribution-এর কর্মী, level, পরিমাণ, point বা কাজের তারিখে যেকোনো পরিবর্তন প্রত্যাখ্যান করে। ভুল entry একটি কারণসহ বাতিল করে আবার দিতে হয়; বাতিল row থেকে যায়, গোনা বন্ধ করে, এবং audit log রেকর্ড করে কে এটি করেছেন।",
      ],
    },
    {
      "heading": "কারো হাতে এখনো কতগুলো router আছে, সিস্টেম তা কীভাবে জানে?",
      "body": [
        "বাকি কাজ নির্ণয় করা হয়, কখনো সংরক্ষণ করা হয় না: একজন ব্যক্তিকে দেওয়া পরিমাণ (শুধু সক্রিয় row) বিয়োগ তাঁর সম্পন্ন করা receipt। একটি ছোট SQL function এটি হিসাব করে, এবং আগের scan-ভিত্তিক workflow-এর row-ও একই সূত্রে গোনা হয়, তাই নতুন নকশার আগের ইতিহাসও মিলে যায়।",
        {
          "caption": "বাকি = দেওয়া − ফেরত (সরলীকৃত: production function legacy row-ও গোনে)।",
        },
        "একটি সংরক্ষিত balance column পড়তে দ্রুত হতো, কিন্তু যে row-গুলোর সারাংশ এটি, তা থেকে এটি সরে যেতে পারে। অল্প কয়েকজন supervisor এবং সক্রিয় row-এর ওপর partial index থাকায় নির্ণীত গণনা সস্তা, এবং এটি রেকর্ডের সাথে অমিল হতে পারে না। RPOMS-এ [ledger থেকে inventory নির্ণয়](/blog/derived-inventory-from-a-ledger-not-a-stored-balance)-এর পেছনেও একই যুক্তি।",
      ],
    },
    {
      "heading": "দুটি scan দেওয়া সংখ্যার বেশি ফেরত দেওয়া কীভাবে আটকায়?",
      "body": [
        "সম্পন্নকারী কর্মীর কাছে কোনো বাকি কাজ না থাকলে receipt প্রত্যাখ্যাত হয়। এটি application কোডে যাচাই করলে একটি race থাকে: একই মুহূর্তে একই ব্যক্তির শেষ router scan করা দুজন supervisor দুজনেই \"একটি বাকি\" পড়তে পারেন এবং দুজনেই insert করতে পারেন। তাই যাচাইটি receipts table-এর একটি `before insert` trigger-এ থাকে, এবং এটি প্রথমে কর্মীর row lock করে:",
        {
          "caption": "একই ব্যক্তির জন্য একযোগে আসা ফেরত row lock দিয়ে পরপর সাজানো হয়।",
        },
        "দ্বিতীয় transaction lock-এর জন্য অপেক্ষা করে, প্রথমটি commit হওয়ার পর আবার গোনে, এবং প্রত্যাখ্যাত হয়। একই trigger retired router এবং আগে থেকেই stock-এ থাকা router প্রত্যাখ্যান করে, এভাবেই browser-এর নিজস্ব duplicate check এড়ানো হলেও duplicate scan ধরা পড়ে। প্রতিটি scan একটি unique constraint-সহ idempotency key-ও বহন করে, তাই একই scan-এর network retry দ্বিতীয় receipt তৈরি করতে পারে না।",
      ],
    },
    {
      "heading": "পুরোনো workflow-এর data-র কী হলো?",
      "body": [
        "নতুন নকশা table ও column যোগ করেছে; কিছুই সরায়নি। scan-ভিত্তিক workflow-এর row-গুলো read-only ইতিহাস হিসেবে থাকে: তাদের point এখনো মূল তারিখে গোনা হয় এবং তাদের চূড়ান্ত router-গুলো এখনো deliver করা যায়। পুরোনো কোনো assignment-এ এখনো খোলা একটি router নতুন workflow-এ গৃহীত হলে পুরোনো assignment বন্ধ হয়ে নতুন receipt-এর সাথে যুক্ত হয়, তাই router-টি একবারই গোনা হয়।",
        "প্রতিটি table-এ trigger দিয়ে delete বন্ধ, এবং append-only table-এ update-ও বন্ধ। test suite বিদ্যমান data-র ওপর নতুন নকশার migration প্রয়োগ করে, এভাবেই কোনো ঐতিহাসিক রেকর্ড নতুন করে না লিখে মূল workflow বদলেছে।",
      ],
    },
    {
      "heading": "এই বিভাজন কখন অনুসরণ করার মতো?",
      "body": [
        {
          "items": [
            "যখন হস্তান্তরের এক দিকে কোনো জিনিসের পরিচয় গুরুত্বহীন এবং অন্য দিকে গুরুত্বপূর্ণ: প্রতিটি দিক তার আসল সূক্ষ্মতায় রেকর্ড করুন।",
            "যখন point বা টাকার মতো কোনো মান একটি event-এর, তখন সেটি শুধু ওই event-এর table-এ রাখুন, যাতে পরের কোনো join তা দ্বিগুণ করতে না পারে।",
            "যখন কোনো invariant একাধিক row জুড়ে বিস্তৃত (বাকি কখনো ঋণাত্মক হবে না), তখন shared resource-এর প্রতিনিধি row-এ lock দিয়ে database-এ প্রয়োগ করুন, আগে পড়ে পরে লেখা application কোডে নয়।",
          ],
        },
        "সিস্টেম, এর scan station ও report সম্পর্কে আরও আছে [প্রজেক্ট পেজে](/work/router-retest-distribution)।",
      ],
    },
  ],
  "related": [
    {
      "label": "Router Retest & Distribution প্রজেক্ট",
    },
  ],
};
