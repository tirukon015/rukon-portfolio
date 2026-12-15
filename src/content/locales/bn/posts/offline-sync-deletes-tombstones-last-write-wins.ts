// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যে ডিলিট ফিরে আসে না: অফলাইন sync-এ tombstone ও last-write-wins",
  "description": "অফলাইন sync-এ মোছা রেকর্ড ফিরে আসে যখন অন্য একটি কপি push হয়। DriveKeep-এর soft delete, tombstone list ও timestamp merge, আর এর ঘড়ির সমস্যা।",
  "tags": [
    "অফলাইন Sync",
    "Tombstone",
    "PostgreSQL",
    "Supabase",
    "Swift",
    "কনফ্লিক্ট সমাধান",
  ],
  "seoTitle": "PostgreSQL-এ tombstone দিয়ে অফলাইন sync-এর ডিলিট",
  "sections": [
    {
      "heading": "যে রেকর্ড ফিরে এসেছিল",
      "body": [
        "offline-first sync-এর একটি চিরাচরিত ব্যর্থতা আছে। অফলাইন অবস্থায় আপনি ফোনে একটি refill মুছলেন। ফোন আবার সংযুক্ত হওয়ার আগে একটি sync server থেকে আপনার ডেটার কপি টেনে আনে, যাতে সেই refill এখনো আছে, আর merge সেটি আবার যোগ করে দেয়, কারণ merge-এর দৃষ্টিতে এটি এমন একটি রেকর্ড যা ফোনে স্রেফ এখনো আসেনি। অথবা যে ডিভাইসে row-টি এখনো আছে, সেটি আবার এটি push করে। যেভাবেই হোক, মোছাটি বাতিল হয়ে যায়, আর ব্যবহারকারী একই জিনিস দুবার মোছেন এবং অ্যাপের ওপর ভরসা হারান।",
        "একটি সাধারণ `DELETE` এটি ঠিক করতে পারে না, কারণ অনুপস্থিতি কোনো তথ্য বহন করে না: \"আমার কাছে এই row নেই\" দেখতে একই রকম, সেটি মোছা হোক বা কখনো না-ই এসে থাকুক। সমাধান হলো মোছাকে ডেটার একটি অংশ বানানো, যা অন্য যেকোনো ডেটার মতো sync হয়। মোছার সেই রেকর্ডকে বলে tombstone। এই লেখায় দেখিয়েছি [DriveKeep](/work/drivekeep), আমার জ্বালানি ও রক্ষণাবেক্ষণের লগ, কীভাবে দুই জায়গায় এটি করে, আর কোথায় এর conflict নিয়মটি দেখতে যতটা শক্ত, ততটা নয়। লেখাটি তাঁদের জন্য যাঁরা মোবাইল অ্যাপ আর PostgreSQL-এর মধ্যে sync লিখছেন।",
      ],
    },
    {
      "heading": "ফোনে: relaunch-এর পরও টিকে থাকা tombstone list",
      "body": [
        "iOS অ্যাপে একটি রেকর্ড মুছলে দুটি কাজ হয়: রেকর্ডটি লোকাল store থেকে সরানো হয় এবং একটি tombstone যোগ হয়, রেকর্ডের id, টেবিল আর সময়, pending হিসেবে চিহ্নিত। একটি গাড়ি মুছলে গাড়িটি এবং এর সঙ্গে যুক্ত সবকিছুর tombstone হয়: এর refill, রক্ষণাবেক্ষণের আইটেম, খরচ আর ওডোমিটার চেক। tombstone-গুলো ডেটার পাশে নিজস্ব ফাইলে লেখা হয়, কারণ relaunch-এ হারিয়ে যাওয়া একটি pending মোছা মানে একটি রেকর্ড যা ফিরে আসে।",
        "এরপর একটি sync নির্দিষ্ট ক্রমে চলে, আর ক্রমটিই মূল কথা:",
        {
          "steps": [
            "pending রেকর্ড আপলোড (অফলাইন queue)",
            "pending attachment আপলোড",
            "tombstone push: server row-গুলোতে deleted_at সেট করা",
            "remote row download ও merge",
          ],
          "caption": "SyncManager.swift থেকে। কিছু নামার আগেই মোছাগুলো ওপরে যায়।",
        },
        "download-এর আগে tombstone push করার মানে, ফোন ডেটা চাওয়ার সময়ের মধ্যে server আগেই মোছার কথা জানে। Supabase-এ একটি মোছা হলো `deleted_at` সেট করা একটি update, SQL `DELETE` নয়, তাই অন্য প্রতিটি ডিভাইস row-টিকে উধাও হতে দেখার বদলে মোছা হিসেবে দেখে। schema-র একটি comment ঠিক এটাই বলে, আর schema `deleted_at IS NULL`-এর ওপর partial index যোগ করে, যাতে লাইভ row-এর query সস্তা থাকে।",
      ],
    },
    {
      "heading": "merge: বাদ দেওয়া, সরানো, বা timestamp তুলনা",
      "body": [
        "প্রতিটি remote row একটি generic merge function-এর মধ্য দিয়ে যায়। নিয়মগুলো কয়েক লাইনেই ধরে:",
        {
          "caption": "DataStore.swift থেকে।",
        },
        "এই ডিভাইস যে row-এর tombstone করেছে, server-এ সেটি এখনো লাইভ থাকলেও উপেক্ষিত হয়, যা ব্যর্থ tombstone push-এর ক্ষেত্রটি সামলায়। অন্য কোথাও মোছা row লোকালি সরানো হয়। অন্যথায় নতুনতর `updatedAt` জেতে। remote row merge করা হয়, কখনো পুরোটা একবারে বসিয়ে দেওয়া হয় না: আগের একটি সংস্করণ লোকাল array-গুলো cloud-এর গুলো দিয়ে প্রতিস্থাপন করত, যা এখনো upload না হওয়া যেকোনো রেকর্ড নীরবে বাদ দিত।",
      ],
    },
    {
      "heading": "standalone backend-এ: একটি tombstone টেবিল",
      "body": [
        "DriveKeep-এর Express backend, যা build ও পরীক্ষিত কিন্তু এখনো কোনো অ্যাপের সঙ্গে যুক্ত নয়, একটি সুস্পষ্ট টেবিল দিয়ে একই পদ্ধতি নেয়। এর sync endpoint রেকর্ড ও tombstone-এর একটি batch গ্রহণ করে। রেকর্ডগুলো একটি guard সহ upsert হয়, যাতে পুরোনো কপি নতুনটিকে overwrite করতে না পারে:",
        {
          "caption": "backend/docs/SYNC_PROTOCOL.md থেকে।",
        },
        "প্রতিটি tombstone caller-এর user id-তে সীমাবদ্ধ রেখে row-তে `deleted_at` সেট করে, এবং একটি `sync_tombstones` টেবিলে রেকর্ড হয়, যাতে একটি client পরে তার শেষ sync-এর পর থেকে প্রতিটি মোছা চাইতে পারে। টেবিলের নাম আসে client থেকে, তাই SQL-এ বসানোর আগে একটি allowlist-এর সঙ্গে মিলিয়ে দেখা হয়। ডিজাইনটি আছে migration `003_audit_and_sync_tombstones`-এ; সেই API-র বাকি অংশ কীভাবে সুরক্ষিত, তা আছে [Database Server ছাড়া Postgres-চালিত Express 5 API](/blog/express-5-pglite-api-jwt-security-tests) লেখায়।",
      ],
    },
    {
      "heading": "দুর্বল জায়গা: updated_at কার ঘড়ির?",
      "body": [
        "last-write-wins ততটাই ভালো যতটা ভালো এর তুলনা করা timestamp, আর এখানে সেগুলো আসে দুটি ভিন্ন ঘড়ি থেকে। Supabase schema আর backend migration দুটিই একটি trigger install করে, যা প্রতিটি update-এ `updated_at = now()` সেট করে। এতে server-এ করা এডিটের timestamp সৎ থাকে, কিন্তু ডিভাইসের পাঠানো timestamp-ও এটি override করে। ফলে সংরক্ষিত `updated_at` হলো write-এর server সময়, অথচ upsert guard-এ আসা মান আর ফোনের merge-এর লোকাল মান হলো ডিভাইসের সময়। যে ফোনের ঘড়ি আগে বা পিছিয়ে চলে, সেটি এমন conflict জিততে বা হারতে পারে যা তার জেতা বা হারা উচিত নয়।",
        "মজবুত সমাধানগুলো জানা: সময়ের বদলে server-নির্ধারিত version নম্বর তুলনা করা (যে পদ্ধতি আছে [Postgres Upsert দিয়ে Optimistic Concurrency](/blog/optimistic-concurrency-postgres-upsert-revision-409) লেখায়), অথবা sync যে row-এর timestamp দিয়েছে, trigger-কে সেগুলো বাদ দিতে দেওয়া। একটি ছোট বিষয়: backend-এর tombstone insert `ON CONFLICT DO NOTHING` ব্যবহার করে, কিন্তু টেবিলে table আর record-এর ওপর কোনো unique constraint নেই, তাই বারবার push-এ duplicate জমা হতে পারে; read-এর জন্য ক্ষতিহীন, storage-এর জন্য অগোছালো।",
        {
          "label": "অবস্থা",
          "text": "এই sync কোডের কোনোটিই লাইভ Supabase প্রজেক্টের বিরুদ্ধে যাচাই করা হয়নি। প্রজেক্টের অডিটের জন্য iOS অ্যাপ build বা চালানো হয়নি, আর cloud sync default-ভাবে বন্ধ। migrate ও seed-এর পর backend-এর test 64-এর মধ্যে 64টি পাস করে, কিন্তু এটি কোনো অ্যাপের সঙ্গে যুক্ত নয়।",
        },
      ],
    },
  ],
};
