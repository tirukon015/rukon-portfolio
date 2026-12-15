// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "ভুল Supabase key ব্যর্থ হয় না। এটি 200 আর শূন্য row দেয়।",
  "description": "Secret key-এর জন্য রাখা server slot-এ একটি publishable Supabase key: প্রতিটি read সফল হলো কোনো row ছাড়া, dashboard আত্মবিশ্বাসী শূন্য দেখাল, health check বলল সব ঠিক।",
  "tags": [
    "Supabase",
    "Row Level Security",
    "Configuration",
    "Health Check",
    "Python",
  ],
  "seoTitle": "Supabase publishable key খালি ফলাফল দেয়",
  "sections": [
    {
      "heading": "লক্ষণ: একটি খালি library, যা আসলে খালি ছিল না",
      "body": [
        "আপনার Supabase-নির্ভর server যদি এমন table-এর জন্য HTTP 200 সহ একটি খালি array return করে যেগুলোতে row আছে বলে আপনি জানেন, আর insert 401 দিয়ে ব্যর্থ হয়, তাহলে অন্য কিছু দেখার আগে কোন environment variable-এ কোন key আছে তা দেখুন। [ResearchForge](/work/researchforge)-এ, অর্থাৎ FastAPI backend-সহ একটি বিশ্ববিদ্যালয় প্রকল্পে, এটি কীভাবে ঘটেছিল এবং কেন সমাধানটি শুধু একটি নতুন key নয় বরং একটি code পরিবর্তন ছিল, এটি তা নিয়ে একটি ছোট নোট।",
        "Deploy করা dashboard-এ লেখা ছিল \"Papers Analysed: 0, Research Gaps: 0, Saved Papers: 0\"। Health endpoint library-কে connected হিসেবে report করছিল। দেখে মনে হচ্ছিল কোনো ডেটা ছাড়া একটি নতুন deployment। দুটি কাজের session ধরে এটি এভাবেই টিকে ছিল, কারণ বিশ্বাসযোগ্য দেখায় এমন সংখ্যা নিয়ে কেউ অনুসন্ধান করে না।",
      ],
    },
    {
      "heading": "কারণ: server slot-এ একটি browser key",
      "body": [
        "Environment variable-এর নাম ছিল `SUPABASE_SERVICE_ROLE_KEY`, আর এতে ছিল `sb_publishable_` দিয়ে শুরু হওয়া একটি key: Supabase-এর public, browser-এর জন্য নিরাপদ key। নাম বলছিল service role; মানটি ছিল ঠিক তার উল্টো।",
        "এটি ব্যর্থ হয়নি, আর পুরো সমস্যাটা এখানেই। Table-গুলোতে `user_id = auth.uid()` ধরনের Row Level Security policy ছিল। Publishable key থাকলে এবং কোনো user token না থাকলে `auth.uid()` হয় NULL, তাই কোনো row মেলে না। ফলে PostgREST প্রতিটি SELECT-এর উত্তর দিয়েছে 200 ও শূন্য row দিয়ে, এবং প্রতিটি INSERT 401 দিয়ে প্রত্যাখ্যান করেছে। Read-গুলোই বিপজ্জনক অর্ধেক: কোনো error হয় না, তাই interface \"0\" এমনভাবে দেখায় যেন এটি একটি খালি library সম্পর্কে মাপা তথ্য, অথচ সত্য ছিল server নিজের ডেটাই দেখতে পাচ্ছিল না।",
        {
          "label": "আয়নার প্রতিবিম্ব",
          "text": "পরের দিন ঠিক করা ResearchForge-এর ত্রুটিটি ছিল উল্টো: আসল service-role key বসানো থাকায় প্রতিটি policy bypass হচ্ছিল এবং ব্যবহারকারীরা প্রয়োজনের চেয়ে বেশি দেখতে পাচ্ছিলেন। সেই গল্পটি আছে [Every Policy Was Correct, and Every Policy Was Inert](/blog/every-policy-was-correct-and-every-policy-was-inert) লেখায়। এখানে policy-গুলো কাজ করছিল আর key কিছুই দেখতে পাচ্ছিল না। দুটোর শিক্ষা একই: কোন credential দিয়ে আপনি connect করেন, তা-ই ঠিক করে আপনার policy-গুলোর অর্থ কী।",
        },
      ],
    },
    {
      "heading": "সমাধান: কোনো request করার আগে key-এর ধরন যাচাই করুন",
      "body": [
        "Key বদলানো ছিল dashboard-এর একটি কাজ। Code পরিবর্তনটি ব্যর্থতাকে ডেটা বলে ভুল করা অসম্ভব করে দিয়েছে:",
        {
          "caption": "src/config.py থেকে সরলীকৃত।",
        },
        "`has_database` false হলে `/health` library-কে connected নয় হিসেবে report করে, library route-গুলো প্রয়োজনীয় key-এর ধরনের নাম উল্লেখ করে 503 দেয়, এবং শূন্যের বদলে dashboard-এর বিদ্যমান \"Not connected\" অবস্থা দেখা যায়। কোনো interface পরিবর্তন লাগেনি; interface আগে থেকেই \"not connected\" বলতে জানত। শুধু তাকে ভুল তথ্য দেওয়া হচ্ছিল।",
        "যাচাইটি একটি পরিচিত-ভুল prefix প্রত্যাখ্যান করে। এটি ইচ্ছাকৃতভাবে গ্রহণযোগ্য format-এর কোনো whitelist নয়: Supabase-এর নতুন key format-এর আগে তৈরি project-গুলোতে এখনো একটি legacy `service_role` JWT থাকে, এবং এটি ঠিক করতে গিয়ে সেগুলো ভেঙে দিলে একটি outage-এর বদলে আরেকটি আসত। 22টি test এটি cover করে, এর মধ্যে আছে যে statistics endpoint প্রমাণিত-দেখানো শূন্যের বদলে 503 return করে, এবং ব্যবহারকারীকে দেখানো কোনো বার্তায় key বা project host কোনোটিই থাকে না।",
      ],
    },
    {
      "heading": "দুটি সাধারণ নিয়ম",
      "body": [
        "একটি health check-এর report করা উচিত dependency-টি ব্যবহারযোগ্য কি না, কোনো variable set করা আছে কি না তা নয়। কিছুই পড়তে না পারা একটি server-এর পাশে \"Library: true\" কোনো health check না থাকার চেয়েও খারাপ ছিল, কারণ এটি অনুসন্ধানকে কারণ থেকে দূরে সরিয়ে দিয়েছিল।",
        "আর একটি খালি ফলাফলও একটি দাবি। \"আপনার কোনো paper নেই\" বাস্তব সম্পর্কে কিছু একটা বলে; যে deployment নিজের ডেটা দেখতে পায় না, তার এ কথা বলার অধিকার নেই। ঠিক এই কারণেই storage অনুপলব্ধ থাকলে ResearchForge 503 দেয়, এবং 0-এর বদলে \"Not connected\" দেখায়। পরে backend পরিবর্তন করা হয়েছে যাতে এটি server key দিয়ে নয়, sign in করা ব্যবহারকারী হিসেবেই user ডেটাতে পৌঁছায়, যা [ResearchForge কেস স্টাডি](/work/researchforge/case-study)-তে বর্ণনা করা হয়েছে।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
