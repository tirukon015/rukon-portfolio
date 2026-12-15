// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Development-এর আগে Figma-য় একটি website ডিজাইন করা",
  "description": "browser-এ ডিজাইন না করে আগে Figma-য় ডিজাইনের কাজ করলে কেন build-এর ধরন বদলে যায়।",
  "tags": [
    "Figma",
    "UI/UX",
    "ডিজাইন",
  ],
  "sections": [
    {
      "heading": "Development-এর আগে Figma-য় website ডিজাইন করা মানে কী?",
      "body": [
        "development-এর আগে Figma-য় একটি website ডিজাইন করা মানে layout, typography, component ও user flow সবই কোনো code লেখার আগে ঠিক করা এবং review করার মতো অবস্থায় থাকা। এই লেখা সেভাবে কাজ করার সিদ্ধান্ত নিয়ে, এবং তা কী কী নিষ্পত্তি করে তা নিয়ে। build-টি নিজে আছে [Figma ডিজাইন থেকে production website](/blog/from-figma-design-to-production-website) লেখায়।",
      ],
    },
    {
      "heading": "Code লেখার আগে কেন Figma-য় website ডিজাইন করবেন?",
      "body": [
        "সরাসরি code-এ ডিজাইন করলে প্রথম দিকের সিদ্ধান্তগুলো কেবল ইতিমধ্যে তৈরি হয়ে গেছে বলেই আটকে যায়। আগে Figma-য় কাজ করলে সবকিছু বদলানো সহজ থাকে, layout ও typography, spacing, পুরো flow, এগুলোর কোনোটিতে হাত দেওয়া ব্যয়বহুল হওয়ার আগেই।",
      ],
    },
    {
      "heading": "একটি production homepage-এ এটি কীভাবে কাজ করেছে",
      "body": [
        "e-waste platform-এ build শুরুর আগে ডিজাইনটি একটি একক file হিসেবে তৈরি ও অনুমোদিত হয়েছিল, এবং আমার কাজ শুরু হয়েছিল সেই অনুমোদিত file দিয়ে। page-এর কাঠামো, দৃশ্যগত দিক, এবং device বেছে নেওয়া থেকে payout পর্যন্ত user flow আগেই নিষ্পত্তি হওয়ায় একটি বিশ্বস্ত build সম্ভব হয়েছিল।",
        "অনুমোদিত file-টি সরাসরি তার বিপরীতে build করার মতো যথেষ্ট সুনির্দিষ্ট ছিল, এবং build তার প্রতিশ্রুতিগুলো পরিমাপযোগ্য রেখেছিল: চালু হওয়া page-টি client-এর অনুমোদিত কিছু না বদলেই JavaScript প্রায় 250 kB থেকে 3.7 kB-এ এবং image 12.0 MB থেকে 2.7 MB-এ নামিয়েছিল।",
        "সেই ভিত্তি থেকেই তারপর production build তৈরি হয়েছিল। client একটি design file-কে চূড়ান্ত হিসেবে অনুমোদন করেছিলেন, এবং site-টি তা থেকে static HTML, CSS ও vanilla JavaScript হিসেবে তৈরি হয়েছিল। অনুমোদিত ডিজাইনের প্রতিটি element ধরে ধরে কাজ করতে গিয়ে চারটি ত্রুটি বেরিয়ে আসে, যা prototype অলক্ষ্যে বয়ে বেড়াচ্ছিল, যার মধ্যে ছিল একটি wrapper element যা আগেভাগে বন্ধ হয়ে প্রায়-কালো background-এ একটি heading কালো রেখে দিয়েছিল। design-first এগুলো ঠেকায়নি; তবে এর মানে ছিল প্রতিটিই এমন একটি reference-এর বিপরীতে ধরা পড়েছিল, যাতে সবাই আগেই একমত ছিলেন, তর্কের বিষয় হয়নি।",
      ],
    },
    {
      "heading": "Build শুরুর আগে কী নিষ্পত্তি হওয়া উচিত?",
      "body": [
        "build শুরুর আগে পাঁচটি বিষয় নিষ্পত্তি হওয়া উচিত: page-এর কাঠামো, দৃশ্যগত দিক, user flow, responsive আচরণ এবং component-এর সেট।",
        {
          "items": [
            "Page-এর কাঠামো: কোন section-গুলো থাকবে এবং কোন ক্রমে।",
            "দৃশ্যগত দিক: type, spacing ও রং একটি system হিসেবে, প্রতি screen-এ আলাদা নয়।",
            "User flow। e-waste platform-এ সেটি ছিল device বেছে নেওয়া থেকে payout পর্যন্ত পথ।",
            "desktop ও mobile-এর মধ্যে layout কীভাবে বদলায়, যা আছে [Development-এর আগে desktop ও mobile-এর জন্য ডিজাইন](/blog/designing-for-desktop-and-mobile-before-development) লেখায়।",
            "কোন পুনরাবৃত্ত element-গুলো একটি component, যা আছে [Figma component-কে পুনর্ব্যবহারযোগ্য code-এ রূপান্তর](/blog/translating-figma-components-into-reusable-code) লেখায়।",
          ],
        },
        "এখানে যা খোলা থাকে, তা পরে যিনি build করছেন তিনিই ঠিক করেন, সাধারণত বেশি সময়ের চাপে এবং কম প্রেক্ষাপট নিয়ে।",
      ],
    },
    {
      "heading": "একটি অনুমোদিত ডিজাইন brief-এ কী বদলায়?",
      "body": [
        "e-waste platform-এ client-এর সিদ্ধান্ত ছিল যে একটি design file চূড়ান্ত এবং আগের সব revision বাতিল। এতে brief অস্বাভাবিকভাবে সুনির্দিষ্ট হয়েছিল: এর মতো কিছু build করা নয়, বরং ঠিক এটিই, সঠিকভাবে, ship করা।",
        "একটি স্থির ডিজাইন সত্যিকারের একটি সীমাবদ্ধতা। section যোগ করা গেলে content, search ও accessibility-র লম্বা তালিকার প্রয়োজন মেটানো সহজ। এমন একটি ডিজাইনের ভেতরে সেগুলো মেটানো, যা কেউ বদলাতে পারবেন না, একটি ভিন্ন সমস্যা, এবং এটি তৈরি হয় কেবল ডিজাইনটি আগে সম্মত হয়েছিল বলেই।",
      ],
    },
    {
      "heading": "একটি design file কী বলতে পারে না?",
      "body": [
        "page-টি কাজ করে কি না। অনুমোদিত Malaysia's No. 1 E-Waste Recycling Company ডিজাইন section ধরে ধরে আবার তৈরি করতে গিয়ে চারটি ত্রুটি বেরিয়ে আসে, যা prototype অলক্ষ্যে বয়ে বেড়াচ্ছিল: আগেভাগে বন্ধ হওয়া একটি wrapper, অস্তিত্বহীন একটি URL load করা একটি dialog, ছয়টি link যা তারা যে section-এর ভেতরে আছে সেটিকেই নির্দেশ করত, এবং দুটি grid যা 400px-এর নিচে horizontal scrolling করতে বাধ্য করত। design review এগুলো খুঁজে পায় না, কারণ এগুলো markup-এর বৈশিষ্ট্য, ছবির নয়। design-first লক্ষ্য ঠিক করে। এটি build যাচাইয়ের বিকল্প নয়।",
      ],
    },
    {
      "heading": "Design-first প্রক্রিয়ায় কী থাকা উচিত?",
      "body": [
        "Figma-য় পুরো user flow ধরে কাজ করুন, শুধু বিচ্ছিন্নভাবে আলাদা আলাদা screen নয়।",
        "type, spacing ও রং আগেভাগেই একটি system হিসেবে ঠিক করুন, যাতে development-কে পরে সামঞ্জস্য নিয়ে অনুমান করতে না হয়।",
        "build চলাকালীন Figma file-কে সত্যের উৎস হিসেবে ধরুন, এবং সিদ্ধান্ত বদলালে সেটি হালনাগাদ রাখুন।",
      ],
    },
    {
      "heading": "উপসংহার",
      "body": [
        "design-first ধীর নয়। এটি ব্যয়বহুল সিদ্ধান্তগুলোকে আগে নিয়ে আসে, যখন সেগুলো বদলানো এখনো সস্তা।",
      ],
    },
  ],
  "related": [
    {
      "label": "National E-Waste Circularity Platform কেস স্টাডি",
    },
  ],
};
