// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "সফটওয়্যারের মতো করে একটি অপারেশনাল spreadsheet-এর version রাখা",
  "description": "release log হিসেবে একটি stock tracker-এর Change History sheet: go-live-এর আগে আটটি পুনরাবৃত্তি, পরে একটি 1.x ধারা, ব্যবহারকারীর অনুরোধে version, আর ফাইলের ভেতরের changelog যা দিতে পারে না।",
  "tags": [
    "Excel",
    "পরিবর্তন ব্যবস্থাপনা",
    "Versioning",
    "Internal Tools",
    "অপারেশনস",
  ],
  "seoTitle": "Change Log দিয়ে একটি Excel Workbook-এর Version রাখা",
  "sections": [
    {
      "heading": "সমস্যা: দৈনিক ব্যবহৃত একটি workbook-এর কোনো release ইতিহাস নেই",
      "body": [
        "বেশিরভাগ অপারেশনাল spreadsheet বদলায় একটি শেয়ার করা নথির মতো করে: কেউ সম্পাদনা করেন, আর পুরোনো আচরণ হারিয়ে যায়। একটি তালিকার জন্য এটি ঠিক আছে। কিন্তু barcode SKU তৈরি করা formula ও audit log লেখা macro-সহ একটি workbook-এর জন্য ঠিক নয়। কোনো সংখ্যা ভুল মনে হলে প্রথম প্রশ্ন হয় \"কী বদলেছে, আর কখন?\", আর কেউ রেখে না দিলে spreadsheet-এর কাছে এর কোনো উত্তর থাকে না।",
        "in-house Stock Tracker, যেটিতে আমি কাজ করেছি ও রক্ষণাবেক্ষণ করেছি (প্রজেক্ট পেজ: [/work/itms](/work/itms)), একটি রেখেছিল: একটি Change History sheet, যেখানে প্রতিটি release-এর একটি version, পরিবর্তনগুলো, একটি status ও একটি তারিখ আছে। এই লেখা ওই sheet-কে একটি release log হিসেবে পড়ে। log-টি কী সম্ভব করেছিল, আর ফাইলের ভেতরের একটি log কী করতে পারে না, এখানে তা-ই আছে।",
      ],
    },
    {
      "heading": "ইতিহাস, যেমন রেকর্ড করা হয়েছিল",
      "body": [
        {
          "head": [
            "Version",
            "তারিখ",
            "পরিবর্তন (সংক্ষেপে)",
          ],
          "rows": [
            [
              "1",
              "11 Jun 2025",
              "টেকনিশিয়ান inventory tracker",
            ],
            [
              "2",
              "12 Jun 2025",
              "বিভাগ অনুযায়ী formula-ভিত্তিক timestamp",
            ],
            [
              "3",
              "16 Jun 2025",
              "Receiving, Technician ও E-Comm sheet-এ বিভাজন; barcode SKU",
            ],
            [
              "4",
              "17 Jun 2025",
              "e-commerce-এর জন্য group SKU; বিভাগ অনুযায়ী সম্পন্নতার টিক; ক্রয় ও বিক্রয় মূল্য",
            ],
            [
              "5",
              "25 Jun 2025",
              "status অনুযায়ী conditional formatting; barcode scan করে একটি ইউনিট খোঁজা",
            ],
            [
              "6",
              "27 Jun 2025",
              "বিক্রিত তালিকা, বিভাগভিত্তিক দৈনিক গণনা, সম্পন্ন হওয়ার সময় ও বিক্রয় বিশ্লেষণের sheet",
            ],
            [
              "7",
              "28 Jun 2025",
              "বিক্রয় input box macro; status পরিবর্তন থেকে ব্যয়িত সময়; বিক্রয়ের তারিখ ও warranty-র তারিখ",
            ],
            [
              "8",
              "30 Jun 2025",
              "লাগা সময় formula-র বদলে status log থেকে macro দিয়ে হিসাব",
            ],
            [
              "1.1",
              "1 Jul 2025",
              "Tracker go-live",
            ],
            [
              "1.2",
              "31 Jul 2025",
              "Microsoft 365-এ বাস্তবায়ন",
            ],
            [
              "1.3",
              "1 Aug 2025",
              "প্রতি brand-এ 99টির বেশি ইউনিটের জন্য SKU scheme (DE99, DEA0, DEB0)",
            ],
            [
              "1.4",
              "4 Aug 2025",
              "ব্যবহারকারীর অনুরোধ: scan করা item-এর আসল cell দেখানো; লম্বা SKU-র জন্য QR code; scan করা item টেকনিশিয়ান view-তে কপি করা",
            ],
            [
              "1.5",
              "6 Aug 2025",
              "ব্যবহারকারীর অনুরোধ: RAM ও SSD update করার macro button",
            ],
            [
              "1.6",
              "3 Sep 2025",
              "User guide ও \"How to add drop down\" গাইড",
            ],
            [
              "1.7",
              "28 Oct 2025",
              "প্রতিটি status পরিবর্তন কে করেছেন তা macro রেকর্ড করে",
            ],
            [
              "1.8",
              "7 Jan 2026",
              "মানবীয় ভুল কমাতে পুনর্গঠন; update একটি আলাদা sheet-এ সরানো",
            ],
          ],
          "caption": "tracker-এর Change History sheet থেকে।",
        },
      ],
    },
    {
      "heading": "tool-টি কীভাবে তৈরি হয়েছিল, log তা কী দেখায়",
      "body": [
        "go-live-এর আগে তিন সপ্তাহেরও কম সময়ে আটটি version হলো একটি prototype-কে একটি আসল প্রক্রিয়ার সঙ্গে খাপ খাওয়ানোর চেহারা। প্রতিটি version এমন একটি সক্ষমতা যোগ করে যা অপারেশনের দরকার বলে দেখা গেছে: বিভাগ অনুযায়ী আলাদা sheet, তারপর identifier, তারপর মূল্য, তারপর scanning, তারপর ব্যবস্থাপনার view। Version 8 আকর্ষণীয়, কারণ এটি একই সমস্যায়, অর্থাৎ ধাপে কাটানো সময়ে, version 7-এর পদ্ধতি বদলে দেয়, formula থেকে একটি macro-তে সরিয়ে। log শুধু একটি feature নয়, একটি নকশাগত সিদ্ধান্ত রেকর্ড করে।",
        "go-live-এ নতুন করে নম্বর দেওয়া sheet-এর সবচেয়ে সফটওয়্যারসুলভ সিদ্ধান্ত। Version 1 থেকে 8 ছিল development। 1 July 2025-এর version 1.1 হলো প্রথম release যার ওপর মানুষ নির্ভর করেছেন, আর এর পরের সবকিছু ব্যবহারে থাকা একটি সিস্টেমের পরিবর্তন। এই রেখাটি পরে কাজে লাগে। May 2025-এর ডেটা নিয়ে প্রশ্ন মানে এমন একটি tool নিয়ে প্রশ্ন যার তখনো অস্তিত্ব ছিল না, কোনো bug নয়।",
        "go-live-এর পর entry-গুলোর চরিত্র বদলায়। পরের পাঁচটির দুটি ব্যবহারকারীর অনুরোধের উল্লেখ করে। একটি বৃদ্ধির কারণে বাধ্যতামূলক: একটি brand 99 ইউনিট ছাড়ানোর পর serial scheme-এর নতুন রূপ দরকার হয়েছিল, যার বর্ণনা আছে [Excel-এ Barcode ও Group SKU তৈরি](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin) লেখায়। একটি, version 1.6, হলো নথিপত্র, অন্য যেকোনো release-এর মতোই বিবেচিত। এটি একেবারে সঠিক, আর গাইডে কী ছিল তা আছে [Spreadsheet-এর ভেতরেই একটি User Guide লেখা](/blog/documenting-an-excel-tracker-for-non-technical-users) লেখায়। শেষটি, version 1.8, feature যোগ করার বদলে ভুল প্রতিরোধের লক্ষ্যে একটি কাঠামোগত পরিবর্তন। এটি সাধারণত লক্ষণ যে একটি tool তার রূপের সীমায় পৌঁছেছে।",
      ],
    },
    {
      "heading": "ছোট কিন্তু গুরুত্বপূর্ণ কারিগরি দিক",
      "body": [
        "sheet-টিতে কয়েকটি অমসৃণ দিক আছে, এবং প্রতিটি একটি সস্তা শিক্ষা:",
        {
          "items": [
            "Version নম্বর সংখ্যা হিসেবে টাইপ করা হয়েছিল। Excel version 1.1-কে একটি floating-point মান হিসেবে রাখে, ফাইলে 1.1000000000000001, এবং version \"1.10\"-কে 1.1 হিসেবে দেখাত। version column-কে text হিসেবে format করুন।",
            "তারিখগুলো text হিসেবে টাইপ করা হয়েছিল, যেমন \"11th June 2025\"। পড়তে ভালো লাগে, কিন্তু sort, filter বা তুলনা করা যায় না। আসল তারিখ ও একটি display format ব্যবহার করুন।",
            "status column বিচ্যুত হয়েছিল। বেশিরভাগ row-তে লেখা Completed। একটিতে status cell-এ তারিখ টাইপ করা, আর শেষটিতে কোনো status-ই নেই। একটি status column তখনই কাজের, যখন প্রতিটি row একই ছোট মানের সেট ব্যবহার করে।",
          ],
        },
      ],
    },
    {
      "heading": "ফাইলের ভেতরের একটি changelog যা পারে না",
      "body": [
        "একটি Change History sheet উদ্দেশ্য রেকর্ড করে। পরিবর্তনটি রেকর্ড করে না। কোনো diff নেই, তাই \"update একটি আলাদা sheet-এ সরানো\"-র মতো একটি log লাইন বলে না কোন column সরেছে। এ ধরনের খুঁটিনাটিই পরে hard-coded column নম্বরের একটি macro-র জন্য গুরুত্বপূর্ণ হয়ে ওঠে, যার বর্ণনা আছে [আমার VBA কেন Header-এর নাম দিয়ে Column খোঁজে](/blog/vba-map-columns-by-header-name-not-column-number) লেখায়। rollback-ও নেই। আগের version শুধু তখনই থাকে, যদি কেউ একটি কপি রেখে থাকেন।",
        "log-টি যে ফাইলের বর্ণনা দেয়, সেই ফাইলের ভেতরেই ঘুরে বেড়ায়। tracker-টি সাপ্তাহিক জমা হিসেবে শেয়ার করা হতো, আর প্রতিটি সাপ্তাহিক কপিতে ইতিহাসের নিজস্ব কপি থাকে। আমি যে কপিটি পড়েছি তার নাম April 2026-এর একটি সপ্তাহের, আর এর শেষ entry জানুয়ারির। জানুয়ারি থেকে এপ্রিলের মধ্যে কিছু বদলেছে কি না, log তা বলতে পারে না। আপনার হাতে খোলা কপিটি যতটা হালনাগাদ, এটিও ঠিক ততটাই।",
        "যে spreadsheet-কে spreadsheet-ই থাকতে হবে, তার জন্য সস্তা উন্নতি হলো প্রতিটি release একটি তারিখসহ ফাইল হিসেবে এক জায়গায় save করা এবং সেই ফাইলগুলোকে rollback হিসেবে ধরা, আর প্রতিটি log entry-তে বদলানো sheet ও column লিখে রাখা। যে spreadsheet-এর change log ওপরেরটির মতো, তার জন্য জোরালো উপসংহারটি সেটিই, যেখানে 2026 সালে মালয়েশিয়ার একটি প্রতিষ্ঠিত প্রযুক্তি কোম্পানি পৌঁছেছিল: workflow-কে আসল version control-সহ একটি application-এ সরিয়ে নেওয়া। সেই application, web ITMS, কোম্পানির অন্য একজন ডেভেলপার তৈরি করেছেন; আমি তাঁর সঙ্গে এর troubleshooting ও রক্ষণাবেক্ষণ করি।",
      ],
    },
  ],
};
