// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "postgres.js আমার JSON array-গুলোকে jsonb column-এ string হিসেবে রাখল",
  "description": "postgres.js দিয়ে JSON.stringify(x)::jsonb লিখলে মান দুবার encode হয়, ফলে jsonb column-এ array নয়, একটি string থাকে। লক্ষণ, sql.json() দিয়ে সমাধান, আর আগে থেকে রাখা row সামলানো।",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "jsonb",
    "Node.js",
    "ডিবাগিং",
  ],
  "seoTitle": "postgres.js-এ jsonb double-encoding: sql.json() ব্যবহার করুন",
  "sections": [
    {
      "heading": "বন্ধনী আর একক অঙ্কে ভরা একটি delivery sheet",
      "body": [
        "RPOMS, একটি router-refurbishment line-এর জন্য আমার তৈরি operations system, কয়েকটি list `jsonb` হিসেবে রাখে: প্রতিটি delivered box-এর serial, একটি delivery location-এর ঠিকানার লাইন, আর একটি delivery order কোন কোন delivery-কে ধারণ করে। শুরুর দিকের একটি লক্ষণ ছিল একটি delivery sheet, যেখানে serial number-এর জায়গায় একটি column-এ বন্ধনী আর একক অঙ্ক। যে code ভাবছিল সে একটি array-এর ওপর iterate করছে, সে আসলে একটি string-এর ওপর iterate করছিল, প্রতি row-এ একটি অক্ষর।",
        "পড়ার দিকটি দ্রুতই আত্মরক্ষামূলক হয়ে উঠল: text হিসেবে ফেরত আসা একটি `jsonb` মান আবার parse করা হয়। পরে আমি লেখার দিকে এমন মান তৈরি হওয়ার একটি উপায় খুঁজে পেলাম, আর আপনি যদি Node থেকে `jsonb` লেখেন তাহলে postgres.js-এর এই আচরণটি জানা দরকার।",
      ],
    },
    {
      "heading": "JSON.stringify আর ::jsonb মিলে দুবার encode করে",
      "body": [
        "Write-গুলো যুক্তিসঙ্গতই দেখাত:",
        {
          "caption": "উদাহরণস্বরূপ; RPOMS-এর write-গুলো এই আকারের ছিল।",
        },
        "postgres.js একটি `jsonb` parameter-এর জন্য JavaScript মান নিজেই serialise করে। আগে থেকেই JSON-যুক্ত একটি string দিলে, সে ওই string-কে একটি JSON string হিসেবে encode করে। এরপর PostgreSQL এমন একটি `jsonb` মান রাখে যার type `string`, যার ভেতরে array-এর text, array নয়। কোনো error হয় না। JavaScript-এ read করলে একটি string ফেরত আসে, আর যা কিছু `Array.isArray` পরীক্ষা করে বা কোনো `jsonb` operator ব্যবহার করে, সে ভুল আকার দেখে।",
        "সেপ্টেম্বর 2026-এ একটি launch-readiness audit নিয়ে কাজ করার সময় আমি এটি পাই (এটি finding F-40 হয়েছিল), `delivery_orders` ও `delivery_locations` column-এ।",
      ],
    },
    {
      "heading": "সমাধান: মানটি sql.json()-কে দিন",
      "body": [
        {
          "caption": "RPOMS delivery store থেকে, সংক্ষিপ্ত।",
        },
        "`sql.json()` driver-কে বলে যে মানটি JSON, একবারই encode করতে হবে। Array array হিসেবেই পৌঁছায়। একটি TypeScript জটিলতা আছে: postgres.js তার JSON মানগুলোর type দেয় একটি index signature দিয়ে, যা কোনো TypeScript interface কখনো পূরণ করে না, তার field যত সাধারণই হোক। প্রতিটি call site-এ cast না করে store-এ একটি ছোট helper আছে যা একবারই এটি assert করে, কারণ ব্যাখ্যা করে একটি comment-সহ।",
      ],
    },
    {
      "heading": "আগে থেকেই ভুল আকারে থাকা row-গুলো নিয়ে চলা",
      "body": [
        "Write ঠিক করলে পরিবর্তনের আগে লেখা row ঠিক হয় না, আর প্রয়োজন ছাড়া সেগুলো জায়গায় বসে নতুন করে লেখা আমি চাইনি। তাই column-এ দুই আকারই থাকে, আর code তা স্বীকার করে:",
        {
          "items": [
            "Read দুটোই সহ্য করে। একটি helper একটি array, অথবা JSON array হিসেবে parse হওয়া একটি string গ্রহণ করে, আর অন্য যেকোনো string-কে ফেলে না দিয়ে একটি একক মান হিসেবে ধরে।",
            "যেসব operator `jsonb` কাঠামো পরীক্ষা করে, যেমন `@>` ও `?`, তারা শুধু সঠিকভাবে রাখা array দেখে। যেখানে একটি query-কে দুই আকারই মেলাতে হয়, সেখানে প্রতিটি candidate row সহনশীল helper দিয়ে পড়ার পর JavaScript-এ সিদ্ধান্ত নেওয়া হয়।",
            "এমন একটি row যখন আবার লেখা হয়, তা `sql.json()`-এর মধ্য দিয়ে যায়, তাই সঠিক আকারে বেরোয়। Row-গুলো ছোঁয়া পড়ার সঙ্গে সঙ্গে রূপান্তরিত হয়।",
          ],
        },
        "একটি delivery মোছার পথেই এটি সবচেয়ে বেশি গুরুত্বপূর্ণ ছিল। একটি delivery সরালে তার id প্রতিটি delivery order থেকে বের করা হয় যেটি সেটিকে তালিকাভুক্ত করে, আর সেই list ছিল ঠিক double-encoded column-গুলোর একটি, তাই একটি `jsonb` containment query পুরোনো row-গুলো মিস করত।",
        {
          "label": "নিজের database কীভাবে যাচাই করবেন",
          "text": "`SELECT jsonb_typeof(col), count(*) FROM t GROUP BY 1;` দেখায় যে column-এ আপনি array আশা করছেন তাতে কোনো string আছে কি না।",
        },
        "[timestamptz microsecond bug](/blog/postgres-js-timestamptz-microseconds-lost-in-binding)-এর মতো, এটিও এমন একটি ক্ষেত্র যেখানে driver তাকে যা দেওয়া হয়েছে তা নিয়ে যুক্তিসঙ্গত কাজই করে, আর bug-টি থাকে তাকে যা দেওয়া হয়েছে তাতে। সিস্টেমটির বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
