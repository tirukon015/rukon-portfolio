// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একটি local-first iOS অ্যাপের জন্য append-only cloud backup",
  "description": "SpenDrop-এর ঐচ্ছিক cloud backup কখনো overwrite করে না: প্রতি ব্যবহারকারীর Storage ফোল্ডার, কোনো UPDATE policy নেই, একটি content hash, আর restore আগে local ডেটা কপি করে।",
  "tags": [
    "Supabase",
    "Supabase Storage",
    "Row Level Security",
    "ব্যাকআপ",
    "iOS",
    "Local-First",
    "PostgreSQL",
  ],
  "seoTitle": "Supabase Storage ও RLS দিয়ে append-only ব্যাকআপ",
  "sections": [
    {
      "heading": "এমন ব্যাকআপ যা নিজের রক্ষিত জিনিসকেই ধ্বংস করতে পারে না",
      "body": [
        "[SpenDrop](/work/spendrop) local-first: প্রতিটি খরচ, ব্যক্তি ও অ্যাকাউন্ট iPhone-এর একটি SwiftData store-এ থাকে, এবং অ্যাপটি কোনো অ্যাকাউন্ট ছাড়াই চলে। Version 1.4.0-এ ঐচ্ছিক সাইন-ইন এবং Supabase-এ একটি cloud backup যোগ হয়েছে, সেই পরিস্থিতির জন্য যার মুখোমুখি প্রতিটি local-first অ্যাপকে একসময় হতে হয়: ফোন হারানো বা বদলানো।",
        "ডিজাইনের লক্ষ্য ছিল, ব্যাকআপ যেন কখনো পরিস্থিতি খারাপ করতে না পারে। যে sync cloud কপি overwrite করে, সে একটি ভালো ব্যাকআপকে একটি ক্ষতিগ্রস্ত local store দিয়ে overwrite করে ফেলতে পারে; যে restore local store প্রতিস্থাপন করে, সে ব্যাকআপের পরে তৈরি রেকর্ড মুছে দিতে পারে। তাই cloud দিকটি append-only (নতুন ফাইল, কখনো সম্পাদনা নয়), restore প্রতিস্থাপন না করে merge করে, এবং সার্ভারের প্রতিটি নিয়ম অ্যাপ নয়, Postgres প্রয়োগ করে। এই গাইডে অংশগুলো ধাপে ধাপে দেখানো হয়েছে, তাঁদের জন্য যাঁরা Supabase-এ কোনো মোবাইল বা local-first অ্যাপের ব্যাকআপ তৈরি করছেন।",
        {
          "label": "যাচাইয়ের অবস্থা",
          "text": "ব্যাকআপটি implement করা হয়েছে এবং অ্যাপের test runner-এর 13টি cloud-backup check দিয়ে কভার করা, যেগুলো Supabase HTTP API-র একটি in-memory fake-এর বিরুদ্ধে চলে। নিচের SQL এখনো কোনো live Supabase প্রজেক্টে চালানো হয়নি, তাই row-level security policy-গুলো লেখা হয়েছে কিন্তু আসল সার্ভারে এখনো প্রমাণিত নয়। SpenDrop শুধু iOS simulator-এ যাচাই করা এবং App Store-এ নেই।",
        },
      ],
    },
    {
      "heading": "ফাইল Storage-এ, metadata একটি টেবিলে",
      "body": [
        "প্রতিটি ব্যাকআপ একটি JSON ফাইল, অ্যাপের local export-এর একই ফরম্যাটে, `backups` নামের একটি private Storage bucket-এ `<user id>/<device id>/<backup id>.json` ঠিকানায় upload করা। একটি `public.backups` টেবিলের একটি row রেকর্ড করে ফাইলে কী আছে: device id ও নাম, অ্যাপ, schema ও backup-format version, তৈরির সময়, object path, খরচ, ব্যক্তি, অ্যাকাউন্ট ও টাকা লেনদেনের সংখ্যা, এবং আকার। অ্যাপে ব্যাকআপের তালিকা আসে সেই টেবিল থেকে, তাই restore করার আগেই ব্যবহারকারী দেখতে পারেন একটি ব্যাকআপে কী আছে।",
        "টেবিলটি একটি constraint দিয়ে দুটোকে বেঁধে রাখে: object path-এর প্রথম ফোল্ডারটি অবশ্যই row-এর নিজের user id হতে হবে। অ্যাপের কোনো bug চেষ্টা করলেও একটি row অন্য কারও ফাইলের দিকে নির্দেশ করতে পারে না।",
        {
          "caption": "supabase/migrations/20260929000000_spendrop_cloud_backup.sql থেকে, সংক্ষেপিত।",
        },
      ],
    },
    {
      "heading": "append-only প্রয়োগ হয় যা নেই তা দিয়ে",
      "body": [
        "টেবিলে কোনো UPDATE policy নেই, bucket-এও নেই। row-level security চালু থাকলে, অনুমতি দেওয়ার মতো policy নেই এমন যেকোনো operation প্রত্যাখ্যাত হয়, তাই কোনো row বা ফাইল কখনো পরিবর্তন করা যায় না, অ্যাপ দিয়েও না, কোনো ব্যবহারকারীর token হাতে থাকা কারও দ্বারাও না। bucket policy-গুলো টেবিলের মতোই মালিকানার নিয়ম ব্যবহার করে: পড়া, upload ও delete কেবল সেখানে যেখানে `(storage.foldername(name))[1]` কলকারীর `auth.uid()`-এর সমান।",
        "client-ও একই জিনিস স্পষ্টভাবে চায়। upload পাঠানো হয় `x-upsert: false` দিয়ে, তাই কোনো path আগে থেকে থাকলে upload প্রতিস্থাপন না করে ব্যর্থ হতো। প্রতিটি ব্যাকআপ নতুন UUID পায় বলে এমন হওয়ার কথা নয়, আর হলেও ব্যর্থ হওয়াটাই সঠিক ফল।",
        "append-only মানে সীমাহীন নয়। সফল upload-এর পর অ্যাপ বর্তমান ডিভাইসের সবচেয়ে নতুন দশটি ব্যাকআপ রাখে এবং পুরোনোগুলো মুছে দেয়, আগে ফাইল, তারপর তাদের row। policy অনুযায়ী মুছে ফেলা অনুমোদিত; সম্পাদনা নয়।",
      ],
    },
    {
      "heading": "কিছু বদলালেই কেবল upload",
      "body": [
        "ব্যাকআপ চলে local সেভের পরে (20 সেকেন্ড debounce করা, যাতে একগুচ্ছ সম্পাদনা একটি upload হয়), অ্যাপ background-এ গেলে, সংযোগ ফিরে এলে, এবং \"Backup Now\" থেকে চাহিদামতো। bucket অভিন্ন কপিতে ভরে যাওয়া এড়াতে অ্যাপ ব্যাকআপ করা কনটেন্টের একটি SHA-256 hash হিসাব করে, প্রতিটি collection id অনুযায়ী সাজিয়ে এবং export timestamp বাদ দিয়ে, আর সেটি শেষ সফল hash-এর সাথে মিললে upload বাদ দেয়।",
        "একটি upload মানে দুটি request: ফাইল, তারপর metadata row। ফাইল সংরক্ষিত হওয়ার পর row insert ব্যর্থ হলে অ্যাপ এইমাত্র upload করা ফাইলটি মুছে দেয়, তাই bucket-এ কখনো এমন ফাইল থাকে না যা টেবিল জানে না। ব্যর্থতা কখনো local ব্যবহার আটকায় না; এগুলো শুধু Account স্ক্রিনে দেখানো অবস্থা বদলায়: ইন্টারনেটের অপেক্ষায়, Retry-সহ ব্যাকআপ ব্যর্থ, অথবা session-এর মেয়াদ শেষ হলে signed out।",
      ],
    },
    {
      "heading": "একটি local নিরাপত্তা কপির পরে, merge করে restore",
      "body": [
        "restore বেছে নেওয়া ফাইলটি download করে decode করে, এবং এর backup format এই অ্যাপের বোঝার চেয়ে নতুন হলে তা প্রত্যাখ্যান করে। তারপর কিছু স্পর্শ করার আগে বর্তমান ডেটার একটি local নিরাপত্তা কপি লেখে। সেটি সফল হলেই কেবল ব্যাকআপটি স্থির id অনুযায়ী store-এ merge করে, local JSON import-এর একই importer ব্যবহার করে: রেকর্ড id দিয়ে মেলানো হয়, ব্যক্তিদের কখনো নাম দিয়ে merge করা হয় না, সম্ভাব্য duplicate বাদ না দিয়ে জানানো হয়, এবং ডিভাইসে আরও সম্প্রতি সম্পাদিত রেকর্ড রেখে দেওয়া হয়। merge-এর আগের কোনো ধাপ ব্যর্থ হলে কিছুই প্রয়োগ হয় না।",
        "অ্যাপ safe mode-এ থাকলে restore চলতেও অস্বীকার করে; local store খোলা না গেলে অ্যাপ এই অবস্থায় যায়। সেই mode এবং এর পেছনের upgrade-পূর্ব কপিগুলো বর্ণনা করা আছে [যে SwiftData migration ডেটা হারাতে পারে না](/blog/swiftdata-versioned-schema-migration-without-losing-data) লেখায়।",
      ],
    },
    {
      "heading": "অ্যাকাউন্ট মুছে ফেলা, এবং সীমাবদ্ধতা",
      "body": [
        "\"Delete Cloud Account\" Storage API দিয়ে ব্যবহারকারীর ব্যাকআপ ফাইলগুলো সরায়, তারপর একটি database ফাংশন কল করে যা কেবল কলকারীকেই মুছে দেয়:",
        {},
        "`security definer` ফাংশনটিকে `auth.users` থেকে মুছতে দেয়, যা ব্যবহারকারীর role সরাসরি স্পর্শ করতে পারে না, তাই এটি কড়াভাবে আটকে রাখা: একটি খালি `search_path`, অন্য কোনো ব্যবহারকারীর নাম দিতে পারে এমন কোনো argument নেই, এবং execute অনুমতি কেবল সাইন-ইন করা ব্যবহারকারীদের। metadata row-গুলো `on delete cascade`-এর মাধ্যমে ব্যবহারকারীর সাথেই চলে যায়। sign out বা cloud অ্যাকাউন্ট মুছে ফেলা কখনো local ডেটা স্পর্শ করে না।",
        "সীমাবদ্ধতাগুলো ইচ্ছাকৃত এবং অ্যাপে উল্লেখ করা। ব্যাকআপ HTTPS, সাইন-ইন ও row-level security দিয়ে সুরক্ষিত, provider-এর encryption at rest-সহ, কিন্তু end-to-end encrypted নয়: কেবল ব্যবহারকারীর কাছে থাকা একটি key-র ক্ষেত্রে key ভুলে গেলে ব্যাকআপ অপুনরুদ্ধারযোগ্য হয়ে যেত। রসিদের ছবি অন্তর্ভুক্ত নয়। Supabase-এর free প্রজেক্ট নিষ্ক্রিয়তার পর pause হয়ে যায়, যা ব্যাকআপকে প্রভাবিত করে কিন্তু local ব্যবহারকে কখনো নয়। আর SQL কোনো আসল প্রজেক্টে না চলা পর্যন্ত policy-গুলো একটি ডিজাইন যা একটি fake-এর বিরুদ্ধে test পাস করেছে, প্রমাণিত deployment নয়; এমন fake-এর ওপর কতটা ভরসা করা যায়, তা [পেইড API বা হার্ডওয়্যার ছাড়া টেস্টিং](/blog/testing-without-paid-apis-or-hardware-and-where-fakes-lie) লেখার বিষয়। সাইন-ইন নিজে আলোচিত হয়েছে [Supabase-এর মাধ্যমে iOS-এ Google Sign-In](/blog/supabase-google-sign-in-ios-pkce-without-google-sdk) লেখায়।",
      ],
    },
  ],
};
