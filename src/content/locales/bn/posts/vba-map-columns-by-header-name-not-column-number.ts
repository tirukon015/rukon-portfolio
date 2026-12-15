// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "আমার VBA কেন column নম্বর নয়, header-এর নাম দিয়ে column খোঁজে",
  "description": "একটি workbook-এ দুটি পদ্ধতিই ছিল: hard-coded column নম্বরের event macro, যা column যোগ হতে হতে সরে গেছে, আর header-এর লেখা দিয়ে column খোঁজা একটি update macro। পার্থক্যটি।",
  "tags": [
    "VBA",
    "Excel",
    "রক্ষণাবেক্ষণ",
    "Scripting.Dictionary",
    "বারকোড",
    "ডেটার মান",
  ],
  "seoTitle": "VBA: Column Index নয়, Header-এর নাম দিয়ে Column খুঁজুন",
  "sections": [
    {
      "heading": "সমস্যা: spreadsheet-এর column সরে যায়, আর VBA টের পায় না",
      "body": [
        "একটি অপারেশনাল workbook মানুষ ব্যবহার করতে করতেই তার আকার বদলায়। একটি দল নতুন column চায়, সময়ের কয়েকটি column যোগ হয়, একটি অংশ আলাদা করা হয়। structured reference ব্যবহার করা formula তাদের column অনুসরণ করে। `Cells(r, 32)` বলা VBA তা করে না। column 32 এখন যা-ই হয়ে থাকুক, এটি column 32-এই লিখতে থাকে।",
        "এটি in-house Stock Tracker-এর একটি রক্ষণাবেক্ষণ নোট, macro-সক্ষম যে Excel workbook-এ আমি কাজ করেছি ও রক্ষণাবেক্ষণ করেছি (প্রজেক্ট পেজ: [/work/itms](/work/itms))। আমি যে কপিটি পড়েছি, এপ্রিল 2026 তারিখের, তাতে ঘটনাচক্রে দুটি ধরনই পাশাপাশি আছে, যা পার্থক্যটি অস্বাভাবিক সহজে দেখায়। এটি কে কী লিখেছে তা নিয়ে নয়। workbook-টি অনেক সংস্করণের মধ্য দিয়ে গেছে, আর এই বিচ্যুতি এমন ধরনের, যা যেকোনো hard-coded index সময়ের সঙ্গে জমা করে।",
      ],
    },
    {
      "heading": "বাস্তবে বিচ্যুতি দেখতে কেমন",
      "body": [
        "workbook-এর event macro-গুলো নম্বর দিয়ে column চিহ্নিত করে, comment-এ অক্ষরটি দিয়ে। status logger, যার বর্ণনা আছে [VBA দিয়ে Excel-এ প্রতিটি Status পরিবর্তন Log করা](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time) লেখায়, শেষ log করা status-এর একটি প্রতি-row cache রাখে। একটি ছোট handler কোনো ইউনিটের sold status টিক দেওয়া হলে আজকের তারিখ বসিয়ে দেয়:",
        {
          "caption": "constant-গুলো ও তাদের comment পরস্পরের সঙ্গে মেলে। দুটোই sheet-এর সঙ্গে মেলে না।",
        },
        "এপ্রিল 2026-এর layout-এ AF থেকে AI column হলো চারটি time-in-stage column (hardware, software, QC ও e-commerce মিনিট), আর sold status ও sold date আরও ডানে। column সরে গিয়েছিল, নম্বরগুলো সরেনি। ফলাফল নাটকীয় নয়, নীরব। sold-date handler এমন একটি column-এ কান পাতে যেখানে এখন hardware মিনিট থাকে। e-commerce মিনিটের column, যা status cache-এর সঙ্গে একই অবস্থান ভাগ করে, তার formula আছে কেবল অল্প কিছু row-তে, যেখানে এর তিনটি সহোদর column-এর প্রতিটি row-তে formula আছে, এবং এর প্রথম ডেটা row-তে একটি সংখ্যার বদলে একটি status শব্দ আছে। logger যদি formula-গুলোর ওপর তার cache লিখে থাকে, তাহলে ঠিক এই pattern-ই আশা করা যায়। আমি একে বিচ্যুতির সঙ্গে সামঞ্জস্যপূর্ণ হিসেবে বর্ণনা করছি, ঘটনার নিশ্চিত ক্রম হিসেবে নয়।",
        "কোনো error হয়নি। অবস্থানভিত্তিক index-এর আসল সমস্যা এটিই: একটি ভুল column-ও একটি বৈধ column, তাই macro ভুল কাজটি সফলভাবেই করে।",
      ],
    },
    {
      "heading": "অন্য macro: header-এর লেখা দিয়ে column খোঁজা",
      "body": [
        "একই workbook-এ একটি Update button আছে, আগস্ট 2025-এ অনুরোধে যোগ করা, যাতে কর্মীরা একটি ইউনিট scan করে তার RAM ও SSD সম্পাদনা করতে পারেন। জানুয়ারি 2026-এ \"মানবীয় ভুল কমাতে\" এটিকে একটি আলাদা update sheet-এ পুনর্গঠন করা হয়। ওই macro ডেটার জন্য কখনো column নম্বর ব্যবহার করে না। এটি দুটি sheet-এর header row dictionary-তে পড়ে নেয় এবং নাম দিয়ে column মেলায়:",
        {
          "caption": "tracker-এর update module থেকে সরলীকৃত।",
        },
        "এরপর update input sheet-এর header-গুলোর ওপর loop চালায় এবং প্রতিটি মান একই নামের master column-এ লেখে। যে column কেবল এক দিকে আছে, তা বাদ যায়। master sheet-এ column যোগ, বাদ বা পুনর্বিন্যাস করলে কিছুই বদলায় না, যতক্ষণ header-এর লেখা একই থাকে। key column-এরও একটি সুরক্ষা আছে: master sheet-এ \"Barcode SKU\" header না থাকলে macro অনুমান না করে একটি বার্তা দিয়ে থেমে যায়।",
      ],
    },
    {
      "heading": "যে তিনটি নিয়ম update-কে নিরাপদ করেছে",
      "body": [
        "নাম দিয়ে মেলালে বিচ্যুতি দূর হয়। একই macro-র আরও তিনটি নিয়ম একটি নিয়মিত সম্পাদনাকে ডেটা নষ্ট করা থেকে আটকায়, এবং এগুলোও সঙ্গে নকল করার মতো:",
        {
          "items": [
            "key কখনো overwrite করবেন না। loop barcode SKU column বাদ দেয়, যদিও এটি দুটি sheet-এই আছে, তাই একটি সম্পাদনা একটি ইউনিটের বৈশিষ্ট্য বদলাতে পারে, কিন্তু সেটি কোন ইউনিট তা নয়।",
            "ফাঁকা মানে \"কোনো পরিবর্তন নেই\", \"মুছে ফেলো\" নয়। একটি configuration flag, `OVERWRITE_BLANKS = False`, এর মানে একটি খালি input cell master মান অপরিবর্তিত রাখে। এটি ছাড়া একটি field সম্পাদনা করলে ব্যবহারকারী যেসব field পূরণ করেননি সেগুলো সব মুছে যেত।",
            "formula row-তে কখনো লিখবেন না। update sheet-এ একটি formula-চালিত \"বর্তমান মান\" row আছে যা scan করা SKU খুঁজে দেখে, আর একটি আলাদা input row। macro শুধু input row পড়ে এবং শুধু master sheet-এ লেখে। একটি comment formula row-কে নিষিদ্ধ এলাকা হিসেবে চিহ্নিত করে।",
          ],
        },
        {
          "steps": [
            "scan cell-এ SKU scan করুন",
            "lookup দিয়ে বর্তমান row আবার হিসাব হয়",
            "master থেকে input row আগে থেকেই পূরণ হয়",
            "ব্যবহারকারী input row সম্পাদনা করেন",
            "Update button: header মেলানো, key বাদ, ফাঁকা বাদ",
            "master থেকে input row আবার লোড হয়",
          ],
          "caption": "লেখার পর আবার লোড করলে ব্যবহারকারী দেখতে পান আসলে কী save হয়েছে।",
        },
        "একটি ছোট sheet event প্রবাহটি সম্পূর্ণ করে। scan cell বদলালে এটি recalculation জোর করে চালায় যাতে lookup row হালনাগাদ থাকে, তারপর সেটি input row-তে কপি করে। ব্যবহারকারী একটি খালি form-এর বদলে আসল মান থেকে শুরু করেন।",
      ],
    },
    {
      "heading": "অবস্থান ব্যবহার করতেই হলে, তা বের করে নিন",
      "body": [
        "কখনো কখনো অবস্থান এড়ানো যায় না, যেমন একটি আঁটসাঁট event handler-এর ভেতরে। তখনো তা টাইপ না করে বের করে নেওয়া যায়। ডেটা যদি একটি Excel table হয়, `ListObject.ListColumns(\"Sold Status\").Index` একটি নামযুক্ত column-এর বর্তমান অবস্থান ফেরত দেয়। যদি সাধারণ range হয়, `Application.Match(\"Sold Status\", headerRow, 0)` একই কাজ করে। procedure-এর শুরুতে একবার খুঁজে নিন এবং header না থাকলে জোরালোভাবে fail করুন, যেমন update macro তার key-এর জন্য করে।",
        "খরচ প্রতি রানে একটি lookup। লাভ হলো, একটি header-এর নাম বদলানো, যা মানুষ column যোগ করার চেয়ে কম করে, macro ভাঙতে পারে এমন একমাত্র পরিবর্তন হয়ে দাঁড়ায়, এবং তা ভুল জায়গায় না লিখে একটি বার্তা দিয়ে ভাঙে।",
      ],
    },
    {
      "heading": "এ থেকে আমি যা নিই",
      "body": [
        "শিক্ষাটি এই নয় যে অবস্থানভিত্তিক macro-গুলো অসতর্কভাবে লেখা হয়েছিল। লেখার সময় সেগুলো সঠিক ছিল, আর workbook তাদের নিচে বদলাতেই থেকেছে, যা একটি সক্রিয় অপারেশনাল tool করে থাকে। শিক্ষাটি হলো, একটি spreadsheet macro-র চুক্তি হওয়া উচিত মানুষ যে header দেখতে পান তার সঙ্গে, যে column অক্ষর তাঁরা দেখেন না তার সঙ্গে নয়। পরে যখন tracker-এর workflow কোম্পানির অন্য একজন ডেভেলপারের তৈরি একটি web application-এ চলে যায়, field-গুলো নামযুক্ত database column হয়ে যায় এবং এই পুরো শ্রেণির সমস্যা দূর হয়। ততদিন পর্যন্ত, header map ছিল VBA-তে একই বৈশিষ্ট্য পাওয়ার সবচেয়ে সস্তা উপায়।",
      ],
    },
  ],
};
