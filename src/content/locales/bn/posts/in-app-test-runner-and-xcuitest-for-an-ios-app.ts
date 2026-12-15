// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "in-app test runner, launch flag ও XCUITest দিয়ে একটি iOS অ্যাপ টেস্ট করা",
  "description": "একটি launch flag থেকে অ্যাপের ভেতরে 274টি logic check চলে, একটি শেষ check প্রমাণ করে যে কোনো টেস্ট আসল database খোলেনি, আর ছয়টি XCUITest flow UI চালায়।",
  "tags": [
    "iOS",
    "টেস্টিং",
    "XCUITest",
    "Swift",
    "simctl",
    "SwiftData",
    "টেস্ট আইসোলেশন",
  ],
  "seoTitle": "iOS-এর জন্য in-app test runner ও XCUITest",
  "sections": [
    {
      "heading": "যে টেস্ট অ্যাপের ভেতরেই থাকে",
      "body": [
        "বেশিরভাগ iOS প্রজেক্ট টেস্ট রাখে একটি XCTest bundle-এ এবং Xcode-এর test navigator থেকে চালায়। আমার iOS খরচ-ট্র্যাকার [SpenDrop](/work/spendrop) শুরু হয়েছিল ভিন্নভাবে। এর প্রথম টেস্টগুলো ছিল অ্যাপের ভেতরেই compile করা সাধারণ Swift function, যা Settings-এর একটি self-test স্ক্রিন থেকে চালানো হতো। প্রজেক্টের নোটে কারণ লেখা আছে: Mac ও Xcode ছাড়াই টেস্ট করা; check-গুলো অ্যাপের সঙ্গে যায় এবং অ্যাপ যেখানে চলে সেখানেই চলে।",
        "version 1.4.0-এ পৌঁছে একই পদ্ধতিতে বারোটি suite জুড়ে 274টি check ছিল, যা process exit code-সহ command line থেকে চালানো যেত, আর UI-এর জন্য যোগ হয়েছিল একটি পূর্ণাঙ্গ XCUITest target। এই লেখায় বলা হয়েছে এটি কীভাবে কাজ করে, এর খরচ কী, আর সেই একটি bug, যা ধরা পড়া আমার সবচেয়ে বেশি দরকার ছিল। এটি সেই iOS ডেভেলপারদের জন্য, যাঁরা logic-ভারী অ্যাপ কীভাবে টেস্ট করবেন তা ঠিক করছেন, বিশেষত যেসব অ্যাপের লোকাল ডেটায় হাত দেওয়ার ঝুঁকি নেওয়া যায় না।",
      ],
    },
    {
      "heading": "launch argument থেকে suite চালানো",
      "body": [
        "প্রতিটি suite একটি function, যা ফলের একটি তালিকা ফেরত দেয়; প্রতিটি ফলে থাকে নাম, pass বা fail, এবং প্রত্যাশিত ও প্রকৃত মান। একটি টেবিল প্রতিটি suite-কে একটি launch flag-এর সঙ্গে মেলায়:",
        {
          "caption": "TestKit.swift থেকে। async suite-গুলো main run loop ঘুরিয়ে শেষ পর্যন্ত চালানো হয়।",
        },
        "পরীক্ষাটি হয় অ্যাপের `init`-এ, কোনো scene বা database তৈরি হওয়ার আগে। কোনো test flag থাকলে বাছাই করা suite-গুলো চলে, প্রতিটি ফল একটি `[TEST][suite] [PASS|FAIL]` লাইন হিসেবে print হয়, প্রতিটি suite একটি `[SUITE_SUMMARY] <suite>: n/m PASSED` লাইন print করে, এবং সব pass করলে process 0 দিয়ে, নইলে 1 দিয়ে exit করে। ফলে terminal বা script থেকে এটি ব্যবহার করা যায়:",
        {
          "caption": "প্রজেক্টের README থেকে।",
        },
      ],
    },
    {
      "heading": "suite-গুলো কী কী ঢাকে",
      "body": [
        "suite-গুলো version 1.4.0-এর সঙ্গে ধাপে ধাপে বেড়েছে, এবং প্রতিটি ধাপ পরেরটি শুরুর আগে পূর্ণ run দিয়ে আটকানো ছিল:",
        {
          "head": [
            "Suite",
            "যা ঢাকে",
          ],
          "rows": [
            [
              "বিদ্যমান",
              "parsing, অঙ্ক, false positive, provider, লেখা হিসেবে reference স্ক্রিনশট, merchant নিয়ম, filter, reconciliation, PayBook, backup, share flow",
            ],
            [
              "ডেটার নিরাপত্তা",
              "safe mode, নষ্ট store, স্থির schema, আপগ্রেডের আগের কপি, backup-এর ইতিহাস",
            ],
            [
              "Phase 2 থেকে Phase 8 (সাতটি suite)",
              "টাকার রূপান্তর ও ভাগ, অ্যাকাউন্ট, টাকা আসা ও যাওয়া, ভাগাভাগি করা খরচ, ব্যালান্স, timeline, automation, migration, hardening",
            ],
            [
              "অথেন্টিকেশন",
              "PKCE, Google exchange, ই-মেইল সাইন-ইন, refresh, অফলাইন, মেয়াদ",
            ],
            [
              "ক্লাউড backup",
              "upload, append-only, অপরিবর্তিত বাদ দেওয়া, ব্যর্থতা ও retry, restore merge",
            ],
            [
              "টেস্ট আইসোলেশন",
              "কোনো suite আসল database খোলেনি",
            ],
          ],
          "caption": "29 September 2026-এ iOS 27 simulator-এ রেকর্ড করা run জানায়, বারোটি suite জুড়ে 274টির মধ্যে 274টি check pass করেছে।",
        },
        "suite-গুলো in-memory SwiftData container বা অস্থায়ী folder ব্যবহার করে। authentication ও cloud suite চলে Supabase-এর HTTP API-এর একটি in-memory নকলের বিপরীতে, যা client-এর আচরণ টেস্ট করতে কাজের, কিন্তু আসল সার্ভার একমত কি না সে বিষয়ে কিছুই বলে না; এ ধরনের নকল কোথায় ভুল বলে তা নিয়ে আছে [paid API বা হার্ডওয়্যার ছাড়া টেস্টিং](/blog/testing-without-paid-apis-or-hardware-and-where-fakes-lie)। parser check-গুলো কৃত্রিম OCR লেখা দেয়, তাই সেগুলো নিয়ম পরীক্ষা করে, Apple-এর Vision framework একটি স্ক্রিনশট কতটা ভালো পড়ে তা নয়।",
      ],
    },
    {
      "heading": "যে টেস্ট আসল database খুলে ফেলেছিল",
      "body": [
        "version 1.4.0-এ Share Extension-কে একটি merchant-এর জন্য শেখা category প্রস্তাব করতে শেখানো হয়। আমি সেই lookup যোগ করেছিলাম সেই function-এ, যা parse করা লেনদেনকে পর্যালোচনা ফর্মে বসায়। বিদ্যমান self-test-গুলো সেই function কল করে, তাই পরের test run আসল store খুলে ফেলল, এবং schema বদলে যাওয়ায় সেটিকে আপগ্রেডও করল। কিছু হারায়নি, আর আমি V2 ডেটার একটি কপিতে ঘটনাটি পুনরায় ঘটিয়ে দেখেছি, কিন্তু একটি test run সবেমাত্র একজন ব্যবহারকারীর database migrate করে ফেলেছিল।",
        "সমাধানের দুটি অংশ ছিল। function-টি আবার database-এ কোনো প্রবেশাধিকারহীন অবস্থায় ফিরে গেল, আর প্রস্তাবটি সরে গেল আসল OCR path-এ। তারপর আমি একটি check যোগ করলাম, যা এই ভুল নিঃশব্দে আবার করা অসম্ভব করে। test run হয় অ্যাপ তার database খোলার আগে, তাই store status তখনও তার প্রাথমিক মানে থাকে: store URL ছাড়া safe mode। কোনো suite আসল store খুললে সেই status বদলে যেত:",
        {
          "caption": "TestKit.swift থেকে (ব্যর্থতার বার্তা এখানে সংক্ষিপ্ত করা)। এটি সবসময় শেষে চলে।",
        },
        "এটি একটিমাত্র check, কিন্তু এটিকেই আমি সবচেয়ে বেশি বিশ্বাস করি, কারণ প্রতিটি suite ঠিকঠাক আচরণ করবে বলে বিশ্বাস না করে এটি আমার কাছে গুরুত্বপূর্ণ বৈশিষ্ট্যটি সরাসরি পরীক্ষা করে।",
      ],
    },
    {
      "heading": "মানুষ আসলে যে flow ব্যবহার করেন, তার জন্য XCUITest",
      "body": [
        "logic টেস্ট আপনাকে বলতে পারে না যে একটি বোতাম আছে, বা একটি ব্যালান্স সঠিক স্ক্রিনে দেখা যাচ্ছে। version 1.4.0-এ ছয়টি flow-সহ একটি `SpenDropUITests` target যোগ হয়: ক্রমানুসারে পাঁচটি ট্যাব; একটি খরচ যোগ করা; RM 30-এর একটি খরচ নতুন একজনের সঙ্গে ভাগ করে PayBook-এ \"owes you RM 15.00\" দেখা; দুটি অ্যাকাউন্ট তৈরি করে Money In ও একটি ট্রান্সফার রেকর্ড করা, এবং filter ও অ্যাকাউন্টের মোট পরীক্ষা করা; cash-flow কার্ড ও Breakdown-এর cash-flow view; এবং কনফিগার না করা অবস্থায় Account স্ক্রিন। মূল control-গুলোতে accessibility identifier আছে, তাই টেস্ট লেআউটের ওপর নির্ভর করে না, আর প্রতিটি flow result bundle-এ স্ক্রিনশট যুক্ত করে।",
        "UI টেস্ট অ্যাপ চালু করে `--ui-testing` দিয়ে। সেই mode-এ অ্যাপ প্রতিবার চালু হওয়ার সময় একটি নতুন অস্থায়ী database তৈরি করে, কোনো নমুনা ডেটা দেয় না এবং কোনো backup লেখে না, তাই ব্যবহারকারীর store ও backup ফাইলে কখনও হাত পড়ে না। 29 September 2026-এ ছয়টিই pass করেছে।",
      ],
    },
    {
      "heading": "লাভ-ক্ষতির হিসাব",
      "body": [
        "in-app runner-এর সত্যিকারের খরচ আছে। test navigator-এর সঙ্গে কোনো integration নেই, code coverage নেই, আর টেস্টের কোড অ্যাপের binary-তে যায়। বিনিময়ে check-গুলো অ্যাপ যেখানে চলে সেখানেই চলে, অ্যাপ ছাড়া আর কিছু লাগে না, এবং process exit code দিয়ে ফল জানায়, একটি CI job-এর এটুকুই দরকার।",
        "SpenDrop-এ এখনও CI নেই; ওপরের সংখ্যাগুলো একটি রেকর্ড করা run থেকে, কোনো pipeline থেকে নয়। version 1.4.0 কোনো ভৌত iPhone-এ চালানো হয়নি, এই রিলিজের জন্য Share Extension ও Wallet automation runtime-এ টেস্ট করা হয়নি, কোনো VoiceOver audit নেই, এবং কোনো performance benchmark নেই। SpenDrop App Store-এ নেই। data-safety suite কী রক্ষা করে তার বর্ণনা আছে [ডেটা হারাতে পারে না এমন SwiftData migration](/blog/swiftdata-versioned-schema-migration-without-losing-data) নিবন্ধে।",
      ],
    },
  ],
};
