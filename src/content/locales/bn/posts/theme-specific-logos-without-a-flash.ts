// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "ঝলক ছাড়া থিম-নির্দিষ্ট লোগো: useTheme() নয়, CSS বেছে নিক",
  "description": "অস্বচ্ছ সাদা background-সহ একটি লোগো ডার্ক থিমে সাদা ব্লক হয়ে যাচ্ছিল। useTheme() নয়, data-theme-এর ওপর CSS-এ বদলে দেওয়ায় প্রথম frame-এই তা ঠিক হয়েছে।",
  "tags": [
    "Next.js",
    "ডার্ক মোড",
    "next-themes",
    "CSS",
    "অ্যাক্সেসিবিলিটি",
    "Server Components",
  ],
  "seoTitle": "Hydration ঝলক ছাড়া ডার্ক মোডে লোগো বদলানো",
  "sections": [
    {
      "heading": "সমস্যা: যে লোগো শুধু একটি থিমে কাজ করে",
      "body": [
        "এই সাইটে একটি ডার্ক ও একটি লাইট থিম আছে। প্রজেক্টের wordmark কার্ড ও প্রজেক্ট পেজে দেখানো হয়, এবং সরবরাহ করা কিছু লোগো ফাইলের background স্বচ্ছ না হয়ে অস্বচ্ছ। RPOMS-এর চিহ্নটি সাদার ওপর গাঢ় artwork। লাইট থিমে এটি ঠিকঠাক দেখাত। ডার্ক থিমে এটি একটি সাদা আয়তক্ষেত্র হিসেবে render হতো। ফাইলের ভেতরের কিছুই এটি ঠিক করতে পারত না, কারণ background ছবিরই অংশ।",
        "উত্তর হলো প্রতি থিমে একটি দ্বিতীয় ফাইল। মজার অংশ হলো পেজ যাতে প্রথমে ভুলটি না দেখায়, সেভাবে এগুলোর মধ্যে বেছে নেওয়া। এই নোট তাঁদের জন্য, যাঁদের `next-themes` ব্যবহার করা একটি Next.js অ্যাপে থিম-নির্দিষ্ট ছবি আছে।",
      ],
    },
    {
      "heading": "এখানে useTheme() কেন ভুল হাতিয়ার",
      "body": [
        "সহজ পদ্ধতি হলো একটি client component, যা `useTheme()` পড়ে একটি বা অন্য `<Image>` render করে। এর দুটি খরচ আছে। server-এ থিম জানা থাকে না, তাই প্রথম render-কে অনুমান করতে হয়, এবং সঠিক ছবি দেখা দেয় শুধু ব্রাউজারে provider mount হওয়ার পর: যাঁর থিম অনুমানের থেকে ভিন্ন, তাঁর জন্য একটি দৃশ্যমান ঝলক। আর লোগো ধারণ করা কার্ডটিকে শুধু এই বাছাইয়ের জন্য একটি client component হতে হয়।",
        "কিন্তু প্রথম paint-এর আগেই থিম জানা থাকে। `next-themes` `attribute=\"data-theme\"` দিয়ে কনফিগার করা, তাই এটি পেজ render হওয়ার আগেই একটি ছোট inline script থেকে root element-এ `data-theme` সেট করে। CSS ওই attribute-এর ওপর যা কিছু select করতে পারে, তা প্রথম frame-এই সঠিক থাকে। (layout-স্তরের default-এর একই সমস্যা metadata-তেও দেখা দেয়; দেখুন [Next.js Open Graph Metadata প্রতিস্থাপন করে, merge করে না](/blog/nextjs-opengraph-metadata-replaces-not-merges)।)",
      ],
    },
    {
      "heading": "সমাধান: দুটোই render করুন, CSS একটি লুকিয়ে রাখুক",
      "body": [
        "প্রতিটি প্রজেক্টের image entry-তে `src`-এর পাশে একটি ঐচ্ছিক `srcDark` থাকতে পারে। RPOMS ও Print Engine-এর চিহ্ন এটি ব্যবহার করে। এটি থাকলে `ProjectMark` দুটো ছবিই এমন class দিয়ে render করে যা বলে কোনটি কোন থিমের:",
        {
          "caption": "src/components/ui/project-mark.tsx থেকে সরলীকৃত।",
        },
        "CSS ডার্ককে ভিত্তি থিম হিসেবে ধরে, তাই default-ভাবে ডার্ক variant দেখায় এবং লাইট variant বেছে নিতে হয়:",
        {
          "caption": "src/app/globals.css থেকে।",
        },
        "component-টি server component-ই থাকে, সঠিক চিহ্নটি প্রথম frame-এই আঁকা হয়, এবং কোনো hydration mismatch হয় না, কারণ server দুই থিমের জন্যই হুবহু একই markup render করে। `srcDark` ছাড়া একটি প্রজেক্ট আগের মতোই একটি ছবি render করে।",
      ],
    },
    {
      "heading": "অ্যাক্সেসিবিলিটি: একটি লোগোই ঘোষিত হয়, দুটি নয়",
      "body": [
        "দুটো ছবিতেই একই alt text আছে, যা দুটোই উন্মুক্ত থাকলে দুবার পড়া হতো। কিন্তু তা নয়: `display: none` একটি element-কে layout-এর পাশাপাশি accessibility tree থেকেও সরিয়ে দেয়, তাই যেকোনো থিমে screen reader ঠিক একটি wordmark ঘোষণা করে। opacity বা স্ক্রিনের বাইরে সরিয়ে না লুকিয়ে `display: none` দিয়ে লুকানোর কারণ এটিই, কারণ ওই পদ্ধতিগুলোতে লুকানো কপিটিও ঘোষিত হতো।",
      ],
    },
    {
      "heading": "বিনিময়, এবং কখন এটি ব্যবহার করবেন",
      "body": [
        "খরচ হলো দুটো ফাইলই HTML-এ থাকে এবং যেকোনোটি ডাউনলোড হতে পারে। ছোট wordmark-এর জন্য এটি নগণ্য। থিম অনুযায়ী ভিন্ন বড় ছবির জন্য আমি বরং `prefers-color-scheme` media query-সহ একটি `<picture>` element ব্যবহার করতাম, এটা মেনে নিয়ে যে এটি সাইটের ভেতরে ব্যবহারকারীর বাছাই নয়, সিস্টেমের setting অনুসরণ করে।",
        "লোগো ও আইকনের জন্য pattern-টি সস্তা ও মজবুত: তথ্য যদি paint-এর আগেই root element-এ থাকে, তাহলে hydration-এর পরে JavaScript-এ না পড়ে CSS-এ তার ওপর select করুন। এই দুটি চিহ্নের পেছনের সিস্টেম হলো [RPOMS](/work/rpoms) ও [RPOMS Print Engine](/work/rpoms-print-engine)।",
      ],
    },
  ],
};
