// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Migration-এর আগে কোড ship হলে: একবারে এক schema স্তর নামা",
  "description": "অপেক্ষমাণ migration যে column যোগ করবে, তা select করায় PostgREST-এ লাইব্রেরির প্রতিটি read ব্যর্থ হতো। সমাধানটি একবারে এক migration স্তর নামে, তাই deploy-এর ক্রম আর গুরুত্বপূর্ণ থাকে না।",
  "tags": [
    "PostgreSQL",
    "PostgREST",
    "Supabase",
    "Migration",
    "Deployment",
    "Python",
  ],
  "seoTitle": "Schema skew: migration-এর আগে deploy হওয়া কোড",
  "sections": [
    {
      "heading": "সমস্যা: কোড আর schema একই মুহূর্তে বদলায় না",
      "body": [
        "database আছে এমন প্রতিটি application-এ একটি সময়সীমা থাকে, যখন কোড আর schema একমত নয়। migration চলে deploy-এর আগে, বা পরে, বা কেউ একদিন সেটা ভুলে যায়। এই নিবন্ধটি তাঁদের জন্য, যাঁরা PostgREST-এর মাধ্যমে PostgreSQL থেকে পড়েন, Supabase সহ, যেখানে ওই সময়সীমা পুরো একটি feature বসিয়ে দিতে পারে। এটি একটি regression, যা আমি [ResearchForge](/work/researchforge)-এ production-এ ship করেছিলাম, আর এর জন্য লাগা দুটি সমাধান।",
      ],
    },
    {
      "heading": "যা ভেঙেছিল: একটি অনুপস্থিত column প্রতিটি read ব্যর্থ করেছিল",
      "body": [
        "Migration 004 `analyses` table-এ চারটি provenance column যোগ করেছিল: `model_provider`, `fallback_used`, `fallback_provider` এবং `processing_time_ms`। research library পড়ার কোড আপডেট করা হয়েছিল, যাতে embedded `analyses(...)` resource-এ এগুলো select করে, আর তা deploy করা হয়েছিল। migration তখনও চালানো হয়নি।",
        "PostgREST যে column খুঁজে পায় না, তা বাদ দেয় না। অনুপস্থিত column-এর নাম থাকা একটি select পুরো request-কে PostgreSQL error 42703, `undefined_column`, দিয়ে ব্যর্থ করে। ফলে library-র প্রতিটি read error ফেরত দিল, backend সেটাকে 502-তে রূপান্তর করল, আর প্রত্যেক ব্যবহারকারীর My Papers ফাঁকা হয়ে গেল। চারটি metadata field পুরো library অফলাইন করে দিয়েছিল। এটি ধরা পড়েছিল deploy-এর ঠিক পরেই production-এ, review-তে নয়।",
      ],
    },
    {
      "heading": "প্রথম সমাধান: 42703 শনাক্ত করে কম চাওয়া",
      "body": [
        "repository এখন ঠিক ওই error চেনে এবং একটি internal `_SchemaBehindError` raise করে। read-এর পথগুলো, অর্থাৎ paper-এর তালিকা, একটি paper আনা এবং একটি review-এর জন্য paper আনা, পুরোনো column তালিকা দিয়ে আবার চেষ্টা করে। save করার সময় নতুন key-গুলো বাদ দিয়ে তবুও analysis লেখা হয়, কারণ analysis তার সম্পর্কিত metadata-র চেয়ে বেশি গুরুত্বপূর্ণ।",
        "দুটি খুঁটিনাটি এই সমাধানকে নতুন সমস্যা হতে দেয় না। শুধু 42703-ই retry চালু করে: সম্পর্কহীন একটি 400 এখনও ব্যর্থ হয়, নইলে আসল একটি query বাগ চিরকাল retry হয়ে সুস্থ বলে রিপোর্ট হতো। আর এই আবিষ্কার একটি module-level variable-এ মনে রাখা হয়, তাই এর খরচ প্রতি request-এ নয়, প্রতিটি warm serverless প্রসেসে একটি বাড়তি round trip। এটি শুধু নিচেই নামে, কারণ একটি column থাকার পর আর হারিয়ে যায় না, আর একটি cold start এটি আবার শেখে, তাই migration-এর পরে deploy করলে কোনো হস্তক্ষেপ ছাড়াই column-গুলো ধরা পড়ে।",
      ],
    },
    {
      "heading": "দ্বিতীয় বাগ: fallback ছিল সব বা কিছুই না",
      "body": [
        "কয়েক ঘণ্টা পর migration 005 আরও একটি column, `cache_hit`, যোগ করতে যাচ্ছিল। 005 চালানোর আগে এই পরিবর্তন deploy করা নিরাপদ কি না যাচাই করতে গিয়ে প্রথম সমাধানের একটি ত্রুটি দেখা গেল: যেকোনো একটি column অনুপস্থিত হওয়া মাত্র এটি সব provenance column বাদ দিত।",
        "Production ঠিক সেই অবস্থায় ছিল, যা এটিকে উন্মোচিত করত: 004 প্রয়োগ করা, 005 নয়। প্রথম read `cache_hit`-এ ব্যর্থ হতো, আর retry 004-এর চারটি column-ও ছেড়ে দিত, যেগুলো database-এ ঠিকঠাক ছিল। 005 না চলা পর্যন্ত My Papers-এর প্রতিটি entry তার provider badge হারাত। ship হওয়ার আগেই এটি ধরা পড়েছিল।",
      ],
    },
    {
      "heading": "যে design টিকে গেল: migration অনুযায়ী স্তর",
      "body": [
        "ঐচ্ছিক column-গুলোকে যে migration এগুলো এনেছে, সেই অনুযায়ী দলবদ্ধ করা হয়েছে, আর একটি ব্যর্থতায় ঠিক এক স্তর নিচে নামা হয়:",
        {
          "caption": "src/db/supabase.py থেকে সরলীকৃত। embed base column-গুলো আর বর্তমান স্তর পর্যন্ত সব স্তর চায়।",
        },
        {
          "head": [
            "স্তর",
            "অনুরোধ করা column",
            "যে database অবস্থার জন্য",
          ],
          "rows": [
            [
              "2",
              "Base, 004-এর provenance, 005-এর cache_hit",
              "সম্পূর্ণ migrated",
            ],
            [
              "1",
              "Base এবং 004-এর provenance",
              "004 প্রয়োগ করা, 005 নয়",
            ],
            [
              "0",
              "শুধু base column",
              "কোনোটিই প্রয়োগ করা নয়",
            ],
          ],
        },
        "write-ও একই নিয়ম মানে। database-এ যে স্তর নেই, তা insert-এ NULL হিসেবে পাঠানো হয় না, বাদ দেওয়া হয়, কারণ PostgREST অস্তিত্বহীন column-এর নাম থাকা INSERT-ও প্রত্যাখ্যান করে, আর একটি অনুপস্থিত column পুরো write ব্যর্থ করে দিত। read ইতিমধ্যে এই field-গুলোর জন্য `.get()` ব্যবহার করে, তাই এগুলো অনুরোধ না করা হলে না থাকাটা ক্ষতিকর নয়।",
        "regression test-টির নাম `test_only_the_MISSING_tier_is_dropped`। এটি নিশ্চিত করে যে শুধু `cache_hit` অনুপস্থিত থাকলে `model_provider` এখনও অনুরোধ করা হয়, আর প্রথম implementation-এর বিপরীতে এটি ব্যর্থ হয়।",
      ],
    },
    {
      "heading": "যে বৈশিষ্ট্যটি থাকা দরকার",
      "body": [
        "স্তরগুলো থাকায় কোড migration-এর আগে বা পরে ship হতে পারে, আর কোনো ক্রমেই database-এ আসলে যা আছে তার কিছু হারায় না। design করার লক্ষ্য এটিই, \"আগে migration চালান\" লেখা এমন একটি deploy checklist নয়, যা কারো মনে রাখার ওপর নির্ভর করে। additive migration-ও সাহায্য করে: ResearchForge-এর migration-গুলো table ও column বাদ না দিয়ে যোগ করে, তাই পুরোনো কোড নতুন schema-র বিপরীতে কাজ করতে থাকে, আর এই fallback উল্টো দিকটা সামলায়।",
        "এটি একটি ছোট উদাহরণও যে কেন অনেক আসল engineering হয় maintenance-এ, যা [Why System Maintenance Matters After Deployment](/blog/why-system-maintenance-matters-after-deployment)-এর যুক্তি। migration 005 যে cache এনেছিল, তার বিবরণ আছে [Caching LLM Analyses by Content Hash](/blog/caching-llm-results-by-content-hash-without-leaking-uploaders) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
