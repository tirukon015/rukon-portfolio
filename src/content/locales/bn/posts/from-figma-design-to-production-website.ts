// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Figma ডিজাইন থেকে production ওয়েবসাইট",
  "description": "সম্পূর্ণ Figma ডিজাইন থেকে deploy করা ওয়েবসাইট পর্যন্ত ধাপগুলো: stack বাছাই, ডিজাইন স্থানান্তর, asset, metadata, accessibility ও যাচাই।",
  "tags": [
    "Figma",
    "ওয়েব ডেভেলপমেন্ট",
    "Frontend",
  ],
  "sections": [
    {
      "heading": "Figma ডিজাইন থেকে production ওয়েবসাইটে যাওয়ার পথ কী?",
      "body": [
        "Figma ডিজাইন থেকে production ওয়েবসাইটে যাওয়া মানে একটি সম্পূর্ণ ডিজাইন ফাইলকে ব্রাউজারে আসল markup, styling ও আচরণে রূপান্তর করা, তারপর এমন একটি deploy করা সাইটে পরিণত করা যা দ্রুত, accessible এবং খুঁজে পাওয়া যায়। এই নিবন্ধে একটি build-কে উদাহরণ হিসেবে নিয়ে ধাপগুলো ক্রমানুসারে দেখানো হয়েছে।",
      ],
    },
    {
      "heading": "ডিজাইন থেকে production-এ হস্তান্তর কেন গুরুত্বপূর্ণ?",
      "body": [
        "ডিজাইন ফাইল ওয়েবসাইট নয়। responsive আচরণ, লেখার আসল দৈর্ঘ্য, interactive অবস্থা আর performance, সবকিছুই development-এর সময় তৈরি ও নির্ধারণ করতে হয়, আর সম্পূর্ণ দেখানো একটি ডিজাইনও সম্পূর্ণ সাইট থেকে অনেক দূরে থাকতে পারে।",
      ],
    },
    {
      "heading": "একটি production homepage-এ এটি কীভাবে কাজ করেছে",
      "body": [
        "E-waste প্ল্যাটফর্মে আমি এই পথের দ্বিতীয় অর্ধেকটি করেছি। client একটি ডিজাইন ফাইলকে চূড়ান্ত হিসেবে অনুমোদন দিয়েছিলেন, আর আমি তা থেকে production ওয়েবসাইট তৈরি করেছি: Vite দিয়ে bundle করা static HTML, CSS ও vanilla JavaScript। সেই build সম্পূর্ণ এবং Vercel-এ deploy করা।",
        "ফল হলো semantic HTML, CSS ও vanilla JavaScript-এর একটি static পেজ: যেখানে ডিজাইন bundle-এ প্রায় 250 kB ছিল, সেখানে মোটামুটি 3.7 kB JavaScript, আর যেখানে source asset ছিল 12.0 MB, সেখানে 2.7 MB ছবি।",
        "দুটির মধ্যে ব্যবধান ডিজাইন দেখে যা মনে হয়েছিল তার চেয়ে বড় ছিল। element ধরে ধরে নতুন করে তৈরি করতে গিয়ে চারটি ত্রুটি বেরিয়ে এল যা prototype-এ কেউ খেয়াল করেনি, যার মধ্যে ছিল একটি wrapper যা আগেই বন্ধ হয়ে যেত এবং একটি heading-কে প্রায় কালো পটভূমিতে কালো রঙে render করত। একটি ডিজাইন ফাইল সম্পূর্ণ দেখাতে পারে, তবু ব্রাউজার সঠিকভাবে সামলাতে পারে এমন পেজ থেকে কিছুটা দূরে থাকতে পারে।",
      ],
    },
    {
      "heading": "ডিজাইন ফাইল থেকে deploy করা সাইট পর্যন্ত ধাপগুলো কী?",
      "body": [
        "নয়টি ধাপ আছে: ফাইলটি আসলে কী তা বোঝা, stack বাছাই, ডিজাইন স্থানান্তর, আচরণ CSS-এ সরানো, ত্রুটি ঠিক করা, asset optimize করা, metadata যোগ করা, accessible করা, তারপর যাচাই ও deploy। e-waste প্ল্যাটফর্মের homepage build এই ক্রমই অনুসরণ করেছে।",
        {
          "items": [
            "ডিজাইন ফাইলটি আসলে কী, তা খুঁজে বের করুন। অনুমোদিত ডিজাইন এসেছিল একটি self-extracting design-tool bundle হিসেবে, যেখানে font, ছবি ও markup runtime-এ ব্রাউজারে খোলা হতো আর React আসত একটি CDN থেকে। এটি ডিজাইনটি দেখাত। এটি ship করার মতো কিছু ছিল না।",
            "যোগ করে নয়, বাদ দিয়ে stack বাছাই করুন। একটি static পেজের জন্য framework বা প্রথম paint-এর আগে render pass দরকার নেই, তাই build হলো Vite দিয়ে bundle করা static HTML, CSS ও vanilla JavaScript।",
            "Specification অপরিবর্তিত রেখে স্থানান্তর করুন। অনুমোদিত ফাইলের inline style-গুলোই ছিল ডিজাইন specification, তাই markup সংরক্ষণ করা হয়েছে।",
            "শুধু সেটুকুই সরান যা একটি static ফাইল প্রকাশ করতে পারে না: hover নিয়ম, খোলা ও বন্ধ অবস্থা, আর desktop ও mobile-এর বিভাজন, যা একটি media query হয়েছে যাতে প্রথম frame-এই সঠিক layout আঁকা হয়।",
            "নতুন করে তৈরির সময় যা ধরা পড়ে তা ঠিক করুন। ফাইলটি section ধরে ধরে কাজ করতে গিয়ে চারটি আসল ত্রুটি বেরিয়ে এসেছে।",
            "Asset optimize করুন। ছবিগুলো WebP-তে আবার encode করা হয়েছে, সবচেয়ে বড়গুলোর জন্য srcset variant-সহ, যাতে payload 12.0 MB থেকে 2.7 MB-তে নেমেছে, প্রতিটিতে intrinsic width ও height আছে যাতে load হওয়ার সময় কিছু না সরে।",
            "ডিজাইনে যা কখনো থাকে না তা যোগ করুন: title ও meta description, একটি canonical URL, Open Graph tag, structured data, robots.txt আর একটি sitemap।",
            "Accessible করুন: landmark, দৃশ্যমান focus, keyboard দিয়ে চালানো যায় এমন menu ও dialog।",
            "যাচাই করুন, তারপর deploy করুন। build-পরবর্তী একটি script অনুপস্থিত asset, ভাঙা in-page link বা অনুপস্থিত head tag পেলে build ব্যর্থ করে।",
          ],
        },
        "একই build কেস স্টাডি হিসেবে বলা হয়েছে [Design-tool prototype-কে production ওয়েবসাইট হিসেবে নতুন করে তৈরি](/blog/rebuilding-a-design-prototype-as-a-production-website)-এ।",
      ],
    },
    {
      "heading": "ডিজাইন ফাইলে কী কখনো থাকে না?",
      "body": [
        "দর্শক যা দেখেন না, তার সবকিছু। Malaysia's No. 1 E-Waste Recycling Company-র head block শূন্য থেকে তৈরি হয়েছে: metadata, একটি canonical URL, পূর্ণ Open Graph set আর structured data-র তিনটি block। এর কিছুই ডিজাইনে দৃশ্যমান নয়, অথচ পেজটি খুঁজে পাওয়া যাবে কি না এবং শেয়ার করলে কেমন দেখাবে, তা এগুলোই ঠিক করে।",
        "যাচাইয়ের ক্ষেত্রেও একই কথা। হাতে তৈরি static পেজে কোনো type checker নেই, তাই নিশ্চয়তাগুলো লিখতে হয় প্রতিটি build-এ চলা যাচাই হিসেবে, যা [হাতে তৈরি static সাইট যাচাই করা](/blog/verifying-a-static-site-you-built-by-hand)-এর বিষয়।",
      ],
    },
    {
      "heading": "প্রথম production build-এর পর কী আসে?",
      "body": [
        "E-waste প্ল্যাটফর্মে static পেজটি পরে একটি typed Next.js অ্যাপ্লিকেশন হিসেবে নতুন করে তৈরি হয়েছে। সেই rebuild আছে, এখনো deploy করা হয়নি। দেখতে কেমন তা না বদলে একটি সম্পূর্ণ পেজকে framework-এ সরানো আলাদা একটি কাজ, যার বর্ণনা আছে [দৃশ্যমান বিচ্যুতি ছাড়া static পেজকে Next.js-এ port করা](/blog/porting-a-static-page-to-nextjs-without-visual-drift)-এ।",
      ],
    },
    {
      "heading": "হস্তান্তরে কী কী পরিকল্পনা করা উচিত?",
      "body": [
        "সম্ভব হলে lorem ipsum নয়, আসল বিষয়বস্তু দিয়ে তৈরি করুন, কারণ আসল লেখা আর ছবিই layout ভাঙে।",
        "Responsive breakpoint-কে ডিজাইনের সিদ্ধান্ত হিসেবে দেখুন, শুধু কোডে সামলানো পরের ভাবনা হিসেবে নয়।",
        "বারবার সংশোধনের প্রস্তুতি রাখুন। প্রথম build কদাচিৎ ডিজাইনের সঙ্গে হুবহু মেলে, আর সেই ব্যবধানেই আসল পরিমার্জন হয়।",
      ],
    },
    {
      "heading": "উপসংহার",
      "body": [
        "Figma থেকে production-এ যাওয়া নিজেই একটি আলাদা দক্ষতা, ডিজাইন করা থেকে আলাদা, কোড লেখা থেকেও আলাদা। এখানেই দুটিকে একমত হতে হয়।",
      ],
    },
  ],
  "related": [
    {
      "label": "National E-Waste Circularity Platform কেস স্টাডি",
    },
  ],
};
