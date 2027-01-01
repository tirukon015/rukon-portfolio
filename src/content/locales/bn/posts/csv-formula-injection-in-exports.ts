// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Export-এ CSV formula injection: একটি apostrophe-এর সমাধান",
  "description": "=HYPERLINK(...) হিসেবে টাইপ করা একটি নাম spreadsheet-এ CSV export খুললেই চলে। RPOMS client ও server দুই export-এ যে ছোট cell guard ব্যবহার করে, এবং যা এটি বদলায় না।",
  "tags": [
    "CSV",
    "নিরাপত্তা",
    "Excel",
    "Formula Injection",
    "TypeScript",
  ],
  "seoTitle": "Export-এ CSV formula injection প্রতিরোধ",
  "sections": [
    {
      "heading": "একটি export এমন file, যাতে কেউ double-click করবেন",
      "body": [
        "RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি অপারেশনস সিস্টেম, router registry-কে CSV হিসেবে export করে: serial, model, প্রতিটি router যাঁরা গ্রহণ করেছেন তাঁদের নাম, তারিখ ও বাক্স। এই মানগুলো floor-এ হাতে টাইপ করা অথবা অন্যদের spreadsheet থেকে import করা, যা বর্ণনা করা হয়েছে [Staged CSV Import](/blog/staged-csv-import-for-operational-data)-এ। আর export খোলা হয় Excel-এ।",
        "Spreadsheet `=`, `+`, `-` বা `@` দিয়ে শুরু হওয়া cell-কে formula হিসেবে ধরে। তাই কোনো ব্যক্তির নাম `=HYPERLINK(...)` হিসেবে দেওয়া হলে, অথবা কোথাও থেকে শুরুতে `=` সহ paste করা একটি serial, কেউ export খোলার মুহূর্তেই চলে। এটি CSV বা formula injection, এবং September 2026-এ একটি launch-readiness audit এই export-গুলোতে এটি চিহ্নিত করেছিল (F-27)। database-এ সংরক্ষিত data ঠিক আছে; বিপদ পুরোটাই এটি কীভাবে লেখা হয় তাতে।",
      ],
    },
    {
      "heading": "Guard",
      "body": [
        {
          "caption": "RPOMS source থেকে, সম্পূর্ণ।",
        },
        "প্রতিটি cell quote করা হয়, ভেতরের quote দ্বিগুণ করে, যা কোনো মানের ভেতরের comma ও line break সামলায়। formula character দিয়ে শুরু হওয়া cell-এর শুরুতে একটি apostrophe বসে, যা spreadsheet-কে বলে cell-টি যেমন আছে তেমনই text হিসেবে পড়তে। apostrophe cell-এ দেখা যায় না এবং file আবার পড়া হলে বাদ পড়ে।",
        "Tab ও carriage return-ও তালিকায় আছে। এগুলোর কোনোটি দিয়ে শুরু হওয়া একটি মান শুরুর ফাঁকা জায়গার মতো দেখতে কিছুর পেছনে একটি formula লুকিয়ে ঢোকাতে পারে।",
      ],
    },
    {
      "heading": "যা এটি ইচ্ছাকৃতভাবে বদলায় না",
      "body": [
        "সরল সংস্করণ, অর্থাৎ `-` দিয়ে শুরু হওয়া সবকিছুর আগে কিছু বসানো, data নষ্ট করে: `-5` একটি মান, formula নয়, এবং এর আগে কিছু বসালে একটি সংখ্যা এমন text হয়ে যায় যা আর যোগ হয় না। তাই একটি সাধারণ সংখ্যা, ঐচ্ছিকভাবে ঋণাত্মক ও ঐচ্ছিকভাবে দশমিক, তার চিহ্ন রাখে এবং অপরিবর্তিত থাকে। test দুই দিকই নিশ্চিত করে; যেমন:",
        {
          "head": [
            "Input",
            "যেভাবে লেখা হয়",
            "কেন",
          ],
          "rows": [
            [
              "`=HYPERLINK(\"x\")`",
              "`\"'=HYPERLINK(\"\"x\"\")\"`",
              "formula নিষ্ক্রিয়, quote দ্বিগুণ",
            ],
            [
              "`@SUM(A1)`",
              "শুরুতে `'` বসানো",
              "formula character",
            ],
            [
              "`-5`",
              "`\"-5\"`",
              "চিহ্নযুক্ত সংখ্যা সংখ্যাই থাকে",
            ],
            [
              "একটি serial, একটি তারিখ, একটি নাম",
              "quote করা, অন্যথায় অপরিবর্তিত",
              "সাধারণ মান স্পর্শ করা হয় না",
            ],
          ],
        },
      ],
    },
    {
      "heading": "Client ও server-এর জন্য একটি guard",
      "body": [
        "RPOMS-এ registry export করার দুটি উপায় আছে: একটি button, যা স্ক্রিনে যা আছে তা থেকে browser-এ CSV তৈরি করে, এবং একটি server route, যা file-টি download হিসেবে ফেরত দেয়। guard-এ কোনো server-only import নেই, তাই দুটোই একই function ব্যবহার করে। একটি escaping নিয়মের দুটি implementation একসময় ভিন্নমত দেবে, এবং যেটি ভুল হবে সেটি হবে সেটিই যা কেউ test করেননি।",
        "একই audit-এ print-যোগ্য বাক্সের label-কেও যা print করে তা escape করানো হয়েছে, ভিন্ন format-এ একই কারণে: মানটি একজন মানুষের কাছ থেকে এসেছে, আর output অন্য কিছু ব্যাখ্যা করে।",
        {
          "items": [
            "প্রতিটি CSV cell quote করুন এবং ভেতরের quote দ্বিগুণ করুন।",
            "`=`, `+`, `-`, `@`, tab বা carriage return দিয়ে শুরু হওয়া cell-এর শুরুতে একটি apostrophe বসান।",
            "সাধারণ সংখ্যা বাদ রাখুন, যাতে ঋণাত্মক মান সংখ্যাই থাকে।",
            "প্রতিটি export পথে একটি function ব্যবহার করুন, এবং এটি যা বদলায় ও যা অপরিবর্তিত রাখে, দুটোই test করুন।",
          ],
        },
        "সিস্টেমটির বর্ণনা আছে [RPOMS কেস স্টাডিতে](/work/rpoms)।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
    {
      "label": "LinkNest কেস স্টাডি",
    },
  ],
};
