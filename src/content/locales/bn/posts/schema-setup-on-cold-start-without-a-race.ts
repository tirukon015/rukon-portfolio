// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Cold start-এ schema সেটআপ: একটি statement, একজন বিজয়ী, একটি building sentinel",
  "description": "প্রথম ব্যবহারে table তৈরি করা serverless instance-গুলো একে অপরের সাথে race করে এবং exclusive lock ধরে রাখে। RPOMS কীভাবে একটি SQL statement দিয়ে build দাবি করে, আর প্রথম সংস্করণের বাগ।",
  "tags": [
    "PostgreSQL",
    "Serverless",
    "Schema migration",
    "Vercel",
    "Concurrency",
    "Supabase",
  ],
  "seoTitle": "একাধিক serverless instance-এ schema সেটআপ একবারই চালানো",
  "sections": [
    {
      "heading": "কেন cold start-এ সাইট আটকে যেত",
      "body": [
        "RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি operations system, আলাদা migration ধাপের বদলে প্রথম ব্যবহারেই তার PostgreSQL table-গুলো তৈরি করে। এই সিদ্ধান্তের সুবিধা-অসুবিধা আছে [One Storage Interface, Three Backends](/blog/one-storage-interface-three-backends) লেখায়। এই নিবন্ধটি এর একটি পরিণতি নিয়ে, যা একই কাজ করা যেকোনো serverless app-কে ভোগায়।",
        "শুরুতে প্রতিটি cold start পুরো সেটআপ আবার চালাত: প্রায় পঁয়তাল্লিশটি statement, প্রতিটি একটি round trip, যার কয়েকটি `ALTER TABLE`, যা exclusive lock নেয়। নিষ্ক্রিয় সাইটে দুজন ভিজিটর এলে দুটি instance চালু হয়, দুটোই একই lock নেওয়া statement চালায়, আর একে অপরের জন্য অপেক্ষা করে। দুটি ট্যাবে একটি পেজ খোলা একটিতে খোলার চেয়ে ধীর ছিল। আপনি যদি Vercel বা instance scale করে এমন যেকোনো প্ল্যাটফর্মে startup-এ `CREATE TABLE IF NOT EXISTS` ও এ জাতীয় statement চালান, এই লেখা আপনার জন্য।",
      ],
    },
    {
      "heading": "প্রতিটি store-এর জন্য একটি stamp",
      "body": [
        "প্রথম সমাধান ছিল কী build হয়েছে তা মনে রাখা। একটি ছোট table, `rpoms_schema`, প্রতিটি store-এর জন্য একটি stamp সহ একটি row রাখে। সেটআপ statement বদলালেই stamp বাড়ান (আর যেকোনো seed data-র একটি fingerprint যুক্ত করুন, যাতে কাউকে সংখ্যা বাড়ানোর কথা মনে না রাখলেও data-র পরিবর্তন ধরা পড়ে)। তখন ইতিমধ্যে বর্তমান stamp-এ থাকা database-এর বিপরীতে একটি cold start মানে শুধু একটি `SELECT`, আর lock নেওয়ার কাজ হয় কেবল তখনই, যখন schema সত্যিই বদলেছে।",
        "এটুকু যথেষ্ট ছিল না। stamp বদলালে, প্রথমটি শেষ হওয়ার আগে যত instance cold start করে, সবাই সিদ্ধান্ত নেয় সেটআপ পুরোনো, আর নিজেরাও তা চালায়। দ্বিতীয়টি প্রথমটির lock-এর জন্য অপেক্ষা করে, তৃতীয়টি দ্বিতীয়টির।",
      ],
    },
    {
      "heading": "একটি statement দিয়ে build দাবি করা",
      "body": [
        "তাই build করার অধিকার আগে দাবি করা হয়, এমন একটি statement-এ যেখানে কেবল একজন caller জিততে পারে। marker সরানো হয় শুধু তখনই, যখন সেটি ইতিমধ্যে বর্তমান নয়, আর কাজটি করে কেবল সেই caller, যার statement একটি row ফেরত দেয়:",
        {
          "caption": "RPOMS-এর schema marker থেকে। $building হলো stamp আর তার পরে একটি \" :building\" suffix।",
        },
        "পাঠ্যবইয়ের উত্তর, advisory lock কেন নয়? Production একটি transaction-mode pooler দিয়ে সংযুক্ত হয়। একাধিক statement জুড়ে ধরে রাখা যেকোনো কিছু, advisory lock হোক বা session variable, অন্য একটি backend connection-এ গিয়ে পড়তে পারে এবং নিঃশব্দে একেবারেই কাজ না করতে পারে। একটি একক statement যে connection-এই চলুক, atomic থাকে।",
      ],
    },
    {
      "heading": "বাগ: build হওয়ার আগেই দাবিটি \"built\" বলে দিত",
      "body": [
        "দাবির প্রথম সংস্করণ marker-কে সরাসরি নতুন stamp-এ সরিয়ে দিত, তারপর build চালাত। অন্য সব instance জিজ্ঞেস করে marker বর্তমান stamp-এর সমান কি না, তাই বিজয়ী দাবি করার মুহূর্ত থেকেই বাকি সবাইকে বলা হচ্ছিল schema প্রস্তুত, যখন তার `ALTER`-গুলো তখনও চলছে। তাদের আটকে রাখার জন্য যে wait loop ছিল, তা কখনো চালু হতে পারত না, কারণ তার প্রথম চেকই পাস করত। stamp বাড়ানো একটি deployment-এ একটি ছাড়া বাকি সব instance এমন column query করছিল, যেগুলো তখনও তৈরিই হয়নি।",
        "September 2026-এর একটি code audit এটিকে DB-05 হিসেবে তালিকাভুক্ত করে, আর সমাধানে কোনো নতুন column বা বাড়তি statement লাগেনি। দাবিটি একটি sentinel লেখে, stamp আর তার পরে \" :building\", যা ইচ্ছাকৃতভাবেই stamp নয়। বিজয়ী শেষ করে আসল মান না লেখা পর্যন্ত বাকি সবাই \"বর্তমান নয়\" দেখতে থাকে:",
        {
          "steps": [
            "marker বর্তমান? ফিরে যাও",
            "দাবির চেষ্টা: marker হয়ে যায় \"stamp :building\"",
            "জিতেছে: build চালাও, তারপর আসল stamp লেখো",
            "build-এ error: marker মুছে দাও, আবার throw করো",
            "হেরেছে: প্রতি 150 ms-এ poll করো, সর্বোচ্চ 20 বার, তারপর এগিয়ে যাও",
          ],
        },
      ],
    },
    {
      "heading": "Build-এর মাঝপথে প্রসেস বন্ধ হয়ে গেলেও টিকে থাকা",
      "body": [
        "ব্যর্থতার পথে marker মুছে দেওয়া হয়, যাতে পরের cold start আবার চেষ্টা করে। কিন্তু যে প্রসেস সরাসরি বন্ধ হয়ে যায়, যেমন build-এর মাঝপথে freeze হয়ে reclaim হওয়া একটি function, সে কখনো ওই পথে পৌঁছায় না। এতে sentinel থেকে যেত, আর কেউ তা দাবি করতে পারত না। দাবির মধ্যে বয়সের শর্তটি এ জন্যই: দুই মিনিট পর একটি building দাবিকে পরিত্যক্ত ধরা হয় এবং তা দখল করা যায়। প্রায় পঁয়তাল্লিশটি statement-এর build-এর তুলনায় দুই মিনিট অনেক বেশি, আবার এতটা কম যে কারো হস্তক্ষেপ ছাড়াই একটি deploy নিজে থেকে ঠিক হয়ে যায়।",
        "যারা হেরেছে তারা অপেক্ষা করে, কিন্তু চিরকাল নয়। অল্প সময় অপেক্ষা করা ঠিক, কারণ build যে column যোগ করছে, সেটিই হয়তো তাদের query ব্যবহার করতে যাচ্ছে। অনির্দিষ্টকাল অপেক্ষা করা ভুল, কারণ তাহলে একটি ব্যর্থ build সব পেজকে সাথে নিয়ে বসিয়ে দেবে। তাই তারা প্রায় তিন সেকেন্ড poll করে, তারপর এগিয়ে যায়।",
      ],
    },
    {
      "heading": "এ থেকে যে নিয়ম পাওয়া যায়",
      "body": [
        "Stamp আরও একটি বিষয় দৃশ্যমান করে: ভিন্ন stamp-ওয়ালা কোডের দুটি সংস্করণ একই database-এ যুক্ত থাকলে তারা একে অপরের ওপর বারবার rebuild করতে থাকবে। RPOMS-এ একসময় production, একটি preview alias এবং একটি আলাদা Ecommerce build সবই একই database-এ ছিল, আর একটি branch-এ stamp বাড়ানোয় production-এর schema তার প্রথম request-এই বদলে গিয়েছিল। এ থেকে দুটি পরিবর্তন এসেছে। index আর application একেবারেই build করে না, কারণ cold start-এ একটি সাধারণ `CREATE INDEX` বড় মাত্রায় সেই একই lock সমস্যা, আর preview-কে production database ব্যবহার করতে দেওয়া হয় না।",
        {
          "items": [
            "প্রতিটি store-এর জন্য কী build হয়েছে তা লিখে রাখুন, এবং বর্তমান database-এর বিপরীতে একটি cold start-এর খরচ একটি read-এ নামিয়ে আনুন।",
            "একটি একক শর্তসাপেক্ষ statement-এ build দাবি করুন; transaction pooler-এর পেছনে session-scoped lock এড়িয়ে চলুন।",
            "build শেষ না হওয়া পর্যন্ত চূড়ান্ত stamp নয়, একটি building sentinel লিখুন।",
            "পরিত্যক্ত দাবির মেয়াদ শেষ হতে দিন, আর অপেক্ষমাণদের আটকে না থেকে হাল ছেড়ে দিতে দিন।",
            "ভিন্ন stamp-ওয়ালা দুটি branch কখনো একই database-এ চালাবেন না।",
          ],
        },
        "সিস্টেমটির বিবরণ আছে [RPOMS কেস স্টাডিতে](/work/rpoms)।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
