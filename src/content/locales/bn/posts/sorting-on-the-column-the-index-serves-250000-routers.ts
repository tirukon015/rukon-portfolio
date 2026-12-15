// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Index যে column serve করে তাতে sort: 250,000 router-এ 160 ms থেকে 1 ms-এর নিচে",
  "description": "RPOMS Registry পেজ timestamp-এর একটি text কপিতে sort করত, তাই আসল column-এর index কখনো ব্যবহার হয়নি। 250,000-row কপিতে মাপা সমাধান: একটি ORDER BY ও একটি read deadline।",
  "tags": [
    "PostgreSQL",
    "Index",
    "Query performance",
    "EXPLAIN",
    "Pagination",
    "Next.js",
  ],
  "seoTitle": "Index দিয়ে sort: 250,000 row-এ 160 ms থেকে 1 ms-এর নিচে",
  "sections": [
    {
      "heading": "2,928 row-এর জন্য তৈরি একটি registry, পরিকল্পনা 250,000-এর",
      "body": [
        "[RPOMS](/work/rpoms)-এর Registry প্রতিটি গৃহীত router-কে তার model, box ও তারিখ সহ তালিকাভুক্ত করে। production-এর live table-এ আছে 2,928টি router এবং একটি historical archive-এ 8,332টি; প্রোগ্রামের KAON ও Huawei unit-এর archive 250,000 পর্যন্ত, আর এর import tooling October-এর মাঝামাঝি একটি বিচ্ছিন্ন কপিতে তৈরি ও মুখোমুখি তুলনা করে মাপা হয়েছিল। সেই import কখনো চালানোর আগে, যে পেজ ফলাফল তালিকাভুক্ত করবে, সেটি scale করে কি না জানা দরকার ছিল, আর একই সপ্তাহের দুটি ঘটনা বলেছিল যে করে না।",
        "12 October ধীর configuration badge-এর কারণে Registry পেজ time out হয়েছিল, আর 18 October এর তালিকা, মোট সংখ্যা ও নামের read আবার সীমা ছাড়িয়েছিল। দুটিই ঠিক করা হয়েছিল read-গুলোকে পেজের আট সেকেন্ডের deadline-এর মধ্যে বেঁধে দিয়ে, তাই পেজ ঝুলে না থেকে বলে যে একটি অংশ লোড করা যায়নি। একটি ধীর query-র জন্য এটিই সঠিক আচরণ, কিন্তু এটি দ্রুত query নয়।",
      ],
    },
    {
      "heading": "যে sort index-কে ফেলে দিয়েছিল",
      "body": [
        "তালিকার query router-এর তৈরির timestamp দুবার select করত: একবার column হিসেবে, আর একবার প্রদর্শনের জন্য text হিসেবে format করে। ORDER BY ব্যবহার করত text alias। PostgreSQL মূল timestamp-এর B-tree index থেকে হিসাব করা একটি text মানের ওপর ORDER BY serve করতে পারে না, তাই planner মিলে যাওয়া row-গুলো পড়ত, format করত, এবং প্রথম পেজ নেওয়ার আগে ফলাফল memory-তে sort করত। 2,928 row-এ এর খরচ সামান্য। একটি বিচ্ছিন্ন কপিতে 250,000 row-এ প্রথম পেজের জন্য প্রতিবার এতে লাগত 160 থেকে 200 ms।",
        "সমাধান একটি clause: table-এর created_at column-এ sort করা, যেটি idx_routers_created আগে থেকেই কভার করে। planner এখন index ক্রম অনুযায়ী হেঁটে যায় এবং পেজের আকারে পৌঁছে থেমে যায়, এ কারণেই একই 250,000-row কপিতে প্রথম পেজের query এক millisecond-এর নিচে নেমে আসে। row-গুলো আগের মতোই একই ক্রমে ফেরত আসে; ISO-আকারের format-এ format করা text-এর sort আর timestamp-এর sort একই ফল দেয়, আর test-গুলো তা যাচাই করে।",
        {
          "steps": [
            "আগে: SELECT created_at, to_char(created_at) AS created_text ... ORDER BY created_text",
            "Planner: sort-এর জন্য index অব্যবহারযোগ্য; sequential read, in-memory sort, তারপর LIMIT",
            "এর বদলে ORDER BY created_at",
            "Planner: ক্রম অনুযায়ী index scan, LIMIT-এ থামে",
            "একটি বিচ্ছিন্ন কপিতে 250,000 row-এ 160 থেকে 200 ms হয়ে যায় 1 ms-এর নিচে",
          ],
          "caption": "পরিবর্তনটি ORDER BY-তে, index-এ নয়।",
        },
      ],
    },
    {
      "heading": "Production-এ নয়, কপিতে মাপা",
      "body": [
        "এর কিছুই production-এর বিপরীতে মাপা হয়নি। 250,000-row-এর সংখ্যাগুলো এসেছে historical import benchmark-এর জন্য তৈরি একটি বিচ্ছিন্ন কপি থেকে, যেখানে দুটি design, membership filter সহ একটি shared table এবং একটি আলাদা database, একই query দিয়ে মুখোমুখি তুলনা করা হয়েছিল। একই ব্যবস্থাই ORDER BY পরিবর্তনের আগে ও পরে registry-র সময় মেপেছে, আর সে কারণেই দুটি সংখ্যা তুলনীয়।",
        "read deadline থেকে যায়। কোন অংশ লোড হয়নি তা জানানো একটি সীমাবদ্ধ read হলো অপ্রত্যাশিত একটি query ধীর হলে কী হবে, সেই প্রশ্নের সঠিক উত্তর, আর index সমাধান একটি ভিন্ন প্রশ্নের উত্তর: প্রত্যাশিত একটি query কেন ধীর ছিল। যে release সমাধানটি নিয়ে এসেছিল, সেটি application-কে production-এ schema তৈরি বা পরিবর্তন করতেও অস্বীকার করিয়েছে, তাই পেজ serve করা index-টি একটি migration ফাইল উদ্দেশ্যমূলকভাবে তৈরি করেছে, application কোনো cold start-এ যোগ করেনি।",
        {
          "items": [
            "index যে column কভার করে, তাতে sort করুন; তা থেকে হিসাব করা একটি alias planner-এর কাছে ভিন্ন একটি expression।",
            "বর্তমান নয়, লক্ষ্য row সংখ্যা সহ একটি কপিতে মাপুন।",
            "deadline রেখে দিন: একটি দ্রুত query আর একটি সৎ timeout দুটি আলাদা নিশ্চয়তা।",
          ],
        },
      ],
    },
  ],
};
