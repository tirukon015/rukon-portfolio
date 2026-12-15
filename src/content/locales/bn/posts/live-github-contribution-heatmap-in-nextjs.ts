// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Next.js-এ লাইভ GitHub contribution heatmap, ব্রাউজারে কোনো token ছাড়া",
  "seoTitle": "Next.js-এ লাইভ GitHub contribution heatmap, token ছাড়া",
  "description": "এই সাইটের হোমপেজ কীভাবে আসল GitHub contribution ডেটা দেখায়: এক ঘণ্টা cache করা সার্ভারে আনা ক্যালেন্ডার, ডকুমেন্টেড API, আর tooltip-এর জন্য একটি ছোট client island।",
  "tags": [
    "Next.js",
    "GitHub API",
    "ISR",
    "React সার্ভার কম্পোনেন্ট",
    "অ্যাক্সেসিবিলিটি",
  ],
  "sections": [
    {
      "heading": "এটিকে কী হতে হবে, আর কী হওয়া চলবে না",
      "body": [
        "হোমপেজের জন্য চাহিদা ছিল একটি নির্দিষ্ট জিনিস: আসল GitHub contribution heatmap, সেই 53 বাই 7 গ্রিড, যা হাতে রক্ষণাবেক্ষণ না করে GitHub থেকে আপডেট হবে, আর hover করলে আসল তারিখ ও সংখ্যা দেখাবে। কোনো dashboard নয়। repository-র তালিকা নয়, follower সংখ্যা নয়, language chart নয়। একটি ক্যালেন্ডার, যা অন্য কারও widget হিসেবে embed না হয়ে পেজের অংশ হয়ে থাকবে।",
        "এ থেকে দুটি শর্ত আসে। ডেটা আসতে হবে সার্ভার থেকে, যাতে কোনো token কখনো ব্রাউজারে না যায়। আর হোমপেজ প্রতি ভিজিটরের জন্য একটি করে GitHub request করবে না, কারণ একটি ব্যক্তিগত সাইটের rate-limit সমস্যার দরকার নেই।",
      ],
    },
    {
      "heading": "দুটি উৎস, একটি environment variable দিয়ে বাছাই",
      "body": [
        "ডকুমেন্টেড পথ হলো GitHub-এর GraphQL API। `contributionsCollection` ফিল্ডে একটি `contributionCalendar` থাকে, যাতে মোট সংখ্যা ও সপ্তাহের তালিকা আছে, আর প্রতিটি দিনের থাকে তারিখ, সংখ্যা, সপ্তাহের দিন, GitHub-এর নিজস্ব রং এবং `NONE` থেকে `FOURTH_QUARTILE` পর্যন্ত একটি level। এর জন্য authenticated request লাগে, তবে কোনো repository permission ছাড়া একটি fine-grained personal access token-ই যথেষ্ট। `viewer`, অর্থাৎ token-এর নিজের অ্যাকাউন্ট, query করার ফলেই প্রোফাইলে private activity দেখানোর সেটিং চালু থাকলে তা মোট সংখ্যায় গোনা হয়; ক্যালেন্ডারে তবুও শুধু তারিখ আর সংখ্যা থাকে, তাই কোনো private repository সম্পর্কে কিছুই এর সঙ্গে ফিরে আসতে পারে না।",
        {
          "caption": "login আবার পড়ে কনফিগার করা অ্যাকাউন্টের সঙ্গে মেলানো হয়, তাই ভুল অ্যাকাউন্টের token হলে অন্য কারও বছর না দেখিয়ে কিছুই দেখায় না।",
        },
        "আগের একটি সংস্করণে দ্বিতীয় একটি উৎস ছিল: প্রোফাইল ক্যালেন্ডারের জন্য GitHub নিজে যে HTML fragment render করে, যা public ও token ছাড়া পাওয়া যায় কিন্তু ডকুমেন্টেড নয়, কয়েকটি regular expression দিয়ে parse করা। token চালু হওয়ার পর সেটি সরিয়ে ফেলা হয়েছে। যে ক্যালেন্ডার লাইভ বলে দাবি করে, তার সত্যের উৎস হওয়া উচিত ঠিক একটি, আর আগাম নোটিশ ছাড়াই বদলে যেতে পারে এমন markup scrape করা সেই ভিত্তি হতে পারে না। এখন token না থাকলে বা GitHub সাড়া না দিলে প্যানেলটি অন্য কিছু না দেখিয়ে জানায় যে ডেটা পাওয়া যাচ্ছে না।",
        "প্রতিটি ব্যর্থতায় ডেটা ফাংশন `null` ফেরত দেয়: token নেই, 401 বা 403, ত্রুটিপূর্ণ উত্তর, বা আট সেকেন্ডে সাড়া না দেওয়া request। তখন সেকশনটি তার unavailable অবস্থা দেখায়, যা একটি বাক্য, কোনো spinner নয় এবং cache থেকে আসা মনে হওয়া শূন্যের গ্রিডও নয়।",
      ],
    },
    {
      "heading": "Caching, আর একটি fetch option যা চুপচাপ এটি বন্ধ করে দেয়",
      "body": [
        "Next.js 16-এ `fetch` request ডিফল্টভাবে cache হয় না। কিছু না করলে একটি server component প্রতি render-এ GitHub-এর কাছে চাইত। সমাধান একটি option:",
        {},
        "এর ফলে হোমপেজ পুরোপুরি static থেকে এক ঘণ্টার window-সহ incremental static regeneration-এ চলে যায়: traffic যতই হোক, প্রতি deployment-এ ঘণ্টায় সর্বোচ্চ একটি GitHub request। tag-টি রাখা হয়েছে যাতে ভবিষ্যতে একটি route handler চাহিদামতো এটি invalidate করতে পারে।",
        {
          "label": "যেটিতে আমি আটকে গিয়েছিলাম",
          "text": "অন্য যেকোনো outbound call-এর মতো আমি request-এ একটি `AbortSignal.timeout()` যোগ করেছিলাম। Next.js fetch reference-এ বলা আছে, signal পাঠালে request-টি data cache থেকে বাদ পড়ে। এতে ঘণ্টায় একটি request নীরবে প্রতি render-এ একটি হয়ে যেত। signal সরিয়ে দেওয়া হয়েছে। deadline এখন call-এর চারপাশে একটি `Promise.race`: GitHub আট সেকেন্ডে সাড়া না দিলে ওই render-এ সেকশনটি কিছুই দেখায় না, আর fetch নিজে শেষ হয়ে পরের render-এর জন্য cache পূরণ করে।",
        },
        "এই প্রজেক্টে Cache Components চালু নেই, তাই এটি `use cache` নয়, আগের caching মডেল। একটি component-এর জন্য পুরো অ্যাপ Cache Components-এ নেওয়া এই ফিচারের তুলনায় বড় পরিবর্তন, আর ডকুমেন্টেশনে দুটোই আছে।",
      ],
    },
    {
      "heading": "সার্ভারে গ্রিড render করা",
      "body": [
        "ক্যালেন্ডারটি একটি server component। এটি ডেটা আনে, মাসের লেবেল তৈরি করে (প্রতিটি নতুন মাসের প্রথম সপ্তাহের ওপর একটি লেবেল, আর আগেরটি থেকে দুই কলামের মধ্যে পড়লে তা বাদ), এবং একটি CSS grid render করে: প্রতি সপ্তাহে একটি কলাম, সাতটি সারি ও একটি header সারি, 3px ফাঁকসহ 11px cell। কোনো chart library নেই, client-side ডেটা fetching নেই।",
        "রং পাঁচটি level, `color-mix` দিয়ে সাইটের accent-এ ম্যাপ করা, তাই ক্যালেন্ডারটি দুই থিমেই GitHub-সবুজ embed না হয়ে পেজের অংশ মনে হয়:",
        {},
        "প্রতিটি cell-এ `data-date` এবং \"305 contributions on 22 September 2026\"-এর মতো একটি `data-label` থাকে। tooltip-এর শুধু ওই লেবেলটিই দরকার, আর সেটি সার্ভারে একবারই হিসাব করা হয়।",
      ],
    },
    {
      "heading": "hover-এর জন্য একটি client island",
      "body": [
        "tooltip-ই একমাত্র অংশ যার JavaScript দরকার। 371টি cell-এ আলাদা handler না দিয়ে একটি wrapper `pointerover` ও `pointerout` শোনে এবং event যে cell থেকে এসেছে তার লেবেল পড়ে নেয়। একটি element cell-এর ওপরে বসানো হয়; কিছু hover না করা পর্যন্ত কিছুই render হয় না। একই wrapper mount হওয়ার সময় ক্যালেন্ডারকে ডান প্রান্তে scroll করে দেয়, কারণ ফোনে গ্রিড পাশে উপচে যায় আর সাম্প্রতিক সপ্তাহগুলোই আকর্ষণীয়।",
        "এতে এই ফিচারের client bundle কয়েকশো byte-এর behaviour-এ সীমিত থাকে। build করা client chunk-এ `api.github.com`, token-এর নাম বা fragment URL grep করলে কিছুই পাওয়া যায় না, আর server-only ডেটা উৎস যুক্ত করার পর আমি সবাইকে এই যাচাইটিই চালাতে বলব।",
      ],
    },
    {
      "heading": "371টি tab stop ছাড়াই অ্যাক্সেসিবিলিটি",
      "body": [
        "প্রতিটি cell focusable করলে keyboard ব্যবহারকারীকে এক বছরের সমান tab চাপতে হতো। তার বদলে পুরো গ্রিড একটি `role=\"img\"`, যার পূর্ণ বাক্যের `aria-label`-এ থাকে মোট সংখ্যা এবং প্রথম ও শেষ তারিখ। মোট সংখ্যা, তারিখের পরিসর ও একটি legend গ্রিডের পাশে আসল টেক্সট হিসেবেও আছে। hover-এর বিস্তারিত pointer-এর সুবিধা; accessible সুবিধাটি হলো সারাংশ।",
        "এখানে reduced motion-এর জন্য বিশেষ কিছু লাগে না। hover করলে cell সামান্য বড় হয়, এর বাইরে কোনো animation নেই, আর সাইটজুড়ে reduced-motion নিয়ম আগেই transition-কে শূন্যে নামিয়ে আনে।",
      ],
    },
    {
      "heading": "আরও সময় পেলে যা বদলাতাম",
      "body": [
        {
          "items": [
            "একটি revalidation route, যা GitHub webhook থেকে tag invalidate করবে, যাতে push এক ঘণ্টার মধ্যে নয়, কয়েক মিনিটেই দেখা যায়। tag-টি থাকার কারণ এটাই।",
            "400px-এর নিচে মানিয়ে নেওয়া সপ্তাহের দিন ও মাসের লেবেল। এখন গ্রিড scroll হয়; সবচেয়ে ছোট ফোনে একটি compact অর্ধ-বছরের view ভালো হতো।",
            "private contribution-এর সংখ্যা। API এগুলো তখনই যোগ করে যখন প্রোফাইলে private contribution দেখানোর সেটিং চালু থাকে, আর সেটি কোড পরিবর্তন নয়, GitHub-এর একটি সেটিং।",
          ],
        },
        "বাস্তবায়নটি [হোমপেজে](/#activity) আছে। আপনার সাইট একই stack-এ হলে পুরো জিনিসটি একটি ডেটা ফাংশন, একটি server component এবং চল্লিশ লাইনের একটি client wrapper।",
      ],
    },
  ],
  "related": [
    {
      "label": "হোমপেজের ক্যালেন্ডার",
    },
  ],
};
