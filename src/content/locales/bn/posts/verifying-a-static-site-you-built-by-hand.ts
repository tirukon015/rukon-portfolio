// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "হাতে তৈরি একটি static সাইট যাচাই করা",
  "description": "হাতে লেখা HTML-এর কোনো type checker বা test runner নেই। একটি production build-এ আমি তাই নিশ্চয়তাগুলো লিখে দিয়েছি, একটি post-build script হিসেবে যা build fail করায়।",
  "tags": [
    "HTML",
    "Build Tooling",
    "গুণমান",
    "অ্যাক্সেসিবিলিটি",
    "SEO",
  ],
  "sections": [
    {
      "heading": "যে ফাঁকের কথা কেউ বলে না",
      "body": [
        "একটি একক পেজের জন্য static HTML, CSS ও vanilla JavaScript বেছে নেওয়া সাধারণত সঠিক সিদ্ধান্ত। এটি দ্রুত, আক্রমণ করার মতো কোনো dependency surface এর নেই, এবং পাঁচ বছর পরেও এটি build হবে।",
        "যা ছেড়ে দিতে হয় তা সাধারণত জোরে বলা হয় না: প্রতিটি নিরাপত্তা জাল। কোনো reference ভুল হলে বলে দেওয়ার মতো type checker নেই। ভাঙা prop ধরার মতো component টেস্ট নেই। আপনি যেটিতে লিংক দিয়েছেন তার অস্তিত্ব নেই, তা খেয়াল করার মতো কোনো framework নেই। একটি href-এ টাইপো কেবল একটি string যা ঘটনাক্রমে ভুল, আর toolchain-এর কোনো কিছুরই এ নিয়ে কোনো মতামত নেই।",
        "এক হাজার লাইনের markup ও কয়েক ডজন internal anchor-সহ একটি পেজে এটি তাত্ত্বিক ঝুঁকি নয়। তাই e-waste platform-এর হোমপেজে নিশ্চয়তাগুলো হাতে লেখা হয়েছিল, একটি script হিসেবে যা প্রতিটি build-এর অংশ হিসেবে চলে এবং build fail করায়। build-টির বর্ণনা আছে [একটি Design-Tool Prototype-কে Production Website হিসেবে নতুন করে তৈরি](/blog/rebuilding-a-design-prototype-as-a-production-website) লেখায়।",
      ],
    },
    {
      "heading": "এটি যা ship করতে অস্বীকার করে",
      "body": [
        "এমন একটি উল্লেখিত asset যা build output-এ নেই। static build-এ সবচেয়ে সাধারণ ব্যর্থতা হলো এমন একটি path যা source tree-তে সঠিক ছিল আর bundling-এর পর ভুল, এবং এটি error নয়, একটি ভাঙা ছবি তৈরি করে।",
        "একটি in-page লিংক বা একটি aria-controls attribute যা এমন id-র দিকে নির্দেশ করে যার অস্তিত্ব নেই। এ দুটি একই শ্রেণির bug এবং দুটোই নীরব: লিংকটি কিছুই করে না, বা control এমন একটি element-এর সঙ্গে সম্পর্ক ঘোষণা করে যা সেখানে নেই।",
        "একটি প্রয়োজনীয় head ট্যাগ যা অনুপস্থিত। Canonical, description, Open Graph, viewport। যোগ করা সহজ, একটি সম্পাদনায় হারিয়ে ফেলাও সহজ, এবং পরে কিছু ভুল না হওয়া পর্যন্ত অদৃশ্য।",
        "JSON-LD যা parse হয় না। structured data হলো পেজের একমাত্র অংশ যার একমাত্র পাঠক একটি মেশিন, যার মানে একজন মানুষ কখনো খেয়াল করবেন না যে এটি ভাঙা। build-এর সময় এটি parse করতে কোনো খরচ নেই এবং এটি ফাঁকটি পুরোপুরি বন্ধ করে।",
        "alt attribute বা নিজস্ব width ও height ছাড়া একটি ছবি। প্রথমটি accessibility-র ব্যর্থতা, দ্বিতীয়টি layout shift, এবং দুটোই এমন জিনিস যা তাড়াহুড়োর সম্পাদনায় বাদ পড়ে।",
        "ঠিক একটির বেশি বা কম h1।",
      ],
    },
    {
      "heading": "যে চেকটি সবচেয়ে গুরুত্বপূর্ণ ছিল",
      "body": [
        "শুধু একটি রাখতে পারলে আমি শেষ নিয়মটিই রাখতাম: কোনো prototype-এর অবশেষ output-এ টিকে থাকলে build fail করে। একটি অমীমাংসিত template binding, design tool-এর তৈরি একটি class নাম, একটি কাঁচা internal identifier।",
        "এটি বিশেষভাবে গুরুত্বপূর্ণ কারণ পেজটি একটি design-tool export থেকে নতুন করে তৈরি হয়েছিল। এ ধরনের উৎসের অবশেষ error-এর মতো দেখায় না। এগুলো কনটেন্টের মতো দেখায়। একটি বিচ্ছিন্ন binding একটি বাক্যের মাঝখানে আক্ষরিক বন্ধনী হিসেবে render হয়, আর যদি তা এমন section-এ পড়ে যেখানে review-এর সময় কেউ স্ক্রল করে যায় না, তাহলে তা ship হয় এবং ship হয়েই থাকে।",
        "সাধারণ নিয়মটির নাম দেওয়া দরকার: স্বয়ংক্রিয় করার মতো চেক হলো সেগুলো, যা অদৃশ্যভাবে ব্যর্থ হয়। একটি ভাঙা layout যিনি প্রথম তাকান তিনি পাঁচ মিনিটেই খুঁজে পান। একটি অনুপস্থিত canonical ট্যাগ, parse না হওয়া একটি schema ব্লক, আঠারো নম্বর section-এ ফাঁস হওয়া একটি template binding: এগুলো production-এ অনির্দিষ্টকাল থেকে যেতে পারে, কারণ পেজের কোনো কিছুই এগুলো জানান দেয় না।",
      ],
    },
    {
      "heading": "কেন এটি CI-তে নয়, build-এ চলে",
      "body": [
        "চেকটি আলাদা pipeline ধাপে না থেকে build command-এর সঙ্গেই যুক্ত। এটি ইচ্ছাকৃত। যে যাচাই চালাতে ভুলে যাওয়া সম্ভব, সেটি একসময় চালাতে ভুলে যাবেনই, আর যে মুহূর্তে এটি সবচেয়ে বেশি দরকার, সেটিই আপনার তাড়াহুড়োর মুহূর্ত।",
        "build-এর সঙ্গে যুক্ত করার মানে, হোস্টিং platform-এ কোনো কনফিগারেশন ছাড়াই এটি local preview ও deployment দুটোকেই সমানভাবে রক্ষা করে। একটিই command, এটি হয় একটি deploy-যোগ্য directory তৈরি করে, নয়তো একটি কারণসহ fail করে, এবং মাঝামাঝি কোনো অবস্থা নেই।",
      ],
    },
    {
      "heading": "একে ছোট পরিসরে আনা",
      "body": [
        "এটি হয়তো দুই-এক শো লাইনের Node। এটি কোনো framework নয় এবং হতেও চায় না। এটি built HTML parse করে, হাতেগোনা কয়েকটি assertion পার হয়, এবং যে element ব্যর্থ হয়েছে তার নামসহ একটি বার্তা দিয়ে non-zero exit করে।",
        "আপনি যদি হাতে তৈরি একটি পেজ ship করেন, তিনটি চেক দিয়ে শুরু করুন: প্রতিটি internal anchor resolve হয়, প্রতিটি ছবিতে alt text আছে, এবং প্রতিটি JSON-LD ব্লক parse হয়। এই তিনটি আসলে যা ভুল হয় তার বেশিরভাগ কভার করে, আর এগুলোতে লাগে এক বিকেল।",
        "মূল কথা নির্দিষ্ট তালিকাটি নয়। মূল কথা হলো, type system ছাড়া একটি প্রজেক্টেও আপনার গুরুত্বপূর্ণ invariant-গুলো থাকে। শুধু সেগুলো লেখা থাকে না, আর লেখা না থাকা invariant-গুলোই ভাঙে।",
      ],
    },
  ],
  "related": [
    {
      "label": "National E-Waste Circularity Platform কেস স্টাডি",
    },
  ],
};
