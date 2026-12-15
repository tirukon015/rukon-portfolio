// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Script থেকে Xcode project ফাইল তৈরি, স্থির ID-সহ",
  "description": "আমার দুটি iOS অ্যাপই একটি script থেকে project.pbxproj লেখে। object ID কীভাবে তৈরি হয়, counter-এর চেয়ে নামের hash কেন ভালো, আর এর মূল্য কী।",
  "tags": [
    "Xcode",
    "pbxproj",
    "Python",
    "Node.js",
    "iOS",
    "Build টুলিং",
  ],
  "seoTitle": "Script থেকে Xcode project.pbxproj তৈরি",
  "sections": [
    {
      "heading": "যে ফাইল কেউ merge করতে চায় না",
      "body": [
        "একটি Xcode project থাকে `project.pbxproj`-এ, একটি বড় property-list ফাইল, যেখানে প্রতিটি file reference, build file, group, build phase ও target হলো 24 অক্ষরের hexadecimal ID দিয়ে চিহ্নিত একটি object। Xcode এই ID-গুলো এলোমেলোভাবে তৈরি করে এবং আপনি একটি ফাইল যোগ করলেই ফাইলটি নতুন করে লেখে। ফলে ফাইলটি review করা কঠিন, merge করা যন্ত্রণাদায়ক, আর হাতে ভেঙে ফেলা সহজ।",
        "[SpenDrop](/work/spendrop) ও [DriveKeep](/work/drivekeep)-এর জন্য আমি এটি Xcode-এ আদৌ সম্পাদনা করিনি। প্রতিটি repository-তে একটি script আছে, যা source-এর একটি তালিকা থেকে পুরো ফাইলটি লেখে: SpenDrop-এ `scripts/generate_xcodeproj.py` আর DriveKeep-এ `scripts/generate-pbxproj.js`। এই নোটে আছে এগুলো কীভাবে ID তৈরি করে, কেন একটি পদ্ধতি অন্যটির চেয়ে ভালো, আর এর মূল্য কী। এটি সেই iOS ডেভেলপারদের জন্য, যাঁরা পূর্ণাঙ্গ project-generation tool গ্রহণ না করে review করা যায় এমন project ফাইল চান।",
      ],
    },
    {
      "heading": "Object-এর নামের hash থেকে ID",
      "body": [
        "SpenDrop-এর generator প্রতিটি ID বের করে object-এর একটি বর্ণনামূলক নামের SHA-1 hash থেকে:",
        {
          "caption": "SpenDrop-এর scripts/generate_xcodeproj.py থেকে (শেষ লাইনটি একটি loop থেকে সংক্ষেপ করা)।",
        },
        "যেহেতু একটি ID শুধু তার object-এর নামের ওপর নির্ভর করে, একটি ফাইল যোগ করার পর project আবার তৈরি করলে শুধু সেই ফাইল-সংক্রান্ত লাইনগুলোই বদলায়। বাকি সবকিছু byte-এ byte-এ একই থাকে, তাই pull request-এর diff দেখায় আসলে কী বদলেছে।",
      ],
    },
    {
      "heading": "Counter থেকে ID: নির্ধারিত, কিন্তু ভঙ্গুর",
      "body": [
        "DriveKeep-এর generator একটি ছোট prefix-সহ counter ব্যবহার করে:",
        {
          "caption": "DriveKeep-এর scripts/generate-pbxproj.js থেকে।",
        },
        "এটি নির্ধারিত, কারণ একই ফাইল তালিকা সবসময় একই ID দেয়, কিন্তু স্থির নয়। তালিকার শুরুর দিকে একটি ফাইল ঢোকালে তার পরের প্রতিটি ID সরে যায়, ফলে নতুন তৈরি ফাইলটি প্রায় সব জায়গায় আলাদা হয়। নামের hash নিলে এটি এড়ানো যায়; দুটিকে একত্র করলে counter বাদ যেত।",
      ],
    },
    {
      "heading": "Target membership স্পষ্ট হয়, যার দুই দিকই আছে",
      "body": [
        "SpenDrop-এ তিনটি target: অ্যাপ, Share Extension আর UI test। extension অ্যাপের সঙ্গে কোনো framework শেয়ার করে না; বরং এর দরকারি model, data ও OCR source-গুলো generator-এর `share_source_paths`-এ স্পষ্টভাবে তালিকাভুক্ত এবং দুটি target-এই compile হয়। এতে membership review করা যায়: তালিকাটি script-এর একটি সাধারণ array, Xcode-এর inspector-এ একগুচ্ছ checkbox নয়।",
        "এতে membership এমন একটি তালিকাও হয়ে যায় যা কাউকে রক্ষণাবেক্ষণ করতে হয়। SpenDrop-এর ইতিহাসে একটি commit আছে শুধু extension target থেকে বাদ পড়া একটি sample-data ফাইল ঠিক করতে, আর DriveKeep-এ একটি commit generator-এর তালিকায় নতুন service ও settings source যোগ করে। ফোল্ডারে যোগ করা কিন্তু script-এ নয় এমন source সোজা compile-ই হয় না।",
      ],
    },
    {
      "heading": "Xcode-এর সঙ্গে বিচ্যুতি",
      "body": [
        "Target membership-এর জন্য script-ই নথিভুক্ত সত্যের উৎস, কিন্তু Xcode তা জানে না। SpenDrop-এর documentation-এ রেকর্ড আছে যে Xcode 27 পরে project ফাইলটি আবার save করেছিল, একটি uncommitted পার্থক্য রেখে, তাই check-in করা project আর script-এর output-এর মধ্যে বিচ্যুতি হতে পারে; এতে এটাও উল্লেখ আছে যে commit করা scheme-গুলো একটি পুরোনো target ID উল্লেখ করে, যদিও build এখনো কাজ করে। Xcode-এ project খোলা ঠিক আছে; কিন্তু সেখানে setting বদলালে আর script-এ না বদলালে নিঃশব্দে দুটি আলাদা হয়ে যায়।",
        {
          "label": "যাচাই",
          "text": "SpenDrop-এর অ্যাপ, Share Extension ও UI-test target তিনটিই এই project থেকে iOS 27 simulator-এ build হয় (29 September 2026)। DriveKeep-এর iOS অ্যাপ প্রজেক্টের audit-এর জন্য build করা হয়নি, যা Windows-এ চলেছিল; এর commit message-গুলোতে সেই commit-এর সময় সফল build-এর রেকর্ড আছে।",
        },
        "সেই শেয়ার করা source তালিকার ওপর নির্ভর করা Share Extension-এর বর্ণনা আছে [Screenshot পড়ে এমন একটি iOS Share Extension তৈরি](/blog/ios-share-extension-ocr-shared-swiftdata-store)-এ।",
      ],
    },
  ],
};
