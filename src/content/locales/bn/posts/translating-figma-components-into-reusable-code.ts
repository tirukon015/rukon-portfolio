// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Figma component-কে পুনর্ব্যবহারযোগ্য কোডে রূপান্তর",
  "description": "Figma-র design component কীভাবে কোডের পুনর্ব্যবহারযোগ্য UI component-এ রূপ নেয়, এবং কোথায় এই রূপান্তর যতটা দেখায় তার চেয়ে কঠিন হয়ে ওঠে।",
  "tags": [
    "Figma",
    "ওয়েব ডেভেলপমেন্ট",
    "Component",
  ],
  "sections": [
    {
      "heading": "Figma component-কে পুনর্ব্যবহারযোগ্য কোডে রূপান্তরে কী কী জড়িত?",
      "body": [
        "Figma component-কে পুনর্ব্যবহারযোগ্য কোডে রূপান্তর করার মানে ঠিক করা, একটি ডিজাইনের কোন পুনরাবৃত্ত অংশগুলো (একটি button, একটি card, একটি form field) variant-সহ একটি code component হবে, আর কোনগুলো শুধু দেখতে একরকম। ওপর থেকে দুই ধরনের component একই রকম দেখায়, কিন্তু একটিকে পরিষ্কারভাবে অন্যটিতে রূপান্তর করতে variant, state ও কাঠামো নিয়ে সত্যিকারের সিদ্ধান্ত নিতে হয়।",
      ],
    },
    {
      "heading": "design component-কে সচেতনভাবে code component-এ রূপান্তর কেন করবেন?",
      "body": [
        "স্ক্রিন ধরে ধরে এক-এক-করে build করলে ডুপ্লিকেট ও অসামঞ্জস্যপূর্ণ কোড তৈরি হয়। কোন অংশগুলো আসলে ভিন্ন state-এ একই component, আর কোনগুলো শুধু দেখতে একরকম, তা চিনতে পারাই একটি সাইট বড় হওয়ার সঙ্গে codebase-কে রক্ষণাবেক্ষণযোগ্য রাখে।",
      ],
    },
    {
      "heading": "একটি production হোমপেজে এটি কীভাবে কাজ করেছিল",
      "body": [
        "e-waste platform-এ ডিজাইনটি এসেছিল একটি অনুমোদিত ফাইল হিসেবে, তাই কোনটি variant-সহ একটি পুনর্ব্যবহারযোগ্য component হবে আর কোনটি সত্যিই দুটি ভিন্ন component, তা ঠিক করার আগে প্রতিটি component-এর পেছনের উদ্দেশ্য ফাইল থেকেই পড়ে নিতে হয়েছিল। Figma-য় কলম যাঁর হাতেই থাকুক, ডিজাইন ও build কাছাকাছি রাখার ব্যবহারিক যুক্তি এটিই: যিনি একটি component-কে কোডে রূপান্তর করছেন, তাঁর জানা উচিত এটি কেন এমন দেখায়।",
        "e-waste platform-এ রূপান্তরটি ছিল অস্বাভাবিক, কারণ অনুমোদিত ডিজাইনটি spec হিসেবে নিজস্ব inline style নিয়েই এসেছিল। এক হাজার style attribute একটি class সিস্টেমে নতুন করে লিখে বিচ্যুতির ঝুঁকি না নিয়ে markup সংরক্ষণ করা হয়েছিল, এবং একটি static পেজ যা প্রকাশ করতে পারে না শুধু সেটুকুই CSS-এ সরানো হয়েছিল: hover state, খোলা ও বন্ধ state, এবং ডেস্কটপ ও মোবাইলের বিভাজন। component-ভিত্তিক চিন্তা তবুও প্রযোজ্য ছিল। কোন পুনরাবৃত্ত pattern একটি নিয়ম পাবে আর কোনগুলো শুধু দেখতে একরকম, তা এটিই ঠিক করেছিল।",
      ],
    },
    {
      "heading": "design component ও code component সবচেয়ে বেশি কোথায় আলাদা?",
      "body": [
        "State-এ। একটি design tool একটি component-এর প্রতিটি state আলাদা ছবি হিসেবে দেখায়। কোডে state হলো আচরণ, এবং একে এমন জায়গায় থাকতে হয় যা ব্রাউজার বোঝে। Malaysia's No. 1 E-Waste Recycling Company-তে তিনটি রূপান্তর pattern-টি দেখায়।",
        {
          "head": [
            "Prototype-এ",
            "Production পেজে",
          ],
          "rows": [
            [
              "prototype-এর runtime দিয়ে ব্যাখ্যা করা hover attribute",
              "আসল CSS hover নিয়ম",
            ],
            [
              "inline display নতুন করে লিখে প্রকাশ করা খোলা ও বন্ধ state",
              "hidden attribute, aria-expanded ও একটি class, যেখানে চেহারা ঠিক করে CSS",
            ],
            [
              "JavaScript-এ window-এর প্রস্থ থেকে হিসাব করা ডেস্কটপ বা মোবাইল",
              "একই breakpoint-এ একটি media query",
            ],
          ],
        },
        "প্রতিটি ক্ষেত্রে চেহারা একই থেকেছে, আর কৌশলটি বদলে এমন একটিতে গেছে যা আগে কোনো script না চালিয়েই কাজ করে এবং যা assistive technology পড়তে পারে।",
      ],
    },
    {
      "heading": "একই ডিজাইন একটি component framework-এ গেলে কী বদলায়?",
      "body": [
        "static build-এর পর আমি e-waste platform-এর পেজটি একটি typed Next.js application হিসেবে নতুন করে তৈরি করেছি: 21টি section component এবং focus management-সহ একটি booking dialog। সেই পুনর্নির্মাণ এখনো deploy করা হয়নি। component-এর সীমানাগুলো পেজের section অনুসরণ করে।",
        "static build ও framework build ইচ্ছাকৃতভাবে প্রশ্নটির ভিন্ন উত্তর দেয়। static পেজে, যৌথ চেহারা হয়েছে যৌথ CSS নিয়ম। framework সংস্করণে তা হয়েছে যৌথ component। দুটির মধ্যে ডিজাইন বদলায়নি। কীভাবে একে না বদলাতে দেওয়া যায়, তা আছে [দৃশ্যগত বিচ্যুতি ছাড়া একটি Static পেজ Next.js-এ Port করা](/blog/porting-a-static-page-to-nextjs-without-visual-drift) লেখায়।",
      ],
    },
    {
      "heading": "কোনটি component হবে, তা কীভাবে ঠিক করবেন?",
      "body": [
        "প্রতিটি স্ক্রিন আলাদাভাবে build করার আগে স্ক্রিনগুলোজুড়ে পুনরাবৃত্ত pattern খুঁজুন।",
        "একটি component-এর state-গুলো (default, hover, disabled, error) আলাদা আলাদা একক element হিসেবে নয়, একটি জিনিসের variant হিসেবে রাখুন।",
        "ডিজাইন ফাইল ও codebase-এ component-গুলোর নাম সামঞ্জস্যপূর্ণভাবে দিন, যাতে দুটি মিলিয়ে দেখা সহজ থাকে।",
      ],
    },
    {
      "heading": "উপসংহার",
      "body": [
        "লক্ষ্য Figma-র সঙ্গে পিক্সেলে পিক্সেলে মেলানো নয়। লক্ষ্য এমন একটি component সিস্টেম তৈরি করা, যা সাইটটি প্রথম সংস্করণ ছাড়িয়ে বড় হলেও অটুট থাকে।",
      ],
    },
  ],
  "related": [
    {
      "label": "National E-Waste Circularity Platform কেস স্টাডি",
    },
  ],
};
