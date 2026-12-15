// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apple-এর Foundation Models ও @Generable দিয়ে কাঠামোবদ্ধ রসিদ extraction: কোড বিশ্লেষণ",
  "description": "DriveKeep-এর iOS কোড কীভাবে Apple-এর on-device Foundation Models থেকে typed রসিদ ফিল্ড চায় এবং Vision OCR-এর সাথে মেলায়। যাচাই না করা কোডের বিশ্লেষণ।",
  "tags": [
    "Foundation Models",
    "Apple Intelligence",
    "Swift",
    "On-Device AI",
    "Structured Output",
    "iOS 27",
    "OCR",
  ],
  "seoTitle": "রসিদের ডেটার জন্য Apple Foundation Models @Generable",
  "sections": [
    {
      "heading": "আগে এটি পড়ুন: এই নিবন্ধ কী, আর কী নয়",
      "body": [
        {
          "label": "যাচাই না করা কোড",
          "text": "এটি DriveKeep-এর iOS অ্যাপের source code-এর একটি বিশ্লেষণ। প্রজেক্টের audit-এর জন্য সেই অ্যাপ build বা চালানো হয়নি (audit মেশিনে Windows চলে, আর প্রজেক্টে কোনো XCTest target নেই), তাই এখানে কিছুই পরিমাপ করা ফলাফল নয়। মডেল কত নির্ভুলভাবে রসিদ পড়ে, কত দ্রুত, বা প্রতিটি API কল বর্তমান SDK-তে compile হয় কি না, এ বিষয়ে আমি কোনো দাবি করছি না। এটিকে শেখার মতো একটি ডিজাইন হিসেবে দেখুন, benchmark হিসেবে নয়।",
        },
        "[DriveKeep](/work/drivekeep) আমার একটি গাড়ি ও একটি মোটরসাইকেলের লগ। একটি রিফিল যোগ করা শুরু হয় পাম্পের রসিদের একটি ছবি আর odometer-এর একটি ছবি দিয়ে, আর iOS-এ দুটোই ফোনেই পড়া হয়। রসিদ ছোট আর্থিক নথি, তাই network কল ছাড়া এগুলো পড়া নিজেই একটি ফিচার। Apple-এর Vision framework টেক্সট দেয়; iOS 27 ও পরবর্তী সংস্করণে কোডটি Apple-এর on-device Foundation Models-এর কাছে সরাসরি ফিল্ডগুলোও চায়, parse করার মতো টেক্সট হিসেবে নয়, typed মান হিসেবে। এই নিবন্ধটি সেই iOS ডেভেলপারদের জন্য যাঁরা ছবি থেকে কাঠামোবদ্ধ extraction-এর জন্য Foundation Models framework বিবেচনা করছেন।",
      ],
    },
    {
      "heading": "output-কে একটি Swift type হিসেবে ঘোষণা করা",
      "body": [
        "Foundation Models framework মুক্ত টেক্সটের বদলে `@Generable` চিহ্নিত একটি Swift type-এর instance তৈরি করতে পারে। DriveKeep দুটি ঘোষণা করে, প্রতিটি ছবির জন্য একটি, যার প্রতিটি ফিল্ড optional:",
        {
          "caption": "ios/DriveKeep/Services/FoundationVisionService.swift থেকে।",
        },
        "optional ফিল্ডগুলোই গুরুত্বপূর্ণ ডিজাইন সিদ্ধান্ত। যে রসিদে প্রতি লিটারের দাম ছাপা নেই, তার জন্য `nil` আসা উচিত, কোনো আবশ্যিক ফিল্ড পূরণ করতে মডেলের বানানো সংখ্যা নয়। schema মডেলকে \"এটা নেই\" বলার একটি বৈধ উপায় দেয়।",
      ],
    },
    {
      "heading": "এমন prompt যা হিসাব ও অনুমান নিষেধ করে",
      "body": [
        "request-টি ছবি এবং একটি নির্দেশনা ব্লক একসাথে পাঠায়। কোডটি ছবিকে attachment হিসেবে রেখে prompt তৈরি করে, তারপর ফলাফলের type দিয়ে `respond(to:generating:)` কল করে:",
        {
          "caption": "extractReceiptWithFoundationModel থেকে ছাঁটা; বাদ দেওয়া লাইনগুলো মালয়েশিয়ার উদাহরণ দিয়ে প্রতিটি ফিল্ড বর্ণনা করে (PETRONAS, PRIMAX 95, \"JUMLAH\")।",
        },
        "নিয়ম 1-টিই আকর্ষণীয়। লিটার, দাম আর মোট চাওয়া হলে একটি language model অন্য দুটি থেকে অনুপস্থিতটি সানন্দে হিসাব করে ফেলবে, আর ফলাফলটি দেখতে হুবহু কাগজ থেকে পড়া মানের মতো। লিটার × দাম মোটের সাথে মেলানো ভুল পড়া ধরার সেরা উপায়গুলোর একটি, আর মডেল আগেই সংখ্যাগুলো মিলিয়ে দিলে সেই যাচাই মূল্যহীন। (iOS-এর ফলাফল type-এ এমন যাচাইয়ের জন্য ফিল্ড আছে, কিন্তু এই কোডে সেগুলো সবসময় false সেট করা; তিনটি মান মিলিয়ে দেখে ওয়েব অ্যাপের parser।) নিয়ম 3 ও 4 একই কাজ করে অনুপস্থিত ফিল্ড এবং রসিদে ছাপা আরও অনেক সংখ্যার ক্ষেত্রে।",
        "odometer prompt হলো উপেক্ষা করার জিনিসের একটি তালিকা (ঘড়ি, speedometer, tachometer, trip meter, fuel gauge, তাপমাত্রা, warning light), আর নির্দেশনা যে অঙ্কগুলো ঠিক যেমন দেখানো আছে তেমনই পড়তে হবে, অনুমান করা যাবে না, এবং dashboard-এর ভিন্ন অংশের সংখ্যা জোড়া লাগানো যাবে না।",
      ],
    },
    {
      "heading": "নিয়ন্ত্রণ: compile time, OS version এবং ডিভাইস",
      "body": [
        "Foundation Models সব জায়গায় পাওয়া যায় না, আর কোডটি তিন স্তরে যাচাই করে। `#if canImport(FoundationModels)` এমন SDK-তেও প্রজেক্টটি compile করিয়ে রাখে যাতে framework-টি নেই (ফাইলটি image attachment-এর জন্য শর্তসাপেক্ষে একটি UIKit overlay module-ও import করে)। `@available(iOS 27.0, *)` এবং `if #available` এটিকে পুরোনো সিস্টেম থেকে দূরে রাখে, যদিও অ্যাপটি নিজে iOS 17 target করে। আর runtime-এ `SystemLanguageModel.default.isAvailable` ঠিক করে এই নির্দিষ্ট ডিভাইস মডেলটি আদৌ চালাতে পারে কি না; না পারলে `availability` থেকে কারণটি log করা হয় এবং কোড `nil` ফেরত দেয়, ফলে caller শুধু Vision-এ ফিরে যায়।",
        "এই fallback-ই architecture-এর মূল কথা। প্রতিটি সমর্থিত ডিভাইসে Vision OCR হলো ভিত্তি পথ। মডেলটি যেখানে পাওয়া যায় সেখানে একটি অতিরিক্ত সংকেত, কখনো আবশ্যিক নয়।",
      ],
    },
    {
      "heading": "মডেলকে Vision-এর সাথে মেলানো",
      "body": [
        "রসিদের ক্ষেত্রে validation service মডেলের কাছে তার ফলাফল চায় এবং একই ছবিতে Vision OCR চালায়, তারপর ফিল্ড ধরে ধরে merge করে: প্রতিটি ফিল্ড মডেলের মান থাকলে সেটি নেয়, না থাকলে Vision parser-এর মান, ফলে যেকোনো উৎসের আংশিক ফলাফলও রাখা হয়। ছবি যাচাইয়েও মডেলের output প্রমাণ হিসেবে ব্যবহৃত হয়: dashboard-এর মতো, বা খাবার বা মানুষের মতো দেখতে কোনো ছবি কেবল তখনই \"রসিদ নয়\" বলে প্রত্যাখ্যাত হয় যখন মডেলও কোনো লিটার বা মোট খুঁজে পায়নি।",
        "odometer-এর ক্ষেত্রে মডেলটি কয়েকজন ভোটারের একজন। কোডটি ছবির মাঝের instrument-cluster অংশ crop করে (প্রথমটি কিছু না দিলে একটি বড় crop), মডেলের কাছে একটি রিডিং চায়, এবং Vision OCR-এর candidate-গুলোর সাথে সেটিকে একটি consensus-এ যোগ করে। মডেল যে রিডিংয়ের সাথে একমত, তা বাড়তি গুরুত্ব পায়, একটির বদলে দুটি ভোট; seven-segment যাচাইয়ে নিশ্চিত candidate-গুলো এগিয়ে যায়; আর বিজয়ীকে আগের রিডিংয়ের বিপরীতে বিশ্বাসযোগ্যতার যাচাই এবং একটি ন্যূনতম স্কোর পার হতে হয়, নইলে সেটি review-এর জন্য ফেরত দেওয়া হয়। যে-ই জিতুক, সে শুধু সম্পাদনযোগ্য review ফর্মটি পূরণ করে।",
      ],
    },
    {
      "heading": "দুটি জিনিস যা আমি বদলাতাম",
      "body": [
        "প্রথমত, confidence fallback। মডেল কোনো confidence না দিলে কোড রসিদের জন্য 0.95 আর odometer-এর জন্য 0.90 বসিয়ে দেয়। এটি এমন একটি default যা ডেটার মতো দেখায়, ঠিক সেই জিনিস যা প্রজেক্টের বাকি অংশ সরাতে কাজ করেছে ([Default মানও দাবি](/blog/removing-default-values-that-look-like-data) দেখুন)। অনুপস্থিত confidence অনুপস্থিতই থাকা উচিত, অথবা নিম্ন হিসেবে গণ্য হওয়া উচিত।",
        "দ্বিতীয়ত, মডেলকে নিজের confidence জানাতে বললে তা কোনো calibrated probability নয়। consensus-এ সমতা ভাঙতে এটি কাজে লাগে, ব্যবহারকারীকে দেখানোর মতো সংখ্যা হিসেবে নয়। মডেলকে সিদ্ধান্ত নিতে দেওয়া বনাম শুধু পর্যবেক্ষণ করতে দেওয়া নিয়ে একই সতর্কতা আছে [যে vision model শুধু পর্যবেক্ষণ করে](/blog/a-vision-model-that-only-observes) লেখাজুড়ে।",
        "DriveKeep-এর যে অংশগুলো যাচাই করা, সেগুলো ওয়েবে: Tesseract.js দিয়ে server-side OCR pipeline, যা আলোচিত হয়েছে [একটি odometer ছবি পড়া](/blog/odometer-ocr-tesseract-sharp-preprocessing-plausibility) লেখায়, এবং হিসাবের engine। ওয়েব অ্যাপটি Vercel-এ live, কোনো সাইন-ইন ছাড়া; iOS অ্যাপটি প্রকাশিত নয়।",
      ],
    },
  ],
};
