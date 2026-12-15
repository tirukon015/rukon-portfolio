// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Apple Pay কোনো ব্যাংক নয়: payment channel, funding account ও দ্বৈত record মেলানো",
  "description": "একটি কেনাকাটা Apple Pay tap হিসেবে আসতে পারে, আবার ব্যাংকের record হিসেবেও। কীভাবে পরিশোধ করলেন আর টাকা কোথা থেকে এল তা আলাদা করা, এবং duplicate একত্র করা।",
  "tags": [
    "ডেটা মডেলিং",
    "Reconciliation",
    "Duplicate শনাক্তকরণ",
    "Apple Pay",
    "SwiftData",
    "ব্যক্তিগত অর্থব্যবস্থাপনা",
  ],
  "seoTitle": "Expense app-এ Apple Pay ও ব্যাংকের record মেলানো",
  "sections": [
    {
      "heading": "একই কেনাকাটা, দুবার লেখা",
      "body": [
        "আমার iOS expense tracker [SpenDrop](/work/spendrop)-এ একটি খরচ কয়েকটি জায়গা থেকে আসতে পারে: payment confirmation-এর একটি share করা screenshot, receipt-এর ছবি, হাতে লেখা entry, অথবা Shortcuts automation দিয়ে log করা একটি Apple Pay tap। সমস্যা হলো একটি আসল কেনাকাটা প্রায়ই এগুলোর একাধিক তৈরি করে। আপনি দোকানের কাউন্টারে ফোন ছোঁয়ালেন, Apple Pay record চলে এল, আর একদিন পরে আপনার ব্যাংক app একই অঙ্কের নিজস্ব debit দেখাল। দুটোই share করলে একটি সরল app কেনাকাটাটি দুবার গোনে।",
        "সেই সমস্যার সমাধানের আগেই একটি modelling সমস্যা আছে। \"Apple Pay\" আর \"Maybank\" একই প্রশ্নের দুটি বিকল্প উত্তর নয়। এই লেখায় দুটোই আছে: SpenDrop কীভাবে একটি payment-কে model করে, আর কীভাবে তার দ্বিতীয় record চিনে একত্র করে। এটি তাঁদের জন্য যাঁরা expense tracking, bank-feed matching বা এমন কোনো সিস্টেম বানাচ্ছেন যা একই ঘটনা একাধিক উৎস থেকে পায়।",
      ],
    },
    {
      "heading": "দুটি প্রশ্ন, দুটি field",
      "body": [
        "একটি payment দুটি আলাদা প্রশ্নের উত্তর দেয়, আর app সেগুলো আলাদাভাবে সংরক্ষণ করে।",
        "Payment Channel হলো কীভাবে পরিশোধ করা হয়েছে: Apple Pay, QR payment, DuitNow QR, bank transfer, online banking, card, e-wallet, নগদ, অন্যান্য, বা অজানা। Funding Account হলো টাকা কোথা থেকে এসেছে: একটি নির্দিষ্ট ব্যাংক, একটি e-wallet balance, বা নগদ। একটি Apple Pay কেনাকাটার channel হলো Apple Pay আর funding account হলো যে ব্যাংক card-টি ইস্যু করেছে সেটি। ব্যাংক app থেকে একটি DuitNow QR payment-এর channel হলো DuitNow QR আর funding account সেই ব্যাংক।",
        "এগুলো আলাদা রাখলে report-ও ঠিক হয়। একটি মাত্র \"payment method\" field থাকলে breakdown Apple Pay-কে এমনভাবে দেখায় যেন সেটি একটি ব্যাংক, আর আসলে কোন ব্যাংক টাকা দিল তা লুকিয়ে ফেলে। দুটি থাকলে Breakdown tab \"আমি কীভাবে পরিশোধ করি?\" আর \"কোন account আমার খরচ চালাচ্ছে?\" দুটিরই উত্তর দিতে পারে। Screen-এ একটি Apple Pay খরচ দুটি logo-সহ \"Apple Pay • CIMB\" হিসেবে দেখায়, আর কোনো screen card-এর পেছনের ব্যাংকের নাম বললে parser note-এ আগে থেকেই \"Paid via Apple Pay • CIMB\" বসিয়ে দেয়।",
        {
          "label": "Channel কখনো অনুমান করবেন না",
          "text": "PaymentChannel-এর source comment নিয়মটি বলে দেয়: channel নির্ভরযোগ্যভাবে শনাক্ত করা না গেলে Unknown ব্যবহার করুন। \"Visa Debit\"-এর মতো একটি card-এর নাম একা কীভাবে সেটি ব্যবহার হয়েছে তা বলার জন্য যথেষ্ট নয়, তাই এর ফল Unknown। Unknown একটি বৈধ, সৎ মান; ভুল অনুমান তার ওপর তৈরি প্রতিটি report-কে দূষিত করত।",
        },
        "নতুন তিনটি channel মান, DuitNow QR, Online Banking ও E-Wallet, কোনো সংরক্ষিত raw মানের নাম না বদলেই যোগ করা হয়েছিল, তাই বিদ্যমান record-গুলোর অর্থ অপরিবর্তিত থাকল। Version 1.4.0 থেকে funding account text নয়, আসল record, যেখানে প্রতিটি account-এর আসা-যাওয়া টাকা লেখা থাকে আর ইচ্ছাকৃতভাবে কোনো balance field নেই।",
      ],
    },
    {
      "heading": "অন্য record-টি খুঁজে বের করা",
      "body": [
        "Review screen থেকে একটি খরচ save করার আগে app খোঁজে এমন কোনো বিদ্যমান খরচ আছে কি না যা একই বাস্তব payment-কে বোঝায়। Apple Pay authorisation আর ব্যাংকের posting-এর মধ্যে একদিন বা তার বেশি ব্যবধান থাকতে পারে বলে খোঁজ শুরু হয় বিস্তৃতভাবে: নতুনটির দুই দিকে 48 ঘণ্টার মধ্যে তারিখের, হুবহু একই অঙ্কের সর্বোচ্চ 20টি বিদ্যমান খরচ আনা হয়। তারপর ক্রমানুসারে চারটি নিয়ম প্রয়োগ হয়, আর প্রথম যেটি মেলে সেটিই জেতে:",
        {
          "head": [
            "নিয়ম",
            "শর্ত (±48 h-এর মধ্যে একই অঙ্কের candidate-দের মধ্যে)",
            "Confidence",
          ],
          "rows": [
            [
              "1. একই reference",
              "দুটিরই transaction reference আছে এবং সেগুলো সমান (case-insensitive)",
              "1.00",
            ],
            [
              "2. একই merchant, একই দিন",
              "Merchant-এর নাম মেলে, বা একটি অন্যটিকে ধারণ করে, \"Unknown\" বাদে; একই calendar দিন",
              "0.95",
            ],
            [
              "3. Apple Pay ও ব্যাংক",
              "বিদ্যমান record-টি Apple Pay, অথবা তার একটি জানা funding account আছে; একই calendar দিন",
              "0.90",
            ],
            [
              "4. সময়ে কাছাকাছি",
              "পরস্পরের 2 ঘণ্টার মধ্যে",
              "0.85",
            ],
          ],
          "caption": "TransactionReconciliationEngine.findMatch থেকে।",
        },
        "±48 ঘণ্টার window শুধু candidate খোঁজার জন্য। Apple Pay ও ব্যাংকের নিয়মটি নিজে দাবি করে যে দুটি record একই calendar দিনে পড়তে হবে; এর code comment 24 ঘণ্টার কথা বলে, কিন্তু check-টি একই-দিনের তুলনা। তাই সোমবার রাতের একটি tap আর বুধবারের একটি ব্যাংক posting candidate হিসেবে আনা হয়, কিন্তু মেলানো হবে কেবল যদি তাদের একই reference থাকে বা ওপরের নিয়মগুলোর অন্য কোনোটিতে ধরা পড়ে। একই অঙ্কের দুটি সত্যিকারের আলাদা payment একত্র করার চেয়ে আমি বরং সেই জোড়াটি মিস করে user-কে সিদ্ধান্ত নিতে দেব।",
        "একই function duplicate সতর্কতাও চালায়, তাই দুবার share করা একটি screenshot reference থাকলে নিয়ম 1-এ ধরা পড়ে, না থাকলে নিয়ম 2 বা 4-এ। Money In ও Money Out record-এর নিজস্ব duplicate detector আছে, একই মানসিকতা নিয়ে।",
      ],
    },
    {
      "heading": "কিছু না হারিয়ে একত্র করা",
      "body": [
        "Match পাওয়া গেলে review screen নিজে সিদ্ধান্ত নেয় না। এটি কারণসহ (যেমন, একটি অভিন্ন reference ইতিমধ্যে লেখা আছে) \"Existing Transaction Detected\" দেখায় এবং তিনটি বিকল্প দেয়: \"Reconcile with Existing (Recommended)\", \"Add as Separate Transaction\", আর Cancel।",
        "Reconcile করলে বিদ্যমান record প্রতিস্থাপিত হয় না। শুধু সেই record-এ যা ছিল না তা পূরণ করা হয়:",
        {
          "items": [
            "payment channel, যদি বিদ্যমানটি Unknown হয়",
            "funding account ও funding instrument, যদি সেগুলো অজানা বা খালি হয়",
            "merchant, যদি সেটি \"Unknown\" বা খালি হয়",
            "transaction reference ও receipt-এর ছবি, যদি না থাকে",
            "note, overwrite না করে শেষে যোগ করা হয়",
          ],
        },
        "এরপর record-টি reconciled হিসেবে চিহ্নিত হয়। যে Apple Pay tap merchant জানত কিন্তু ব্যাংক জানত না, তা যখন এমন একটি ব্যাংক screenshot-এর সঙ্গে একত্র হয় যা ব্যাংক ও reference জানত, তখন সেটি এমন একটি খরচ হয়ে যায় যা সবকিছু জানে, এবং একবারই গোনা হয়।",
      ],
    },
    {
      "heading": "যে function কখনো call হয় না",
      "body": [
        "আগের একটি version-এ একটি clean-up routine ছিল যা পুরো database scan করত, duplicate-এর মতো দেখতে জোড়া খুঁজত, সেগুলো একত্র করত এবং দ্বিতীয় record মুছে দিত। এটি এখনো source-এ আছে, deprecated চিহ্নিত, সঙ্গে একটি comment যা কারণ ব্যাখ্যা করে: এটি user-কে না জিজ্ঞেস করে খরচ মুছে দেয়, এবং ইচ্ছাকৃতভাবে কোথাও call করা হয় না। এর guard এমন কোনো record একত্র করতে অস্বীকার করে যাতে split, ভিন্ন payer বা linked refund আছে, কারণ এর কোনোটি মুছলে তার সঙ্গে যুক্ত সম্পর্কগুলো নিঃশব্দে ধ্বংস হতো, আর দুটি test ইচ্ছা করেই এটিকে call করে যাচাই করে যে এটি কখনো একটি shared খরচ একত্র করে না।",
        "App-এর বাকি অংশ এখন এই নিয়মই মানে। Duplicate check সতর্ক করে এবং একত্র করার প্রস্তাব দেয়; নিজে থেকে কখনো মুছে দেয় না।",
      ],
    },
    {
      "heading": "সীমাবদ্ধতা",
      "body": [
        "Matching হয় হুবহু অঙ্কের ওপর, তাই যে ব্যাংক record কোনো fee বা মুদ্রা রূপান্তরের কারণে Apple Pay-এর অঙ্ক থেকে আলাদা, সেটি খুঁজে পাওয়া যাবে না। Merchant matching substring-ভিত্তিক, আর খুব ছোট বা সাধারণ নামে ভুল হতে পারে। Logic-টি app-এর in-app test runner দিয়ে যাচাই করা, reconciliation-এর পরিস্থিতিসহ, আর সেই check-গুলো 29 September 2026-এ iOS 27 simulator-এ pass করেছে; version 1.4.0-এ SpenDrop কোনো আসল iPhone-এ যাচাই করা হয়নি এবং এটি App Store-এ নেই।",
        "Parser প্রথমত কীভাবে বোঝে একটি screenshot কোন ব্যাংকের, Apple Pay-এর পেছনের ব্যাংকসহ, সেটি আলাদা একটি সমস্যা; অঙ্কের দিকটি আছে [কোন RM-টি আসল payment?](/blog/ignoring-advert-prices-when-reading-payment-screenshots)-এ, আর record save হওয়ার পর খরচ ও cash flow কীভাবে গোনা হয় তা আছে [খরচ, cash flow আর কে কার কাছে ঋণী](/blog/modelling-spending-cash-flow-and-who-owes-whom)-এ।",
      ],
    },
  ],
};
