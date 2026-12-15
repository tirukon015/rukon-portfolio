// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Prefix rule দিয়ে serial number থেকে device model শনাক্ত করা",
  "description": "RPOMS ও তার print engine কীভাবে serial থেকে router-এর model বোঝে: data হিসেবে রাখা prefix ও দৈর্ঘ্যের rule, দীর্ঘতম prefix আগে, অচেনাগুলো চিহ্নিত।",
  "tags": [
    "Serial number",
    "Barcode স্ক্যানিং",
    "TypeScript",
    "যাচাইকরণ",
    "অপারেশনস",
  ],
  "seoTitle": "Serial number-এর prefix rule দিয়ে device model শনাক্তকরণ",
  "sections": [
    {
      "heading": "সমস্যা: scan আপনাকে serial দেয়, model নয়",
      "body": [
        "একটি refurbishment লাইনে একজন কর্মী একটি barcode scan করেন এবং system একটি অক্ষরের string পায়। system-এর যা জানা দরকার, তা হলো এটি কোন router model, কারণ stock, packing, label ও কাগজপত্র সবই model অনুযায়ী সাজানো। কোনো নির্মাতা এমন API প্রকাশ করে না, যাতে serial দিয়ে call করা যায়, আর কেউ model খুঁজে দেখার সময় লাইন থামিয়ে রাখা যায় না।",
        "দলটি আগে থেকেই Excel-এ একটি formula দিয়ে এর সমাধান করছিল, যা দেখত একটি serial কীভাবে শুরু হয় এবং কত লম্বা। RPOMS, ওই লাইনের জন্য আমার তৈরি operations system, এবং RPOMS Print Engine, এর পাশে আমার তৈরি label প্রিন্টার, দুটোই সেই formula-কে rule-এ পরিণত করেছে। এই নিবন্ধে আছে rule-গুলো কীভাবে কাজ করে এবং প্রথম সংস্করণগুলো কী ভুল করেছিল। উদাহরণের prefix-গুলো বানানো; আসলগুলো প্রকাশ করা হয় না।",
      ],
    },
    {
      "heading": "একটি rule হলো একটি prefix, একটি ঐচ্ছিক দৈর্ঘ্য, এবং একটি model",
      "body": [
        "একটি rule বলে: এই prefix দিয়ে শুরু এবং ঠিক এই দৈর্ঘ্যের একটি serial এই model-এর। দৈর্ঘ্য গুরুত্বপূর্ণ, কারণ একই vendor-এর ভিন্ন model-এর শুরুর এক-দুটি অঙ্ক এক হতে পারে, আর পার্থক্য শুধু serial কত লম্বা তাতে।",
        {
          "head": [
            "Prefix",
            "দৈর্ঘ্য",
            "Model",
          ],
          "rows": [
            [
              "7QA9",
              "13",
              "Vendor A, model X",
            ],
            [
              "7QA",
              "13",
              "Vendor A, model Y",
            ],
            [
              "7Q",
              "13",
              "Vendor A, model Z",
            ],
            [
              "KX",
              "16",
              "Vendor B, model 1",
            ],
          ],
          "caption": "উদাহরণমূলক rule। RPOMS-এ দৈর্ঘ্য 0 মানে যেকোনো দৈর্ঘ্য।",
        },
        "rule-গুলো কোড হিসেবে নয়, data হিসেবে রাখা। RPOMS-এ এগুলো একটি table-এ থাকে, যা একজন Super Admin rules স্ক্রিনে সম্পাদনা করেন, আর শুরুতে এগুলো যে spreadsheet formula-র জায়গা নিয়েছে, তা থেকে seed করা হয়েছিল। তাই একটি নতুন router model-এর জন্য নতুন release নয়, একটি নতুন rule লাগে, যা এমন একটি লাইনের জন্য গুরুত্বপূর্ণ, যেখানে যে model-ই আসুক তা গ্রহণ করতে হয়।",
      ],
    },
    {
      "heading": "দীর্ঘতম prefix আগে",
      "body": [
        "`7QA9` ও `7QA`-এর মতো rule থাকলে `7QA9…` দিয়ে শুরু হওয়া একটি serial দুটোর সাথেই মেলে। বেশি নির্দিষ্ট rule-টিকে জিততে হবে। RPOMS rule-গুলোকে prefix-এর দৈর্ঘ্য অনুযায়ী সাজায়, দীর্ঘতমটি আগে, এবং প্রথম যে rule-এর prefix ও দৈর্ঘ্য দুটোই মেলে, সেটি নেয়:",
        {
          "caption": "RPOMS-এর src/lib/serials.ts।",
        },
        "function-টি pure এবং এতে কোনো server import নেই, তাই একই কোড browser-এ চলে, প্রতিটি scan-এ তাৎক্ষণিক প্রতিক্রিয়ার জন্য, এবং server-এ, যেখানে এটি ঠিক করে কী সংরক্ষিত হবে। normalise করার সময় scanner-এর যোগ করা যেকোনো whitespace সরানো হয়। duplicate চেক একটি upper-case key ব্যবহার করে, যা spreadsheet-এর COUNTIF শুধু case-এ ভিন্ন দুটি serial-কে যেভাবে দেখত, তার সাথে মেলে।",
        "print engine আলাদাভাবে তৈরি হয়েছিল, আর এর প্রথম সংস্করণ এখানে ভুল করেছিল। এটি তালিকার ক্রম অনুযায়ী প্রথম সক্রিয় rule ফেরত দিত, তাই `7QA9…` সঠিক model হিসেবে আসবে কি না, তা নির্ভর করত কোন rule ঘটনাক্রমে আগে তালিকাভুক্ত ছিল তার ওপর। এর seed তালিকায় উদাহরণ rule-ও ছিল, যার মধ্যে একটি regular expression প্রতিটি 13-অঙ্কের serial-এর সাথে মিলত। সমাধান (commit `706d0c0`, 25 September 2026) seed-গুলোকে আসল rule table দিয়ে প্রতিস্থাপন করে, এবং শনাক্তকরণকে এমন করে যাতে দৈর্ঘ্য মেলে এমন সক্রিয় profile-গুলোর মধ্যে দীর্ঘতম মিলে যাওয়া prefix বেছে নেয়। সমান হলে তালিকার ক্রম প্রাধান্য পায়, আর একটি regular-expression rule ব্যবহার হয় কেবল তখনই, যখন কোনো prefix rule মেলে না। একটি test তালিকাটি ছোট prefix আগে রেখে নতুন করে সাজায় এবং যাচাই করে যে দীর্ঘতর prefix তবুও জেতে।",
      ],
    },
    {
      "heading": "অচেনা serial বাদ দেওয়া হয় না, রেখে চিহ্নিত করা হয়",
      "body": [
        "কিছু serial কোনো rule-এর সাথে মেলে না: এমন একটি model, যার জন্য কেউ এখনও rule লেখেনি, ভুল পড়া একটি barcode, বা ভুল পণ্যের একটি label। এগুলো বাদ দিলে রেকর্ড থেকে একটি বাস্তব router হারিয়ে যেত। RPOMS-এ কোনো rule-এর সাথে না মেলা একটি serial-ও সংরক্ষিত হয়, `invalid` status সহ, এবং registry তালিকার একেবারে ওপরে দেখানো হয়, যাতে কেউ এর ব্যবস্থা নেয়। registry-তে আগে থেকেই থাকা একটি serial `duplicate` হিসেবে ফেরত আসে এবং দুবার সংরক্ষিত হয় না।",
        {
          "steps": [
            "Scan",
            "Normalise",
            "আগে আছে? → duplicate",
            "দীর্ঘতম মিলে যাওয়া rule",
            "মিলেছে → ok + model",
            "মেলেনি → invalid, review-এর জন্য চিহ্নিত",
          ],
          "caption": "RPOMS কীভাবে একটি accept scan শ্রেণিবদ্ধ করে।",
        },
        "Packing আরও কঠোর। অচেনা, গৃহীত নয় বা আগে থেকেই অন্য box-এ থাকা একটি serial box বন্ধ হতে দেয় না, যদি না operator ইচ্ছাকৃতভাবে Close with issues-এ টিক দেন।",
        "print engine-এর ভরসা করার মতো কোনো registry নেই, তাই না মেলা serial-এর জন্য এটি কিছুই প্রিন্ট করে না। এর বার্তার শব্দচয়ন আমার ধারণার চেয়ে বেশি গুরুত্বপূর্ণ ছিল। আগের বার্তাগুলো বলত একটি serial \"not found\", যা ইঙ্গিত দেয় যে একটি database যাচাই করা হয়েছে এবং router-টির অস্তিত্ব নেই। কোনো database যাচাই করা হয় না; শুধু rule মূল্যায়ন করা হয়। বার্তাটি এখন হুবহু `No matching detection rule.`, এবং একটি test নিশ্চিত করে যে এতে কখনো \"not found\", \"exist\" বা \"database\" থাকে না।",
      ],
    },
    {
      "heading": "Serial-কে string হিসেবেই রাখুন",
      "body": [
        "শুধু অঙ্ক দিয়ে তৈরি একটি serial দেখতে সংখ্যার মতো, আর প্রতিটি spreadsheet ও অনেক parser একে সংখ্যা হিসেবে দেখতে চাইবে। এতে শুরুর শূন্যগুলো মুছে যায় এবং একটি লম্বা serial scientific notation-এ পরিণত হতে পারে। দুটি system-ই scan থেকে শুরু করে serial-কে string হিসেবে রাখে। print engine-এর একটি test শুরুতে শূন্য ও ছোট হাতের অক্ষর সহ একটি serial শনাক্তকরণের মধ্য দিয়ে পাঠায় এবং যাচাই করে যে serial-টি হুবহু scan করা অবস্থায় ফেরত আসে। CSV import-এও একই সতর্কতা প্রযোজ্য, যা আছে [Staged CSV Import](/blog/staged-csv-import-for-operational-data) লেখায়।",
      ],
    },
    {
      "heading": "Rule data হলে কী ভুল হতে পারে",
      "body": [
        "rule-কে data হিসেবে রাখলে ঝুঁকি কোড থেকে configuration-এ সরে যায়। একই prefix ও দৈর্ঘ্যের দুটি rule ভিন্ন model-এর নাম দিলে সংঘাত হয়, আর ফল নির্ভর করে সাজানোর ক্রমের ওপর। দৈর্ঘ্য ছাড়া সংরক্ষিত একটি rule যেকোনো দৈর্ঘ্য গ্রহণ করে এবং এমন serial দাবি করতে পারে, যা তার করা উচিত নয়। একটি rule এমন model-এর নাম দিতে পারে, যার বানান inventory-তে ভিন্ন। RPOMS-এ এগুলো এখন rule থেকেই হিসাব করা configuration সমস্যা হিসেবে রিপোর্ট হয়, প্রতিটির পাশে সমাধান দেখানো। এটি একটি আলাদা বিষয়, configuration-health নিবন্ধে আলোচিত।",
        {
          "items": [
            "rule-কে data হিসেবে রাখুন, যাতে নতুন model মানে একটি configuration পরিবর্তন।",
            "দীর্ঘতম prefix আগে মেলান, এবং তালিকা ইচ্ছাকৃতভাবে নতুন করে সাজিয়ে তা পরীক্ষা করুন।",
            "দৈর্ঘ্যকে rule-এর অংশ হিসেবে ব্যবহার করুন, পরে ভাবার বিষয় হিসেবে নয়।",
            "না মেলা serial রেখে দিন, চিহ্নিত করুন, এবং স্পষ্ট বলুন যে কোনো rule মেলেনি।",
            "কখনো একটি serial-কে সংখ্যায় রূপান্তর করবেন না।",
          ],
        },
        "registry [RPOMS](/work/rpoms)-এর অংশ; এটি সম্পূর্ণ, কিন্তু production write lock-এর পেছনে আটকে রাখা। label অংশটি হলো [RPOMS Print Engine](/work/rpoms-print-engine), আর প্রিন্টিং নিজেই আলোচিত হয়েছে [Web Bluetooth দিয়ে browser থেকে label প্রিন্ট করা](/blog/printing-labels-from-the-browser-over-web-bluetooth) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
    {
      "label": "RPOMS Print Engine",
    },
  ],
};
