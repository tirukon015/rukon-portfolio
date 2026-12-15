// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "স্ক্রিনশট পড়ে অ্যাপের database-এ সংরক্ষণ করে এমন একটি iOS Share Extension তৈরি",
  "description": "SpenDrop-এর Share Extension কীভাবে যেকোনো অ্যাপ থেকে ছবি লোড করে, মেমরি সীমার মধ্যে থাকে, Vision OCR চালায় এবং অ্যাপের শেয়ার করা SwiftData store-এ সংরক্ষণ করে।",
  "tags": [
    "iOS",
    "Share Extension",
    "SwiftUI",
    "Apple Vision",
    "SwiftData",
    "App Groups",
    "NSItemProvider",
  ],
  "seoTitle": "Vision OCR ও SwiftData-সহ iOS Share Extension",
  "sections": [
    {
      "heading": "তথ্য ধরতে হবে সেখানেই, যেখানে পেমেন্ট",
      "body": [
        "[SpenDrop](/work/spendrop)-এর মূল কথা হলো, আপনার ফোন যে খরচ ইতিমধ্যে দেখাচ্ছে তা আপনাকে কখনও টাইপ করতে হবে না। Touch 'n Go, কোনো ব্যাংক অ্যাপ বা Wallet-এ একটি পেমেন্ট নিশ্চিতকরণ আসে; আপনি স্ক্রিনশট নেন, Share চাপেন, SpenDrop বাছেন, আর যে অ্যাপে ছিলেন তার ওপরেই একটি পূরণ করা পর্যালোচনা ফর্ম আসে। এটি একটি iOS Share Extension, এবং অ্যাপের এই অংশটিকে নির্ভরযোগ্য করতেই সবচেয়ে বেশি যত্ন লেগেছে।",
        "একটি extension আপনার অ্যাপের ছোট কপি নয়। এটি একটি আলাদা process, যার নিজস্ব lifecycle, অনেক কড়া মেমরি বাজেট, আপনার অ্যাপের ফাইলে সরাসরি প্রবেশাধিকার নেই, আর কিছু ব্যর্থ হলে খুব কমই দেখা যায়। এই গাইডে SpenDrop-এর প্রয়োজনীয় অংশগুলো দেখানো হয়েছে, একটি ছবি যে ক্রমে সেগুলো পার হয় সেই ক্রমে।",
        {
          "steps": [
            "Share sheet attachment হস্তান্তর করে",
            "UI সঙ্গে সঙ্গে যুক্ত হয়",
            "ছবি লোড (UTI × কৌশল)",
            "1280 px-এ ছোট করা",
            "Vision OCR ও parse",
            "duplicate পরীক্ষা ও পর্যালোচনা",
            "App Group store-এ সংরক্ষণ",
            "completeRequest",
          ],
          "caption": "Share Extension-এর পথ। পড়া ও parse করা কখনও ফোন ছেড়ে যায় না।",
        },
      ],
    },
    {
      "heading": "কিছু করার আগে কিছু একটা দেখান",
      "body": [
        "extension-এর principal class হলো একটি ছোট UIKit `ShareViewController`, যা একটি SwiftUI view ধারণ করে। প্রথম সংস্করণে কিছু share-এ কালো স্ক্রিন দেখা যেত। কোডে লেখা সমাধানটি হলো `viewDidLoad`-এ synchronously SwiftUI root যুক্ত করা, স্পষ্ট constraint ও একটি `systemBackground` রঙসহ, এবং তারপরই কেবল asynchronously ছবি লোড শুরু করা। source-এর একটি comment লক্ষ্যটি সোজাসুজি বলে: extension যেন কখনও কালো স্ক্রিন না দেখায়।",
        "SwiftUI অংশটি স্পষ্ট পর্যায়সহ একটি view model: receiving, processing, reviewing, no text found, এবং error। প্রতিটি পর্যায়ের একটি স্ক্রিন আছে। \"No text found\" দেয় \"Enter Details Manually\", যা ছবি যুক্ত একটি ফাঁকা পর্যালোচনা ফর্ম খোলে, এবং \"Retry\"। OCR চলে একটি বাতিলযোগ্য task-এ, re-entrancy guard-সহ, তাই sheet বাতিল করলে কাজ থেমে যায় এবং দুবার চাপলেও দুটি recognition শুরু হয় না।",
      ],
    },
    {
      "heading": "NSItemProvider থেকে ছবি বের করা",
      "body": [
        "Photos, Files, সদ্য তোলা স্ক্রিনশট আর কোনো ব্যাংক অ্যাপের নিজস্ব share বোতাম একইভাবে ছবি হস্তান্তর করে না। একটি দেয় `UIImage`, আরেকটি security-scoped file URL, আরেকটি raw `Data`, এবং তারা ভিন্ন ভিন্ন type identifier নিবন্ধন করে। extension-এর activation নিয়ম গ্রহণ করে `public.image`, `public.file-url`, `public.png`, `public.jpeg` ও `public.heic`।",
        "loader অনুমান না করে প্রতিটি সমন্বয় চেষ্টা করে। প্রতিটি attachment-এর জন্য এটি candidate type identifier-এর একটি তালিকা বানায়, প্রথমে provider আসলে যেগুলো নিবন্ধন করেছে, তারপর একটি অগ্রাধিকার-তালিকা (PNG, JPEG, HEIC, image, file URL, URL, data), আর প্রতিটি identifier-এর জন্য ক্রমানুসারে তিনটি লোডিং কৌশল চেষ্টা করে:",
        {
          "items": [
            "`loadItem(forTypeIdentifier:)`, যা একটি `UIImage`, একটি `URL` (`startAccessingSecurityScopedResource` দিয়ে খোলা) বা `Data` সামলায়",
            "`loadDataRepresentation(forTypeIdentifier:)`",
            "`loadFileRepresentation(forTypeIdentifier:)`",
          ],
        },
        "যেটি প্রথম decode-যোগ্য ছবি দেয়, সেটিই জেতে। এটি দীর্ঘ, কিন্তু এটি \"মাঝে মাঝে কিছুই হয় না\"-কে log করা চেষ্টার একটি ক্রমে পরিণত করেছে, আর সেটাই ব্যর্থতাগুলো ঠিক করা সম্ভব করেছে।",
      ],
    },
    {
      "heading": "extension-এর মেমরি সীমার মধ্যে থাকা",
      "body": [
        "Share Extension পূর্ণ অ্যাপের চেয়ে অনেক কম মেমরি পায়, আর স্ক্রিনের 3× scale-এ decode করা পূর্ণ resolution-এর একটি স্ক্রিনশট Vision নিজের কিছু allocate করার আগেই একটি বড় bitmap। SpenDrop ছবি আসামাত্র লম্বা দিকে 1280 pixel-এ ছোট করে, 1.0 scale-এ render করে যাতে ফলটি আবার তিনগুণ না হয়। কোডের একটি comment লক্ষ্য ঠিক করে 30 MB-এর নিচে।",
        {
          "caption": "ShareViewController.swift থেকে। OCR সার্ভিস একই নিয়মে আবার ছোট করে, তাই মূল অ্যাপের পথও ঢাকা থাকে।",
        },
        "Vision request নিজে চলে একটি `autoreleasepool`-এর ভেতরে `Task.detached(priority: .userInitiated)`-এ, তাই recognition-এর অস্থায়ী object-গুলো এমন কোনো run loop-এর শেষে নয়, যা extension হয়তো দেখার জন্য টিকেই থাকবে না, বরং কাজ শেষ হওয়ামাত্র ছেড়ে দেওয়া হয়। ফোনের স্ক্রিনশটের লেখা পড়তে Vision-এর জন্য 1280 pixel যথেষ্ট; যে parser সেই লেখাকে অঙ্ক, merchant ও provider-এ রূপ দেয় তার বর্ণনা আছে [কোন RM-টি পেমেন্ট?](/blog/ignoring-advert-prices-when-reading-payment-screenshots) নিবন্ধে।",
      ],
    },
    {
      "heading": "একটি database, দুটি process",
      "body": [
        "share sheet থেকে সংরক্ষিত খরচ পরের বার অ্যাপ খুললেই dashboard-এ থাকতে হবে, আর extension-এর duplicate পরীক্ষাকে অ্যাপের সংরক্ষিত সবকিছু দেখতে হবে। তাই App Group container-এ একটি SwiftData store আছে, যা দুটি target-ই অভিন্ন schema দিয়ে খোলে। SpenDrop কোনো shared framework ব্যবহার করে না: প্রতিটি model ও engine ফাইল দুটি target-এই compile হয়। এতে build সহজ থাকে, তবে এর একটি খরচ আছে, যা ইতিহাস দেখায়: একটি fix commit আছে শুধু এ কারণে যে extension target-এ একটি sample-data ফাইল ছিল না।",
        "সেই store ঠিক কোথায় থাকে, তা আমি যতটা ভেবেছিলাম তার চেয়ে বেশি গুরুত্বপূর্ণ প্রমাণিত হলো; সেই গল্প আছে [যে SwiftData store আমি কনফিগার করেছিলাম তা কখনও ব্যবহারই হয়নি](/blog/app-group-swiftdata-store-was-never-the-one-in-use) নিবন্ধে। extension `shareExtension` source type দিয়ে সংরক্ষণ করে, তাই প্রতিটি রেকর্ড বলে সেটি কীভাবে এসেছে, তারপর বন্ধ হতে `extensionContext.completeRequest` কল করে।",
        "version 1.4.0 থেকে extension-এর পর্যালোচনা Expense, Money In বা Money Out হিসেবে সংরক্ষণ করতে পারে, যা আগে থেকে বাছাই করা থাকে শুধু তখনই যখন স্ক্রিনের ভাষা স্পষ্ট, এবং এটি সঙ্গে সঙ্গে অর্থের উৎস অ্যাকাউন্ট যুক্ত করে। সেখানে ট্রান্সফারের বিকল্প দেওয়া হয় না, কারণ তার জন্য দুটি অ্যাকাউন্ট লাগে।",
      ],
    },
    {
      "heading": "extension-কে তার নিজস্ব পর্যবেক্ষণক্ষমতা দিন",
      "body": [
        "extension-এর standard output দেখা ঝামেলার: Xcode থেকে চালু করা অ্যাপ থেকে এটি একটি ভিন্ন process। SpenDrop-এর extension একটি `shareLog()` helper দিয়ে প্রতিটি ধাপ stdout-এ, `NSLog`-এ, এবং App Group-এর একটি append-only ফাইলে লেখে। `--read-share-logs` দিয়ে চালু করলে মূল অ্যাপ সেই ফাইল print করে, তাই ব্যর্থ share-এর পর আপনি সেই flag দিয়ে অ্যাপ খুলে ঠিক কোন type identifier ও কোন কৌশল ব্যর্থ হয়েছে তা পড়তে পারেন।",
        "একই ধারণা থেকে এসেছে একটি image diagnostics mode। `--run-image-diagnostics` দিয়ে চালু করলে সঙ্গে থাকা তিনটি নমুনা, একটি PNG, একটি JPEG ও একটি HEIC, আটটি ধাপ পার করানো হয়: data load, `UIImage`, `CGImage`, ছোট করা, অস্থায়ী write, App Group-এ write ও read, OCR এবং parser। এতে আলাদা করা যায় সমস্যাটি decoding, storage নাকি recognition-এর।",
        {
          "label": "কী যাচাই করা হয়েছে",
          "text": "অ্যাপ ও Share Extension দুটোই build হয়, এবং প্রজেক্ট পেজের স্ক্রিনশটগুলোর জন্য extension simulator-এ চলেছিল, যেগুলো version 1.4.0-এর আগে তোলা। প্রজেক্টের নিজস্ব নোটে share sheet-এ runtime-এ extension-কে 1.4.0-এর জন্য এখনও পুনরায় টেস্ট না করা হিসেবে তালিকাভুক্ত করা আছে, এবং 1.4.0 কোনো ভৌত iPhone-এ চালানো হয়নি। SpenDrop App Store-এ নেই।",
        },
      ],
    },
  ],
};
