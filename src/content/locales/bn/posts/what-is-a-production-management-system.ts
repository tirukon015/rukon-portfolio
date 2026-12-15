// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Production Management System কী?",
  "description": "Production management সফটওয়্যার আসলে কী করে, এবং কেন এটি একটি সাধারণ business app থেকে ভিন্ন সমস্যা, তার একটি সহজ ব্যাখ্যা।",
  "tags": [
    "Production সিস্টেম",
    "অপারেশনস",
  ],
  "sections": [
    {
      "heading": "Production management system কী?",
      "body": [
        "Production management system হলো এমন সফটওয়্যার যা একটি বাস্তব প্রক্রিয়াকে ঘটার সাথে সাথে track করে: ইউনিট আসছে, বিভিন্ন ধাপ পেরোচ্ছে, আবার বেরিয়ে যাচ্ছে, আর ডেটা floor-এ আসলে যা সত্য তার সাথে মিলে থাকছে। এটি বাড়তি কিছু field যোগ করা একটি সাধারণ CRUD app নয়। এটি সরাসরি বাস্তব, ভৌত ধাপগুলোর একটি ক্রম অনুসারে model করা সফটওয়্যার, যাতে dashboard-এর একটি সংখ্যাকে সেটি যে ঘটনা থেকে এসেছে সেখান পর্যন্ত খুঁজে বের করা যায়।",
      ],
    },
    {
      "heading": "একটি production line-এর কেন production management system দরকার?",
      "body": [
        "বেশিরভাগ business সফটওয়্যার record পরিচালনা করে। একটি production সিস্টেমকে এমন state পরিচালনা করতে হয় যা প্রতিনিয়ত ও ভৌতভাবে বদলায়: stock বাড়ে-কমে, ইউনিট এক ধাপ থেকে আরেক ধাপে যায়, বিভিন্ন জায়গায় বিভিন্ন মানুষ বিভিন্ন কাজ করেন। সফটওয়্যারের প্রক্রিয়া-model যদি বাস্তব প্রক্রিয়ার সাথে না মেলে, ডেটা নিঃশব্দে অবিশ্বাসযোগ্য হয়ে যায়, আর কোনো report-এর হিসাব না মেলা পর্যন্ত কেউ টেরও পায় না।",
      ],
    },
    {
      "heading": "RPOMS-এ এটি কীভাবে কাজ করে",
      "body": [
        "আমি RPOMS ডিজাইন ও তৈরি করেছি একটি router-refurbishment production line চালানোর জন্য: intake, cleaning, packing এবং delivery। সিস্টেমের কাঠামো সরাসরি এই ধাপগুলো অনুসরণ করে, কোনো সাধারণ template নয়, কারণ একটি সাধারণ template সেই floor-এ আসলে গুরুত্বপূর্ণ সীমাবদ্ধতাগুলো ধরতে পারত না (বিস্তারিত জানতে RPOMS কেস স্টাডি দেখুন)।",
        "30 November 2026-এর মধ্যে সেই কাঠামো বেড়ে দাঁড়িয়েছিল 62টি page ও 157টি API route handler-এ, প্রায় 173,000 লাইন TypeScript, এবং CI-তে 3,666টি automated test pass করছিল।",
      ],
    },
    {
      "heading": "একটি production management system কী কী track করে?",
      "body": [
        "একটি production management system চারটি জিনিস track করে: প্রতিটি ইউনিটকে তার পরিচয় দিয়ে, যে ধাপগুলো সেটি পেরোয়, পথে ব্যবহৃত consumable, এবং যাঁরা কাজটি করেন। এদের যেকোনো একটির চেয়ে এদের পারস্পরিক সম্পর্ক বেশি গুরুত্বপূর্ণ।",
        {
          "items": [
            "ইউনিট, পরিচয় অনুযায়ী। RPOMS-এ প্রতিটি router serial number, model, কে গ্রহণ করেছেন এবং কখন, তা দিয়ে record করা হয়।",
            "ধাপ। গ্রহণ, cleaning, একটি নম্বরযুক্ত box-এ packing এবং delivery আলাদা আলাদা ঘটনা, প্রত্যেকটির নিজস্ব screen ও নিজস্ব নিয়ম আছে।",
            "Consumable। Router, charger, cable ও box কাজ report করার সাথে সাথে বাদ দেওয়া হয়, পরে আলাদাভাবে গোনা হয় না।",
            "মানুষ ও output। প্রত্যেকের গ্রহণ, cleaning ও packaging-এর সংখ্যা একটি target-এর সাথে মাপা হয়, যা department অনুযায়ী, দিন অনুযায়ী, বা একজন মানুষের একটি দিনের জন্য নির্ধারণ করা যায়।",
          ],
        },
        "কাগজপত্রও model-এর অংশ। Box number scan করে একটি delivery তৈরি হয়, এবং গ্রাহক যে Delivery Order পান তা সেই একই record থেকে তৈরি হয়, তাই document-এ এমন কিছু লেখা থাকতে পারে না যা সিস্টেম জানে না।",
      ],
    },
    {
      "heading": "একটি production management system ERP, WMS বা spreadsheet থেকে কীভাবে আলাদা?",
      "body": [
        "একটি production management system একটি নির্দিষ্ট ভৌত প্রক্রিয়ার ঘটনাগুলোকে model করে। একটি ERP বা WMS suite পুরো কোম্পানিকে model করে, আর একটি spreadsheet কিছুই model করে না। বিভাগগুলো একে অপরের সাথে মেলে, এবং কাজের পার্থক্যটি হলো প্রত্যেকটি কোন জিনিসকে source of truth হিসেবে ধরে।",
        {
          "head": [
            "Tool",
            "Source of truth",
            "Production line-এ কোথায় এটি পিছিয়ে পড়ে",
          ],
          "rows": [
            [
              "শেয়ার করা spreadsheet",
              "সর্বশেষ কপিতে যা লেখা আছে",
              "Validate করে না, কোনো audit trail নেই, এবং কেউ ব্যক্তিগত কপি রাখলেই আর একক source থাকে না",
            ],
            [
              "সাধারণ business app",
              "Table-এর record",
              "Record ভালোভাবে পরিচালনা করে, কিন্তু ধাপ, stock খরচ বা কে কোন ধাপ করেছেন তার কোনো model নেই",
            ],
            [
              "বাণিজ্যিক ERP বা WMS suite",
              "কোম্পানি-জোড়া একটি বিস্তৃত model",
              "এমন finance, procurement ও HR জুড়ে থাকে যা একটি line-এর দরকার নেই, এবং line-এর আসল নিয়ম অনুযায়ী একে বাঁকাতে হয়",
            ],
            [
              "Production management সিস্টেম",
              "একটি ভৌত প্রক্রিয়ার ঘটনাগুলো",
              "নকশাগতভাবেই সংকীর্ণ: এটি একটি অপারেশন ঠিকভাবে করে, আর কিছু নয়",
            ],
          ],
        },
        "RPOMS আকৃতিতে WMS/ERP-এর মতো, পরিসরে নয়। এতে কোনো finance, procurement বা HR module নেই। ওই বিভাগের সাথে এর মিল হলো কাঠামোয়: একটি অপারেশনাল data model, যেখান থেকে inventory, production, delivery, workforce ও reporting সবাই পড়ে। এই তুলনার spreadsheet দিকটি [Common Problems in Manual Production Tracking With Spreadsheets](/blog/common-problems-manual-production-tracking) লেখায় আলোচনা করা হয়েছে।",
      ],
    },
    {
      "heading": "Refurbishment কেন manufacturing থেকে ভিন্ন সমস্যা",
      "body": [
        "RPOMS যে line চালায় সেটি পুরোনো router batch আকারে refurbish করে, প্রতিটি batch-এর একটি target থাকে। ইউনিটগুলো অজানা অবস্থায় ও অনিশ্চিত পরিমাণে আসে, এবং প্রত্যেকটির এমন একটি serial number থাকে যা সিস্টেম বেছে নিতে পারে না। একটি manufacturing সিস্টেম তার input ধরে নিতে পারে। একটি refurbishment সিস্টেমকে যা-ই আসুক তা শনাক্ত করতে হয়, তাই serial থেকে model শনাক্ত করা হয় [ডেটা হিসেবে সংরক্ষিত prefix rule](/blog/serial-number-model-detection-by-prefix-rules) দিয়ে, এবং কোনো rule চিনতে পারে না এমন serial বাতিল না করে রেখে দেওয়া হয়, চিহ্নিত করা হয় ও তালিকার শীর্ষে দেখানো হয়।",
      ],
    },
    {
      "heading": "তিনটি নিয়ম যা model-কে সৎ রাখে",
      "body": [
        {
          "items": [
            "নিরাপদ দিকে ব্যর্থ হোন। Password না থাকলে সেই login বন্ধ হয়ে যায়, session secret না থাকলে production-এ application থেমে যায়, এবং production database-এর দিকে নির্দেশ করা একটি preview deployment serve করতে অস্বীকার করে।",
            "প্রতিটি সংখ্যা traceable রাখুন। Stock কখনো balance হিসেবে সংরক্ষণ করা হয় না। অবশিষ্ট পরিমাণ হলো যা book করা হয়েছে তা থেকে যা খরচ হয়েছে তা বাদ দিয়ে, পড়ার সময় হিসাব করা, তাই ভুল মনে হওয়া একটি সংখ্যাকে সেটি যে দিনে তৈরি হয়েছে সেখান পর্যন্ত পিছিয়ে দেখা যায়। কৌশলটি [Stock You Never Store](/blog/derived-inventory-from-a-ledger-not-a-stored-balance) লেখায় আছে।",
            "প্রতিটি business rule এক জায়গায় রাখুন। একদিনের output কতগুলো packaging box খরচ করে তা যে হিসাব ঠিক করে, সেটি একটিমাত্র module-এ থাকে, যাকে report form, inventory ও Ecommerce planner সবাই call করে, তাই একই দিন নিয়ে তারা ভিন্নমত হতে পারে না।",
          ],
        },
        "সিস্টেমটি যা model করে না, সে বিষয়েও সৎ। Cleaning শুধু প্রতিজনের দৈনিক সংখ্যা হিসেবে record করা হয়। Serial অনুযায়ী কোনো cleaning state নেই, এবং সফটওয়্যার এমন ভান করে না যে আছে।",
      ],
    },
    {
      "heading": "একটি production management system-কে কোন বিষয়গুলো ঠিকভাবে করতে হবে?",
      "body": [
        "সফটওয়্যারের ধাপগুলো বাস্তবের ধাপের সাথে মিলতে হবে, সেগুলোর কোনো আদর্শায়িত রূপের সাথে নয়।",
        "একবার দেওয়া ডেটা পরবর্তী সবকিছু (stock, report, dashboard) হালনাগাদ করবে, আবার দিতে হবে না।",
        "সিস্টেমকে সমস্যা (মেলেনি এমন সংখ্যা, duplicate scan) যেখানে ঘটে সেখানেই ধরতে হবে, কয়েক সপ্তাহ পরে কোনো report-এ নয়।",
      ],
    },
    {
      "heading": "উপসংহার",
      "body": [
        "একটি production management system তার মূল্য প্রমাণ করে একটি ভৌত প্রক্রিয়ার নির্ভুল, হালনাগাদ model হয়ে, spreadsheet-এর চেয়ে বেশি field থাকার কারণে নয়।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
