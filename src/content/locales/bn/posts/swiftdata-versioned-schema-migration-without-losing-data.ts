// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যে SwiftData migration ডেটা হারাতে পারে না: VersionedSchema, আগাম কপি ও safe mode",
  "description": "SwiftData-র inferred migration নীরবে একটি table বাদ দিয়েছিল। SpenDrop কীভাবে VersionedSchema, upgrade-এর আগের কপি আর কখনো কিছু না মোছা safe mode-এ গেল।",
  "tags": [
    "SwiftData",
    "iOS",
    "Swift",
    "Data migration",
    "Backup",
    "ডেটার নিরাপত্তা",
  ],
  "seoTitle": "নিরাপদ SwiftData migration: VersionedSchema আর backup",
  "sections": [
    {
      "heading": "Upgrade-এর সময়েই local-first অ্যাপ ডেটা হারায়",
      "body": [
        "[SpenDrop](/work/spendrop) সবকিছু ফোনে একটি SwiftData store-এ রাখে। ব্যবহারকারী sign in করে backup চালু না করলে কোনো server কপি থাকে না, তাই কোনো app update store-এর ক্ষতি করলে ডেটা স্রেফ হারিয়ে যায়। 1.4.0 সংস্করণে account, শেয়ার করা বিল, টাকা আসা-যাওয়া আর শেখা category যোগ হয়েছে, যার মানে নতুন table আর বিদ্যমান table-এ নতুন field। এসব feature লেখার আগে আমি ওই release-এর প্রথম পর্যায় একটি প্রশ্নে ব্যয় করেছি: model বদলালে একজন আসল ব্যবহারকারীর database-এর কী হয়?",
        "উত্তরগুলো আমার প্রত্যাশার চেয়ে খারাপ ছিল, দুই দিক থেকে। এই লেখাটি SwiftData ব্যবহারকারী সেই iOS developer-দের জন্য, যারা ship হওয়া একটি model বদলাতে যাচ্ছেন, আর এতে দুটি সমস্যা এবং তাদের জায়গায় কী এসেছে তা আছে।",
      ],
    },
    {
      "heading": "প্রথম সমস্যা: খুলতে ব্যর্থ হলে database মুছে যেত",
      "body": [
        "মূল container code-এ একটি recovery পথ ছিল। Store খোলা না গেলে এটি `default.store` ফাইলগুলো মুছে অ্যাপের স্বয়ংক্রিয় JSON backup থেকে আবার তৈরি করত। যুক্তিসঙ্গত শোনায়, যতক্ষণ না আপনি দেখেন backup কখন লেখা হতো: শুধু একটি restore বা import-এর পরে। একজন সাধারণ ব্যবহারকারীর ফোনে সেটি কয়েক দিনের পুরনো হতে পারত, আর একটি ব্যর্থ migration নীরবে তাদের ডেটা একটি পুরনো কপি দিয়ে বদলে দিত।",
        "এর জায়গায় আসা `openStoreSafely`-এর একটিই নিয়ম: এটি কখনো মোছে না। Store খোলা না গেলে অ্যাপ একটি অস্থায়ী in-memory store-এ safe mode-এ চালু হয়, ফাইলগুলো যেখানে আছে ঠিক সেখানেই রেখে দেয়, আর ব্যবহারকারীকে জানায় যে কিছুই মোছা হয়নি। একমাত্র ধ্বংসাত্মক-দেখানো পদক্ষেপ, \"Move Aside & Use Backup\", ফাইলগুলো একটি তারিখযুক্ত `SpenDropSafety/failed-open-…` folder-এ সরিয়ে দেয়, এবং শুধু ব্যবহারকারী চাইলে।",
        {
          "caption": "ExpenseDataContainer.swift থেকে, logging বাদ দিয়ে।",
        },
        "অ্যাপের অন্য অংশগুলো লেখার আগে `isPersistentStoreHealthy` দেখে নেয়। যেমন, Apple Pay কেনাকাটা log করার Shortcuts action safe mode-এ চলতে অস্বীকার করে এবং ব্যবহারকারীকে বরং অ্যাপটি খুলতে বলে।",
      ],
    },
    {
      "heading": "দ্বিতীয় সমস্যা: SwiftData কোনো error ছাড়াই ডেটা বাদ দিতে পারে",
      "body": [
        "দ্বিতীয় আবিষ্কারটি এসেছে একটি test থেকে। ভিন্ন একটি model দিয়ে তৈরি একটি store আমি খুললাম, error আশা করে। সেটি সফল হলো। SwiftData-র inferred (স্বয়ংক্রিয়) migration যে entity চিনতে পারেনি সেটি, সব row সহ, সরিয়ে দিয়েছিল এবং কিছুই জানায়নি।",
        "এতে একটি migration কৌশলকে কিসের বিরুদ্ধে সুরক্ষা দিতে হবে তা বদলে যায়। বিপজ্জনক ক্ষেত্রটি যখন কোনো error-ই তৈরি করে না, তখন error ধরা যথেষ্ট নয়। দুটি জিনিস অন্তর্নিহিত আচরণের জায়গা নিল।",
        "প্রথমত, schema স্পষ্ট করা হলো। 1.4.0-এর আগে যে model ship হয়েছিল তা `SpenDropSchemaV1` হিসেবে স্থির করা, পুরনো model class-গুলোর nested কপি সহ, আর একটি comment যা বলে এগুলো কখনো edit করবেন না, কারণ যেকোনো পরিবর্তন বিদ্যমান store-গুলোকে অচেনা করে দেয়। V2 নতুন table আর field যোগ করে, সবই optional বা default মান সহ। V3 শেখা category নিয়মের জন্য একটি স্বতন্ত্র table যোগ করে।",
        {
          "caption": "V1 থেকে V2-এ custom stage লাগে কারণ এটি ডেটা তৈরি করে; V2 থেকে V3 শুধু একটি table যোগ করে।",
        },
        "V2 স্থির কপির বদলে live model type-গুলোর তালিকা দেয়, তাই একটি test V2-এর fingerprint ship হওয়া model-এর সঙ্গে মিলিয়ে দেখে। যেদিন ওই type-গুলোর কোনোটি বদলাবে, সেদিন আগে V2-কে স্থির করতে হবে, ঠিক যেভাবে V1 করা হয়েছিল।",
        "দ্বিতীয়ত, এবং আরও গুরুত্বপূর্ণ, বদলানো schema দিয়ে খোলার আগে store কপি করা হয়। নীরব বাদ পড়ার বিরুদ্ধে এই কপিই একমাত্র সুরক্ষা: কিছু হারিয়ে গেলে upgrade-এর আগের কপিতে সেটি এখনও থাকে।",
      ],
    },
    {
      "heading": "Schema কখন বদলেছে তা জানা",
      "body": [
        "Upgrade-এর আগের কপি তখনই কাজের, যখন সেটি সঠিক মুহূর্তে নেওয়া হয়। প্রথম সংস্করণ প্রতিটি সফল open-এর পরে shared UserDefaults-এ schema-র একটি fingerprint (প্রতিটি entity, attribute আর relationship, সাজিয়ে একটি string-এ) রেকর্ড করত, আর বর্তমান fingerprint ভিন্ন হলেই একটি কপি নিত।",
        "তারপর একটি test store ফাইলটি বদলে দিল, যা একটি restore ঠিক এটাই করে, আর কোনো কপি নেওয়া হলো না। UserDefaults তখনও শেষবার store খোলা model-এর fingerprint ধরে রেখেছিল, এখন disk-এ থাকা store-এর নয়। Setting বলছিল কিছুই বদলায়নি।",
        "সমাধান store-কেও জিজ্ঞেস করে। Core Data একটি store না খুলেই তার metadata পড়তে পারে, আর একটি managed object model বলতে পারে সেটি ওই metadata-র সঙ্গে সামঞ্জস্যপূর্ণ কিনা। যেকোনো একটি check model বদলেছে বললেই কপি নেওয়া হয়।",
        {},
        "কপিতে store-এর পাশের `-shm` আর `-wal` ফাইলও থাকে, এটি যায় `SpenDropSafety/pre-upgrade-<timestamp>/`-এ, আর শুধু সবচেয়ে নতুন তিনটি রাখা হয়।",
      ],
    },
    {
      "heading": "যে backup ইতিহাস ধরে রাখে",
      "body": [
        "এর পাশাপাশি JSON auto-backup নতুন করে লেখা হয়েছে। এখন এটি save-এর পরে (debounce করে), অ্যাপ background-এ গেলে আর ফিরে এলে refresh হয়। আগের ফাইলটি সাত দিন ধরে দিনে একবার রাখা হয়, আর আলাদাভাবে, যখনই নতুন backup-এ আগেরটির চেয়ে কম record থাকত, তেমন শেষ পাঁচটি। দ্বিতীয় নিয়মটি আছে কারণ আপনার দরকার সেই backup, যা কিছু হারিয়ে যাওয়ার আগের।",
        "Import record মেলায় id দিয়ে, কখনো নাম দিয়ে মানুষকে merge করে না, সম্ভাব্য duplicate বাদ না দিয়ে জানায়, আর নতুন কোনো app version-এর লেখা backup প্রত্যাখ্যান করে।",
      ],
    },
    {
      "heading": "আসল ডেটার কপিতে মহড়া",
      "body": [
        "বানানো store দিয়ে unit test কৌশলটি প্রমাণ করে; আমার নিজের ডেটা টিকে থাকে কিনা তা প্রমাণ করে না। তাই প্রতিটি migration simulator-এ আসল store-এর কপি দিয়ে মহড়া দেওয়া হয়েছে, আর ফলাফল project documentation-এ রেকর্ড করা আছে:",
        {
          "head": [
            "মহড়া",
            "ফলাফল",
          ],
          "rows": [
            [
              "V1 (মূল, safety-র আগের store) থেকে V3",
              "23টি খরচ (মোট RM 1,500.11), 10 জন মানুষ আর 16টি payment method রক্ষিত; 5টি account তৈরি এবং 22টি খরচ যুক্ত, 1টি \"Unknown\" যুক্ত না করে রাখা; upgrade-এর আগের কপি নেওয়া হয়েছে",
            ],
            [
              "V2 (টাকা আসা-যাওয়া সহ) থেকে V3",
              "id, অঙ্ক, funding লেখা, account link আর movement byte ধরে হুবহু এক; rules table যোগ হয়েছে; upgrade-এর আগের কপি নেওয়া হয়েছে",
            ],
            [
              "Rollback",
              "1.4-এর আগের অ্যাপ upgrade-এর আগের একটি কপি তার সব ডেটা সহ খুলেছে",
            ],
            [
              "Safe mode",
              "ইচ্ছে করে নষ্ট করা একটি store অক্ষত রাখা হয়েছে, আর একটি ভালো backup overwrite হয়নি",
            ],
          ],
        },
        "অ্যাপের নিজস্ব test runner-এর data-safety suite একই বিষয় 18টি check-এ ঢাকে, যার মধ্যে আছে \"Failed migration leaves database untouched\", \"Pre-upgrade copy keeps data an automatic migration drops\" আর \"Pre-upgrade copy taken when settings are out of sync with the store\"। 29 September 2026-এ iOS 27 simulator-এ অ্যাপের ভেতরের সব 274টি check pass করেছে।",
        {
          "label": "এখনও যাচাই হয়নি",
          "text": "1.4.0 সংস্করণ শুধু simulator-এ যাচাই করা হয়েছে, কোনো physical iPhone-এ নয়, আর SpenDrop App Store-এ নেই। মহড়াগুলোতে store-এর কপি ব্যবহার করা হয়েছে, কোনো device-এ সরাসরি upgrade নয়।",
        },
      ],
    },
    {
      "heading": "SwiftData দিয়ে শুরু করা কাউকে আমি কী বলতাম",
      "body": [
        "কিছু বদলানোর আগে আপনার প্রথম ship হওয়া model-কে একটি `VersionedSchema` হিসেবে স্থির করুন, পরিবর্তনটি শুধু যোগ করার মতো দেখালেও। নতুন schema দিয়ে খোলার আগে store-এর একটি ফাইল কপি নিন, আর সেই সিদ্ধান্ত নিন store-এর নিজস্ব metadata থেকে, শুধু আপনার cache করা কিছু থেকে নয়। খুলতে ব্যর্থ হওয়া store কখনো মুছবেন না; পরে সরিয়ে রাখার প্রস্তাব সবসময় দিতে পারবেন। আর যে ক্ষেত্রে migration সফল হয় সেটিও test করুন, কারণ ডেটা হারিয়েছিল ঠিক সেটিতেই।",
        "Storage-এর অবস্থানও সমান গুরুত্বপূর্ণ ছিল: SpenDrop-এর store একটি App Group container-এ থাকে, যা তার Share Extension-এর সঙ্গে ভাগ করা, আর পরে আমি দেখলাম এর জন্য আমার লেখা configuration কখনোই ব্যবহৃত হয়নি, যা আলাদা একটি গল্প। অ্যাপের বাকি অংশ আছে [SpenDrop project page](/work/spendrop)-এ। Release-এর পরেও এই ধরনের যত্ন কেন চলতে থাকে, তা দেখতে পড়ুন [Deployment-এর পরেও system maintenance কেন গুরুত্বপূর্ণ](/blog/why-system-maintenance-matters-after-deployment)।",
      ],
    },
  ],
};
