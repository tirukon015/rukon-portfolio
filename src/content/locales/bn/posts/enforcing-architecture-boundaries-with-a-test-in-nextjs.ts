// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একটি test file দিয়ে Next.js app-এ architecture-এর সীমানা বজায় রাখা",
  "description": "একটি Vitest file যা source tree পড়ে এবং fail করে, যখন client component server code import করে, admin route auth guard বাদ দেয়, বা কোনো minifier-ঝুঁকি ফিরে আসে।",
  "tags": [
    "Next.js",
    "Vitest",
    "Architecture Tests",
    "TypeScript",
    "নিরাপত্তা",
    "টেস্টিং",
  ],
  "seoTitle": "একটি test দিয়ে Next.js-এ import-এর সীমানা বজায় রাখা",
  "sections": [
    {
      "heading": "যে নিয়ম ভাঙলেও চোখে পড়ে না",
      "body": [
        "এটি তাঁদের জন্য, যাঁদের architecture-এর নিয়ম কেবল একটি README-তে বা reviewer-দের মাথায় থাকে। কিছু নিয়ম ভাঙলে জোরালোভাবে fail করে। একটি type error build থামিয়ে দেয়। অন্যগুলো নিঃশব্দে fail করে। database module import করা একটি client component তখনো build হতে ও কাজ করতে পারে, অথচ এমন code ship করে যা করার কথা নয়। auth check ভুলে যাওয়া একটি admin route একজন admin-এর জন্য নিখুঁতভাবে কাজ করে, এবং বাকি সবার জন্যও।",
        "[RPOMS AI](/work/rpoms-ai)-তে যখন আমি প্রথম এই test যোগ করি, commit message সরাসরি বলেছিল: যে নিয়ম কেউ যাচাই করে না, তা এক মাসের মধ্যে ভাঙা হয়। file-টি `src/lib/boundaries.test.ts`। এটি কোনো ESLint plugin বা dependency-graph tool ব্যবহার করে না। এটি `src` ঘুরে দেখে, প্রতিটি `.ts` ও `.tsx` file text হিসেবে পড়ে, একটি regex দিয়ে import specifier বের করে, এবং assert করে।",
        {
          "caption": "static ও dynamic import, সাধারণ string হিসেবে বের করা।",
        },
      ],
    },
    {
      "heading": "সর্বজনীন page আলাদা থাকে",
      "body": [
        "সর্বজনীন checker তিনটি file: page, checker component ও root layout। test ঠিক এই তিনটিই খুঁজে পায়, সংখ্যা বদলালে fail করে, তাই একটি rename নিঃশব্দে যাচাই এড়াতে পারে না। তারপর এটি assert করে যে এগুলোর কোনোটিই `@/lib/`-এর অধীনে কিছু বা কোনো admin path import করে না। সর্বজনীন page ভুলবশতও database, auth বা admin system-এ পৌঁছাতে পারে না, এবং ছোট থাকে।",
      ],
    },
    {
      "heading": "Client component কখনো server code বা secret ছোঁয় না",
      "body": [
        "client component খুঁজে পাওয়া যায় তাদের প্রথম লাইন দিয়ে, `\"use client\"` directive। অন্তত ছয়টি থাকতেই হবে, যা শনাক্তকরণ নিঃশব্দে কিছুই না মেলানোর বিরুদ্ধে একটি সুরক্ষা। এগুলোর ওপর দুটি নিয়ম প্রযোজ্য। কোনোটিই server-only module-এর একটি তালিকা থেকে import করতে পারবে না: database layer, environment access, API helper, audit logging, current-user resolution, admin bootstrap, active-model resolver এবং inference pipeline। এবং কোনোটিতেই `process.env` থাকতে পারবে না।",
        "দ্বিতীয় নিয়মটি ইচ্ছা করেই প্রয়োজনের চেয়ে কঠোর। Next.js কেবল `NEXT_PUBLIC_` variable client bundle-এ inline করে, তাই অন্য read-গুলো শুধু undefined হতো। কিন্তু একটি client component environment variable পড়ছে মানে কেউ একটি secret ভুল দিকে সরাতে যাচ্ছেন। আগেভাগে fail করা পরে review করার চেয়ে সস্তা।",
      ],
    },
    {
      "heading": "প্রতিটি admin handler guard দিয়ে শুরু হয়",
      "body": [
        "admin API থাকে `src/app/api/admin/`-এর অধীনে। সেখানকার প্রতিটি `route.ts`-এর জন্য test প্রতিটি export করা `GET`, `POST`, `PUT`, `PATCH` বা `DELETE` handler খুঁজে বের করে এবং যাচাই করে যে তার body-র প্রথম 400 character-এ হুবহু guard লাইনটি আছে:",
        {
          "caption": "test যে pattern দাবি করে (যেকোনো permission নাম গ্রহণযোগ্য)।",
        },
        "এটি একটি text-ভিত্তিক যাচাই, তাই আকার নিয়ে কঠোর। এটি একটি সুবিধা: guard লেখার একটি উপায় মানে review-তে খোঁজার একটি জিনিস। `guard()` cross-origin write-ও প্রত্যাখ্যান করে, এবং 401 বা 403-এর বদলে 404 উত্তর দেয়, যাতে admin API নিজের অস্তিত্ব প্রকাশ না করে। test অন্তত বারোটি admin route খুঁজে পাওয়াও দাবি করে, আবারও যাতে একটি সরানো folder এটিকে কিছুই-না-যাচাই করা test-এ পরিণত করতে না পারে। একটি [সম্পর্কিত লেখা](/blog/testing-every-nextjs-api-route-refuses-without-session) একই ধারণার runtime সংস্করণ দেখায়: session ছাড়া প্রতিটি route call করা।",
        "admin page-গুলোও একই আচরণ পায়। login page ছাড়া `src/app/admin/`-এর অধীনে প্রতিটি page অবশ্যই `(panel)` route group-এর ভেতরে থাকবে, এবং সেই group-এর layout-কে অবশ্যই `await requireAdmin()` call করতে হবে। এক folder উঁচুতে তৈরি একটি নতুন admin page suite fail করায়।",
      ],
    },
    {
      "heading": "সর্বজনীন response কখনো ভেতরের তথ্য ফাঁস করে না",
      "body": [
        "check endpoint তার response একটি object literal-এ তৈরি করে। test সেই literal থেকে route source-এর বাকি অংশ কেটে নেয় এবং assert করে যে তাতে `trace`, `modelId`, `photoId`, `evidence` বা `clientHash`-এর উল্লেখ নেই। এটি স্থূল। কিন্তু এর মানে সর্বজনীন response-এ ভেতরের reasoning trace বা model-এর পরিচয় যোগ করা একটি সচেতন কাজ হতে হবে, যা একটি test-ও সম্পাদনা করে। এটি বাকি [upload hardening](/blog/hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding)-এর সঙ্গে খাপ খায়।",
      ],
    },
    {
      "heading": "একটি compiler-ঝুঁকি test হিসেবে আটকে রাখা",
      "body": [
        "শেষ নিয়মটি সবচেয়ে নির্দিষ্ট, এবং এটি এসেছিল একটি production ব্যর্থতা থেকে। postgres.js-এ আপনি একটি client-এর ওপর tagged template হিসেবে query চালান। বন্ধনীতে মোড়া একটি await-এর ওপর tagged template হিসেবে লেখা code প্রতিটি test পাস করেছিল, যেগুলো esbuild দিয়ে চলে। Next.js-এর production minifier এটিকে template-এর আগে `await await db()` হিসেবে নতুন করে লিখেছিল, যা client-এর বদলে Promise-কে tag করেছিল, এবং production crash করেছিল।",
        "সমাধান ছিল আগে client-কে একটি variable-এ bind করা। test নিশ্চিত করে যে pattern-টি কখনো ফিরে না আসে: `src`-এর যেকোনো জায়গায় বন্ধনীতে মোড়া একটি `await` call-এর ঠিক পরে একটি template literal থাকলে এটি fail করে। যখন একটি bug একটি একক লাইন নয়, code-এর একটি আকৃতি, তখন source-scan করা একটি test সবচেয়ে সস্তা স্থায়ী সমাধান।",
      ],
    },
    {
      "heading": "এই পদ্ধতি যা করে না",
      "body": [
        "text ও regex যাচাই অস্বাভাবিক formatting-এ বোকা বনতে পারে, এবং এগুলো re-export বোঝে না: একটি client component যদি নিরীহ-দেখতে একটি module import করে, যা নিজেই database import করে, তা পাস করে যাবে। এগুলো কেবল সেটুকুই যাচাই করে, যা কেউ লিখে রাখার কথা ভেবেছিলেন। file-এর মূল সংস্করণে আরও কয়েকটি নিয়ম ছিল, যার মধ্যে একটি ছিল আলাদা RPOMS system-কে reference করার বিরুদ্ধে এবং একটি dependency tree-তে ML library-র বিরুদ্ধে। বর্তমান file এখানে তালিকাভুক্ত সীমানাগুলোতে মনোযোগ দেয়। এই সীমার মধ্যে এটি দ্রুত, কোনো tooling লাগে না, এবং প্রতিটি test pass-এ চলেছে। RPOMS AI deploy করা আছে, কিন্তু production-এ কোনো model সক্রিয় নেই এবং এটি আসল লাইনের ছবিতে ব্যবহার হয়নি।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রজেক্ট",
    },
  ],
};
