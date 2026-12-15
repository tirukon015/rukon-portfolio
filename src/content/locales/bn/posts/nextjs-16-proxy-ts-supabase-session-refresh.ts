// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Next.js 16-এর proxy.ts-এ Supabase session refresh, আর সেখানে authorisation নয়",
  "description": "Next.js 16 Middleware-এর নাম বদলে Proxy করেছে। proxy.ts কেবল admin route-এর Supabase session cookie refresh-এ, আর প্রতিটি পেজ ও API route নিজেই authorisation যাচাই করে।",
  "tags": [
    "Next.js 16",
    "proxy.ts",
    "Supabase Auth",
    "Cookie",
    "Authorization",
    "TypeScript",
  ],
  "seoTitle": "Supabase Auth সহ Next.js 16 proxy.ts",
  "sections": [
    {
      "heading": "সমস্যা: যে session cookie Server Component আপডেট করতে পারে না",
      "body": [
        "[rukon-link](/work/rukon-link), আমার QR লিংক পেজ, এর analytics আর contact-request inbox-এর জন্য একটি প্রাইভেট admin অংশ আছে, যেখানে Supabase Auth দিয়ে সাইন ইন করতে হয়। Supabase refresh token ঘুরিয়ে বদলায়, আর নতুন token-গুলো ব্রাউজারের cookie-তে লিখে ফেরত দিতে হয়। একটি Server Component cookie পড়তে পারে, কিন্তু সেট করতে পারে না। পেজ render হওয়ার আগে চলে এমন কিছুকে সেই write করতে হয়, আর Next.js 16-এ সেটি হলো Proxy। লেখাটি তাঁদের জন্য যাঁরা Supabase cookie refresh Next.js 16-এ সরাচ্ছেন, এবং যাঁরা একই ফাইলে authorisation রাখার লোভে পড়ছেন।",
      ],
    },
    {
      "heading": "Middleware-এর নাম এখন Proxy",
      "body": [
        "প্রজেক্টের সঙ্গে আসা Next.js 16 ডকুমেন্টেশন অনুযায়ী: Middleware-এর নাম এখন Proxy, কার্যকারিতা একই। ফাইলটি প্রজেক্টের রুটে (বা `src`-এ) `proxy.ts`, আর export করা function-এর নাম `proxy` অথবা এটি default export। `middleware` ফাইলনাম ও named export deprecated। migrate করার আগে একটি পার্থক্য জানা দরকার: Proxy runtime হলো Node.js এবং এটি configure করা যায় না, আর upgrade guide বলে Edge runtime দরকার হলে `middleware`-ই ব্যবহার করে যেতে।",
        "একই ডকুমেন্টেশন স্পষ্ট বলে Proxy কীসের জন্য। এটি permission-ভিত্তিক redirect-এর মতো optimistic check-এর জন্য উপযুক্ত, কিন্তু পূর্ণাঙ্গ session management বা authorisation সমাধান হিসেবে ব্যবহার করা উচিত নয়। নিচের ডিজাইন সেটি অক্ষরে অক্ষরে মেনে চলে।",
      ],
    },
    {
      "heading": "proxy: refresh করা, প্রাইভেট চিহ্নিত করা, আর কিছু নয়",
      "body": [
        {
          "caption": "rukon-link repository-র proxy.ts।",
        },
        "তিনটি খুঁটিনাটিই মূল ভার বহন করে। matcher এটিকে admin পেজ আর admin API-তে সীমাবদ্ধ রাখে, তাই পাবলিক পেজ আর এর analytics beacon-কে কখনো auth service-এ call-এর খরচ দিতে হয় না। `getUser()` call করাই refresh চালু করে: এটি Supabase-এর সঙ্গে token যাচাই করে, আর নতুন token ইস্যু হলে `setAll` চলে।",
        "আর `setAll` ইচ্ছাকৃতভাবে নতুন cookie দুবার লেখে। `request.cookies`-এ সেট করে `NextResponse.next({ request })` আবার তৈরি করলে এই একই request-এ render হওয়া পেজ নতুন token দেখতে পায়। response-এ সেট করলে সেগুলো ব্রাউজারে ফেরত যায়। কেবল দ্বিতীয়টি করলে এই request-এর Server Component-গুলো পুরোনো, হয়তো মেয়াদোত্তীর্ণ, token পড়ত।",
        "দুটি header প্রতিটি admin response-এ প্রযোজ্য: কোনো শেয়ার করা জায়গায় কখনো cache করা যাবে না, আর কখনো index করা যাবে না।",
      ],
    },
    {
      "heading": "পেজ ও action-এর জন্য server-side client",
      "body": [
        "পেজ, server action আর route handler `next/headers`-এর `cookies()`-এর সঙ্গে বাঁধা দ্বিতীয় একটি client ব্যবহার করে। এর `setAll` লেখার চেষ্টা করে এবং ব্যর্থতা নীরবে উপেক্ষা করে, সঙ্গে একটি comment যা কারণ ব্যাখ্যা করে: Server Component থেকে call হলে cookie read-only, আর proxy আগেই সেগুলো refresh করে ফেলেছে। এই জুটি, একটি proxy যা লেখে আর একটি server client যা component-এ কেবল পড়ে, এটাই পুরো session ব্যবস্থা।",
      ],
    },
    {
      "heading": "authorisation থাকে প্রতিটি পেজ ও route-এ",
      "body": [
        "proxy কখনো ঠিক করে না কে ঢুকতে পারবে। প্রতিটি admin পেজ ও server action `requireAdmin()` call করে, যা যাচাই ব্যর্থ হলে login পেজে redirect করে, আর প্রতিটি admin API route `getAdmin()` call করে 401 ফেরত দেয়। দুটিই cookie-বাঁধা client আর `getUser()` ব্যবহার করে, যা cookie-র বিষয়বস্তুর ওপর ভরসা না করে Supabase-এর সঙ্গে token যাচাই করে।",
        {
          "caption": "lib/server/admin.ts থেকে।",
        },
        "সাইন ইন থাকাই যথেষ্ট নয়: ব্যবহারকারীকে হতে হবে configure করা একমাত্র admin email, এবং সেই email confirmed হতে হবে। এখানে এটি স্বাভাবিকের চেয়ে বেশি গুরুত্বপূর্ণ, কারণ এই Supabase প্রজেক্টটি আরেকটি অ্যাপের সঙ্গে শেয়ার করা, তাই এর user list কেবল rukon-link-এর নয়।",
        "proxy-র বাইরে authorisation রাখার ডকুমেন্টেশন মানার বাইরেও একটি ব্যবহারিক সুবিধা আছে। কোনো route matcher-এ বাদ পড়লে, বা ভবিষ্যতে `/admin`-এর বাইরে কোনো route যোগ হলে, সেটি অরক্ষিত পেজ হয়ে যেতে পারে না, কারণ যাচাইটি আছে ডেটা পরিবেশনকারী কোডে, তার সামনের কোনো filter-এ নয়। admin layout-এর metadata-ও এটিকে noindex চিহ্নিত করে, আর `robots.ts`-এ admin অংশ ও API সার্চ ইঞ্জিন থেকে বাদ রাখা হয়েছে। প্রজেক্টটির বর্ণনা আছে [rukon-link প্রজেক্ট পেজ](/work/rukon-link)-এ।",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
