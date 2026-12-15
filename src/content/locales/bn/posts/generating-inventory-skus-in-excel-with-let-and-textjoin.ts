// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Spec কলাম থেকে Excel-এ barcode ও group SKU তৈরি",
  "description": "একটি Excel stock tracker কীভাবে LET ও TEXTJOIN দিয়ে spec কলাম থেকে 99 পেরিয়েও চলা brand-ভিত্তিক serial, একটি barcode SKU ও একটি variant group key তৈরি করত, আর formula ID কোথায় ভাঙে।",
  "tags": [
    "Excel",
    "LET",
    "TEXTJOIN",
    "SKU",
    "Barcode",
    "ইনভেন্টরি",
  ],
  "seoTitle": "LET ও TEXTJOIN দিয়ে Excel-এ inventory SKU তৈরি",
  "sections": [
    {
      "heading": "সমস্যা: কেউ বেশি কিছু জানার আগেই প্রতিটি laptop-এর একটি label দরকার",
      "body": [
        "একটি refurbished-laptop কার্যক্রমে ইউনিট আসে ব্যাচে, একাধিক উৎস থেকে, আর প্রতিটি ইউনিটের আসার দিনই scan করা যায় এমন একটি label দরকার। এরপর প্রতিটি বিভাগ scan করেই ইউনিটটি খুঁজে পায়। একটি e-commerce টিমের দ্বিতীয় একটি identifier-ও দরকার: এমন একটি, যা একই listing হিসেবে বিক্রি হওয়া প্রতিটি ইউনিটের জন্য একই, যাতে 16 GB ও 512 GB-র একটি Dell-কে তাকে একটি প্রোডাক্ট হিসেবে গোনা যায়, যদিও প্রতিটি ইউনিটের নিজস্ব label আছে।",
        "একটি প্রতিষ্ঠিত মালয়েশীয় প্রযুক্তি কোম্পানিতে এটি চলত in-house Stock Tracker-এ, একটি macro-enabled Excel workbook, যেটিতে আমি কাজ করেছি এবং রক্ষণাবেক্ষণ করেছি। এটি live হয় 1 July 2025-এ (প্রজেক্ট পেজ [/work/itms](/work/itms))। এটি macro ছাড়া শুধু formula দিয়ে তিনটি identifier তৈরি করত: একটি brand-ভিত্তিক serial, label-এর জন্য একটি barcode SKU, আর e-commerce variant-এর জন্য একটি group SKU key। এই নিবন্ধে ব্যাখ্যা করা হয়েছে প্রতিটি কীভাবে কাজ করে, এগুলো কোন edge case-এর মুখোমুখি হয়েছে, আর সেই একটি বৈশিষ্ট্য যা formula দিয়ে তৈরি ID-কে ঝুঁকিপূর্ণ করে। নিচের উদাহরণগুলোতে বানানো মান ব্যবহার করা হয়েছে।",
      ],
    },
    {
      "heading": "99 পেরিয়েও চলতে থাকা brand-ভিত্তিক serial",
      "body": [
        "Serial হলো brand-এর প্রথম দুটি অক্ষর এবং বর্তমান সারির ওপরে সেই prefix-যুক্ত কতগুলো ইউনিট আছে তার চলমান গণনা। প্রথম সংস্করণ ছিল শুধু prefix আর গণনা। 100-তে গিয়ে এটি দেখতে ভেঙে গেল: tracker-এর change log-এ 1 August 2025-এ \"SKU update on over 100 units\"-এর জন্য একটি হালনাগাদ রেকর্ড আছে (DE99, তারপর DEA0, আর 200-তে DEB0)। গণনার শতকের অংশটি একটি অক্ষর হয়ে গেল, যাতে serial ছোট থাকে:",
        {
          "caption": "Tracker থেকে সরল করা। CHAR(65) হলো A, তাই 100 হয় DEA0, 105 হয় DEA5 আর 200 হয় DEB0।",
        },
        "LET-ই এটিকে পাঠযোগ্য রাখে। এটি ছাড়া `LEFT(Brand,2)` আর COUNTIF একটি nested IF-এ তিন-চারবার করে আসে, আর একটি কপি বদলালে অন্যগুলো নিঃশব্দে বাদ পড়ে যায়। LET-এর সাহায্যে প্রতিটি মধ্যবর্তী মানের একটি নাম থাকে, আর শেষের IF পড়া যায় ঠিক যে নিয়ম এটি বাস্তবায়ন করে তার মতো।",
        "এই পদ্ধতির এমন কিছু সীমা আছে যা নকল করার আগে জানা দরকার। যে দুটি brand-এর নাম একই দুই অক্ষরে শুরু, তারা একটি ক্রম ভাগ করবে। tracker-এর brand তালিকায় এমন কোনো জোড়া ছিল না, কিন্তু কিছুই তা নিশ্চিত করে না। Z-এর পরে (2,600 থেকে 2,699) CHAR যতিচিহ্ন ফেরত দেয়, তাই পদ্ধতির একটি ঊর্ধ্বসীমা আছে। অক্ষরের পরে serial-এ zero-padding-ও নেই, তাই DEA5 আর DEA50-এর দৈর্ঘ্য আলাদা। scanner-এর জন্য তা ঠিক আছে, কিন্তু sort করা কলামে এটি ভুল দেখায়।",
      ],
    },
    {
      "heading": "Barcode SKU: TEXTJOIN দিয়ে spec কলাম জোড়া",
      "body": [
        "Label SKU তৈরি হয় serial আর সেই spec কলামগুলো থেকে, যেগুলো গ্রহণকারী কর্মীরা drop-down থেকে বেছে নেন: brand, model, একটি free-text model নম্বর, CPU ও CPU generation। formula শুধু brand পূরণ হলেই চলে, তাই অর্ধেক পূরণ করা সারি খালি থাকে, এমন আংশিক SKU তৈরি করে না যা কেউ print করে ফেলতে পারেন।",
        {
          "caption": "বানানো উদাহরণ: DE12 + LATI + 7400 + i7 + 8G থেকে হয় DE12LATI7400i78G।",
        },
        "দ্বিতীয় argument হিসেবে `TRUE` দিলে TEXTJOIN খালি cell এড়িয়ে যায়। barcode SKU কোনো delimiter ব্যবহার করে না, তাই এখানে এর গুরুত্ব কম। নিচের hyphen-যুক্ত group key-এর জন্য এর গুরুত্ব অনেক: `&` আর হাতে লেখা hyphen দিলে একটি খালি cell key-তে দুটি পাশাপাশি hyphen রেখে যায়, আর TEXTJOIN সেটি সোজা বাদ দেয়।",
        "সামনের serial-ই barcode SKU-কে অনন্য করে। spec অংশটি আছে শুধু যাতে একজন মানুষ label থেকে মোটামুটি বুঝতে পারেন ইউনিটটি কী। সেই পাঠযোগ্যতার একটি মূল্য আছে: লম্বা model নম্বর SKU-কে এত লম্বা করে দেয় যে ছোট thermal label-এ 1D barcode হিসেবে আঁটে না। tracker-এর user guide-এ একটি তথ্যমূলক cell-এর বর্ণনা আছে, যা SKU barcode হিসেবে print করার পক্ষে খুব লম্বা হলে লাল হয়ে যায়, আর কর্মীদের free-text model-নম্বরের cell ছোট করতে বলে। 4 August 2025-এ change log যোগ করে \"use of QR code for long SKU instead of barcode\"। একটি QR code একই string অনেক ছোট জায়গায় ধরে।",
      ],
    },
    {
      "heading": "Group SKU key: বিক্রয়যোগ্য প্রতিটি variant-এর জন্য একটি identifier",
      "body": [
        "E-commerce টিমের জানার দরকার ছিল না এটি কোন ইউনিট। তাদের জানার দরকার ছিল এটি কোন listing-এর অন্তর্ভুক্ত। group key serial বাদ দিয়ে শুধু সেই বৈশিষ্ট্যগুলো রাখে যার মধ্যে একজন ক্রেতা বাছাই করেন, যেমন RAM, storage এবং স্ক্রিন touch কি না, hyphen দিয়ে জোড়া, যাতে key-টি পড়া যায়:",
        {
          "caption": "সরল করা। বানানো উদাহরণ: SHP-LAT-7400-i7-8G-16-512-T। প্রথম অংশটি tracker-এর একটি দুই-মানের শ্রেণিবিভাগ কলাম।",
        },
        "একই key-যুক্ত প্রতিটি ইউনিট listing-এর উদ্দেশ্যে একই প্রোডাক্ট। এতে e-commerce সারসংক্ষেপ sheet হাতে গোনার বদলে একটি ছোট formula হয়ে গেল: `UNIQUE(FILTER(group keys, status is E-Comm or Posted))` প্রতিটি variant একবার করে তালিকাভুক্ত করে, আর পাশের একটি COUNTIFS গোনে সেই key-এর কতগুলো বর্তমানে ওই দুই status-এ আছে। change log অনুযায়ী group SKU-র তারিখ 17 June 2025, live হওয়ার আগে।",
        "নির্দিষ্ট-প্রস্থে কেটে ফেলার একটি অদ্ভুত দিক আছে, যা পরীক্ষা করে দেখা উচিত। `LEFT(RAM, 2)` \"16GB\"-কে বানায় \"16\", কিন্তু \"8GB\"-কে বানায় \"8G\"। দুটিই অনন্য থাকে, তাই grouping কাজ করে, কিন্তু key-টি যতটা দেখায় তার চেয়ে কম সামঞ্জস্যপূর্ণ। এমন একটি key তৈরি করার সময় প্রতিটি কলামে আসলে যত মান আসতে পারে সব লিখে ফেলুন, আর দেখুন কেটে ফেলা প্রতিটির কী করে।",
      ],
    },
    {
      "heading": "Formula দিয়ে তৈরি ID কেন ভঙ্গুর",
      "body": [
        "Serial formula বর্তমান সারির ওপরের মিলে যাওয়া সারিগুলো গোনে। এর মানে serial হলো সারির অবস্থানের একটি function, সংরক্ষিত কোনো তথ্য নয়। একটি সারি মুছলে বা টেবিল sort করলে একই prefix-এর পরের প্রতিটি serial আবার হিসাব হয়। laptop-এ আগেই লাগানো label-গুলো হয় না। workbook-এ এর কারণে কোনো সমস্যা হওয়ার রেকর্ড আমি পাইনি, আর কার্যক্রম বেশিরভাগ সময় সারি শেষে যোগ করত। কিন্তু এটি formula-র একটি বৈশিষ্ট্য, আর এই pattern নকল করা যে-কাউকে আমি প্রথমেই এ বিষয়ে সতর্ক করব।",
        "Excel-এ সাধারণ প্রতিকারগুলোর সবই হিসাব করা মানকে সংরক্ষিত মানে পরিণত করে: একবার দেওয়া হলে value হিসেবে paste করা, অথবা সারি তৈরির সময় একটি macro দিয়ে লিখে দেওয়া। এর প্রতিটিই সেই জিনিসটি ছেড়ে দেয় যা formula-কে আকর্ষণীয় করেছিল, অর্থাৎ কাউকে কিছু করার কথা মনে রাখতে হয় না।",
        {
          "label": "সাধারণ নিয়ম",
          "text": "যে মান print করে কোনো বাস্তব বস্তুতে লাগানো হয়, তা কখনো আবার হিসাব করা চলবে না। একবার বের করুন, তারপর সংরক্ষণ করুন।",
        },
      ],
    },
    {
      "heading": "ওয়েব ITMS-এ যা টিকে গেছে",
      "body": [
        "2026-এ একটি প্রতিষ্ঠিত মালয়েশীয় প্রযুক্তি কোম্পানি workflow-টি একটি ওয়েব অ্যাপ্লিকেশনে সরিয়ে নেয়। এটি তৈরি করেছেন কোম্পানির আরেকজন ডেভেলপার, আমি নই; আমি তাঁদের সঙ্গে এর সমস্যা সমাধান ও রক্ষণাবেক্ষণ করি। একই দুটি identifier টিকে গেছে, আর সেই ডিজাইনে tracker-এর দুটি দুর্বলতার সমাধান করা হয়েছে। দৃশ্যমান serial পদ্ধতি একই (prefix, তারপর 99 পেরোলে একটি অক্ষর), কিন্তু পরের serial বের হয় সেই prefix-এর সর্বোচ্চ বিদ্যমান serial থেকে এবং device রেকর্ডে সংরক্ষিত হয়, তাই এটি সারির ক্রমের ওপর নির্ভর করে না। barcode SKU ও group key-এর গঠন আর কোনো formula-তে হাতে লেখা নয়। এটি একটি কনফিগারেশনে field-এর একটি ক্রমযুক্ত তালিকা, barcode-এর জন্য বিভাজক ছাড়া এবং group key-এর জন্য hyphen দিয়ে জোড়া।",
        "Printing-ও সরে গেছে। label print হতো tracker থেকে একটি NIIMBOT printer-এ, আর ওয়েব সিস্টেম দুটি SKU-ই print করে [RPOMS Print Engine](/work/rpoms-print-engine) দিয়ে, আমার নিজের প্রজেক্ট, যা Web Bluetooth দিয়ে একই ধরনের printer চালায়। সেই দিকের বর্ণনা আছে [Web Bluetooth দিয়ে ব্রাউজার থেকে label print করা](/blog/printing-labels-from-the-browser-over-web-bluetooth)-এ। tracker এরপর কীভাবে প্রতিটি SKU-কে বিভাগগুলোর মধ্য দিয়ে অনুসরণ করত, তা আলোচনা করা হয়েছে [VBA দিয়ে Excel-এ প্রতিটি status পরিবর্তন log করা](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time)-এ।",
      ],
    },
  ],
};
