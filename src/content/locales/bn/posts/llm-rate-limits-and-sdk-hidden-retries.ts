// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যে retry আপনি লেখেননি: LLM rate limit ও SDK-র লুকানো retry",
  "description": "একটি client library-র ডিফল্ট retry একটি rate-limited বিশ্লেষণকে কুড়ির free tier-এ বারোটি request বানিয়ে দেয়। request কমানো, limit আলাদা করা, আর Retry-After-সহ 429 ফেরত দেওয়া।",
  "tags": [
    "LLM",
    "Rate Limit",
    "Retry-After",
    "FastAPI",
    "CORS",
    "Python",
  ],
  "seoTitle": "LLM-এর 429, SDK-র লুকানো retry ও Retry-After",
  "sections": [
    {
      "heading": "সমস্যা: একটি rate limit, যা নিজেকে bug হিসেবে দেখাল",
      "body": [
        "এটি তাঁদের জন্য, যাঁরা ছোট quota-য় একটি hosted model call করেন এবং traffic দিয়ে ব্যাখ্যা করা যায় তার চেয়ে বেশি rate-limit error দেখেন। [ResearchForge](/work/researchforge) একটি বিশ্ববিদ্যালয় প্রজেক্ট, যা প্রতি আপলোডে তিনটি model call দিয়ে গবেষণাপত্র বিশ্লেষণ করে; সেখানে প্রথম লক্ষণ ছিল production-এ একটি error: \"Unexpected generation failure: Error code: 429\"। এটি দেখে মনে হচ্ছিল অ্যাপ্লিকেশনের ত্রুটি, অপারেটর ব্যবস্থা নিতে পারেন এমন কোনো quota নয়।",
        "তখন provider ছিল Google Gemini, যা পরে ResearchForge থেকে বাদ দিয়ে Anthropic ও Groq নেওয়া হয়েছে। তবে কৌশলটি সাধারণ, সমাধানও তাই।",
      ],
    },
    {
      "heading": "দুটি কারণ, কোনোটিই আমার কোডে নয়",
      "body": [
        "প্রথম কারণ ছিল error চেনা। এই call-গুলোর জন্য ব্যবহৃত Gemini client একটি private module থেকে error raise করত, যার `APIError` class কোড যে public class-এর সঙ্গে মেলাত তা থেকে আলাদা ছিল। ওই পথের কোনো error কখনো চেনা যেত না, এমনকি প্রত্যাখ্যাত API key-ও নয়, যা \"অপারেটরকে deployment ঠিক করতে হবে\"-এর জন্য রাখা 503-এর বদলে সাধারণ 502 হিসেবে রিপোর্ট হতো। private class import করলে পরের SDK release পর্যন্ত লক্ষণটি সারত। তার বদলে error চেনা হয় সেগুলো আসলে যা তা দিয়ে, অর্থাৎ HTTP status, যা দুই class hierarchy-ই প্রকাশ করে, আর connection failure মেলানো হয় exception-এর `__cause__` chain ধরে।",
        "দ্বিতীয় কারণটি আরও খারাপ: retry আগে থেকেই ছিল, আর সেগুলোই ছিল সমস্যা। ওই client layer ডিফল্টভাবে 408, 409, 429 ও 5xx response তিনবার পর্যন্ত retry করত। একটি বিশ্লেষণ মানে পরপর তিনটি call, তাই একটি rate-limited বিশ্লেষণ কুড়ির free tier-এ বারোটি request পাঠাতে পারত, সাময়িক limit-কে শেষ হয়ে যাওয়া limit-এ পরিণত করে। আর retry-গুলো ছিল অন্ধ: এগুলো `Retry-After` header পড়ত, কিন্তু API তার 429-এর body-তে আসলে যে retry delay দিত তা পড়ত না, ফলে API চুয়াল্লিশ সেকেন্ড চাইলেও client আধা সেকেন্ড অপেক্ষা করত।",
      ],
    },
    {
      "heading": "সমাধান request যোগ করেনি, কমিয়েছে",
      "body": [
        {
          "items": [
            "429 পুরোপুরি SDK-র retry করা যায় এমন তালিকা থেকে বাদ দেওয়া হয়েছে। 5xx-এ একটি retry রাখা হয়েছে, কারণ বিশ্লেষণের মাঝে সাময়িক server error বাস্তব, সেরে ওঠা যায়, আর সফল হলে কোনো quota খরচ হয় না।",
            "একটি rate limit সর্বোচ্চ একবার retry হয়, আর তা শুধু স্পষ্ট ভিত্তি থাকলে: provider একটি delay জানিয়েছে, delay 60 সেকেন্ডের সীমার মধ্যে, আর বিশ্লেষণের অপেক্ষার বাজেটে এখনো তা কুলায়। কোডে দুটি send call আছে, কোনো loop নেই, তাই \"সর্বোচ্চ একবার\" কোডের গঠনেই নিশ্চিত, এমন কোনো counter নয় যা কেউ ভুল করতে পারে।",
            "শেষ হয়ে যাওয়া quota কখনো retry হয় না। দৈনিক quota, বা অপেক্ষা করার পক্ষে খুব দীর্ঘ delay, খরচ হয়ে গেছে বলে ধরা হয়, কারণ শেষ হয়ে যাওয়া সীমার বিপরীতে দ্বিতীয় request সফল হতে পারে না।",
            "delay না জানানো একটি 429-কে অজানা মেয়াদের rate limit হিসেবে রিপোর্ট করা হয়। retry delay ফাঁকা থাকে, এমন অনুমানে পরিণত হয় না যা থেকে interface countdown করবে।",
          ],
        },
        "প্রতিটি rate-limited ধাপে সবচেয়ে খারাপ ক্ষেত্রে request দাঁড়াল দুটিতে, SDK ডিফল্টের চারটির বিপরীতে। আপনি যে provider-ই ব্যবহার করুন, অন্য client library ডিফল্টভাবে retry করে কি না যাচাই করা উচিত; যেমন ResearchForge-এর Anthropic provider ওই SDK-র নিজস্ব সীমিত retry রেখে দিয়েছে, আর তার কোডে সেটি বলা আছে।",
      ],
    },
    {
      "heading": "ভেন্ডর-নিরপেক্ষ একটি rate-limit error",
      "body": [
        "provider layer সব ভেন্ডরের জন্য প্রজেক্টের নিজস্ব একটি exception raise করে, যাতে থাকে সেই দুটি তথ্য যা আলাদা পরামর্শের দিকে নিয়ে যায়:",
        {
          "caption": "src/rag/llm/base.py থেকে সরলীকৃত।",
        },
        "Groq provider এটি পূরণ করে `retry-after` header থেকে, অথবা `2m59.56s`-এর মতো লেখা Groq-এর `x-ratelimit-reset-*` header থেকে, আর quota শেষ বলে চিহ্নিত করে শুধু তখনই যখন delay দুই মিনিটের বেশি বা বার্তায় দৈনিক limit-এর উল্লেখ থাকে। পার্থক্যটি গুরুত্বপূর্ণ, কারণ কারও দৈনিক free tier শেষ হয়ে গেলে তাঁকে এক মিনিট পরে retry করতে বললে বাকি সামান্য quota-ও নষ্ট হয়।",
        "rate limit অন্ধভাবে ভেন্ডর বদলানোর কারণও নয়; সে বিষয়ে আলাদা নিয়মটি আছে [When Not to Fall Back to Another AI Provider](/blog/when-not-to-fall-back-to-another-ai-provider)-এ।",
      ],
    },
    {
      "heading": "502 নয়, 429, আর এমন header যা ব্রাউজার আসলেই পড়তে পারে",
      "body": [
        "API এখন rate limit-এ 502-এর বদলে 429 দিয়ে সাড়া দেয়। 502 বলে upstream ভেঙে গেছে; সেটি ভাঙেনি, আর এ দুটির মধ্যে শুধু একটিই retry করার মতো। দুটি header বিস্তারিত বহন করে, যা শুধু provider যা বলেছে তা থেকেই বসানো হয়:",
        {
          "caption": "src/api/analyze.py থেকে।",
        },
        "একটি সহজে চোখ এড়ানো বিষয়: ব্রাউজার একটি ছোট CORS safelist-এর বাইরের সব response header JavaScript থেকে লুকিয়ে রাখে, তাই দুটি header-ই FastAPI CORS middleware-এর `expose_headers`-এ যোগ করা হয়েছে। তা না করলে cross-origin frontend একটি 429 পেত, কিন্তু কতক্ষণ অপেক্ষা করতে হবে তা পড়ার কোনো উপায় থাকত না।",
      ],
    },
    {
      "heading": "ব্যবহারকারী যা দেখেন",
      "body": [
        "frontend-এ একটি আলাদা \"rate limited\" error ধরন আছে, তাই লেখা আর \"এটি AI সার্ভিসের সমস্যা\" থাকে না। সাময়িক limit-এ provider যে countdown চেয়েছে তা দেখানো হয় এবং মেয়াদ শেষ না হওয়া পর্যন্ত Analyse বোতাম আটকে রাখা হয়। শেষ হয়ে যাওয়া quota-র ক্ষেত্রে তা সরাসরি বলা হয় এবং কোনো retry দেওয়া হয় না। delay জানানো না থাকলে বোতাম সচল থাকে এবং নোটিশে একবার চেষ্টা করতে বলা হয়, কারণ অনির্দিষ্টকালের জন্য বন্ধ রাখলে ব্যবহারকারী আটকে যেতেন। staged PDF প্রতিটি ব্যর্থতার পরও থেকে যায়, তাই কিছুই আবার আপলোড করতে হয় না।",
        "analyse action-এ একটি React ref-এ রাখা in-flight guard-ও যোগ হয়েছে। কাজ চলার সময় বোতাম unmount হয়, কিন্তু সেটি render-এর ফল মাত্র; একই React batch-এ দুটি click একটি state flag দুটোই পার হয়ে যেত, আর প্রতিটি ডুপ্লিকেটে খরচ তিনটি model call।",
        "পরে evaluation-এ এমন একটি limit ধরা পড়ে, যাতে কোনো retry নীতিই সাহায্য করতে পারত না, কারণ একটি request-ই পুরো প্রতি-মিনিটের সীমার চেয়ে বড় ছিল। সেই ঘটনার বর্ণনা আছে [ResearchForge কেস স্টাডি](/work/researchforge/case-study)-তে এবং [When a Per-Minute Token Limit Is Smaller Than One Request](/blog/free-tier-token-limit-smaller-than-one-request)-এ।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
