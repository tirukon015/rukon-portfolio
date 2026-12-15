// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Upload করা ছবি Postgres bytea-তে রাখা, শুধু admin-দের জন্য",
  "description": "RPOMS AI কেন inspection ছবি bucket-এর বদলে PostgreSQL bytea কলামে রাখে, কীভাবে শুধু admin-guarded route দিয়ে দেখায়, আর কখন এটি আর ভালো ধারণা থাকে না।",
  "tags": [
    "PostgreSQL",
    "bytea",
    "Supabase",
    "Next.js",
    "File storage",
    "নিরাপত্তা",
  ],
  "seoTitle": "Postgres bytea-তে ছবি রাখা: কখন এটি কাজ করে",
  "sections": [
    {
      "heading": "প্রচলিত পরামর্শ, আর এখানে কেন আমি তা মানিনি",
      "body": [
        "এই লেখাটি তাদের জন্য, যারা ঠিক করছেন একটি ছোট web app ব্যবহারকারীর upload করা ছবি কোথায় রাখবে। প্রচলিত পরামর্শ হলো object storage: ফাইল একটি bucket-এ রাখুন আর database-এ একটি key রাখুন। [RPOMS AI](/work/rpoms-ai), একটি router inspection tool যেখানে যে কেউ ছবি upload করতে পারেন কিন্তু শুধু administrator-রাই কখনো সেটি দেখতে পারেন, তার জন্য আমি বরং ছবিগুলো PostgreSQL-এ রেখেছি।",
        "প্রথম সংস্করণে S3 পরিভাষায় লেখা একটি storage boundary ছিল, একটি S3-compatible provider আর একটি in-memory provider সহ। 20 September 2026-এর rebuild দুটিই সরিয়ে দেয়। দুটি কারণে সিদ্ধান্ত হয়েছে। প্রথমত, ছবিগুলো স্বভাবতই ব্যক্তিগত। একটি bucket public হয়ে যেতে মাত্র একটি ভুল policy লাগে, আর এই ডেটার মূল কথাই হলো administrator ছাড়া কেউ এটি দেখবে না। দ্বিতীয়ত, প্রতিটি ছবি ঠিক একটি inspection row-এর, আর দুটিকে এক database-এ রাখা মানে একটি transaction, একটি backup আর access-control-এর একটিই ব্যবস্থা।",
      ],
    },
    {
      "heading": "Table-টি",
      "body": [
        {
          "caption": "db/migrations/003_surface_checker.sql থেকে।",
        },
        "Constraint-গুলো হলো application যা-ই করুক, database-এর অর্থহীন কিছু প্রত্যাখ্যান করা: শুধু দুটি content type, 6 MB সর্বোচ্চ সীমা, আর ধনাত্মক মাপ। প্রতিটি inspection row তার ছবিকে `ON DELETE SET NULL` দিয়ে reference করে। তাই retention-এর জন্য একটি ছবি মুছে ফেলা যায় inspection রেকর্ড, তার রায় বা তার পূর্ণ reasoning trace না হারিয়েই।",
        "`data`-তে যা যায় তা কখনো upload করা ফাইল নয়। এটি server-এ decode করা pixel থেকে নতুন করে encode করা একটি JPEG, লম্বা দিকে সর্বোচ্চ 1600 px আর quality 85, তাই এতে কোনো EXIF বা GPS থাকে না এবং আকার সীমিত। বিস্তারিত আছে [একটি public photo upload শক্তপোক্ত করা](/blog/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding) লেখায়। ছবি আদৌ রাখা হবে কিনা তা একটি admin setting, যা ডিফল্টে চালু থাকে।",
      ],
    },
    {
      "heading": "দেখানো: একটি সুরক্ষিত route, কোনো public URL নয়",
      "body": [
        "Permission যাচাই ছাড়া ছবি দেখায় এমন কোনো URL নেই। প্রতিটি read একটি route handler দিয়ে যায়:",
        {
          "caption": "src/app/api/admin/photos/[id]/route.ts থেকে।",
        },
        "প্রতিটি header-এর একটি কাজ আছে। `private` shared cache আর CDN-কে কপি রাখতে দেয় না। `nosniff` browser-কে byte-গুলো ঘোষিত image type ছাড়া অন্য কিছু হিসেবে ব্যাখ্যা করতে দেয় না। `default-src 'none'` মানে সংরক্ষিত কোনো ফাইল কোনোভাবে document হিসেবে খোলা হলেও তা কিছুই load বা run করতে পারবে না। কোনো database call-এর আগে id তার নির্দিষ্ট format-এর সঙ্গে মিলিয়ে দেখা হয়।",
        "Authentication ছাড়া বা non-admin request পায় 404, 401 বা 403 নয়। Admin API নিজের অস্তিত্বের কথা জানান দেয় না। একটি architecture test যাচাই করে যে প্রতিটি admin route handler এই guard দিয়েই শুরু হয়।",
      ],
    },
    {
      "heading": "Supabase-এর পাশের দরজা বন্ধ করা",
      "body": [
        "Database হলো Supabase-এ Postgres, যা project-এর public key ব্যবহার করে তার Data API-র মাধ্যমেও table প্রকাশ করে। Application সরাসরি table owner হিসেবে connect করে এবং ওই API কখনো ব্যবহার করে না, তাই API-টি শুধুই একটি ঝুঁকি। প্রতিটি table-এ Row Level Security চালু, কোনো policy ছাড়াই। তখন anonymous আর authenticated API role কিছুই পড়তে পারে না, অথচ owner connection-এর ওপর কোনো প্রভাব পড়ে না। এটি [Supabase Row Level Security ব্যবহারের দুটি উপায়](/blog/two-ways-to-use-supabase-row-level-security) লেখায় তুলনা করা pattern-গুলোর একটি, আর অন্য দিকের ব্যর্থতার ধরন আছে [প্রতিটি policy সঠিক ছিল, আর প্রতিটি policy নিষ্ক্রিয় ছিল](/blog/every-policy-was-correct-and-every-policy-was-inert) লেখায়।",
      ],
    },
    {
      "heading": "কখন এটি আর ভালো ধারণা থাকে না",
      "body": [
        "Project documentation অনুযায়ী প্রতিটি সংরক্ষিত ছবি মোটামুটি 150 থেকে 400 KB। একটি free-tier Supabase database 500 MB, তাই cleanup বা plan বদলানোর দরকার হওয়ার আগে প্রায় 1,500 থেকে 3,000টি ছবি রাখার জায়গা আছে, schema-র বাকি অংশ যতটুকু নেয় তা বাদে। Testing পর্যায়ের একটি internal tool-এর জন্য এই সীমা ঠিক আছে। High-volume কোনো service-এর জন্য ঠিক হতো না।",
        "এর সঙ্গে অন্য খরচও আসে। প্রতিটি ছবি read CDN-এর বদলে একটি function invocation-এর মধ্য দিয়ে যায়। ছবির সংখ্যার সঙ্গে backup বড় হয়। বড় `bytea` মান photos table-এ অসাবধান `SELECT *`-কেও ব্যয়বহুল করে তোলে, যা image byte একটি মাত্র read path-এর পেছনে রাখার আরেকটি কারণ। RPOMS AI যদি কখনো আসল লাইনের পরিমাণ সামলাত, signed, স্বল্পমেয়াদি URL সহ একটি private bucket-এ যাওয়া হতো স্বাভাবিক পরের ধাপ। এটি সেই পর্যায়ে পৌঁছায়নি: production-এ কোনো model সক্রিয় নেই, আর tool-টি আসল লাইনের ছবিতে ব্যবহার করা হয়নি।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রকল্প",
    },
  ],
};
