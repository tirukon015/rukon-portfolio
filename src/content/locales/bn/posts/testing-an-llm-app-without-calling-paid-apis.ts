// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "পেইড API কল না করে LLM অ্যাপ টেস্ট করা",
  "description": "একটি LLM অ্যাপ্লিকেশনের 538টি টেস্ট, যার কোনোটিই পেইড মডেল কল করে না। FastAPI dependency override, fake provider, তৈরি করা PDF, opt-in live টেস্ট, আর fake কোথায় সত্য বলা থামায়।",
  "tags": [
    "টেস্টিং",
    "pytest",
    "FastAPI",
    "LLM",
    "Dependency Injection",
    "Python",
  ],
  "seoTitle": "Fake দিয়ে অফলাইনে FastAPI LLM অ্যাপ টেস্ট করা",
  "sections": [
    {
      "heading": "সমস্যা: প্রতিটি টেস্ট রানে টাকা খরচ হওয়া উচিত নয়",
      "body": [
        "যে LLM অ্যাপ্লিকেশনের test suite পেইড API কল করে, তার তিনটি সমস্যা: suite চালাতে টাকা লাগে, এটি ধীর, এবং এটি deterministic নয়, তাই একটি ব্যর্থতার কারণ আপনার কোড হতে পারে, আবার মডেলের দিনটা অন্যরকম যাওয়াও হতে পারে। [ResearchForge](/work/researchforge), একটি বিশ্ববিদ্যালয় প্রজেক্ট যা দুটি model provider দিয়ে গবেষণাপত্র বিশ্লেষণ করে, শেষ হয়েছিল 538টি পাস করা টেস্ট নিয়ে, pytest দিয়ে 522টি backend ও Vitest দিয়ে 16টি frontend, এবং এর একটিও কোনো পেইড ইন্টারফেস কল করে না। এটি কীভাবে সাজানো হয়েছিল আর কোথায় তা যথেষ্ট থাকেনি, তা-ই এখানে।",
      ],
    },
    {
      "heading": "ব্যয়বহুল জিনিসটিকে একটি dependency বানান",
      "body": [
        "analysis endpoint নিজে তার model provider তৈরি করে না। এটি FastAPI-এর dependency injection-এর মাধ্যমে settings ও সাইন-ইন করা ব্যবহারকারীর সঙ্গে provider-টি গ্রহণ করে:",
        {
          "caption": "src/api/analyze.py-তে POST /api/analyze-এর signature।",
        },
        "provider-কে parameter রাখার ব্যবহারিক কারণ এটিই। তখন FastAPI-এর `app.dependency_overrides` একটি টেস্ট চলাকালীন এই dependency-গুলোর যেকোনোটি বদলে দিতে পারে, আর endpoint তার আসল কোড একটি fake-এর ওপর চালায়:",
        {
          "caption": "tests/test_analysis.py থেকে। Settings(_env_file=None) ডেভেলপারের আসল .env-কে টেস্টের বাইরে রাখে।",
        },
        "`sign_in_as` একইভাবে `require_user` override করে, তাই pipeline টেস্টগুলোকে token জাল করতে হয় না, আর authentication টেস্টগুলো override সরিয়ে যাচাই করে যে প্রতিটি private route একটি বেনামি request প্রত্যাখ্যান করে।",
      ],
    },
    {
      "heading": "একটি fake, যা মনে রাখে তাকে কী চাওয়া হয়েছিল",
      "body": [
        "`FakeLLMProvider` আসল provider-গুলোর মতো একই ইন্টারফেস implement করে। এটি অনুরোধ করা Pydantic মডেলের বৈধ instance ফেরত দেয়, কোন মডেলগুলো চাওয়া হয়েছিল তা রেকর্ড করে, এবং বললে যেকোনো error raise করতে পারে। এতে শুধু output নয়, আচরণও যাচাই করা যায়: ঠিক তিনটি structured call ক্রমানুসারে হয়েছে, একটি লম্বা পেপার chunk-digest call ট্রিগার করে, একটি rate-limit error সঠিক header সহ 429 হয়ে যায়, এবং একটি validation ব্যর্থতা কিছু cache না করে 502 হয়ে যায়।",
        "input-ও তৈরি করা হয়। আসল পেপার commit করা বা PDF তৈরির কোনো লাইব্রেরি dependency হিসেবে যোগ করার বদলে, একটি ছোট টেস্ট module ন্যূনতম কিন্তু বৈধ PDF bytes তৈরি করে: text PDF, স্ক্যানের বিকল্প হিসেবে খালি text layer-সহ একটি PDF, এবং chunking path-এর জন্য লম্বা বহু-পৃষ্ঠার PDF। এগুলো synthetic fixture, কখনো গবেষণার ডেটা হিসেবে উপস্থাপন করা হয় না।",
        "database layer-ও তার নিজের সীমানায় একই আচরণ পায়: endpoint টেস্টগুলো storage ইন্টারফেস মেনে চলা একটি in-memory repository-র ওপর চলে, আর PostgREST implementation টেস্ট করা হয় `httpx.MockTransport` দিয়ে, যার বর্ণনা আছে [FastAPI থেকে সরাসরি Supabase-এর PostgREST কল করা](/blog/calling-postgrest-from-python-what-mocks-miss) লেখায়।",
      ],
    },
    {
      "heading": "টেস্টগুলো কোথায় গেল, ইচ্ছাকৃতভাবে",
      "body": [
        {
          "head": [
            "Module",
            "টেস্ট",
            "যা রক্ষা করে",
          ],
          "rows": [
            [
              "Authentication",
              "61",
              "Token যাচাই, মেয়াদোত্তীর্ণতা, ভুল credential",
            ],
            [
              "LLM provider",
              "49",
              "Provider-এর আচরণ, error অনুবাদ, validation",
            ],
            [
              "Repository",
              "48",
              "database access-এর প্রতিটি পথ",
            ],
            [
              "Rate limiting",
              "42",
              "Rate-limit শনাক্তকরণ ও retry শৃঙ্খলা",
            ],
            [
              "Provider router",
              "36",
              "Primary ও fallback routing, retry-যোগ্য whitelist",
            ],
          ],
          "caption": "সবচেয়ে বড় পাঁচটি backend টেস্ট module।",
        },
        "বণ্টনটি সমান নয়, এবং সমান হওয়ার কথাও ছিল না। Authentication সবচেয়ে বড় module, এই বিচারে যে সেখানে নীরব ব্যর্থতার খরচ সবচেয়ে বেশি। প্রথম commit-এ suite-এ 9টি টেস্ট ছিল, এবং প্রতিটি commit message-এ সংখ্যাটি লেখা হতো, ফলে কোনো পরিবর্তন টেস্ট ছাড়া এলে তা সহজেই চোখে পড়ত।",
      ],
    },
    {
      "heading": "Live টেস্ট, শুধু opt-in",
      "body": [
        "কনফিগার করা API key বৈধ কি না, বা কোনো মডেলের নাম এখনো আছে কি না, fake তা বলতে পারে না। পাঁচটি live provider টেস্ট এটি দেখে, এবং `RESEARCHFORGE_LIVE_PROVIDER_TEST=1` সেট না থাকলে ও সংশ্লিষ্ট key না থাকলে এগুলো skip হয়, তাই CI-তে ভুলবশত চলতে পারে না। প্রতিটি structured-output path দিয়ে একটি ছোট্ট round trip, কারণ সাধারণ call কাজ করলেও মডেল সবচেয়ে বেশি ব্যর্থ হয় এখানেই। structured-output-এর দিকটি আছে [একটি Pydantic Schema, দুটি LLM Vendor](/blog/one-pydantic-schema-two-llm-vendors-structured-output) লেখায়।",
      ],
    },
    {
      "heading": "যেখানে fake সত্য বলা থামায়",
      "body": [
        "ResearchForge-এর সবচেয়ে গুরুত্বপূর্ণ ত্রুটিটি এই সব টেস্টই পাস করেছিল। ownership টেস্টগুলো একটি stub দিয়ে Row Level Security-র মডেল তৈরি করেছিল, আর আসল backend এমন একটি key দিয়ে সংযুক্ত হচ্ছিল যা একে bypass করত, তাই stub একটি ভুল বিশ্বাসের সঙ্গেই একমত ছিল। এটি ধরা পড়ে দ্বিতীয় একটি আসল অ্যাকাউন্টে সাইন ইন করে, আর পুরো ঘটনা আছে [প্রতিটি Policy সঠিক ছিল, এবং প্রতিটি Policy নিষ্ক্রিয় ছিল](/blog/every-policy-was-correct-and-every-policy-was-inert) লেখায়।",
        "তাই suite তিনটি স্তরের একটি, এবং এগুলো আলাদা রাখা হয়েছে কারণ একটি পাস করলেও অন্যটি ব্যর্থ হতে পারে: fake-এর ওপর unit টেস্ট, deploy করা সিস্টেমে দুটি আসল অ্যাকাউন্ট হিসেবে scenario চালানো live script, এবং অল্প কয়েকটি opt-in provider call। অফলাইন টেস্ট কোড বদলানোকে সস্তা করে। কিন্তু কোনো নিশ্চয়তা যখন এমন একটি সিস্টেমে থাকে যাকে টেস্টগুলো প্রতিস্থাপন করে, তখন সেই নিশ্চয়তাকে তারা সত্য করে না।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
