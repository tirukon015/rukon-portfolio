// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যখন আপনার নিজের system ফলাফল লুকায়, তখন একটি LLM app-এর মূল্যায়ন",
  "description": "label করা data ছাড়া deploy করা একটি LLM app-এর মূল্যায়ন, এবং যে তিনটি জিনিস বিশ্বাসযোগ্য কিন্তু ভুল পরিমাপ দিয়েছিল: content-keyed cache, একটি CDN এবং অতি ভালো কাজ করা fallback।",
  "tags": [
    "LLM",
    "মূল্যায়ন",
    "ক্যাশিং",
    "Observability",
    "AI ইঞ্জিনিয়ারিং",
    "টেস্টিং",
  ],
  "seoTitle": "LLM app পরিমাপ: cache, CDN ও fallback-এর ফাঁদ",
  "sections": [
    {
      "heading": "সমস্যা: নিঃশব্দে সামলে নিতে তৈরি একটি system পরিমাপ করা",
      "body": [
        "ভালোভাবে তৈরি একটি LLM application ব্যবহারকারীদের কাছ থেকে ব্যর্থতা লুকায়। এটি ফলাফল cache করে, retry করে, আরেকটি provider-এ fallback করে এবং বন্ধুত্বপূর্ণ error দেখায়। production-এ এর প্রতিটিই সঠিক, এবং প্রতিটিই একটি মূল্যায়নকে মিথ্যা বলাতে পারে। এই লেখা তাঁদের জন্য, যাঁরা নিজেদের deploy করা LLM feature পরিমাপ করছেন, এবং এটি তিনটি জায়গা বর্ণনা করে যেখানে [ResearchForge](/work/researchforge) বিশ্বাসযোগ্য, ভুল সংখ্যা দিয়েছিল, এবং কী আসল উত্তরটি দৃশ্যমান করেছিল।",
        "প্রেক্ষাপট: একটি বিশ্ববিদ্যালয় project, যা একটি interface-এর পেছনে দুটি provider দিয়ে academic PDF বিশ্লেষণ করে, configured primary হিসেবে Groq-এর qwen3.6-27b এবং স্বয়ংক্রিয় fallback হিসেবে Anthropic-এর claude-opus-5। মূল্যায়ন চলেছিল deploy করা system-এর বিপরীতে, পাঁচটি উন্মুক্তভাবে প্রাপ্য arXiv paper নিয়ে তিনটি configuration-এ, মোট পনেরোটি live upload।",
      ],
    },
    {
      "heading": "Ground truth না থাকলে কী পরিমাপ করবেন",
      "body": [
        "accuracy, precision, recall ও F1-এর জন্য label করা উত্তর লাগে। একটি paper-এর একক কোনো সঠিক literature review নেই, এবং project-এ সঠিক research gap-এর কোনো label করা সেট ছিল না, তাই যেকোনো classification metric হতো কঠোরতার ছদ্মবেশে বানানো সংখ্যা। কোনোটিই জানানো হয়নি।",
        "ground truth ছাড়া যা পর্যবেক্ষণ করা যায় তা-ও অনেক কিছু বলে: প্রতিটি run সম্পূর্ণ হয়েছিল কি না, কোন provider আসলে তা তৈরি করেছিল, fallback চালু হয়েছিল কি না, latency, output-এ কতটা কাঠামো ছিল, এবং অবৈধ output প্রত্যাখ্যাত হয় কি না। সম্পূর্ণ হওয়া দশটি run জুড়ে, একটি পূর্ণ paper-এর নতুন বিশ্লেষণে median সময় লেগেছিল 98.8 সেকেন্ড, 72.6 থেকে 115.2 পর্যন্ত। output-এর সংখ্যাও রেকর্ড করা হয়েছিল, যেমন প্রতি paper-এ median নয়টি research gap, এই স্পষ্ট সতর্কতাসহ যে এগুলো মাপে কতটা তৈরি হয়েছে, তা সঠিক কি না নয়।",
        "আরও একটি সৎ ফলাফল এখানে প্রাসঙ্গিক: দশটি বিশ্লেষণের কোনোটিই অপর্যাপ্ত প্রমাণ জানায়নি। সম্পূর্ণ, সুগঠিত paper-এর জন্য এটি প্রত্যাশিত, কিন্তু এর মানে মূল্যায়নটি কখনো decline path পরীক্ষা করেনি। সেই সুরক্ষা যাচাই করে automated suite, এই corpus নয়।",
      ],
    },
    {
      "heading": "প্রথম ফাঁদ: cache এমন প্রশ্নের উত্তর দিয়েছিল, যা কেউ তাকে জিজ্ঞাসা করেনি",
      "body": [
        "ResearchForge বিশ্লেষণ cache করে paper-এর বের করা text-এর একটি hash দিয়ে, ইচ্ছা করেই user বা provider দিয়ে নয়, তাই একই paper-এর দ্বিতীয় upload প্রথম ফলাফলটি পুনর্ব্যবহার করে। production-এ এটি একদম সঠিক। যে মূল্যায়ন ভিন্ন provider configuration-এ একই paper upload করে, সেখানে এর মানে দ্বিতীয় configuration-কে প্রথম configuration-এর ফলাফল দেওয়া হতে পারে।",
        "এটি দুবার ঘটেছিল। একবার, ভিন্ন একটি provider পরীক্ষা করার উদ্দেশ্যে তৈরি configuration-এ দুটি paper সফল response ফেরত দিয়েছিল। একবার, cache test-এর নিজস্ব fixture আগের run থেকে তখনো cache করা ছিল, তাই \"প্রথম upload\" আসলে প্রথম upload ছিল না। দুটিই এমন সংখ্যা দিয়েছিল, যা দেখতে ঠিকঠাক লাগছিল।",
        "কোনোটিই cache-এর ত্রুটি ছিল না, যা ডিজাইন অনুযায়ী আচরণ করেছিল। দুটিই ছিল পরিমাপের ত্রুটি, যা পরিমাপের আগে সংশ্লিষ্ট cache row মুছে ঠিক করা হয়েছিল। সাধারণ শিক্ষাটিই রাখার মতো: সঠিকতা বজায় রাখা একটি optimisation নিঃশব্দে একটি পরীক্ষাকে অকার্যকর করে দিতে পারে। প্রতিটি cache করা response একটি `cache_hit` flag বহন করে, এবং একটি latency বা provider তুলনায় বিশ্বাস করার আগে মূল্যায়নের উচিত সেটি যাচাই করা।",
      ],
    },
    {
      "heading": "দ্বিতীয় ফাঁদ: CDN সেই error-টি বদলে দিয়েছিল, যা সবকিছু ব্যাখ্যা করত",
      "body": [
        "custom domain একটি content delivery network-এর মাধ্যমে serve হয়, যা origin-এর error body একটি ছোট সাধারণ বার্তা দিয়ে বদলে দেয়। তাই আসলে যা-ই ভুল হোক, প্রতিটি ব্যর্থ বিশ্লেষণ দেখতে একই রকম ছিল এবং কোনো ব্যাখ্যা বহন করত না।",
        "একই request সরাসরি application origin-এ পাঠালে আসল provider বার্তাটি ফেরত আসে। সেই বার্তা পুরো মূল্যায়ন-ফলাফলের পেছনের সীমাটির নাম বলেছিল: primary-র free tier প্রতি মিনিটে 7,000 input token অনুমতি দেয়, এবং corpus-এর প্রতিটি paper-এর একটি call-এই এর চেয়ে বেশি লাগত। CDN এড়িয়ে না গেলে কেন্দ্রীয় আবিষ্কারটি একটি সাধারণ error হয়েই থেকে যেত।",
        {
          "label": "ব্যবহারিক নিয়ম",
          "text": "edge-এ error-গুলো একই রকম দেখালে, তত্ত্ব দাঁড় করানোর আগে origin-এর বিপরীতে পুনরুৎপাদন করুন। আপনার application হয়তো এক ধাপ ভেতরে ঠিক কী ভুল তা বলে দিচ্ছে।",
        },
      ],
    },
    {
      "heading": "তৃতীয় ফাঁদ: fallback এত ভালো কাজ করেছিল যে একটি অচল provider লুকিয়ে ফেলেছিল",
      "body": [
        "তিনটি configuration একসঙ্গে পড়লেই কেবল অর্থবহ হয়:",
        {
          "head": [
            "Configuration",
            "সম্পূর্ণ হয়েছে",
            "configured primary দিয়ে",
          ],
          "rows": [
            [
              "Claude primary, দুটোই চালু",
              "5-এর মধ্যে 5",
              "5-এর মধ্যে 5",
            ],
            [
              "Groq primary, দুটোই চালু",
              "5-এর মধ্যে 5",
              "5-এর মধ্যে 0",
            ],
            [
              "শুধু Groq, Claude বন্ধ",
              "5-এর মধ্যে 0",
              "5-এর মধ্যে 0",
            ],
          ],
          "caption": "deploy করা system-এর live মূল্যায়ন, প্রতি configuration-এ পাঁচটি paper।",
        },
        "দ্বিতীয় row-টিই বিপজ্জনক। প্রতিটি paper সম্পূর্ণ হয়েছিল, interface কোনো error দেখায়নি, এবং একজন ব্যবহারকারী কিছুই লক্ষ করতেন না, কিন্তু সেই বিশ্লেষণগুলোর একটিও মালিকের বেছে নেওয়া provider লেখেনি। fallback ঠিক তা-ই করেছিল যা করার জন্য তা ডিজাইন করা, এবং নিখুঁতভাবে করতে গিয়ে এমন একটি provider-কে অদৃশ্য করে দিয়েছিল, যা একটি paper-ও বিশ্লেষণ করতে পারত না। তৃতীয় configuration মূল্যায়ন চলাকালীন বিশেষভাবে যোগ করা হয়েছিল, কারণ দ্বিতীয়টি প্রতিবার fallback করেছিল, অর্থাৎ এটি Groq নয়, fallback পরিমাপ করেছিল।",
        "ব্যর্থতাটি একটি কারণেই ধরা সম্ভব ছিল: প্রতিটি সংরক্ষিত বিশ্লেষণ রেকর্ড করে কোন provider ও model আসলে তা তৈরি করেছিল এবং fallback ব্যবহার হয়েছিল কি না, এবং ফলাফলগুলো configuration দিয়ে নয়, সেই record দিয়ে দলবদ্ধ করা হয়েছিল। configuration দিয়ে দলবদ্ধ করলে রিপোর্ট বলত দুটি provider তুলনীয়ভাবে কাজ করেছে, অথচ একই provider দুবার পরিমাপ করা হতো। fallback-এর নিয়মগুলো নিজে আছে [কখন আরেকটি AI provider-এ fallback করবেন না](/blog/when-not-to-fall-back-to-another-ai-provider) লেখায়।",
      ],
    },
    {
      "heading": "পরের বার শুরু থেকেই যা করব",
      "body": [
        {
          "items": [
            "প্রতিটি ফলাফল দলবদ্ধ করুন system যা ঘটেছে বলে রেকর্ড করেছে তা দিয়ে, configuration যা চেয়েছিল তা দিয়ে কখনো নয়।",
            "পরিমাপের আগে স্মৃতি থেকে উত্তর দিতে পারে এমন সবকিছু বন্ধ বা খালি করুন, এবং তা যে করেছে সেই flag যাচাই করুন।",
            "একটি configuration safety net সরিয়ে চালান, যাতে একটি component-এর নিজের ব্যর্থতার হার পরিমাপ হয়, তার উদ্ধারকারীর নয়।",
            "error পড়ুন origin-এ, সেগুলোকে ভদ্র করার জন্য তৈরি layer-এর মধ্য দিয়ে নয়।",
            "বৈধতার ঝুঁকিগুলো উল্লেখ করুন: একটি ক্ষেত্রের পাঁচটি ইংরেজি paper, প্রতিটি configuration-এ একবার করে বিশ্লেষিত, স্বাধীনভাবে নয়, আমার দ্বারা মূল্যায়িত।",
          ],
        },
        "মূল্যায়ন যে সৎ সারসংক্ষেপ দিয়েছিল তা হলো ResearchForge architecture-এ dual-provider এবং কার্যত single-provider, এবং project পেজও সেটাই বলে। cache কীভাবে কাজ করে তা আছে [content hash দিয়ে LLM বিশ্লেষণ cache করা](/blog/caching-llm-results-by-content-hash-without-leaking-uploaders) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
