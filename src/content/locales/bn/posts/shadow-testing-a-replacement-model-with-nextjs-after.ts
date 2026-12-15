// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Next.js after() দিয়ে বিকল্প মডেলের shadow test, ব্যবহারকারীকে অপেক্ষা না করিয়ে",
  "description": "RPOMS AI কীভাবে তৈরি, যাতে response পাঠানোর পর আসল request-এ একটি candidate মডেল চালায়, সে একমত হলো কি না লিখে রাখে, আর কখনো তা দেখায় না। এর চারপাশের lifecycle ও সীমাবদ্ধতা।",
  "tags": [
    "Next.js",
    "after()",
    "Shadow testing",
    "MLOps",
    "মডেল lifecycle",
    "PostgreSQL",
  ],
  "seoTitle": "Next.js after() দিয়ে একটি AI মডেলের shadow test",
  "sections": [
    {
      "heading": "কোনো সিদ্ধান্ত নেওয়ার আগে আসল traffic-এ নতুন মডেল যাচাই",
      "body": [
        "এই লেখাটি তাঁদের জন্য, যাঁদের একটি live system-এ মডেল বদলাতে হবে এবং আগে প্রমাণ চান। একটি স্থির reference set বলে দেয় আপনার কাছে থাকা উদাহরণগুলোতে মডেল কেমন করে। মানুষ আসলে যে ছবি পাঠায়, সে সম্পর্কে এটি কিছুই বলে না। প্রচলিত উত্তর হলো একটি shadow test: candidate আসল request-এ production মডেলের পাশাপাশি চলে, এর উত্তর লিখে রাখা হয়, আর কেউ তা দেখে না।",
        "[RPOMS AI](/work/rpoms-ai)-এ এটি তৈরি করা আছে। একটি কথা শুরুতেই বলা দরকার: এটি কখনো আসল traffic-এ চলেনি। production-এ কোনো মডেল সক্রিয় নেই, এবং system-টি আসল লাইনের ছবিতে ব্যবহার করা হয়নি। এরপর যা আছে, তা তৈরি ও পরীক্ষিত design ও কোড, ফলাফল নয়।",
      ],
    },
    {
      "heading": "যে lifecycle-এ একটি shadow থাকে",
      "body": [
        {
          "steps": [
            "CANDIDATE",
            "EVALUATION",
            "SHADOW",
            "APPROVED",
            "PRODUCTION",
            "RETIRED",
          ],
          "caption": "কিছুই নিজে থেকে সরে না। প্রতিটি পরিবর্তন একজন administrator-এর কাজ।",
        },
        "একটি মডেল নাম দিয়ে CANDIDATE হিসেবে নিবন্ধিত হয়, কিছুই মাপা হয়নি এমন অবস্থায়। reference set-এ এটি চালালে তা EVALUATION-এ যায়, আর তাতে evaluation এবং তা থেকে হিসাব করা [qualification](/blog/qualification-gate-computing-what-a-model-is-allowed-to-decide) সংরক্ষিত হয়। শুধু evaluate করা মডেলই SHADOW, APPROVED বা PRODUCTION হতে পারে। অনুমোদিত পরিবর্তনগুলো একটি table, যা মডেলের row lock করে একটি database transaction-এর ভেতরে যাচাই করা হয়:",
        {
          "caption": "src/lib/db/repo.ts-এর setModelStatus থেকে। একটি candidate evaluation এড়িয়ে যেতে পারে না, আর একটি test তা প্রমাণ করে।",
        },
        "একই transaction-এ দুটি অনন্যতার নিয়ম প্রয়োগ করা হয়। একটি মডেল সক্রিয় করলে বর্তমান PRODUCTION মডেল APPROVED-এ নেমে যায়। একটি মডেলকে SHADOW করলে অন্য যেকোনো shadow EVALUATION-এ ফিরে যায়। একবারে একটি shadow মানে প্রতিটি তুলনার একটিই অর্থ।",
      ],
    },
    {
      "heading": "after() দিয়ে shadow চালানো",
      "body": [
        "public check endpoint তার আসল কাজ করে, ফল সংরক্ষণ করে এবং response তৈরি করে। ফেরত দেওয়ার আগে এটি `next/server` থেকে `after()` দিয়ে shadow রান নির্ধারণ করে। সেই callback চলে response পাঠানোর পর, তাই ব্যবহারকারীকে কখনো এর জন্য অপেক্ষা করতে হয় না।",
        {
          "caption": "src/app/api/check/route.ts থেকে সরলীকৃত।",
        },
        "এর ভেতরের কয়েকটি সিদ্ধান্ত ইচ্ছাকৃত। shadow চলে কেবল তখনই, যখন check সংরক্ষিত হয়েছে, কারণ তুলনা যুক্ত করার জন্য একটি row দরকার, এবং যখন ছবিটি quality gate পাস করেছে, কারণ এমন ছবিতে inference খরচ করার মানে নেই, যা কেউ বিচার করতে পারত না। এটি production-এর মতো একই `runPipeline`-এর মধ্য দিয়ে যায়, shadow মডেলের নিজস্ব qualification-এর অধীনে, তাই তুলনাটি হয় দুটি সম্পূর্ণ সিদ্ধান্তের মধ্যে, দুটি কাঁচা মডেল আউটপুটের মধ্যে নয়। shadow ব্যর্থ হলে error-এর নাম দিয়ে log করে তা গিলে ফেলা হয়। এটি কখনো response-কে প্রভাবিত করতে পারে না, যা আগেই চলে গেছে।",
      ],
    },
    {
      "heading": "কী লিখে রাখা হয়",
      "body": [
        "প্রতিটি রান `shadow_comparisons`-এ একটি row লেখে: check, দুটি মডেলের id, দুটি verdict, এবং তারা একমত হয়েছে কি না। admin পরিসংখ্যান shadow-কে দুইভাবে তুলনা করে: production-এর সাথে, এবং পরের মানব review-এর সাথে, যেখানে নিজেরাই UNCLEAR ছিল এমন review বাদ দেওয়া হয়। দ্বিতীয় তুলনাটিই গুরুত্বপূর্ণ। একটি দুর্বল production মডেলের সাথে একমত হওয়া মানের প্রমাণ নয়। যে মানুষ unit-টি দেখেছেন, তাঁর সাথে একমত হওয়া প্রমাণ।",
        "public response কখনো shadow-এর উল্লেখ করে না। check endpoint-এর response body-তে কোনো trace, মডেলের পরিচয়, storage id বা client hash নেই, তা test দিয়ে যাচাই করা।",
      ],
    },
    {
      "heading": "Rollback, এবং আমার নিজের documentation-এর একটি সংশোধন",
      "body": [
        "rollback একটি status পরিবর্তন, deploy নয়: PRODUCTION মডেলকে APPROVED-এ সরানো। lifecycle document বলে যে তখন public আগের মডেলে ফিরে যায়। test suite ভিন্ন কথা বলে। মডেল B সক্রিয় করার পর, যা A-কে APPROVED-এ নামিয়ে দেয়, B-কে rollback করলে কোনো সক্রিয় মডেলই থাকে না। তখন কেউ A-কে আবার সক্রিয় না করা পর্যন্ত public দেখে \"AI check unavailable\"। এটি নিরাপদ, কিন্তু এটি একটি হাতে করা দ্বিতীয় ধাপ, আর test-ই সঠিক বিবরণ।",
      ],
    },
    {
      "heading": "চালু করার আগে যে খরচগুলো ভাবতে হবে",
      "body": [
        "`after()` দিয়ে কাজ নির্ধারণ করা বিনামূল্যে নয়। Vercel-এ এটি তবুও invocation-এর ভেতরেই চলে, function-এর duration limit দ্বারা সীমাবদ্ধ। public check ইতিমধ্যে তার 60 সেকেন্ডের বেশিরভাগ খরচ করে একটি মডেল call-এ, যা বর্তমান host-এ median 41 সেকেন্ড নেয়।",
        "বড় সমস্যা হলো inference host। [Ollama-র সামনের gateway](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway) একবারে একটি analysis চালায়। একই ল্যাপটপে একটি shadow analysis ওই একমাত্র slot-টি আরও প্রায় 40 সেকেন্ড দখল করে রাখত, আর পরের public check তার পেছনে queue-তে দাঁড়াত। এই host-এ একটি shadow মডেল আসল ব্যবহারকারীদের সময় নষ্ট করত, যদিও তাঁরা কখনো এটি দেখেন না। এটি মাপা হয়নি, কারণ এটি কখনো চলেনি। একটি বাস্তবসম্মত shadow test-এর জন্য দরকার হয় একটি দ্বিতীয় inference host, নয়তো এমন একটি queue, যা host অলস থাকলেই শুধু shadow চালায়।",
        "উন্নতি আসে কেবল একজন administrator যাচাই করেছেন এমন উদাহরণ থেকে। কিছুই স্বয়ংক্রিয়ভাবে শেখা হয় না, আর কোনো পথ একটি public upload-কে production মডেলে পরিণত করে না। shadow ব্যবস্থা এই নিয়মের সাথে খাপ খায়: এটি প্রমাণ সংগ্রহ করে এবং কিছুই সিদ্ধান্ত নেয় না।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রজেক্ট",
    },
    {
      "label": "যে vision মডেল শুধু পর্যবেক্ষণ করে",
    },
  ],
};
