// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একটি client import প্রতিটি প্রজেক্ট ব্রাউজারে পাঠিয়ে দিয়েছিল",
  "seoTitle": "একটি client import কীভাবে পুরো ডেটাসেট ব্রাউজারে পাঠাল",
  "description": "এই সাইটের একটি client component একটি content module থেকে একটি ছোট মান import করেছিল, আর bundler পুরো module, প্রতিটি প্রজেক্টসহ, প্রত্যেক ভিজিটরের কাছে পাঠিয়ে দিয়েছিল। কীভাবে ধরা পড়ল, render-এর সময় লুকানো কেন কাজে আসেনি, আর যে server-only সীমানা এখন একে build error বানায়।",
  "tags": [
    "Next.js",
    "React সার্ভার কম্পোনেন্ট",
    "নিরাপত্তা",
    "Bundling",
    "TypeScript",
  ],
  "sections": [
    {
      "heading": "কী ভুল হয়েছিল?",
      "body": [
        "এই পোর্টফোলিওর `/work` পেজে একটি category filter আছে। filter-টি একটি client component, কারণ এটি state ধরে রাখে। এর দরকার ছিল category-র তালিকা, আর category-গুলো ছিল `content/projects.ts`-এ, প্রতিটি প্রজেক্টের পূর্ণ ডেটার পাশে। তাই filter সেই module থেকে একটি মান import করেছিল: `import { projectCategories } from \"@/content/projects\"`।",
        "সেই একটি মান পুরো module-কে সঙ্গে নিয়ে এল। module-টি import-এর সময়েই পাবলিক প্রজেক্ট তালিকা তৈরি করে, তাই bundler বাকিটা অব্যবহৃত বলে বাদ দিতে পারেনি। `/work`-এর browser chunk-এ ছিল প্রতিটি প্রজেক্ট পূর্ণাঙ্গভাবে: বিস্তারিত কেস স্টাডির লেখা, যে মূল নামগুলো সাইট অন্যথায় পাবলিক বর্ণনা দিয়ে প্রতিস্থাপন করে, আর একটি প্রজেক্ট যা ইচ্ছাকৃতভাবে সাইট থেকে লুকানো।",
      ],
    },
    {
      "heading": "বিদ্যমান সুরক্ষাগুলো কেন এটি ধরতে পারেনি?",
      "body": [
        "সাইটে আগে থেকেই একটি গোপনীয়তার স্তর ছিল: একটি projection ধাপ যা render-এর আগে প্রতিটি প্রজেক্টকে তার পাবলিক রূপে নতুন করে লেখে, আর একটি test suite যা render হওয়া output যাচাই করে। দুটিই নকশা অনুযায়ী কাজ করেছে। render হওয়া পেজগুলো পরিষ্কার ছিল।",
        "ফাঁসটি rendering-এ ছিল না। ছিল ব্রাউজারে পাঠানো JavaScript-এ, যা কেউ খুঁজে না দেখলে পড়ে না। render-এর সময় sanitise করা একটি উপস্থাপনার নিয়ম, নিরাপত্তার সীমানা নয়: ব্রাউজার যা download করে তা-ই পাবলিক, কোনো পেজ সেটি দেখাক বা না দেখাক।",
      ],
    },
    {
      "heading": "কীভাবে ধরা পড়ল?",
      "body": [
        "লাইভ সাইটটি একজন ভিজিটরের ব্রাউজার যেভাবে দেখে সেভাবে crawl করে, source পড়ে নয়। অডিট sitemap-এর প্রতিটি পেজ আর সেই পেজগুলোর উল্লেখ করা প্রতিটি JavaScript chunk download করেছে, তারপর সাইটের গোপন রাখার কথা এমন শব্দগুলো সবকিছুতে খুঁজেছে। পেজগুলো পরিষ্কার ছিল; একটি chunk ছিল না। chunk-টির উল্লেখ ছিল কেবল `/work` থেকে, আর এর বিষয়বস্তু সরাসরি প্রজেক্ট module-এর দিকে নির্দেশ করছিল।",
      ],
    },
    {
      "heading": "সমাধান কী ছিল?",
      "body": [
        "দুটি পরিবর্তন: একটি কারণটি দূর করে, অন্যটি নীরবে এর পুনরাবৃত্তি অসম্ভব করে।",
        {
          "items": [
            "category-গুলোকে তাদের নিজস্ব ছোট module `content/project-categories.ts`-এ সরানো, যাতে কোনো প্রজেক্ট ডেটা নেই। client filter সেখান থেকে import করে।",
            "পূর্ণ প্রজেক্ট বা নিবন্ধের ডেটা ধারণকারী প্রতিটি module-কে শুরুতে `import \"server-only\"` দিয়ে server-only চিহ্নিত করা। এদের কোনোটি থেকে মান import করা client component এখন ডেটা পাঠানোর বদলে build ব্যর্থ করে।",
          ],
        },
        {
          "caption": "সমাধানের পর প্রতিটি data module-এর প্রথম লাইন।",
        },
        "client component-এ type-only import এখনো ঠিক আছে, কারণ bundling-এর আগেই `import type` মুছে যায়। filter তার type রাখে, ডেটা হারায়।",
      ],
    },
    {
      "heading": "সমাধানের পর কী বদলাল?",
      "body": [
        "পরে filter আর প্রজেক্ট object পাওয়াই বন্ধ করে দিল। `/work`-এর card-গুলো এখন server-এ render হয়, আর filter পায় কেবল প্রতিটি card-এর slug, এর category আর তৈরি markup। deployment-এর পর production build-এর browser chunk-গুলো স্ক্যান করে কোনোটিতেই কোনো প্রজেক্ট ডেটা বা গোপন শব্দ পাওয়া যায়নি।",
        "যে script-গুলো Next.js-এর বাইরে এই module-গুলো import করে, যেমন গোপনীয়তার test suite, সেগুলোর এখন `react-server` export condition দরকার (`tsx --conditions=react-server …`), কারণ অন্য যেকোনো জায়গায় `server-only` throw করে। এটা guard-এর কাজ করা, এর কোনো সমস্যা নয়।",
      ],
    },
    {
      "heading": "সাধারণ শিক্ষাটি কী?",
      "body": [
        "App Router-এ \"default-ভাবে server component\" আপনাকে রক্ষা করে কেবল ততক্ষণ, যতক্ষণ না প্রথম `\"use client\"` ফাইলটি কোনো মান import করে। সেই মুহূর্ত থেকে module-টি এবং এর import করা সবকিছু ব্রাউজারে যাওয়ার প্রার্থী। কোনো module-এ যদি এমন ডেটা থাকে যা কখনো ভিজিটরের কাছে পৌঁছানো উচিত নয়, তবে কোডে `server-only` দিয়ে তা বলে দিন, আর কেবল render হওয়া HTML নয়, পাঠানো JavaScript-ও যাচাই করুন।",
        "এই পরিবর্তনের জন্য সাইটের নিজস্ব অডিটের সারসংক্ষেপ আছে [কাজ পেজ](/work)-এ; প্রতিটি push-এ এখন যে চেকগুলো চলে, সেগুলো বর্ণনা করেছি [একটি পোর্টফোলিওকে production অ্যাপ্লিকেশনের মতো পরীক্ষা করা](/blog/testing-a-portfolio-like-a-production-application) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "সব প্রজেক্ট",
    },
  ],
};
