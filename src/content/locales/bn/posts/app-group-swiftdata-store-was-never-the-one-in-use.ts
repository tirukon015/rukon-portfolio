// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যে SwiftData store আমি কনফিগার করেছিলাম, সেটি কখনো ব্যবহারই হয়নি",
  "description": "একটি iOS অ্যাপের নাম বদলাতেই খালি database খুলল। আমার কনফিগার করা App Group store URL কখনো কাজ করেনি; আসল কাজটি করছিল SwiftData-র fallback।",
  "tags": [
    "SwiftData",
    "App Groups",
    "iOS",
    "Share Extension",
    "ডিবাগিং",
    "ডেটার নিরাপত্তা",
  ],
  "seoTitle": "iOS-এ App Group SwiftData store URL-এর ফাঁদ",
  "sections": [
    {
      "heading": "একটি নাম বদল, আর একটি খালি অ্যাপ",
      "body": [
        "[SpenDrop](/work/spendrop) শুরু হয়েছিল \"SpendDrop\" নামে। নাম বদলে SpenDrop করার অর্থ ছিল অ্যাপ এবং এর Share Extension-এর জন্য নতুন bundle identifier, আর প্রথম চেষ্টায় একটি নতুন App Group identifier-ও। আমার নিজের iPhone-এ নতুন নামের অ্যাপটি খুলল একটি খালি store নিয়ে, অথচ পুরোনো build-এ তখনো ছিল আমার রেকর্ড করা 19টি আসল লেনদেন।",
        "এই লেখাটি তাঁদের জন্য যাঁরা App Group-এর মাধ্যমে একটি iOS অ্যাপ ও একটি extension-এর মধ্যে SwiftData store শেয়ার করেন। এতে ব্যাখ্যা করা হয়েছে ডেটা কেন হারিয়ে গেছে বলে মনে হয়েছিল, খুঁজতে গিয়ে আমি কী পেয়েছিলাম, এবং কোন এক লাইনের configuration এটি ঠিক করেছে।",
      ],
    },
    {
      "heading": "App Group identifier কেন আপনার ডেটার অংশ",
      "body": [
        "একটি অ্যাপ ও তার extension আলাদা process হিসেবে, আলাদা sandbox-এ চলে। দুটোই যেন একই database পড়তে ও লিখতে পারে, সেজন্য store-টিকে একটি শেয়ার করা container-এ থাকতে হয়, আর iOS-এ সেই container একটি App Group-এর। দুটি target-ই App Group entitlement পায়, দুটোই একই schema খোলে, এবং দুটোই SwiftData-কে group-এর container-এর ভেতরের একটি ফাইলের দিকে নির্দেশ করে।",
        "container চেনা হয় group identifier দিয়ে। identifier বদলালে সিস্টেম আপনাকে একটি আলাদা, নতুন, খালি container দেয়। কিছুই migrate হয় না; পুরোনো container তখনো থাকে, পুরোনো identifier-এর মালিকানায়, কিন্তু নতুন নামের অ্যাপের সেখানে খোঁজার কোনো কারণ নেই। তাই প্রথম ব্যাখ্যাটি ছিল সহজ: নতুন group খালি, কারণ সেটি নতুন।",
      ],
    },
    {
      "heading": "container-এ আসলে কী ছিল",
      "body": [
        "কিছু বদলানোর আগে আমি আসল ফাইলগুলো দেখতে চেয়েছিলাম। Xcode-এর `devicectl device copy from` কমান্ড দিয়ে পুরোনো অ্যাপের group container ফোন থেকে কপি করে `sqlite3` দিয়ে database খুললাম: `ZEXPENSE`-এ 19টি row এবং `ZPAYBOOKCONTACT`-এ একটি। ডেটা অক্ষত ছিল।",
        "অবাক করার মতো ছিল ফাইলের নাম। আমার configuration SwiftData-কে একটি নির্দিষ্ট URL-এর দিকে নির্দেশ করত, group container-এ `SpenDrop.store` নামের একটি ফাইল, যা `ModelConfiguration(schema:url:)` দিয়ে তৈরি। ডেটা সেই ফাইলে ছিল না। group container-এ ছিল `Library/Application Support/default.store`, যেখানে SwiftData লেখে যখন সে ঠিক একটি App Group-এর অন্তর্ভুক্ত কোনো অ্যাপের জন্য নিজের default configuration তৈরি করে।",
        "অর্থাৎ URL-ভিত্তিক configuration ডিভাইসে শুরু থেকেই ব্যর্থ হচ্ছিল, আর container কোডের একটি fallback path, একটি সাধারণ `ModelContainer(for:)`, নীরবে কাজটি করে যাচ্ছিল। অ্যাপ থেকে এবং Share Extension থেকে আমার সেভ করা প্রতিটি খরচ গিয়েছিল এমন একটি store-এ যা আমি কখনো স্পষ্টভাবে কনফিগার করিনি। এটা কাজ করছিল, তাই খুঁজে দেখার মতো কিছু আমাকে প্ররোচিত করেনি।",
      ],
    },
    {
      "heading": "সমাধান: ফাইলের নাম নয়, group-এর নাম দিন",
      "body": [
        "SwiftData-কে URL দিয়ে নয়, identifier দিয়ে একটি group container ব্যবহার করতে বলা যায়। এটি সেই একই `default.store` অবস্থানে গিয়ে দাঁড়ায় যা fallback ব্যবহার করছিল, তাই ফোনে আগে থেকে থাকা store-টিই খোলে:",
        {},
        "App Group identifier তার আসল মানে ফিরে গেল এবং দুটি target-এর ব্যবহৃত একটিমাত্র নথিভুক্ত constant হয়ে গেল। একই কারণে container-এর ভেতরের receipts ফোল্ডারটিও তার আসল নাম রাখল। এতে নতুন নামের অ্যাপটি কিছু কপি না করেই ডিভাইসের বিদ্যমান store খুলল। ফোনে চেষ্টা করার আগে আমি simulator-এ configuration-টি প্রমাণ করেছিলাম: ব্যাকআপ করা store-টি group path-এ রেখে দেখেছিলাম যে আসল row-গুলো dashboard-এ আসে। দুটি target-ই তখনো build হয়েছিল এবং সেই সময়ে থাকা 48টি in-app test পাস করেছিল।",
        "বর্তমান container কোডে একটি ছোট সুরক্ষাও আছে: পুরোনো group identifier-এর অধীনে কোনো store থাকলে এবং বর্তমানটির অধীনে কোনো store না থাকলে, store খোলার আগে তিনটি store ফাইল (`default.store`, `-shm`, `-wal`) কপি করে আনা হয়। এটি কপি করে, কখনো সরায় না, তাই মূলটি যেখানে ছিল সেখানেই থাকে।",
      ],
    },
    {
      "heading": "নিজের অ্যাপে যা যাচাই করবেন",
      "body": [
        {
          "items": [
            "আপনার store আসলে কোন ফাইল, তা খুঁজে বের করুন। simulator-এ container খোলার পর configuration-এর `url` প্রিন্ট করুন; ডিভাইসে `devicectl` দিয়ে group container কপি করে দেখুন।",
            "যে fallback একটি ব্যর্থ configuration চাপা দেয়, তাকে bug হিসেবে গণ্য করুন। প্রথম চেষ্টা ব্যর্থ হলে জোরালোভাবে log করুন, কারণ কাজ করা একটি fallback ব্যর্থতাকে অনির্দিষ্টকাল লুকিয়ে রাখে।",
            "App Group identifier, store-এর নাম এবং ফোল্ডারের নামকে বিদ্যমান ব্যবহারকারীদের সাথে একটি চুক্তি হিসেবে দেখুন। যে নাম বদল এগুলো স্পর্শ করে, তার জন্য একটি migration অথবা এগুলো রেখে দেওয়ার সিদ্ধান্ত দরকার।",
            "আগে একটি কপিতে পুনরুদ্ধার প্রমাণ করুন। simulator-এর group container-এ একটি কপি করা store বসানো দ্রুত, এবং এতে কোনো ঝুঁকি নেই।",
          ],
        },
        "একই release-এ SpenDrop-এর store-কে স্পষ্ট versioned schema-তে নেওয়া হয়, প্রতিটি upgrade-এর আগে একটি কপি রেখে, যা বর্ণনা করা আছে [যে SwiftData migration ডেটা হারাতে পারে না](/blog/swiftdata-versioned-schema-migration-without-losing-data) লেখায়। দুটি পরিবর্তনই এসেছে একই উপলব্ধি থেকে: local-first অ্যাপে storage layer হলো পণ্যের স্মৃতি, আর এতে কিছু ভুল হলে অন্য কিছুই তা টের পাবে না।",
        {
          "label": "পরিধি",
          "text": "অনুসন্ধান ও সমাধান করা হয়েছিল একটি আগের build-এ, ডেভেলপারের নিজের iPhone-এ এবং simulator-এ। Version 1.4.0 শুধু simulator-এ যাচাই করা হয়েছে, এবং SpenDrop App Store-এ নেই।",
        },
      ],
    },
  ],
};
