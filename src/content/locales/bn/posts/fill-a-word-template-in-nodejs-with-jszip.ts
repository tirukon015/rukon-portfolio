// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Word যখন placeholder ভেঙে ফেলে: Node.js-এ Word template পূরণ",
  "description": "RPOMS কীভাবে JSZip দিয়ে অফিসের নিজস্ব Delivery Order .docx পূরণ করে: Word run-এ ভাঙা placeholder, দুই ধাপের replace, আর পাশে একটি Excel tracker।",
  "tags": [
    "DOCX",
    "JSZip",
    "ExcelJS",
    "Node.js",
    "Next.js",
    "ডকুমেন্ট তৈরি",
  ],
  "seoTitle": "JSZip দিয়ে Node.js-এ Word (.docx) template পূরণ",
  "sections": [
    {
      "heading": "সমস্যা: যে কাগজপত্রের ফরম্যাট আগে থেকেই আছে",
      "body": [
        "RPOMS-এ, একটি router-refurbishment লাইনের জন্য আমার তৈরি operations সিস্টেমে, প্রতিটি delivery-র সঙ্গে একটি Delivery Order যায়। অফিসের কাছে সেই নোটটি আগে থেকেই একটি Word ডকুমেন্ট হিসেবে ছিল, নিজস্ব layout, border, font ও লোগোসহ, আর গ্রাহক আশা করতেন এটি ঠিক সেরকমই দেখাবে। আমার প্রথম সংস্করণ নোটটি HTML-এ নতুন করে আঁকত। কাছাকাছি গিয়েছিল, কিন্তু কখনো মেলেনি, আর আসলটির সঙ্গে প্রায় মেলে এমন delivery নোট দ্বিতীয় কোনো কপি না থাকার চেয়েও খারাপ।",
        "তাই আমি আঁকা বন্ধ করলাম। generator এখন অফিসের আসল .docx খোলে, যেখানে একটি আসল delivery-র বিবরণ placeholder দিয়ে বদলে রাখা হয়েছে, সেই placeholder-গুলো পূরণ করে এবং ফাইলটি ফেরত দেয়। যা বেরিয়ে আসে তা অফিস আগে থেকেই যে ডকুমেন্ট print করে সেটিই। এই নিবন্ধ তাঁদের জন্য, যাঁদের ভারী templating library ছাড়া Node.js-এ template থেকে Word ডকুমেন্ট তৈরি করতে হয়, এবং যাঁরা দেখেছেন সাধারণ search-and-replace অর্ধেক placeholder ধরতে পারে না।",
      ],
    },
    {
      "heading": ".docx একটি zip, আর লেখা থাকে word/document.xml-এ",
      "body": [
        ".docx ফাইল একটি zip archive। ডকুমেন্টের মূল অংশ একটি XML ফাইল, `word/document.xml`। JSZip archive খুলতে পারে, সেই ফাইলটি string হিসেবে পড়তে পারে এবং আবার লিখতে পারে, তাই পুরো generator হলো: template load করা, একটি string সম্পাদনা করা, আবার zip করা।",
        {
          "caption": "RPOMS-এর buildDoDocx()-এর কাঠামো, ছেঁটে দেখানো।",
        },
        "একটি Next.js route handler সেই buffer ফেরত দেয় Word MIME type এবং অফিসের নিজস্ব নামকরণ অনুসরণ করা একটি `Content-Disposition` ফাইলনামসহ, যেখানে DO নম্বরের slash underscore-এ বদলে দেওয়া হয়। JSZip প্রজেক্টে শুধু ExcelJS-এর dependency হিসেবে ছিল, আর generator এর ওপর নির্ভর করতে শুরু করলে আমি এটিকে সরাসরি dependency হিসেবে যোগ করি।",
      ],
    },
    {
      "heading": "সাধারণ replace কেন placeholder ধরতে পারে না: Word run",
      "body": [
        "Word এক লাইন লেখাকে একটি string হিসেবে রাখে না। এটি একটি paragraph (`<w:p>`) রাখে, যা run (`<w:r>`) দিয়ে গঠিত, প্রতিটির নিজস্ব text node (`<w:t>`) আছে। যেখানেই formatting, spell-check অবস্থা বা সম্পাদনার ইতিহাস বদলেছে, সেখানে run-এর সীমানা পড়ে, আর সেটি প্রায়ই একটি শব্দের মাঝখানে। আপনি যে placeholder `Location XXXX` হিসেবে টাইপ করেছেন, তা এক run-এ `Location X` আর পরের run-এ `XXX` হিসেবে থাকতে পারে। XML-এ `Location XXXX` খুঁজলে কিছুই পাওয়া যায় না।",
        "তাই generator দুই ধাপে কাজ করে, আর দুটিই সবসময় চলে। প্রথম ধাপ এমন প্রতিটি উপস্থিতি বদলায় যা পুরোপুরি একটি run-এর ভেতরে আছে। দ্বিতীয় ধাপ paragraph ধরে ধরে চলে: সব run-এর লেখা জোড়া দেয়, আর জোড়া লেখায় তখনও placeholder থাকলে সেখানে বদলায় এবং পুরো ফল প্রথম run-এ লেখে, বাকিগুলো খালি করে দেয়।",
        "প্রতিবার দুটি ধাপই চালানো জরুরি। নোটে গ্রাহকের নাম দুবার print হয়, CUSTOMER-এর নিচে আর SHIP TO-এর নিচে। আসল template-এ এর একটি ছিল একক run, অন্যটি ভাঙা। যে generator প্রথম ধাপ সফল হলেই থেমে যায়, সেটি একটি পূরণ করত আর অন্যটিতে `Location XXXX` রেখে দিত।",
        {
          "label": "বিনিময়",
          "text": "দ্বিতীয় ধাপ paragraph-এর লেখা তার প্রথম run-এ বসায়, তাই সেই paragraph-এর run-গুলোর মধ্যে যে formatting আলাদা ছিল তা হারিয়ে যায়। এই নোটের জন্য তা গ্রহণযোগ্য, যেখানে প্রতিটি placeholder সাধারণ formatting-এর একটি cell-এ থাকে। bold ও সাধারণ লেখা মেশানো paragraph-এর জন্য এটি গ্রহণযোগ্য হতো না।",
        },
      ],
    },
    {
      "heading": "Placeholder ডিজাইন: লম্বাটা আগে, আর কোনো শব্দ পুনর্ব্যবহার নয়",
      "body": [
        "আরও দুটি নিয়ম এসেছে পরিকল্পনা থেকে নয়, bug থেকে।",
        "লম্বা placeholder আগে বদলানো হয়, যাতে ছোট একটি লম্বাটির ভেতরে মিলে না যায়। replacement তালিকা হাতে সাজানো, সঙ্গে সেটা বলে দেওয়া একটি comment।",
        "Placeholder কখনো এমন লেখা হওয়া চলবে না যা ডকুমেন্টে বৈধভাবেও আছে। template-এ শুরুতে পরিমাণের cell-এর জন্য `QTY` ব্যবহার হতো, আর কলামের শিরোনামও `QTY`। একটি পূরণ করলে দুটিই পূরণ হতো, আর শিরোনাম সারিতে পরিমাণ print হতো: `No | DESCRIPTION | PRODUCT CODE | S/N | 250`। মানের cell-এর এখন নিজস্ব placeholder, `QTY_TOTAL`, আর শিরোনাম যেমন ছিল তেমনই থাকে। এ থেকে আমি যে নিয়ম নিয়েছি: `Name XXX` বা `REF-XXXX-XX-XXX`-এর মতো placeholder এমন হওয়া উচিত যা পেজের কোনো আসল মান বা label-এ কখনো থাকবে না।",
        "ঠিকানার অংশটি শেষ শিক্ষা দিয়েছে। নোটে তিনটি ঠিকানার লাইন আছে, আর একজন গ্রাহকের ঠিকানা চার লাইনের। প্রথম সংস্করণ কোনো সতর্কতা ছাড়াই চতুর্থ লাইন বাদ দিত, যা একটি delivery নোটে অসম্পূর্ণ ঠিকানা রেখে যায়। এখন তিনের কম লাইন খালি string দিয়ে পূরণ করা হয়, তাই `Address Line 3` কখনো print হয় না, আর তিনের বেশি হলে কেটে না ফেলে শেষ লাইনে মিশিয়ে দেওয়া হয়।",
      ],
    },
    {
      "heading": "Escaping, এবং একটি double-escape যা এখনো ঠিক করিনি",
      "body": [
        "XML-এ যাওয়া মান escape করতে হয়: `&`, `<` ও `>` entity-তে পরিণত হয়। RPOMS প্রতিটি মান বদলানোর আগে escape করে। প্রথম ধাপের জন্য এটি সঠিক, যা কাঁচা XML-এর ওপর কাজ করে।",
        "দ্বিতীয় ধাপে এটি পুরোপুরি ঠিক নয়। জোড়া দেওয়া run-এর লেখা সরাসরি XML থেকে পড়া, তাই সেটি আগেই escape করা, আর এতে বসানো মানটিও escape করা ছিল। production কোড এরপর জোড়া ফলটিকে আরেকবার escape করে। যখন একটি placeholder run জুড়ে ভাঙা থাকে এবং সেই paragraph-এ মানের মধ্যে বা আগে থেকেই লেখায় `&`, `<` বা `>` থাকে, তখন নোটে অক্ষরের বদলে entity (`&amp;`) দেখাবে। এটি শুধু সেই সরু পথেই ঘটে, কিন্তু এটি একটি আসল bug এবং এখনো কোডে আছে। সঠিক সংস্করণ জোড়া লেখাটি আবার escape না করে ফিরিয়ে লেখে:",
        {},
      ],
    },
    {
      "heading": "পাশের tracker: গ্রাহকের কলাম layout-এ Excel",
      "body": [
        "প্রতিটি delivery একটি tracker তালিকাও তৈরি করে, প্রতি serial-এর spreadsheet যা গ্রাহক রাখেন। এটি ExcelJS দিয়ে শূন্য থেকে তৈরি, কিন্তু একই নীতি মানে: নতুন ভালো কিছু উদ্ভাবন না করে অফিসের layout হুবহু নকল করা।",
        "Route history স্ক্রিনে user যে delivery-গুলোতে টিক দিয়েছেন, সেগুলো জুড়ে প্রতি serial-এ একটি সারি তৈরি করে। এটি default হিসেবে কখনো পুরো history export করে না। কলামগুলো অফিসের sheet অনুসরণ করে, একটি সংযোজনসহ: Serial Number-এর ঠিক আগে Box Number বসে, যাতে deliver করা একটি router কোন box-এ গিয়েছিল তা খুঁজে বের করা যায়। registry-র model string sheet-এর দুটি কলামে ভাগ হয়, brand যায় Display Name-এ আর বাকিটা Model-এ, আর scan করার সময় বেছে নেওয়া casing-এর রং sheet-এর প্রত্যাশামতো শেষে যোগ হয়, যেমন `AR2140, BLK`।",
        {},
        "সব লেখা কালো থাকে আর শুধু fill-এর রং অর্থ বহন করে, ঠিক যেভাবে অফিসের sheet পড়া হয়। ফাইলের নামও অফিসের রীতি মানে: DDMMYY হিসেবে delivery-র তারিখ, তারপর গ্রাহকের সংক্ষিপ্ত কোড। কোনো export-এ একাধিক গ্রাহক মেশানো থাকলে এদের একজনকে বেছে না নিয়ে `MIXED` লেখে। `wb.xlsx.writeBuffer()` spreadsheet MIME type-সহ route handler থেকে ফেরত যায়। হাতে টাইপ করা লেখা থাকা export-এ formula-injection escaping-ও লাগে, যা আলোচনা করা হয়েছে [ধাপে ধাপে CSV import](/blog/staged-csv-import-for-operational-data)-এ।",
      ],
    },
    {
      "heading": "যা আবারও একইভাবে করব",
      "body": [
        {
          "items": [
            "মানুষ যে ডকুমেন্ট আগে থেকেই ব্যবহার করে সেটি পূরণ করুন, নতুন করে বানাবেন না। template-ই specification, আর PDF হলো সেই ডকুমেন্টটি Word থেকে PDF হিসেবে save করা। byte-হুবহু server-side PDF এখনো backlog-এ, করা হয়নি।",
            "ধরে নিন প্রতিটি placeholder run জুড়ে ভাঙা থাকতে পারে, আর paragraph-স্তরের ধাপ প্রতিবার চালান।",
            "Placeholder এমন বানান যাতে আসল লেখার সঙ্গে গুলিয়ে ফেলা অসম্ভব হয়, আর সবচেয়ে লম্বাটিকে আগে রাখুন।",
            "ঠিক একবার escape করুন। কোন string কাঁচা লেখা আর কোনটি আগেই XML, তার হিসাব রাখুন।",
            "Template-এ আঁটাতে কখনো ডেটা বাদ দেবেন না। যে জায়গা আছে তাতেই মিশিয়ে দিন, আর একজন মানুষকে দেখতে দিন।",
          ],
        },
        "এটি যে delivery module-এর অংশ, কোনো কাগজপত্র তৈরির আগে scan করা load যাচাইসহ, তার বর্ণনা আছে [RPOMS প্রজেক্ট পেজে](/work/rpoms)। registry ও packing-এর মতো এটিও সম্পূর্ণ, কিন্তু প্রোগ্রামটি sign-off প্রক্রিয়া শেষ না করা পর্যন্ত production write lock-এর পেছনে আটকে রাখা।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
