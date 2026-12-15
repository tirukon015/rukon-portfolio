// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Development-এর আগে desktop ও mobile-এর জন্য ডিজাইন",
  "description": "responsive আচরণকে development-এর একার সমস্যা হিসেবে ফেলে না রেখে design পর্বের অংশ হিসেবে পরিকল্পনা করা।",
  "tags": [
    "UI/UX",
    "Responsive Design",
  ],
  "sections": [
    {
      "heading": "Development-এর আগে desktop ও mobile-এর জন্য ডিজাইনে কী থাকে?",
      "body": [
        "development-এর আগে desktop ও mobile-এর জন্য ডিজাইন করা মানে একটি layout, তার type scale ও interaction বিভিন্ন screen আকারে কীভাবে বদলায় তা ডিজাইনের কাজের অংশ হিসেবে ঠিক করা, site তৈরির সময় breakpoint-এ প্রতিক্রিয়া দেখানোর বদলে।",
      ],
    },
    {
      "heading": "Development-এর আগে কেন desktop ও mobile layout ঠিক করবেন?",
      "body": [
        "যে ডিজাইন শুধু একটি desktop frame হিসেবে আছে, তা mobile-এর প্রতিটি সিদ্ধান্ত যিনি build করবেন তাঁর হাতে ছেড়ে দেয়, সময়ের চাপে, designer-এর প্রেক্ষাপট ছাড়াই। আগেভাগে responsive আচরণ পরিকল্পনা করলে সেই উদ্দেশ্য অটুট থাকে।",
      ],
    },
    {
      "heading": "একটি production homepage-এ এটি কীভাবে কাজ করেছে",
      "body": [
        "e-waste platform-এ অনুমোদিত ডিজাইন আগেই একটি desktop ও একটি mobile layout নির্ধারণ করেছিল, JavaScript-এ 1080px-এ বিভক্ত; build-এর কাজ ছিল সেই উদ্দেশ্য বিশ্বস্তভাবে বহন করা, mobile-এ চার ধাপের flow কীভাবে গুটিয়ে যায় তাসহ।",
        "তবুও এটি ধরে না নিয়ে যাচাই করতে হয়েছিল। অনুমোদিত ডিজাইন আবার তৈরি করতে গিয়ে দুটি grid definition পাওয়া যায়, যা 400px-এর নিচে horizontal scrolling করতে বাধ্য করত, যা একটি ন্যূনতম column আকার ও মুক্ত করা column span দিয়ে ঠিক করা হয়েছিল, এবং prototype-এর desktop-না-mobile সিদ্ধান্ত, যা এটি JavaScript-এ window-এর প্রস্থ থেকে গণনা করত, একই breakpoint-এ একটি media query হয়ে যায়, যাতে প্রথম frame-এই সঠিক layout আঁকা হয়। ডিজাইনের সময় করা একটি responsive পরিকল্পনাই এ দুটিকে দ্রুত সমাধানযোগ্য করেছিল; এগুলোকে উধাও করেনি।",
      ],
    },
    {
      "heading": "Browser-এ এখনো কী যাচাই করতে হয়?",
      "body": [
        "একটি responsive পরিকল্পনা কেউ যে প্রস্থগুলো এঁকেছেন সেগুলো বর্ণনা করে। browser-এ তার মাঝের ও নিচের প্রতিটি প্রস্থ থাকে।",
        {
          "items": [
            "সবচেয়ে সরু বাস্তবসম্মত screen। e-waste platform-এ দুটি grid definition 400px-এর নিচে horizontal scrolling করতে বাধ্য করত, এমন একটি প্রস্থ যা ডিজাইনের কোনো frame কভার করেনি।",
            "প্রথম frame। JavaScript-এর বেছে নেওয়া layout script চলার আগ পর্যন্ত ভুল সংস্করণ আঁকে। একটি media query সঙ্গে সঙ্গে সঠিকটি আঁকে।",
            "load হওয়ার সময় নড়াচড়া। e-waste platform page-এর প্রতিটি image একটি intrinsic width ও height বহন করে, যাতে আসার সময় কিছু সরে না যায়।",
            "দুটি theme থাকলে দুটোই। RPOMS-এ একটি release বের হওয়ার আগে dark ও light theme জুড়ে 320 px থেকে 1280 px পর্যন্ত 32টি responsive viewport যাচাই পাস করেছিল।",
          ],
        },
      ],
    },
    {
      "heading": "আগেভাগে responsive আচরণ পরিকল্পনা করলে কি test-এর প্রয়োজন থাকে না?",
      "body": [
        "না। এটি একটি ব্যর্থতার খরচ বদলায়। পরিকল্পনা থাকলে, কোনো প্রস্থে ভেঙে পড়া layout একটি সম্মত উদ্দেশ্যের বিপরীতে একটি ত্রুটি, এবং ঠিক করতে কয়েক মিনিট লাগে। পরিকল্পনা না থাকলে, একই ভাঙন layout কেমন হওয়া উচিত ছিল তা নিয়ে আলোচনা শুরু করে। build-এর আগে আদৌ ডিজাইন করা হবে কি না, সেই সম্পর্কিত সিদ্ধান্ত আছে [Development-এর আগে Figma-য় একটি website ডিজাইন করা](/blog/designing-a-website-in-figma-before-development) লেখায়।",
      ],
    },
    {
      "heading": "একটি responsive পরিকল্পনা কী ঠিক করবে?",
      "body": [
        "আগেভাগেই ঠিক করুন কোন element-গুলো প্রতিটি আকারে অভিজ্ঞতার মূল অংশ, আর কোনগুলো desktop-এর বাড়তি সুবিধা।",
        "type ও spacing সবচেয়ে ছোট বাস্তবসম্মত প্রস্থে test করুন, শুধু সবচেয়ে প্রচলিত প্রস্থে নয়।",
        "মূল user flow (কেউ আসলে যে ধাপগুলো নেন) সব আকারে একই রাখুন, এমনকি চারপাশের layout বদলালেও।",
      ],
    },
    {
      "heading": "উপসংহার",
      "body": [
        "ভালোভাবে করা responsive design অদৃশ্য: কেউ যে আকারই ব্যবহার করুন, site-টি সহজেই বোধগম্য হয়।",
      ],
    },
  ],
  "related": [
    {
      "label": "National E-Waste Circularity Platform কেস স্টাডি",
    },
  ],
};
