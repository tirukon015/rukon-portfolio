// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Swift-এর sort crash না করিয়ে Apple Vision-এর text লাইনে সাজানো",
  "description": "VNRecognizeTextRequest লাইন নয়, box ফেরত দেয়। এমন একটি comparator দিয়ে এগুলো ওপর থেকে নিচে ও বাঁ থেকে ডানে সাজানো, যার ওপর Swift-এর sort ভরসা করতে পারে।",
  "tags": [
    "Apple Vision",
    "Swift",
    "OCR",
    "iOS",
    "সর্টিং",
    "VNRecognizeTextRequest",
  ],
  "seoTitle": "Swift-এ VNRecognizeTextRequest-এর ফল row-তে সাজানো",
  "sections": [
    {
      "heading": "Vision আপনাকে box দেয়, আপনার parser চায় লাইন",
      "body": [
        "[SpenDrop](/work/spendrop) iPhone-এ Apple-এর Vision framework দিয়ে পেমেন্টের screenshot পড়ে। `VNRecognizeTextRequest` `VNRecognizedTextObservation`-এর একটি array ফেরত দেয়, পাওয়া প্রতিটি text-এর ধারার জন্য একটি, প্রতিটিতে candidate string ও একটি normalised bounding box। অন্যদিকে একটি rule-based parser লাইনে চিন্তা করে: \"টাকার অঙ্ক Transferred-এর পরের লাইনে\", \"ব্যাংকের নাম Recipient bank-এর নিচের দুই লাইনে\"। box-কে পড়ার ক্রমে লাইনে রূপান্তর করা pipeline-এর প্রথম ধাপ, আর এটিতে সূক্ষ্মভাবে ভুল করা সহজ।",
        "এই নোটটি Vision OCR-এর ফল post-process করা Swift developer-দের জন্য। এতে আছে coordinate system, স্পষ্ট comparator কেন অনিরাপদ, এবং SpenDrop যে quantised সংস্করণ ব্যবহার করে।",
      ],
    },
    {
      "heading": "দুটি ফাঁদ: origin, এবং tolerance",
      "body": [
        "Vision-এর normalised coordinate-এর origin নিচে বাঁ দিকে, তাই বড় `midY` মানে ছবিতে আরও ওপরে। `midY` অনুযায়ী ছোট থেকে বড় sort করলে স্ক্রিন নিচ থেকে ওপরে পড়া হয়। `1 - midY` ব্যবহার করলে ওপর থেকে দূরত্ব পাওয়া যায়, যা স্বাভাবিকভাবে sort হয়।",
        "একই দৃশ্যমান row-এর text-এর `midY` খুব কমই হুবহু এক হয়: একটি bold অঙ্ক আর তার পাশের ছোট label সামান্য ভিন্ন হয়। স্পষ্ট সমাধান হলো একটি tolerance, \"দুটি box উল্লম্বভাবে কয়েক হাজার ভাগের মধ্যে থাকলে তাদের একই row ধরে `minX` তুলনা করো\"। সেই comparator একটি বৈধ ক্রম নয়। tolerance থাকলে A, B-এর সাথে \"একই row\" এবং B, C-এর সাথে \"একই row\" হতে পারে, অথচ A ও C নয়, তাই সমতা transitive নয়। Swift-এর `sorted(by:)`-এর জন্য একটি strict weak ordering লাগে; predicate তা ভাঙলে ফল অনির্ধারিত, এবং SpenDrop-এর source comment যেমন লিখে রেখেছে, তা runtime crash-এ শেষ হতে পারে।",
      ],
    },
    {
      "heading": "Row band-এ quantise করা",
      "body": [
        "সমাধান হলো অস্পষ্ট তুলনাকে একটি নির্ভুল তুলনায় রূপান্তর করা। ওপর থেকে দূরত্বকে স্থির band-এ ভাগ করুন, প্রতিটি box-এর band একটি integer হিসেবে নিন, এবং integer তুলনা করুন। দুটি box একই row-তে ঠিক তখনই, যখন তারা একই band-এ, যা গঠনগতভাবেই transitive:",
        {},
        "0.018-এর band উচ্চতা ছবির উচ্চতার 2%-এর সামান্য কম। এরপর sort করা প্রতিটি observation একটি লাইনে পরিণত হয়, যা তার text, confidence ও bounding box রেখে দেয়। box রাখাটা ইচ্ছাকৃত: parser পরে স্ক্রিনের নিচের বিজ্ঞাপন চিনতে এটি ব্যবহার করে, যার বিবরণ আছে [Which RM Is the Payment?](/blog/ignoring-advert-prices-when-reading-payment-screenshots) লেখায়।",
        "এর চারপাশের request চলে `.accurate` recognition, language correction, এবং `en-US`, `ms-MY` ও `zh-Hans` ভাষা দিয়ে, আগেই 1280 pixel-এ ছোট করা একটি ছবিতে, একটি detached task ও একটি `autoreleasepool`-এর ভেতরে।",
      ],
    },
    {
      "heading": "Band যা সমাধান করে না",
      "body": [
        "band-এর কিনারা আছে। একই দৃশ্যমান row-এর দুটি box একটি band সীমানার দুই পাশে পড়ে এক band দূরে চলে যেতে পারে, যাতে তাদের ক্রম উল্টে যায়। পেমেন্টের screenshot-এ সাধারণত row-গুলো বেশ আলাদা থাকে, তাই এটি কম সম্ভাব্য, কিন্তু ঘন document-এর জন্য ভালো পদ্ধতি হলো আগে box-গুলোকে row-তে cluster করা, তারপর cluster-গুলো sort করা।",
        "Vision যা আগেই ভাগ করেছে, band তা জোড়া লাগাতেও পারে না। বাঁ মার্জিনে TOTAL শব্দ আর অনেক ডানে RM 19.08 থাকা একটি কৃত্রিম কাগজের রসিদে Vision এগুলোকে দুটি আলাদা observation হিসেবে ফেরত দিয়েছিল। sort এগুলোকে সঠিক জায়গায় রেখেছিল, কিন্তু এগুলো তবুও দুটি লাইন, তাই অঙ্কটি তার label হারাল এবং একটি line item জিতে গেল। SpenDrop-এর review স্ক্রিন নেমে গেল \"Possible Expense Detected\"-এ, আর এই ক্ষেত্রটি একটি জানা সীমাবদ্ধতা হিসেবে লিপিবদ্ধ। parse করার আগে একই band-এর box-গুলোকে একটি লাইনে জোড়া লাগানো স্পষ্ট পরের ধাপ; এটি implement করা হয়নি।",
        {
          "label": "প্রমাণ",
          "text": "tolerance comparator crash ঘটিয়েছিল, এ তথ্য কোডের comment থেকে নেওয়া, কোনো রেকর্ড করা crash log থেকে নয়। SpenDrop iOS simulator-এ যাচাই করা এবং App Store-এ নেই।",
        },
        "আপনি যদি এই pipeline-এর extension অংশটি তৈরি করেন, [Building an iOS Share Extension That Reads a Screenshot](/blog/ios-share-extension-ocr-shared-swiftdata-store) লেখায় আছে ছবি ভেতরে আনা এবং memory-র সীমার মধ্যে থাকার বিষয়।",
      ],
    },
  ],
};
