// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "নিজে বানাইনি এমন web system রক্ষণাবেক্ষণ: ছোট, সীমিত সমাধান",
  "description": "অন্য developer-এর তৈরি Next.js inventory app-এ তিনটি ছোট সমাধান: lazily load হওয়া Excel library, প্রথম load-এ duplicate fetch, এবং reset-password redirect, review-যোগ্য রেখে।",
  "tags": [
    "Next.js",
    "React",
    "রক্ষণাবেক্ষণ",
    "Code Review",
    "Dynamic Import",
    "Supabase Auth",
  ],
  "seoTitle": "নিজে বানাননি এমন Next.js app রক্ষণাবেক্ষণ",
  "sections": [
    {
      "heading": "পরিস্থিতি: যে সিস্টেম আমি সাপোর্ট করি কিন্তু লিখিনি",
      "body": [
        "প্রযুক্তি কোম্পানিটির inventory system, [ITMS](/work/itms), একটি Next.js, TypeScript ও Supabase application, যা 2026 সালে কোম্পানির আরেকজন developer তৈরি করেছেন, যখন আমি অন্য প্রজেক্টে ব্যস্ত ছিলাম। এটি চালু হওয়ার পর থেকে আমি সমস্যা খুঁজে বের করি, ত্রুটি ঠিক করি ও উন্নতি করি, এবং application-টিতেই পরিবর্তন দরকার হলে developer-এর সাথে কাজ করি। এর আগে আমি যে Excel tracker-এর জায়গা এটি নিয়েছে সেটিতে কাজ করেছি ও রক্ষণাবেক্ষণ করেছি, তাই প্রক্রিয়াটি আমি ভালো জানি, codebase তুলনামূলক কম।",
        "এই মিশ্রণই ঠিক করে আমি এটি কীভাবে বদলাই। এই নিবন্ধ আমার printing integration-এর একই branch থেকে তিনটি ছোট সমাধান দেখায়, যে integration-এর বর্ণনা আছে [বিদ্যমান Next.js app-এ label printing যোগ করা](/blog/adding-label-printing-to-a-nextjs-app-through-a-relay-page) লেখায়। এতে সেই অভ্যাসগুলোও আছে যা এ ধরনের পরিবর্তন সিস্টেমের developer-এর জন্য গ্রহণ করা সহজ রাখে। branch-এর কিছুই এখনো merge হয়নি।",
      ],
    },
    {
      "heading": "সমাধান 1: কেউ export করলে তবেই Excel library load করা",
      "body": [
        "ITMS-এর table-গুলো একটি export panel ভাগ করে নেয়, যা বর্তমান row-গুলো একটি .xlsx file হিসেবে save করতে পারে। panel-টি module-এর শুরুতে SheetJS import করত, তাই table render করা প্রতিটি পেজ spreadsheet library-টি পাঠাত, কেউ কখনো Export চাপুক বা না চাপুক।",
        "সমাধানটি import-কে click handler-এর ভেতরে সরিয়ে নেয়। একটি dynamic `import()` bundler-কে library-টি আলাদা chunk-এ ভাগ করতে বলে, যা প্রথম ব্যবহারে fetch হয়:",
        {
          "caption": "Diff, সংক্ষিপ্ত। import-এর পরে কিছুই বদলায়নি।",
        },
        "Function-এর বাকি অংশ অপরিবর্তিত, কারণ dynamic import থেকে পাওয়া namespace object-এর আকৃতি static-টির মতোই। আকারের পার্থক্য আমি মাপিনি, তাই কোনো সংখ্যা বলছি না। তবে দিকটি নিশ্চিত: একটি মাত্র button-এর জন্য থাকা একটি বড় library আর প্রতিটি table-এর সাথে load হয় না। খরচ হলো প্রথম export-এ একটু দেরি, যা দিনে কয়েকবার নেওয়া একটি action-এর জন্য গ্রহণযোগ্য।",
      ],
    },
    {
      "heading": "সমাধান 2: প্রথম load-এ device list দুবার fetch হতো",
      "body": [
        "Device list আসে একটি shared hook, `useDevices`, থেকে। hook-টি mount হওয়ার সময় নিজের `useEffect`-এ list fetch করত। এটি ব্যবহার করা প্রতিটি পেজও নিজের mount effect-এ `fetchDevices` call করত: dashboard, device list, workflow view, aged-devices পেজ এবং analytics পেজ। তাই প্রতিটি প্রথম load একই request দুবার পাঠাত।",
        "এটি ঠিক করার দুটি উপায় ছিল: পেজগুলোর call সরানো, অথবা hook-এরটি সরানো। আমি hook-এরটি সরিয়েছি। পেজগুলো ভিন্ন ভিন্ন argument পাঠায় (কিছু একটি stage, কিছু কিছুই না) এবং কিছু চাহিদামতো আবার fetch-ও করে, তাই কী load হবে সেই সিদ্ধান্ত পেজেরই। ওদের call সরালে একটি বাঁচাতে পাঁচটি file বদলাতে হতো। hook-এ effect যেখানে ছিল সেখানে একটি comment রাখা আছে, যাতে চুক্তিটি লেখা থাকে: প্রাথমিক load প্রতিটি পেজ নিজে চালু করে।",
        "সেই comment দেখতে যতটা মনে হয় তার চেয়ে বেশি গুরুত্বপূর্ণ। নতুন নিয়ম হলো, hook ব্যবহার করা ভবিষ্যতের কোনো পেজকে mount-এ নিজেই fetch করতে হবে, এবং hook-টি পরের যিনি পড়বেন, যিনি মূল developer-ও হতে পারেন, তাঁকে যেন এটি আবার আবিষ্কার করতে না হয়।",
      ],
    },
    {
      "heading": "সমাধান 3: signed-in ব্যবহারকারীদের reset-password থেকে ফিরিয়ে দেওয়া হতো",
      "body": [
        "Middleware path-গুলোকে public (login, register) ও protected (dashboard, audit, devices) এই দুই ভাগে সাজায়। public পেজে যাওয়া signed-in ব্যবহারকারীকে এটি dashboard-এ পাঠিয়ে দেয়, যা login ও register-এর জন্য ঠিক। `/reset-password`-ও public তালিকায় ছিল, তাই একজন signed-in ব্যবহারকারী কখনো সেখানে পৌঁছাতে পারতেন না। password-recovery flow সাধারণত ব্যবহারকারীকে আগে থেকেই একটি session-সহ নিয়ে আসে, তাই reset পেজই ঠিক সেই জায়গা যেখানে একজন signed-in ব্যবহারকারীর থাকা দরকার।",
        "সমাধানটি reset-password-কে public তালিকা থেকে সরিয়ে একটি নিজস্ব শাখা দেয়, যা request-টিকে যেতে দেয়। স্পষ্ট শাখাটি এমন কিছু করে না যা fall-through করত না, কিন্তু এটি লিখে রাখে যে reset-password ইচ্ছাকৃতভাবে public-ও নয়, protected-ও নয়, যা না হলে পরে যেকোনো তালিকায় সম্পাদনা এটিকে উল্টে দিতে পারত।",
      ],
    },
    {
      "heading": "কোডের মালিকের কাছে আমি কীভাবে পরিবর্তনগুলো গ্রহণযোগ্য রাখি",
      "body": [
        "এই সমাধানগুলোর কোনোটিই চতুর নয়। এগুলো review করা সহজ হয় যেভাবে সাজানো হয়েছে তার জন্য, এবং অন্য developer-এর codebase-এ কাজ করা যে কাউকে আমি এই অভ্যাসটি সুপারিশ করব:",
        {
          "items": [
            "প্রতি commit-এ একটি বিষয়, এমন message-সহ যা বলে কী ও কেন: \"remove duplicate initial device fetch\", আর কারণ body-তে। প্রতিটি আলাদাভাবে গ্রহণ, revert বা প্রশ্ন করা যায়।",
            "Branch-এ কাজ করুন এবং মালিককে merge করতে দিন। যে application-এর কাঠামোর দায়িত্ব অন্য কারো, সেখানে আমি পরিবর্তন push করি না। printing integration ও এই সমাধানগুলো ঠিক এই কারণেই একটি branch-এ আছে।",
            "ন্যূনতম পরিবর্তন করুন, বিদ্যমান ধাঁচে। export সমাধান function-এর কাঠামো রাখে। hook সমাধান তিনটি লাইন মুছে একটি comment যোগ করে। কোনো অসম্পর্কিত reformatting সাথে আসে না যা diff-এ আসল পরিবর্তনকে চাপা দেবে।",
            "যা আছে তা পুনরায় ব্যবহার করুন। printing-এর কাজে যখন একটি device-এর সর্বশেষ save করা সংস্করণ দরকার হলো, drawer-এর state hook unsaved-change শনাক্ত করার জন্য আগে থেকেই সেটি রাখছিল। সেটি ফেরত দেওয়া ছিল এক লাইনের কাজ, যেখানে state-এর একটি সমান্তরাল কপি হতো bug-এর নতুন উৎস।",
            "পরের পাঠক যেখানে তাকাবেন সেখানে নোট রাখুন: কোডে (hook-এর comment) এবং commit message-এ, শুধু chat-এ নয়।",
          ],
        },
        "এটি [Deployment-এর পরে সিস্টেম রক্ষণাবেক্ষণ কেন গুরুত্বপূর্ণ](/blog/why-system-maintenance-matters-after-deployment) লেখার রক্ষণাবেক্ষণ থেকে ভিন্ন ধরনের, যা আমার নিজের তৈরি একটি সিস্টেম নিয়ে। সেখানে নকশা ভুল হলে আমি তা বদলাতে পারি। এখানে নকশা অন্য কারো, এবং আমার কাজ হলো নকশার ভেতরে থেকে এটিকে আরও ভালোভাবে চালানো, এবং বড় কিছু হলে চুপচাপ নতুন করে না লিখে এর developer-এর কাছে তোলা।",
      ],
    },
  ],
};
