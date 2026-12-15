// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "প্রোডাকশন অ্যাপ্লিকেশনের মতো করে পোর্টফোলিও টেস্ট করা",
  "description": "প্রতিটি push-এ চালু production build-এর ওপর দুটি চেক চলে: route, লিংক, metadata, feed ও গোপন শব্দের HTTP crawl, আর ক্লিক, মোবাইল মেনু, দশটি স্ক্রিন প্রস্থ ও accessibility-র ব্রাউজার পরীক্ষা।",
  "tags": [
    "টেস্টিং",
    "Next.js",
    "Playwright",
    "অ্যাক্সেসিবিলিটি",
    "CI",
  ],
  "sections": [
    {
      "heading": "পোর্টফোলিও টেস্ট করার দরকারই বা কেন?",
      "body": [
        "পোর্টফোলিও পড়েন তাঁরা, যাঁরা ঠিক করছেন আপনাকে নিয়োগ দেবেন বা আপনার সঙ্গে কাজ করবেন কি না। ক্লিক করলে কিছুই হয় না এমন একটি প্রজেক্ট কার্ড, ফোনে পাশের দিকে স্ক্রল হওয়া একটি পেজ, বা কোনো script-এ থেকে যাওয়া একটি গোপন নাম সেখানে প্রায় অন্য যেকোনো জায়গার চেয়ে বেশি ক্ষতি করে। Typecheck, lint আর সফল build বলে কোড compile হয়; একজন ভিজিটর কী পান, সে সম্পর্কে এগুলো কিছুই বলে না।",
      ],
    },
    {
      "heading": "HTTP চেক কী কী দেখে?",
      "body": [
        "`npm run check:site` একটি চালু production build-এর sitemap থেকে শুরু করে, এবং ভিজিটর বা crawler যেসব সমস্যায় পড়বেন তার যেকোনোটিতে fail করে:",
        {
          "items": [
            "sitemap-এর প্রতিটি URL 200 দেয়, কোনো ডুপ্লিকেট নেই, কোনো private route নেই",
            "প্রতিটি পেজের প্রতিটি internal লিংক ও ছবি resolve হয়, redirect loop ও chain রিপোর্ট করা হয়",
            "প্রতিটি পেজে একটি অনন্য title, একটি description, নিজের সঙ্গে মেলে এমন canonical URL, Open Graph ও Twitter ট্যাগ, এবং ঠিক একটি h1 আছে",
            "প্রতিটি JSON-LD ব্লক parse হয়, RSS feed সঠিকভাবে গঠিত এবং এর প্রতিটি item sitemap-এর কোনো পেজে লিংক করে",
            "robots.txt sitemap-এর নাম উল্লেখ করে এবং private route বাদ রাখে; অজানা URL 404 দেয়",
            "কোনো সুরক্ষিত শব্দ কোনো পেজ, feed, sitemap, redirect target বা ব্রাউজারের JavaScript chunk-এ নেই",
          ],
        },
        "সুরক্ষিত শব্দগুলো run time-এ সাইটের নিজস্ব গোপনীয়তা registry থেকে পড়া হয়, তাই চেকটি public repository-তে এগুলোর নতুন কোনো কপি যোগ করে না।",
      ],
    },
    {
      "heading": "ব্রাউজার চেক কী কী দেখে?",
      "body": [
        "`npm run check:browser` `playwright-core`-এর মাধ্যমে ইনস্টল করা Chrome বা Edge চালায়, তাই CI কোনো ব্রাউজার ডাউনলোড করে না। এটি ডেস্কটপ ও ফোনের আকারে পেজ লোড করে এবং console error, uncaught exception, hydration warning, ব্যর্থ request, ভাঙা ছবি ও horizontal overflow রেকর্ড করে। এটি 320 থেকে 1920 পিক্সেল পর্যন্ত দশটি প্রস্থের viewport matrix চালায়, হোমপেজ ও কাজের পেজের প্রতিটি প্রজেক্ট লিংকে ক্লিক করে যে পেজে পৌঁছায় তা যাচাই করে, মোবাইল মেনু (navigation, Escape, বাইরে ট্যাপ, ব্রাউজারের back ও forward), কাজের ফিল্টার ও refresh পরীক্ষা করে, WCAG 2 A ও AA-র জন্য axe-core চালায়, এবং layout shift ও JavaScript-এর ওজন মাপে।",
      ],
    },
    {
      "heading": "প্রথম রানে কী পাওয়া গেল?",
      "body": [
        {
          "head": [
            "সমস্যা",
            "কারণ",
            "সমাধান",
          ],
          "rows": [
            [
              "/work প্রতি request-এ 2.3 থেকে 3.2 সেকেন্ড নিত",
              "নিবন্ধের সংখ্যা গুনতে প্রতিটি প্রজেক্টের জন্য প্রতিটি নিবন্ধের ওপর একটি text projection আবার চালানো হতো",
              "দিনে একবার, cache করা ([বিস্তারিত](/blog/a-listing-page-from-2-5-seconds-to-20-ms-without-a-cache-layer))",
            ],
            [
              "লম্বা section অদৃশ্য থেকে যেতে পারত",
              "scroll reveal একটি element-এর 15 % দৃশ্যমান হওয়ার অপেক্ষা করত, যা প্রায় ছয় স্ক্রিনের চেয়ে লম্বা কোনো section কখনো পৌঁছায় না",
              "প্রথম দৃশ্যমান পিক্সেলেই reveal; JavaScript ছাড়াও কনটেন্ট দেখা যায়",
            ],
            [
              "ব্রাউজারের back-এর পরও মোবাইল মেনু খোলা থাকত",
              "এটি শুধু একটি লিংকের click handler থেকে বন্ধ হতো",
              "যেকোনো route পরিবর্তনে ও বাইরে ট্যাপে বন্ধ হয়, এবং Escape-এ focus ফিরিয়ে দেয়",
            ],
            [
              "ছোট লেখায় কম contrast",
              "দুটি colour token 4.5:1-এর সামান্য নিচে ছিল, রঙিন প্যানেলে আরও খারাপ",
              "দুই থিমেই token কমপক্ষে 4.5:1-এ ঠিক করা হয়েছে",
            ],
            [
              "sitemap-এর একটি URL redirect হতো",
              "একটি alias redirect ভুল দিকে নির্দেশ করত",
              "redirect এখন কেবল public URL-এ নিয়ে যায়",
            ],
            [
              "ফোনে লম্বা inline code উপচে পড়ত",
              "লেখার ভেতরে ভাঙা যায় না এমন token",
              "inline code-কে যেকোনো জায়গায় wrap হতে দেওয়া",
            ],
          ],
          "caption": "প্রথম রানগুলোর ফলাফল, প্রতিটি তার মূল কারণে ঠিক করা।",
        },
      ],
    },
    {
      "heading": "চেকগুলো কোথায় ভুল করেছিল?",
      "body": [
        "প্রথম দিকের বেশ কয়েকটি ব্যর্থতা ছিল টেস্টের, সাইটের নয়, এবং প্রতিটি টেস্টকে ঢিলা না করে টেস্টের ভেতরেই ঠিক করা হয়েছে। কমা দিয়ে আলাদা করা একটি selector-এর শেষে attribute filter জুড়লে তা শুধু শেষ অংশটিকে filter করত, তাই প্রতিটি ক্লিক প্রথম প্রজেক্টটিই বেছে নিত। একটি ছোট acronym-এর case-insensitive match \"afterthought\" শব্দের ভেতরে ধরা পড়ত। একটি fade-in চলাকালীন contrast মাপা হচ্ছিল, তাই axe এখন reduced motion-এ চলে। back-forward cache থেকে পেজ ফিরিয়ে আনার সময় ব্রাউজার URL আপডেট হওয়ার আগেই back action resolve করে, তাই টেস্ট এখন URL-এর জন্য অপেক্ষা করে।",
      ],
    },
    {
      "heading": "চেকগুলো কোথায় চলে?",
      "body": [
        "প্রতিটি push ও pull request-এ CI-তে, typecheck, lint, গোপনীয়তা suite ও build-এর পরে, runner-এ চালু করা built সাইটের ওপর। merge-এর পরে এগুলো live domain-এর ওপর আবার চলে। সাইটটি যে সিস্টেমগুলোর বর্ণনা দেয় সেগুলোর পাশাপাশি এটিও [কাজের পেজে](/work) তালিকাভুক্ত।",
      ],
    },
  ],
  "related": [
    {
      "label": "সব প্রজেক্ট",
    },
  ],
};
