// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "App Intent ও Wallet automation দিয়ে Apple Pay ট্যাপ স্বয়ংক্রিয়ভাবে লগ করা",
  "description": "একটি App Intent দিয়ে Shortcuts-এর Wallet automation প্রতিটি Apple Pay কেনাকাটা SpenDrop-এ পাঠায়। intent, তার ডুপ্লিকেট guard, আর iOS অ্যাপকে কী দেখতে দেয়।",
  "tags": [
    "App Intents",
    "Shortcuts",
    "Apple Pay",
    "iOS",
    "Swift",
    "অটোমেশন",
  ],
  "seoTitle": "Apple Pay লগ করতে App Intents + Wallet automation",
  "sections": [
    {
      "heading": "স্ক্রিনশট ছাড়াই একটি পেমেন্ট ধরা",
      "body": [
        "[SpenDrop](/work/spendrop), আমার iOS খরচ ট্র্যাকার, সাধারণত শেয়ার করা একটি স্ক্রিনশট থেকে পেমেন্ট ধরে। Apple Pay-এর জন্য এর চেয়ে ভালো পথ আছে। Shortcuts অ্যাপে একটি Wallet \"Transaction\" automation আছে, যা আপনি কার্ড ট্যাপ করলে চলে, এবং এটি merchant, পরিমাণ ও কার্ডের নাম একটি action-এ পাঠাতে পারে। অ্যাপ যদি সেই action দেয়, তাহলে স্ক্রিনশট বা টাইপ ছাড়াই একটি Apple Pay কেনাকাটা লগ করা যায়।",
        "এই নোটে দেখানো হয়েছে এর জন্য SpenDrop যে App Intent দেয়, একটি ট্যাপ যাতে দুটি খরচ না হয় সেই guard, আর সীমাবদ্ধতাগুলো। এটি সেই iOS ডেভেলপারদের জন্য, যাঁরা চান তাঁদের অ্যাপ Apple Pay কেনাকাটায় সাড়া দিক।",
        {
          "label": "এখনো ডিভাইসে টেস্ট করা হয়নি",
          "text": "Wallet automation শুধু আসল iPhone-এ চলে, আর SpenDrop সংস্করণ 1.4.0 এখনো কোনো iPhone-এ যাচাই করা হয়নি। intent build হয়, এর metadata তৈরি হয়, আর রেকর্ড করার logic iOS 27 simulator-এ অ্যাপের ভেতরের টেস্টে কভার করা; automation-টি শুরু থেকে শেষ পর্যন্ত চালানো হয়নি। SpenDrop App Store-এ নেই।",
        },
      ],
    },
    {
      "heading": "intent-টি",
      "body": [
        "একটি App Intent হলো typed parameter ও একটি `perform()` method-সহ একটি struct। Shortcuts এটিকে একটি action হিসেবে দেখায় এবং automation-কে তার variable থেকে parameter পূরণ করতে দেয়:",
        {
          "caption": "SpenDrop-এর App/ApplePayIntent.swift থেকে, সামান্য ফরম্যাট বদলে।",
        },
        "`openAppWhenRun = false` গুরুত্বপূর্ণ: কেনাকাটা background-এ রেকর্ড হয় এবং automation এক লাইনের ফল দেখায়, তাই কফির দাম দিলে কোনো অ্যাপ খোলে না। health check-ও গুরুত্বপূর্ণ। SpenDrop-এর database খোলা না গেলে এবং অ্যাপ তার safe mode-এ চললে, intent এমন একটি অস্থায়ী store-এ সেভ না করে লিখতেই অস্বীকার করে, যা ফেলে দেওয়া হবে। সেই safe mode-এর ব্যাখ্যা আছে [SwiftData Migrations That Can't Lose Data](/blog/swiftdata-versioned-schema-migration-without-losing-data)-এ।",
        "এটি ব্যবহার করতে ব্যবহারকারী Shortcuts-এ একটি personal automation তৈরি করেন: Wallet, কার্ড বেছে নেওয়া, তারপর Merchant, Amount ও Card variable-সহ \"Log Apple Pay Purchase\" যোগ করা।",
      ],
    },
    {
      "heading": "কেনাকাটা একবারই রেকর্ড করা",
      "body": [
        "intent সবকিছু একটি ছোট `ApplePayAutomation.record` ফাংশনে দেয়, যা সাধারণ Swift এবং তাই Shortcuts ছাড়াই টেস্ট করা যায়। এটি শূন্যের চেয়ে বড় সসীম সংখ্যা নয় এমন পরিমাণ প্রত্যাখ্যান করে, merchant ফাঁকা থাকলে \"Apple Pay purchase\" ব্যবহার করে, আর কোনো তুলনার আগে পরিমাণকে পূর্ণসংখ্যার sen-এ রূপান্তর করে।",
        "একটি ট্যাপে automation দুবার চলতে পারে, তাই দশ মিনিটের মধ্যে একই পরিমাণ ও একই merchant (ছোট-বড় হাতের অক্ষর উপেক্ষা করে) সহ একটি খরচ আগেই থাকলে ফাংশনটি কেনাকাটা বাদ দেয় এবং ব্যবহারকারীকে জানায় যে এটি আবার যোগ করা হয়নি।",
        "তারপর এটি Apple Pay চ্যানেল, automation দিয়ে রেকর্ড হয়েছে লেখা একটি নোট এবং SpenDrop-এর শেখা merchant নিয়ম থেকে একটি category-সহ খরচ সেভ করে। কার্ডের নাম দিয়ে কার্ডের পেছনের ব্যাংক খোঁজা হয়: \"Maybank Visa Debit\" Maybank-এ ম্যাপ হয়, আর অচেনা কার্ডের নাম হলে ব্যাংক অনুমান না করে অজানা রাখা হয়। খরচটি মিলে যাওয়া অ্যাকাউন্টের সঙ্গে যুক্ত হয়। একই কেনাকাটার ব্যাংকের নিজস্ব রেকর্ড পরে স্ক্রিনশট হিসেবে এলে, [Apple Pay Is Not a Bank](/blog/payment-channel-vs-funding-account-apple-pay-reconciliation)-এ বর্ণিত reconciliation কেনাকাটাটি দুবার না গুনে দুটিকে একত্র করার প্রস্তাব দেয়।",
      ],
    },
    {
      "heading": "iOS একটি অ্যাপকে যা দেখতে দেয় না",
      "body": [
        "Apple Pay-এর ক্ষেত্রে এটি কাজ করে কারণ Apple automation-টি দেয়। এর বাইরে আর কিছুতে এটি প্রসারিত হয় না। একটি iOS অ্যাপ অন্য অ্যাপের notification পড়তে পারে না, তাই Touch 'n Go পেমেন্ট, ব্যাংক অ্যাপের DuitNow QR পেমেন্ট বা কার্ড ইস্যুকারীর alert SpenDrop চালু করতে পারে না। সেগুলো এখনো স্ক্রিনশট ও Share Extension-এর পথ দিয়েই যায়।",
        "বাস্তবায়নের দুটি বিষয় উন্নত করার মতো। ডুপ্লিকেট guard প্রতিটি খরচ fetch করে memory-তে filter করে, যেখানে তারিখ-সীমিত একটি fetch-ই যথেষ্ট। আর সেভ করার সময় `try?` দিয়ে error উপেক্ষা করা হয়, যা প্রজেক্টের নিজস্ব নোটে handled error-এ রূপান্তর করা বাকি লোকাল সেভগুলোর তালিকায় আছে।",
      ],
    },
  ],
};
