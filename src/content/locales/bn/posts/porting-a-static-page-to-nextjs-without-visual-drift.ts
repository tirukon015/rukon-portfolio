// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Visual drift ছাড়াই একটি static page Next.js-এ port করা",
  "description": "একটি সম্পূর্ণ page Next.js 16 ও Tailwind 4-এ হুবহু একই চেহারায় নতুন করে বানানো: font fallback, image optimiser ও class-conflict-এর ফাঁদ, আর drift কীভাবে যাচাই হলো।",
  "tags": [
    "Next.js",
    "Tailwind CSS",
    "next/font",
    "next/image",
    "Visual QA",
    "TypeScript",
  ],
  "seoTitle": "Visual drift ছাড়া static site-কে Next.js-এ port করুন",
  "sections": [
    {
      "heading": "লক্ষ্য: প্রযুক্তি বদলানো, ফলাফল নয়",
      "body": [
        "মালয়েশিয়ার একটি e-waste সংগ্রহ সেবার জন্য e-waste platform-এর homepage আগে থেকেই একটি সম্পূর্ণ, অনুমোদিত নকশা হিসেবে ছিল। এর deploy করা version একটি static page: HTML, CSS আর কয়েক kilobyte vanilla JavaScript, Vite দিয়ে bundle করা। এরপর আমি একই page-কে React 19, strict TypeScript ও Tailwind CSS 4-সহ একটি Next.js 16 App Router application হিসেবে নতুন করে বানাই: 21টি section component, সব লেখা typed data হিসেবে, আর structured data নিজস্ব module-এ।",
        "Rebuild-এর জন্য আমি যে brief ঠিক করেছিলাম তা ছিল একটি বিশ্বস্ত port। একই নকশা, একই লেখা, একই asset, একই আচরণ। যেকোনো pixel সরলেই সেটা defect, যদি না সেটা ইচ্ছাকৃত সংশোধন হয়। এই লেখা তাঁদের জন্য যাঁরা হাতে বানানো বা export করা একটি page কোনো framework-এ নিয়ে যাচ্ছেন এবং আবিষ্কার করছেন যে framework-এর default নিরপেক্ষ নয়: সেগুলো font, ছবি ও layout-কে ছোট ছোট উপায়ে বদলায়, যা মিলে বড় হয়ে ওঠে।",
        {
          "label": "অবস্থা, সোজাসুজি",
          "text": "এই rebuild local। এটি deploy করা হয়নি, আর প্রাথমিক scaffold-এর বাইরে এর কাজ commit করা হয়নি। এটি v13 design file থেকে বানানো, অথচ client-এর অনুমোদিত চূড়ান্ত version হলো v14, যা deploy করা static page implement করে। এই version live page-কে প্রতিস্থাপন করার আগে একে v14-এর সঙ্গে মেলাতে হবে। নিচের কিছুই production-এর আচরণ বর্ণনা করে না।",
        },
      ],
    },
    {
      "heading": "Default হিসেবে Server Component, client code শুধু যেখানে interaction আছে",
      "body": [
        "প্রায় পুরো page-ই static বিষয়বস্তু, তাই প্রতিটি section একটি Server Component যা HTML-এ prerender হয়। Client Component আছে শুধু যেখানে interaction-এর দরকার: dropdown-সহ fixed header, mobile menu, context provider ও button-সহ booking dialog, আর show/hide toggle-এ ব্যবহৃত একটি disclosure primitive। এতে প্রথম paint একটি static page-এর মতোই থাকে, আর layout কখনো hydration-এর অপেক্ষা করে না।",
        "Design token মূল থেকে একটি Tailwind `@theme` block-এ এসেছে: প্রতিটি রং, font-গুলো, আর একটি কাঠামোগত breakpoint। মূলটি ঠিক একটি প্রস্থে layout বদলায়, 1080px, তাই rebuild `--breakpoint-nav: 67.5rem` সংজ্ঞায়িত করে এবং desktop navigation, mobile menu আর সরু screen-এর sticky call to action-এ এটি ব্যবহার করে। বাকি সব মূলটির একই `clamp()` মান দিয়ে fluid থাকে।",
      ],
    },
    {
      "heading": "প্রথম ফাঁদ: next/font-এর fallback metric",
      "body": [
        "`next/font` একটি metric-adjusted fallback font তৈরি করে layout-এর স্থিতিশীলতা বাড়ায়, যাতে fallback-এ লেখা text মোটামুটি web font-এর সমান জায়গা নেয়। সাধারণত এটাই আপনি চান। এখানে এটি একটি দৃশ্যমান পরিবর্তন ছিল: font file-গুলো Latin subset, আর subset-এর বাইরের অক্ষর, যেমন তীর \"→\", fallback-এ যায়। মূলটিতে সেগুলো system font-এ যেত। `next/font`-এর সঙ্গে সেগুলো একটি metric-adjusted Arial-এ গেল এবং ভিন্ন দেখাল।",
        {
          "caption": "app/layout.tsx থেকে। তিনটি font family-তেই একই option সেট করা।",
        },
        "`adjustFontFallback` বন্ধ করলে মূলটির fallback আচরণ ফিরে আসে। এর দাম সত্যিকারের: font swap-এর সময় এই adjustment যে layout-shift সুরক্ষা দেয় তা হারান। যে port-এর লক্ষ্য একটি অনুমোদিত নকশার সঙ্গে মেলা, সেখানে মেলাটাই জিতেছে।",
      ],
    },
    {
      "heading": "দ্বিতীয় ফাঁদ: next/image আর ছোট logo",
      "body": [
        "Client-logo-এর সারি ছোট image file-গুলোকে তাদের নিজস্ব আকারে render করে, একটি সর্বোচ্চ উচ্চতায় সীমিত রেখে। Image optimiser-এর মধ্য দিয়ে গেলে তৈরি হওয়া `srcset` এই খুব ছোট file-গুলোর নিজস্ব আকার ভুল জানাত, আর logo-গুলো মূলটির চেয়ে ছোট render হতো। সমাধান ছিল এগুলোকে `unoptimized` হিসেবে serve করা, কারণ জানিয়ে একটি comment-সহ, যাতে কেউ এটিকে ভুল ভেবে সরিয়ে না ফেলে।",
        "বড় ছবিগুলো উল্টো ক্ষেত্র, এবং optimiser থেকে উপকার পায়। মূল page-এর ওজন কমানোর কাজ, WebP আর responsive variant, আছে [একটি page-এর image payload 12 MB থেকে 3 MB-এর নিচে নামানো](/blog/cutting-a-page-image-payload-from-12mb-to-under-3mb)-এ। শিক্ষা \"next/image এড়িয়ে চলুন\" নয়, বরং \"প্রতিটি ধরনের ছবি মূলটির সঙ্গে মিলিয়ে দেখুন\", কারণ optimiser-এর পছন্দ ছবির জন্য সঠিক আর এই logo-গুলোর জন্য ভুল।",
      ],
    },
    {
      "heading": "তৃতীয় ফাঁদ: পরস্পরের সঙ্গে লড়াই করা utility class",
      "body": [
        "আরও দুটি ছোট drift এসেছিল Tailwind থেকেই। Header-এর একটি call to action-এ একটি `hidden` utility আর একটি `inline-flex` utility দুটোই ছিল, আর এদের সংঘাতের ফলে মূলটি যেখানে এটি লুকিয়ে রাখত, সেখানে mobile-এ এটি দেখা যেত। আর কিছু element-এ CSS filter function-এর ক্রম মূলটির সঙ্গে মিলত না, যা ফলাফল বদলে দেয়, কারণ filter ক্রমানুসারে প্রয়োগ হয়। দুটোই ধরা পড়েছিল code পড়ে নয়, তুলনা করে, আর সেটাই পরের অংশের যুক্তি।",
      ],
    },
    {
      "heading": "কীভাবে যাচাই করা হলো, আর একমাত্র ইচ্ছাকৃত পরিবর্তন",
      "body": [
        "Visual QA rebuild-কে মূলটির সঙ্গে পাঁচটি প্রস্থে তুলনা করেছিল: 390, 834, 1280, 1440 ও 2560px। লিখিত ফলাফল হলো প্রতিটি প্রস্থে section-এর উচ্চতা অভিন্ন এবং mobile-এ অবস্থানের কোনো পার্থক্য নেই। Section-এর উচ্চতা একটি ভোঁতা কিন্তু কার্যকর পরীক্ষা: প্রতিটি প্রস্থে প্রতিটি section-এর উচ্চতা মূলটির সমান হলে বেশিরভাগ drift-এর লুকানোর জায়গা থাকে না, আর যেগুলো থাকে, যেমন একটি ভুল glyph, সেগুলো এমন ধরনের যা আপনি তখন চোখে খোঁজেন।",
        "ঠিক একটি দৃশ্যমান পার্থক্য ইচ্ছাকৃত ছিল। মূল file-এ একটি বিচ্ছিন্ন closing tag page wrapper-কে আগেভাগে শেষ করে দিয়েছিল, ফলে একটি section-এর পরের heading-গুলো কোনো হালকা text রং পেত না এবং প্রায়-কালো background-এ কালো হয়ে render হতো, কার্যত অদৃশ্য। Rebuild এগুলোকে উদ্দিষ্ট রঙে দেখায়। একই defect, আর rebuild সাধারণত যেগুলো উন্মোচন করে, তার বর্ণনা আছে [একটি design-tool prototype-কে production website হিসেবে নতুন করে বানানো](/blog/rebuilding-a-design-prototype-as-a-production-website)-এ।",
        "Rebuild চেহারা না বদলে এমন কিছু জিনিসও যোগ করে যা মূলটিতে ছিল না: একটি `lang` attribute, একটি skip link, দৃশ্যমান focus ring, Escape চেপে বন্ধ করা, dialog-এ focus trapping ও restoration, semantic landmark, আর design bundle-এর নিজস্ব loader glyph থেকে বানানো একটি favicon। Booking form-এর URL একটি ঐচ্ছিক environment variable থেকে পড়া হয় এবং কেবল তখনই গৃহীত হয় যখন এটি একটি `http` বা `https` URL হিসেবে parse হয়; অন্যথায় dialog যোগাযোগের মাধ্যমগুলো তালিকা করে, মূলটি default হিসেবে যেমন করে। Organization ও FAQPage structured data যেমন ছিল তেমনই আনা হয়েছে; সেই markup কীভাবে বানানো তা আছে [একটি স্থানীয় recycling ব্যবসার জন্য structured data](/blog/structured-data-for-a-local-recycling-business)-এ।",
      ],
    },
    {
      "heading": "বিশ্বস্ত port-এর জন্য একটি ছোট checklist",
      "body": [
        {
          "items": [
            "শুরুতেই ঠিক করুন যে drift একটি defect, আর যেকোনো ইচ্ছাকৃত সংশোধন নাম ধরে তালিকা করুন।",
            "Token আর breakpoint হুবহু নিয়ে আসুন; framework-এর default-এ \"গুছিয়ে\" নেবেন না।",
            "আপনার subset-এর বাইরের অক্ষরের জন্য font fallback-এর আচরণ যাচাই করুন।",
            "Optimiser-এর মধ্য দিয়ে প্রতিটি ধরনের ছবি তুলনা করুন, বিশেষ করে ছোট, নির্দিষ্ট আকারের ছবি।",
            "যেসব element breakpoint ভেদে দৃশ্যমানতা বদলায়, সেগুলোতে utility-class সংঘাত খুঁজুন।",
            "Section-এর উচ্চতার মতো একটি মাপযোগ্য পরীক্ষা দিয়ে কয়েকটি প্রস্থে মূলটির সঙ্গে তুলনা করুন, তারপর চোখে দেখুন।",
          ],
        },
        "Project-টি, কোন build deploy করা আর কোনটি নয় তা-সহ, বর্ণনা করা আছে [National E-Waste Circularity Platform project page](/work/e-waste-circularity-platform)-এ।",
      ],
    },
  ],
};
