// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "logout-এর পরও 30 সেকেন্ড কাজ চলত: serverless-এ token cache",
  "description": "একটি token verification cache-এর কারণে sign-out করা session সর্বোচ্চ 30 সেকেন্ড চালু থাকত। serverless-এ sign-out-এ evict করলে কেন সমাধান হয় না, আর কেন উত্তর ছিল ছোট, মাপা একটি সীমা।",
  "tags": [
    "Authentication",
    "Caching",
    "Serverless",
    "Supabase Auth",
    "FastAPI",
    "নিরাপত্তা",
  ],
  "seoTitle": "Token verification cache ও logout-এর বিলম্ব",
  "sections": [
    {
      "heading": "সমস্যা: logout-এর পরের request-ও সফল হচ্ছিল",
      "body": [
        "আপনার API যদি access token যাচাইয়ের ফল cache করে, তাহলে সেই cache entry-র মেয়াদ শেষ না হওয়া পর্যন্ত sign-out কার্যকর হয় না। এটি [ResearchForge](/work/researchforge)-এ বিষয়টি খুঁজে পাওয়া নিয়ে একটি ছোট নোট, যা একটি বিশ্ববিদ্যালয় প্রজেক্ট এবং যার FastAPI backend Supabase access token যাচাই করে; আর কেন সমাধানটি কোনো কৌশল নয়, একটি সংখ্যা ছিল তা নিয়ে।",
        "প্রতিটি private request কলারের token Supabase Auth দিয়ে যাচাই করে। একটি পেজ load প্রায় এক সেকেন্ডের মধ্যে কয়েকটি API call করে, তাই সেই ঝাঁককে একটি যাচাইয়ে নামিয়ে আনতে backend যাচাই করা token-এর একটি ছোট in-memory cache রাখত। সময়সীমা ছিল 30 সেকেন্ড। production-এ একটি লাইভ logout টেস্ট দেখাল এর মানে কী: sign out করুন, পুরোনো token দিয়ে request করুন, আর request সফল হয়। শেয়ার করা কম্পিউটারে \"log out\" মানে সত্যিই log out হতে হবে।",
        "constant-টির ওপরের comment দাবি করেছিল revocation কার্যত তাৎক্ষণিক। তা ছিল না, আর মান যে comment-এর বিপরীত কথা বলে, সেটি comment না থাকার চেয়েও খারাপ।",
      ],
    },
    {
      "heading": "কেন sign-out-এ evict করলে সমাধান হয় না",
      "body": [
        "লোভনীয় সমাধান হলো ব্যবহারকারী sign out করলে cache থেকে token মুছে ফেলা। একটি দীর্ঘ সময় চলা একক সার্ভারে এটি কাজ করত। API চলে serverless function হিসেবে, তাই একসঙ্গে কয়েকটি warm instance থাকতে পারে, প্রতিটির নিজস্ব in-memory cache। যে instance sign-out সামলেছে শুধু সেখানে evict করলে বাকিগুলোতে token থেকেই যায়। code review-এ এই সমাধান সম্পূর্ণ মনে হয়, কিন্তু production-এ এতে race থাকে।",
        "cache পুরোপুরি বাদ দিলে revocation তাৎক্ষণিক হতো, তবে খরচ হতো প্রতিটি পেজ load-এর প্রতিটি call-এ auth service পর্যন্ত একটি round trip। একটি shared cache-এর জন্য একটি বিশ্ববিদ্যালয় প্রজেক্টের login-এর জন্য নতুন infrastructure লাগত। এখানে কোনোটিরই মূল্য ছিল না।",
      ],
    },
    {
      "heading": "সমাধান: ছোট, মাপা, ডকুমেন্টেড একটি সীমা",
      "body": [
        "time-to-live 30 সেকেন্ড থেকে 5-এ নামানো হয়েছে। এটি এখনো একটি পেজ load-এর call-এর ঝাঁক কভার করে, আর logout-পরবর্তী বৈধতাকে মোটামুটি tab বন্ধ করতে যতক্ষণ লাগে ততটুকুতে সীমিত রাখে। cache-এ সর্বোচ্চ 512টি entry থাকে এবং ভরে গেলে খালি করা হয়, কারণ এটি latency কমানোর উপায়, কখনো সত্যের উৎস নয়।",
        {
          "caption": "src/api/auth.py থেকে।",
        },
        "সীমাটি একটি টেস্টে assert করা, যাতে এটি নীরবে আবার বাড়তে না পারে, আর প্রজেক্ট পেজে এটি একটি জানা সীমাবদ্ধতা হিসেবে তালিকাভুক্ত: একটি revoke করা session প্রায় পাঁচ সেকেন্ড পর্যন্ত বৈধ থাকে।",
      ],
    },
    {
      "heading": "deploy করা সিস্টেমে এটি মাপা",
      "body": [
        "একটি লাইভ script sign in করে, একটি library request 200 ফেরত দেয় তা নিশ্চিত করে, sign out করে, তারপর পুরোনো token দিয়ে নমুনা নিতে থাকে:",
        {
          "head": [
            "sign-out-এর পরের সময়",
            "সাড়া",
          ],
          "rows": [
            [
              "1.6 s",
              "200, এখনো গৃহীত",
            ],
            [
              "3.9 s",
              "200, এখনো গৃহীত",
            ],
            [
              "6.1 s",
              "401, প্রত্যাখ্যাত",
            ],
            [
              "8.0 s থেকে 20.7 s",
              "প্রতিটি নমুনায় 401",
            ],
          ],
          "caption": "ResearchForge evaluation-এর প্রমাণ থেকে।",
        },
        "evaluation-এর একটি বিষয় আবার বলার মতো: এই লাইভ টেস্টের আগের একটি সংস্করণ assert করেছিল যে sign-out-এর সঙ্গে সঙ্গে token প্রত্যাখ্যাত হবে, এবং সেটি ফেল করে। ভুল ছিল assertion-এ, সিস্টেমে নয়, কারণ সিস্টেমে পাঁচ সেকেন্ড পর্যন্ত অনুমতি দেওয়ার কথা ডকুমেন্ট করা ছিল। একটি টেস্টের উচিত আপনি আসলে যে নিশ্চয়তা দিয়েছেন তা যাচাই করা। টেস্টিং পদ্ধতির বাকি অংশ আছে [Testing an LLM App Without Calling a Paid API](/blog/testing-an-llm-app-without-calling-paid-apis)-এ, আর অ্যাকাউন্টের flow-গুলো আছে [ResearchForge কেস স্টাডি](/work/researchforge/case-study)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
