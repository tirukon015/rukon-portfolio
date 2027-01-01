// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "ResearchForge: AI রিসার্চ পেপার সহকারী",
  "fullName": "ResearchForge: AI রিসার্চ পেপার সহকারী",
  "tagline": "এমন একটি AI রিসার্চ সহকারী, যা পেপারে উত্তরের সমর্থন না থাকলে সেটি স্পষ্ট করে জানায়।",
  "summary": "একটি বিশ্ববিদ্যালয় প্রকল্পের AI রিসার্চ পেপার সহকারী, যা নিজস্ব ডোমেইনে live চলছে। একটি পেপার upload করলে আপনি পাবেন একটি সারসংক্ষেপ, নিজস্ব প্রমাণসহ একটি gap বিশ্লেষণ এবং একটি literature review; পেপার যে অংশ সমর্থন করে না, সেখানে সিস্টেম কিছু বানিয়ে না বলে উত্তর দিতে অস্বীকার করে। শুরু থেকে শেষ পর্যন্ত নিজে তৈরি: পরিকল্পনার নথি থেকে architecture, Next.js ও FastAPI, PostgreSQL Row Level Security, 538টি test, deployment ও রক্ষণাবেক্ষণ।",
  "hrOverview": {
    "valueProposition": "Full-stack AI রিসার্চ সহকারী, যা schema validation দিয়ে এমনভাবে তৈরি যে সমর্থনহীন প্রশ্নে hallucinate না করে উত্তর দিতে অস্বীকার করে।",
    "role": "একক ডেভেলপার",
    "roleScope": "শুরু থেকে শেষ পর্যন্ত পরিকল্পনা, দুই-service architecture, AI pipeline ও automated test",
    "context": "University of Cyberjaya (BIT4543 AI) — নিজস্ব ডোমেইনে deploy করা live অ্যাপ্লিকেশন",
    "highlights": [
      "Vercel-এ দুই-service সিস্টেমের architecture তৈরি: FastAPI Python backend ও Next.js frontend একটি single origin-এর পেছনে",
      "চার স্তরের groundedness নিশ্চিত করা: মডেলের জন্য স্পষ্ট অস্বীকারের পথ, কঠোর schema validation এবং অবৈধ output সঙ্গে সঙ্গে বাতিল",
      "স্বয়ংক্রিয় failover-সহ provider abstraction ডিজাইন: Groq (qwen3.6-27b) primary, Anthropic (claude-opus-5) fallback",
      "PostgreSQL Row Level Security (RLS)-এর মাধ্যমে database স্তরে ডেটা বিচ্ছিন্নতা বাস্তবায়ন, যাতে প্রতিটি ব্যবহারকারীর সীমা কঠোরভাবে আলাদা থাকে",
      "538টি automated test তৈরি (pytest দিয়ে 522টি backend, Vitest দিয়ে 16টি frontend), যা কোনো API ব্যবহার না করে offline চলে",
    ],
    "technologies": [
      "Python 3.14",
      "FastAPI",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Supabase Auth & RLS",
      "Groq",
      "Anthropic",
      "pytest",
    ],
  },
  "role": "একক ডেভেলপার",
  "roleScope": "শুরু থেকে শেষ পর্যন্ত পরিকল্পনা, দুই-service architecture, AI pipeline ও automated test",
  "period": "2026",
  "affiliation": "University of Cyberjaya, BIT4543 Artificial Intelligence কোর্স",
  "home": {
    "line": "একটি বিশ্ববিদ্যালয়ের AI রিসার্চ-পেপার সহকারী, নিজস্ব ডোমেইনে লাইভ, যা একটি পেপার কোনো উত্তর সমর্থন না করলে বানানোর বদলে তা দিতে অস্বীকার করে।",
    "points": [
      "শুরু থেকে শেষ পর্যন্ত তৈরি: Next.js, FastAPI ও Row Level Security-সহ PostgreSQL",
      "প্রতি পেপারে সারসংক্ষেপ, প্রমাণসমর্থিত gap বিশ্লেষণ ও literature review",
      "538টি স্বয়ংক্রিয় টেস্ট, কোনোটিই কোনো পেইড API ডাকে না",
    ],
  },
  "image": {
    "alt": "ResearchForge-এর লোগো",
  },
  "previewFigure": {
    "alt": "Live সাইটে একটি কাল্পনিক ডেমো পেপারের ResearchForge বিশ্লেষণ: ফাইলের নাম, পৃষ্ঠা ও অক্ষরের সংখ্যা, Claude, Fallback used ও claude-opus-5 লেখা provenance badge, এবং সারসংক্ষেপের লেখার ওপরে Summary, Research Gaps, Literature Review ও Paper Information ট্যাব।",
    "caption": "Live deployment-এ চালানো একটি আসল বিশ্লেষণ, স্পষ্টভাবে কাল্পনিক একটি ডেমো পেপারের ওপর। Badge-গুলো দেখায় আসলে কোন provider এটি লিখেছে এবং fallback ব্যবহৃত হয়েছে।",
  },
  "facts": [
    {
      "label": "automated test, একটিও paid API call করে না",
      "value": "538",
    },
    {
      "label": "প্রতি পেপারে schema-validated মডেল pass",
      "value": "3",
    },
    {
      "label": "নতুন বিশ্লেষণের median সময়, 5-পেপার মূল্যায়ন",
      "value": "98.8 s",
    },
  ],
  "shareImage": {
    "alt": "ResearchForge-এর landing page: Understand research faster with AI, সঙ্গে সারসংক্ষেপ, research gap ও literature review প্যানেলের preview।",
  },
  "tech": [
    "Python 3.14",
    "FastAPI",
    "Pydantic",
    "Next.js 16 (App Router-সহ)",
    "React 19",
    "TypeScript",
    "Supabase ও PostgreSQL",
    "Groq",
    "Anthropic",
    "pytest",
  ],
  "techGroups": [
    {
      "label": "Backend",
      "items": [
        "Python 3.14",
        "FastAPI",
        "Pydantic",
        "pydantic-settings",
        "uvicorn",
      ],
    },
    {
      "label": "Frontend",
      "items": [
        "Next.js 16 (App Router-সহ)",
        "React 19",
        "TypeScript (strict)",
        "সাধারণ CSS",
      ],
    },
    {
      "label": "AI",
      "items": [
        "Groq (qwen3.6-27b, primary হিসেবে)",
        "Anthropic (claude-opus-5, fallback হিসেবে)",
        "Schema-নিয়ন্ত্রিত structured output",
        "স্বয়ংক্রিয় provider fallback",
      ],
    },
    {
      "label": "ডেটা ও auth",
      "items": [
        "Supabase Postgres",
        "Supabase Auth",
        "Row Level Security",
        "SQL migration",
        "Content-hash ভিত্তিক বিশ্লেষণ cache",
      ],
    },
    {
      "label": "ডকুমেন্ট",
      "items": [
        "pypdf",
        "শর্তসাপেক্ষ chunking",
        "Signature ও encryption যাচাই",
      ],
    },
    {
      "label": "মান ও প্ল্যাটফর্ম",
      "items": [
        "pytest",
        "Vitest",
        "ruff",
        "Vercel (multi-service, এক origin)",
      ],
    },
  ],
  "highlights": [
    "শুরু থেকে শেষ পর্যন্ত সম্পন্ন: প্রথম feature-এর আগেই commit করা প্রকল্প পরিকল্পনা, milestone, ঝুঁকি ও নম্বরযুক্ত সিদ্ধান্ত, থেকে শুরু করে এখনো রক্ষণাবেক্ষণাধীন একটি deploy করা সিস্টেম",
    "একটি ডেটা-বিচ্ছিন্নতার ত্রুটি, যা সব automated test পাস করেছিল: backend-এর কাছে এমন একটি privileged key ছিল যা Row Level Security এড়িয়ে যেত, ফলে প্রতিটি policy উপস্থিত ছিল কিন্তু কোনোটিই কার্যকর ছিল না",
    "প্রতিটি দাবি upload করা পেপারের ওপর ভিত্তি করে হতে হবে, যা prompt, response schema ও interface-এ বাধ্যতামূলক করা হয়েছে",
    "একটি interface-এর পেছনে দুটি provider: configured primary হিসেবে Groq qwen3.6-27b, স্বয়ংক্রিয় fallback হিসেবে Anthropic claude-opus-5",
    "Fallback চালু হয় কেবল rate limit ও provider-এর সাময়িক ব্যর্থতায়, কখনোই খারাপ PDF বা এমন validation error-এ নয় যা যেকোনো vendor-এ একইভাবে ব্যর্থ হতো",
    "প্রতিটি বিশ্লেষণে রেকর্ড থাকে আসলে কোন provider ও মডেল এটি তৈরি করেছে, fallback ব্যবহৃত হয়েছে কি না, এবং কত সময় লেগেছে",
    "Production-এ application স্তরের যাচাই যথেষ্ট প্রমাণিত না হওয়ায় প্রতি-ব্যবহারকারী বিচ্ছিন্নতা application code থেকে সরিয়ে Postgres Row Level Security-তে নেওয়া হয়েছে",
    "538টি test পাস করে, 522টি backend ও 16টি frontend, যার কোনোটিই কোনো paid interface call করে না",
    "মডেলের tier বেছে নেওয়া হয়েছে 300 সেকেন্ডের function সীমার মধ্যে মানানোর জন্য, কোনো benchmark টেবিল দেখে নয়",
    "এটি কী করতে পারে না, তা সাইটেই প্রকাশ করা আছে, কোনো README-তে চাপা দেওয়া নয়",
  ],
  "workflow": [
    "Sign in করুন",
    "একটি PDF upload করুন",
    "যাচাই ও text extract",
    "বিশ্লেষণ",
    "ফলাফল পড়ুন ও সংরক্ষণ করুন",
  ],
  "sections": [
    {
      "heading": "সংক্ষিপ্ত বিবরণ",
      "body": [
        "ResearchForge একটি একাডেমিক PDF পড়ে তিনটি জিনিস তৈরি করে: গবেষণার সমস্যা, পদ্ধতি, মূল ফলাফল ও উপসংহার নিয়ে একটি কাঠামোবদ্ধ সারসংক্ষেপ; একটি research-gap বিশ্লেষণ, যেখানে প্রতিটি gap-এর পাশে পেপারের সেই লেখা দেখানো হয় যার ভিত্তিতে একে gap বলা হচ্ছে; এবং পেপারটি নিজে যে পূর্ববর্তী কাজগুলো আলোচনা করে, তার একটি literature review।",
        "এটি নিজস্ব subdomain-এ একটি একক Vercel প্রকল্প হিসেবে deploy করা, যেখানে একটি origin-এর পেছনে দুটি service চলে; আছে email ও Google sign-in এবং প্রতিটি account-এর জন্য আলাদা ব্যক্তিগত রিসার্চ লাইব্রেরি।",
      ],
      "note": "এই পৃষ্ঠার প্রতিটি screenshot 25 September 2026 তারিখে live deployment থেকে নেওয়া, এই উদ্দেশ্যে লেখা দুটি ছোট ডেমো পেপার ব্যবহার করে, যাদের প্রথম লাইনেই কাল্পনিক বলে চিহ্নিত করা আছে। দেখানো বিশ্লেষণগুলো ওই পেপারগুলোর জন্য মডেলের আসল output। Header-এ account-এর নাম ঝাপসা করা হয়েছে।",
      "figures": [
        {
          "alt": "ResearchForge-এর public landing page। শিরোনামে লেখা Understand research faster with AI, সঙ্গে Get Started ও See How It Works বোতাম, তিনটি প্রতিশ্রুতি (আপনার account-এ ব্যক্তিগত, আপনার পেপারের ওপর ভিত্তি করে, বলতে না পারলে তা জানায়) এবং সারসংক্ষেপ, research gap ও literature review-এর একটি উদাহরণ প্যানেল।",
          "caption": "researchforge.rukon.dev-এর public landing page। এর পরের সবকিছুর জন্য account প্রয়োজন।",
        },
      ],
    },
    {
      "heading": "সমস্যা",
      "body": [
        "AI সারসংক্ষেপ টুলের ব্যর্থতা এই নয় যে এটি কিছুই তৈরি করে না। ব্যর্থতা হলো, উৎস যে অংশ কখনো আলোচনাই করেনি, সেখানেও এটি বিশ্বাসযোগ্য কিছু তৈরি করে ফেলে: একটি position paper-এর জন্য বানানো পদ্ধতি, কিংবা পেছনে কিছু না থাকা আত্মবিশ্বাসী একটি gap।",
        "গবেষণায় সাহায্যের জন্য তৈরি টুলের ক্ষেত্রে এই ব্যর্থতা কোনো উত্তর না দেওয়ার চেয়েও খারাপ, কারণ পাঠক আগে থেকে পেপারটি না জানলে একে সঠিক উত্তর থেকে আলাদা করা যায় না।",
      ],
    },
    {
      "heading": "প্রেক্ষাপট",
      "body": [
        "ResearchForge তৈরি হয়েছে University of Cyberjaya-র BIT4543 Artificial Intelligence কোর্সের অংশ হিসেবে। এটি একটি বিশ্ববিদ্যালয় প্রকল্প, কিন্তু ক্লাসরুমের prototype হিসেবে তৈরি হয়নি: এটি নিজস্ব subdomain-এ deploy করা, এতে account ও সংরক্ষিত ব্যবহারকারী-ডেটা আছে, এবং প্রকাশিত ফলাফলগুলো অনুমান নয়, deploy করা সিস্টেম চালিয়ে পাওয়া।",
        "শুরুতে এটি ছিল account ছাড়া একটি stateless টুল, ফলে সুরক্ষার মতো কিছু সংরক্ষিত না থাকায় প্রথম সংস্করণটি নিরাপদ ছিল। লাইব্রেরি যোগ করার পর সেটি আর সত্য রইল না, তাই authentication, প্রতি-ব্যবহারকারী মালিকানা ও database স্তরের access control একসঙ্গে যোগ করা হয়েছে, আগে থেকে চালু হওয়া কোনো feature-এর চারপাশে পরে জোড়াতালি দিয়ে নয়।",
      ],
    },
    {
      "heading": "আমার কাজ",
      "body": [
        "একটি খালি repository থেকে শুরু করে আমি এটিকে এখনো রক্ষণাবেক্ষণাধীন একটি deploy করা সিস্টেমে নিয়ে গেছি, এবং ক্রমটি গুরুত্বপূর্ণ: প্রথম commit-এ ছিল প্রকল্পের কাঠামো, কাজের নিয়ম, milestone, ঝুঁকি ও নম্বরযুক্ত সিদ্ধান্তসহ প্রকল্প পরিকল্পনা, environment contract এবং ডকুমেন্টেশনের কাঠামো। Feature এসেছে এর পরে, আগে নয়।",
        "পরিকল্পনা ও specification। Milestone-গুলো repository-তেই ট্র্যাক ও বন্ধ করা হয়েছে (M1 সম্পন্ন, ঝুঁকি R1 সমাধান), এবং প্রযুক্তিগত সিদ্ধান্তগুলো নীরবে না নিয়ে নম্বরযুক্ত সিদ্ধান্ত হিসেবে রেকর্ড করা হয়েছে, যার একটি lock করা হয়েছিল, আরও ভালো বিকল্প পাওয়ায় পুনর্বিবেচনা করে আবার lock করা হয়। Requirement-গুলো লক্ষ্য থেকে নির্ধারণ করা হয়েছে এবং ডেভেলপমেন্টের সময় পরিমার্জিত হয়েছে, যখন ত্রুটিগুলো এমন প্রত্যাশা সামনে এনেছে যা কেউ লিখে রাখেনি।",
        "Architecture ও ডিজাইন। একটি Vercel প্রকল্পে single origin-এর পেছনে দুটি service, একটি provider interface যা vendor SDK-কে বিশ্লেষণের code থেকে দূরে রাখে, storage-নিরপেক্ষ একটি repository, database schema ও এর migration, এবং মালিকানা application code-এ নয়, PostgreSQL-এ বাধ্যতামূলক করার সিদ্ধান্ত।",
        "বাস্তবায়ন, দুই দিকেই। Python ও FastAPI backend, এর API endpoint ও error semantics, PDF ingestion ও text normalisation, তিন-pass বিশ্লেষণ pipeline, prompt ও structured-output handling, schema validation, content-hash cache, authentication ও owner configuration। Frontend-এ Next.js অ্যাপ্লিকেশন: landing page, sign-in ও account flow, বিশ্লেষণের workspace, রিসার্চ লাইব্রেরি, পেপারের বিস্তারিত ও একাধিক পেপারের review, theme এবং responsive layout।",
        "তারপর সেই অংশগুলো, যেগুলো কোনো কিছু বাস্তব হলেই কেবল সামনে আসে: production configuration ও environment management, deployment, live ব্যর্থতার debugging, refactoring, test suite, এবং সিস্টেম কাজ শুরু করার পরের রক্ষণাবেক্ষণ।",
      ],
    },
    {
      "heading": "এটি কীভাবে কাজ করে",
      "body": [
        "Sign in করা একজন ব্যবহারকারী dashboard-এ একটি PDF ছেড়ে দেন। Browser ফাইলের ধরন, ফাঁকা কি না এবং আকার যাচাই করে, তারপর এটি POST /api/analyze-এ পাঠায়। Backend আবার যাচাই করে, text extract ও পরিষ্কার করে, ঠিক এই text আগে বিশ্লেষণ হয়েছে কি না দেখে, আর না হলে তিনটি structured মডেল call করে: সারসংক্ষেপ, research gap, literature review। ফলাফল একটি validated JSON response হিসেবে ফেরত আসে এবং ট্যাবে দেখানো হয়।",
        "ব্যবহারকারী Save to library বেছে না নেওয়া পর্যন্ত কিছুই সংরক্ষিত হয় না। এরপর সংরক্ষিত পেপারগুলো Workspace-এ একসঙ্গে বেছে নিয়ে সেগুলোর ওপর একটি literature review তৈরি করা যায়। এই দ্বিতীয় ধাপ PDF আবার না পড়ে সংরক্ষিত বিশ্লেষণগুলো পড়ে।",
        "একটি নতুন বিশ্লেষণে এক থেকে তিন মিনিট লাগে; interface সেটি জানায় এবং request-টি কোন কোন ধাপ সম্পন্ন করে তার তালিকা দেখায়, কিন্তু এখন কোনটি চলছে তা জানার ভান করে না, কারণ backend অগ্রগতি জানায় না।",
      ],
      "figures": [
        {
          "alt": "Workflow diagram। প্রথম সারি: sign in, একটি PDF upload, বিশ্লেষণ, ফলাফল পড়া, লাইব্রেরিতে সংরক্ষণ। বিশ্লেষণের নিচে তিনটি সম্ভাব্য ফল: প্রত্যাখ্যাত upload (422 বা 413), একই text আগে দেখা (cache hit, মডেল call নেই) এবং provider সমস্যা (429, 502, 503)। দ্বিতীয় সারি: My Papers, দুই বা ততোধিক বেছে নেওয়া, একাধিক পেপারের review, পড়া ও copy করা। কেবল owner-এর জন্য একটি settings বক্সে primary AI provider বেছে নেওয়া হয়।",
          "caption": "যাচাই করা ব্যবহারকারী workflow, Next.js route ও API call থেকে অনুসরণ করা। পেপারের ভেতরে search, নোট, citation export ও collaboration পণ্যে নেই।",
        },
        {
          "alt": "পেপার বিশ্লেষণ চলাকালীন dashboard: অতিবাহিত সময়সহ একটি Analysing paper progress bar, একটি নোট যে বিশ্লেষণে সাধারণত এক থেকে তিন মিনিট লাগে এবং backend জানায় না কোন ধাপ চলছে, আর upload থেকে literature review প্রস্তুত করা পর্যন্ত পাঁচটি ধাপের তালিকা।",
          "caption": "বিশ্লেষণ চলছে। ধাপগুলো তালিকাভুক্ত, কিন্তু কোনোটিকে সম্পন্ন চিহ্নিত করা হয়নি, কারণ backend জানায় না কোনটি চলছে।",
        },
      ],
    },
    {
      "heading": "ইঞ্জিনিয়ারিং পদ্ধতি",
      "body": [
        "মূল নীতি হলো প্রতিটি দাবি upload করা পেপারের ওপর ভিত্তি করে হতে হবে, এবং এটি একবার prompt-এ অনুরোধ করে নয়, চারটি স্তরে বাধ্যতামূলক করা হয়েছে। Prompt এটি দাবি করে, এবং prompt-গুলো code-এ ছড়িয়ে না থেকে version-controlled ফাইলে থাকে। Response schema-তে স্পষ্ট insufficient-evidence field আছে, ফলে মডেলের জন্য অস্বীকার করা মেনে চলার মতোই সহজ। প্রতিটি উত্তর ফেরত আসার পর ওই schema-র বিপরীতে validate করা হয়। আর যে output validation-এ ব্যর্থ হয় তা মেরামত না করে বাতিল করা হয়, এবং এই নিয়মই বাকি তিনটিকে অর্থবহ করে: সিস্টেম জোড়াতালি দিয়ে ঠিক করা আংশিক বৈধ বিশ্লেষণ আসলে একটি বানানো বিশ্লেষণ।",
        "Structured output এখানে মূল কৌশল, শুধু সুবিধা নয়। প্রতিটি response মডেলকে JSON Schema-তে রূপান্তর করে বাধ্যতামূলক output format হিসেবে মডেলকে দেওয়া হয়, যেখানে অতিরিক্ত property নিষিদ্ধ। প্রতিটি উত্তর ফেরত আসার পর validate করা হয়, এবং কাটা পড়া বা ত্রুটিপূর্ণ উত্তর আংশিকভাবে দেখানো না হয়ে সরাসরি প্রত্যাখ্যাত হয়।",
        "তিনটি বিশ্লেষণ তিনটি আলাদা মডেল call হিসেবে চলে। এগুলো ভিন্ন প্রমাণ-নিয়মসহ ভিন্ন কাজ, তাই আলাদা রাখলে একটির ব্যর্থতা বাকিগুলোকে নষ্ট করে না, এবং প্রতিটিকে আলাদাভাবে উন্নত করা যায়। এগুলো ইচ্ছাকৃতভাবে পরপর চলে: একসঙ্গে চালালে সর্বোচ্চ rate-limit চাপ কয়েক গুণ বাড়ত, অথচ একটি upload-এ latency কমার কোনো গুরুত্ব নেই।",
      ],
      "figures": [
        {
          "alt": "একটি সংরক্ষিত পেপারের Research Gaps ট্যাব। লেখকদের উল্লেখ করা সীমাবদ্ধতাগুলোর তালিকা, তারপর চিহ্নিত gap 1: ব্যক্তি-পর্যায়ে randomisation বা clustering-সমন্বিত বিশ্লেষণ নেই। এর নিচে কেন এটি গুরুত্বপূর্ণ, এবং tutorial-section বণ্টন নিয়ে পেপারের নিজস্ব বাক্য উদ্ধৃত করা একটি প্রমাণ-ব্লক।",
          "caption": "প্রতিটি gap-এর সঙ্গে প্রমাণ হিসেবে পেপারের নিজস্ব লেখা থাকে। Response schema-তে প্রমাণ একটি বাধ্যতামূলক field, তাই প্রমাণ ছাড়া ফেরত আসা gap validation-এ ব্যর্থ হয়।",
        },
        {
          "alt": "Literature Review ট্যাব। একটি নীল scope নোটিশে বলা হয়েছে যে review-টি কেবল upload করা পেপারের ভেতরে আলোচিত পূর্ববর্তী কাজ নিয়ে, পেপারটিকে এটি একটি কাল্পনিক ডেমো পেপার হিসেবে চিহ্নিত করে, এবং উদ্ধৃত কাজগুলো দেখা হয়নি। নিচে প্রধান theme ও প্রাসঙ্গিক ফলাফল, পেপারে উদ্ধৃত লেখকদের নামে।",
          "caption": "এক পেপারের review নিজের scope জানিয়ে দেয়: কেবল এই পেপারে আলোচিত পূর্ববর্তী কাজ, উদ্ধৃত কাজগুলো দেখা হয়নি। মডেলটি কোনো নির্দেশ ছাড়াই লক্ষ করেছে যে পেপারটি নিজেকে কাল্পনিক ঘোষণা করে।",
        },
      ],
    },
    {
      "heading": "Architecture",
      "body": [
        "একটি Vercel প্রকল্পে দুটি service চলে। একটি Next.js frontend API ছাড়া সবকিছু serve করে, আর একটি FastAPI backend /health ও /api/* serve করে, routing ঘোষণা করা আছে প্রকল্পের configuration-এ। দুটিই একই origin ভাগ করায় frontend একটি relative path দিয়ে API call করে, আর এ কারণেই custom domain, .vercel.app domain ও প্রতিটি preview URL একই build থেকে কাজ করে।",
        "Generation একটি provider interface-এর পেছনে থাকে। বিশ্লেষণ service ওই interface-এর ওপর নির্ভর করে, কখনো কোনো vendor SDK-এর ওপর নয়; প্রতিটি vendor-এর SDK কেবল তার নিজস্ব provider module-এর ভেতরে import হয়, এবং নির্দিষ্ট provider-টি local import-সহ একটি factory তৈরি করে, ফলে নতুন একটি যোগ করলে প্রতিটি caller-কে সব SDK import করতে হয় না। আগের একটি সংস্করণে Google Gemini ব্যবহৃত হতো; এটি এখন কেবল ঐতিহাসিক provider এবং বর্তমান কোনো বিশ্লেষণ তৈরি করে না।",
        "Vendor-এর error-গুলো প্রকল্পের নিজস্ব exception type-এ মোড়ানো হয়, আর অনুপস্থিত API key-কে বাকিগুলো থেকে আলাদা রাখা হয়, কারণ এটি ব্যবহারকারীর দোষ নয়, একটি deployment সমস্যা, এবং এর জন্য ভিন্ন status code ফেরত যায়। Status code-গুলো এমনভাবে বেছে নেওয়া যে frontend বার্তার লেখা parse না করেই ক্ষেত্রগুলো আলাদা করতে পারে: খুব বড়, অব্যবহারযোগ্য PDF, অব্যবহারযোগ্য মডেল উত্তর, কোনো credential configure করা নেই। প্রত্যাশিত কোনো ক্ষেত্রই 500 ফেরত দেয় না।",
      ],
      "figures": [
        {
          "alt": "সিস্টেম architecture diagram। Browser researchforge.rukon.dev-এ একটি Vercel প্রকল্পে পৌঁছায়, যেখানে vercel.json /api ও /health-কে FastAPI backend-এ এবং বাকি সবকিছু Next.js 16 frontend-এ পাঠায়। Backend token যাচাইয়ের জন্য Supabase Auth-কে call করে, ব্যবহারকারীর নিজস্ব token দিয়ে Supabase Postgres-কে call করে যাতে Row Level Security প্রযোজ্য হয়, এবং Anthropic ও Groq API-কে call করে। ড্যাশ দেওয়া বক্সগুলো Jina embeddings ও pgvector retrieval-কে পরিকল্পিত কাঠামো হিসেবে চিহ্নিত করে যা কেউ call করে না, এবং Google Gemini-কে অবসরপ্রাপ্ত হিসেবে।",
          "caption": "সিস্টেম architecture। পূর্ণ রেখার বক্সগুলো production-এ চলে; ড্যাশ দেওয়া বক্সগুলো এমন কাঠামো যা কেউ call করে না; Gemini অবসরপ্রাপ্ত এবং কেবল ঐতিহাসিক row-এর জন্য রাখা।",
        },
        {
          "alt": "একটি বিশ্লেষণের data flow diagram: PDF bytes, validation, pypdf দিয়ে extraction ও পরিষ্কার করা, বিশ্লেষণ cache-এ যাচাই করা একটি SHA-256 content hash, পুরো ডকুমেন্টকে context হিসেবে নেওয়া এবং map-reduce digest-এর মধ্যে 400,000 অক্ষরের একটি সিদ্ধান্ত, routed provider-এর মাধ্যমে Anthropic বা Groq-এ তিনটি structured মডেল call, Pydantic validation, এবং browser-এ response। Cache লেখা হয় কেবল সফল হলে, আর লাইব্রেরি লেখা হয় কেবল ব্যবহারকারী সংরক্ষণ করলে।",
          "caption": "একটি বিশ্লেষণ, শুরু থেকে শেষ। কোনো retrieval ধাপ নেই: পুরো পেপারটিই context। PDF নিজে কখনো সংরক্ষিত হয় না।",
        },
      ],
    },
    {
      "heading": "Provider ও fallback",
      "body": [
        "দুটি provider-এর কোনটি primary হবে তা owner বেছে নেন, আর অন্যটি স্বয়ংক্রিয়ভাবে fallback হয়ে যায়। 25 September 2026 তারিখের live owner settings অনুযায়ী qwen3.6-27b চালানো Groq configured primary এবং Anthropic claude-opus-5 fallback। প্রতি-ব্যবহারকারী মডেল বেছে নেওয়ার কোনো ব্যবস্থা নেই: এটি একটি অপারেশনাল সিদ্ধান্ত, একবারই নেওয়া, এবং interface অন্য কিছুর ভান করে না।",
        "Availability call-এর সময় যাচাই করা হয় না, router তৈরির সময়েই বাধ্যতামূলক করা হয়, তাই বন্ধ করে দেওয়া provider কখনো তৈরিই হয় না এবং কোনো code path সেখানে পৌঁছাতে পারে না।",
        "Fallback ইচ্ছাকৃতভাবে সংকীর্ণ। এটি প্রতি বিশ্লেষণে একবার চালু হয়, এবং কেবল rate limit বা provider-এর সাময়িক ব্যর্থতায়, যা একটি whitelist-এর বিপরীতে যাচাই করা হয় যাতে নতুন কোনো error type ডিফল্টভাবে retry-যোগ্য না হয়ে যায়। ত্রুটিপূর্ণ PDF, schema validation ব্যর্থতা বা অনুপস্থিত key-এর জন্য এটি চালু হয় না, কারণ এগুলো যেকোনো vendor-এ একইভাবে ব্যর্থ হয়, আর retry করলে কেবল দ্বিতীয় vendor-এর quota খরচ করে একই error আরও ধীরে পাওয়া যায়।",
        "প্রতি বিশ্লেষণে একবার switch, প্রতি call-এ নয়। একটি বিশ্লেষণে অন্তত তিনটি call হয়, আর প্রতিটিকে আলাদাভাবে failover করতে দিলে ভিন্ন অংশ ভিন্ন মডেল লিখতে পারত, যা রেকর্ড করা মডেল-পরিচয়কে অর্থহীন করে দেয়।",
        "প্রতিটি সংরক্ষিত বিশ্লেষণে রেকর্ড থাকে আসলে কোন provider ও মডেল এটি তৈরি করেছে, fallback ব্যবহৃত হয়েছে কি না, এবং call-এ কত সময় লেগেছে। এটি না থাকলে মান সন্দেহজনক মনে হওয়া কোনো ফলাফলের সঙ্গে কোনো ব্যাখ্যা থাকে না, আর এক সপ্তাহ পরে ‘এটি কোন মডেল লিখেছে’ প্রশ্নের উত্তর দেওয়া অসম্ভব হয়ে যায়।",
        "নিচের screenshot-গুলো এটি দাবি নয়, কাজ করা অবস্থায় দেখায়। দুটি ডেমো পেপারই Groq-কে primary রেখে বিশ্লেষণ করা হয়েছিল, এবং দুটি রেকর্ডই বলে যে Claude এগুলো তৈরি করেছে এবং fallback ব্যবহৃত হয়েছে। মূল্যায়ন ঠিক এই আচরণই পূর্বাভাস দিয়েছিল, কারণ primary-র free tier পুরো একটি পেপারের ওপর একটি call-এর চেয়েও ছোট।",
      ],
      "figures": [
        {
          "alt": "Provider routing flowchart। প্রতি request-এ owner-এর primary ও চালু provider-গুলো থেকে router তৈরি হয়, তারপর এটি primary-কে call করে। সফল হলে primary রেকর্ড হয়। Error হলে একটি whitelist ঠিক করে এটি retry-যোগ্য কি না: rate limit ও সাময়িক error retry-যোগ্য, credential ও response error নয়। Retry-যোগ্য error fallback-এ switch করে, যা বিশ্লেষণের বাকি অংশ জুড়ে বহাল থাকে। Fallback-ও ব্যর্থ হলে একটি error দুটি vendor-এরই নাম জানায় এবং তৃতীয় কোনো চেষ্টা হয় না।",
          "caption": "Routing ও fallback, যেমনটি src/rag/llm/router.py-তে বাস্তবায়িত।",
        },
        {
          "alt": "দ্বিতীয় ডেমো পেপারের জন্য dashboard-এর সাম্প্রতিক-বিশ্লেষণ কার্ড, Claude, Fallback used ও claude-opus-5 লেখা badge, একটি Save to library বোতাম, এবং সারসংক্ষেপ ট্যাব খোলা।",
          "caption": "একটি আসল ফলাফলে provenance: Groq ছিল primary, Claude লিখেছে, এবং রেকর্ডে তা-ই বলা আছে।",
        },
        {
          "alt": "Settings-এ কেবল owner-এর জন্য AI configuration প্যানেল। Primary AI model সেট করা Groq Qwen 3.6 27B-তে, fallback দেখাচ্ছে Claude (automatic), এবং একটি availability তালিকায় Claude claude-opus-5 ও Groq qwen/qwen3.6-27b দুটিই চালু, Groq-কে Primary চিহ্নিত করা।",
          "caption": "কেবল owner-এর নিয়ন্ত্রণ। একটি primary বেছে নিলে অন্য provider fallback হয়ে যায়; একটি বন্ধ করলে সেটি routing থেকে পুরোপুরি সরে যায়। API key এখানে কখনো সংরক্ষিত হয় না বা দেখানো হয় না।",
        },
      ],
    },
    {
      "heading": "Account ও ডেটার মালিকানা",
      "body": [
        "Authentication হয় Supabase Auth দিয়ে: email ও password-সহ sign-up, sign-in, forgot-password ও reset flow, এবং একটি নির্দিষ্ট callback route-এ সম্পন্ন হওয়া Google sign-in। Password কখনো ResearchForge-এর database-এ পৌঁছায় না।",
        "প্রতিটি পেপার, বিশ্লেষণ ও review ঠিক একটি account-এর। Production-এ নির্ভরযোগ্য বিচ্ছিন্নতার জন্য কেবল application স্তরের মালিকানা-যাচাই যথেষ্ট প্রমাণিত হয়নি, তাই নিশ্চয়তাটি database-এ সরানো হয়েছে: PostgreSQL Row Level Security ডেটা স্তরেই প্রতি-ব্যবহারকারী access বাধ্যতামূলক করে।",
        "কৌশলটি হলো backend database-এ পৌঁছাতে কোন credential ব্যবহার করে। Request-গুলো sign in করা ব্যবহারকারী হিসেবেই করা হয়, তাই PostgreSQL authenticated পরিচয় নির্ধারণ করে এবং প্রতিটি policy স্বয়ংক্রিয়ভাবে প্রয়োগ করে। ফলে মালিকানার কোনো filter ভুলে গেলে সবকিছু নয়, কিছুই ফেরত আসে না, যা এই ভুলের সাধারণ ফলাফলের ঠিক উল্টো। মালিকানার column-গুলোর ডিফল্ট মান authenticated পরিচয়, তাই application code বাদ দিলেও owner ছাড়া কোনো row insert করা যায় না।",
        "Authentication চালুর আগে তৈরি রেকর্ডগুলো owner-বিহীন থেকে গেছে। এগুলো ইচ্ছাকৃতভাবে মুছে ফেলা হয়নি, আবার এমন কোনো owner-কেও দেওয়া হয়নি যাকে নিশ্চিতভাবে চিহ্নিত করা যায়নি; আর এগুলোতে পৌঁছানো যায় না, কারণ null owner কখনো কোনো authenticated পরিচয়ের সঙ্গে মেলে না।",
        "আগে বিশ্লেষণ করা কোনো পেপার আবার upload করলে আবার খরচ না করে সংরক্ষিত বিশ্লেষণটিই ব্যবহার হয়। পরিচয় নির্ধারিত হয় extract করা text-এর content hash দিয়ে, ফাইলের নাম দিয়ে নয়, তাই একই পেপার ভিন্ন নামে সংরক্ষিত হলেও মিলে যায়।",
      ],
      "figures": [
        {
          "alt": "Database সম্পর্কের diagram। Supabase auth.users হলো papers, analyses ও literature_reviews-এর owner, প্রতিটিতে user_id-এর ডিফল্ট auth.uid() এবং একটি Row Level Security policy। Analyses cascade delete-সহ papers-কে reference করে; literature_review_papers review-কে পেপারের সঙ্গে যুক্ত করে এবং review করা পেপার মুছতে বাধা দেয়। একটি analysis_cache টেবিলের key হলো content hash ও বিশ্লেষণের version। system_settings ও app_owners owner-এর AI configuration রাখে। 1024-মাত্রার pgvector column-সহ একটি ড্যাশ দেওয়া chunks টেবিল পরিকল্পিত হিসেবে চিহ্নিত: কেউ এতে লেখে না বা পড়ে না।",
          "caption": "ছয়টি additive migration দিয়ে তৈরি schema। প্রতিটি টেবিলে RLS চালু; chunks টেবিলটি এমন retrieval-এর কাঠামো যা কখনো তৈরি হয়নি।",
        },
      ],
    },
    {
      "heading": "লাইব্রেরি ও একাধিক পেপারের review",
      "body": [
        "একটি সংরক্ষিত পেপার তার বিশ্লেষণ ধরে রাখে, এবং লাইব্রেরিতে শিরোনাম বা ফাইলের নাম দিয়ে search, status দিয়ে filter ও sort করা যায়। কোনোটি খুললে নতুন বিশ্লেষণের মতোই চারটি ট্যাব দেখা যায়, সঙ্গে ডকুমেন্টের সেই তথ্যগুলো যা তৈরি করা নয়, মাপা: পৃষ্ঠা, extract করা অক্ষর, ফাইলের আকার, পুরোটা একসঙ্গে বিশ্লেষণ হয়েছে কি না, এবং এর জন্য রেকর্ড করা মডেল।",
        "Workspace-এ দুই বা ততোধিক সংরক্ষিত পেপার বেছে নিলে সেগুলোর ওপর একটি literature review তৈরি হয়। এটি ইচ্ছাকৃতভাবে PDF আবার extract না করে প্রতিটি পেপারের সংরক্ষিত সারসংক্ষেপ, ফলাফল, সীমাবদ্ধতা ও theme পড়ে, যা সম্মিলিত prompt-কে context window-এর মধ্যে রাখে এবং একই পড়ার জন্য দুবার খরচ এড়ায়। এর বিনিময়টি code-এ উল্লেখ করা আছে: মূল বিশ্লেষণগুলো যা বাদ দিয়েছে, একাধিক পেপারের review তা সামনে আনতে পারে না।",
        "Review-এর প্রতিটি পেপার তখনো বিদ্যমান থাকতে হবে এবং তার একটি সংরক্ষিত বিশ্লেষণ থাকতে হবে, নইলে request প্রত্যাখ্যাত হয়: অনুপস্থিত বা অন্য কারও পেপারের জন্য 404, আর সংরক্ষিত বিশ্লেষণ নেই এমন যেকোনো পেপারের নাম জানিয়ে 422। ব্যবহারকারীর বেছে নেওয়া পাঁচটির মধ্যে নীরবে চারটি পেপার নিয়ে তৈরি review একটি error-এর চেয়েও খারাপ হতো, কারণ interface তখনো পাঁচটিই বলত।",
      ],
      "note": "সংরক্ষিত একাধিক পেপারের review-গুলো সংরক্ষিত হয় এবং dashboard-এ গণনা হয়, কিন্তু এখনো কোনো screen এগুলোর তালিকা দেখায় না বা আবার খোলে না। API route আছে; interface সেটি call করে না।",
      "figures": [
        {
          "alt": "Research Workspace। লাইব্রেরিটি দুটি ডেমো পেপারে filter করা, দুটিতেই টিক দেওয়া। একটি Selected papers প্যানেলে সেগুলো ক্রমানুসারে তালিকাভুক্ত, সঙ্গে remove বোতাম এবং একটি Generate literature review বোতাম।",
          "caption": "একাধিক পেপারের review-এর জন্য পেপার বেছে নেওয়া। দুটির কম হলে প্যানেলটি এগোতে দেয় না।",
        },
        {
          "alt": "Review of 2 papers, 25 Sep 2026 শিরোনামের একটি তৈরি করা একাধিক পেপারের review, বেছে নেওয়া 2টি পেপারের ভিত্তিতে। এতে অন্তর্ভুক্ত পেপারগুলোর তালিকা, একটি scope নোটিশ যে review-টি কেবল দেওয়া দুটি পেপার নিয়ে, দুটিই কাল্পনিক হিসেবে চিহ্নিত, এবং প্রধান theme-গুলো, যেখানে প্রতিটি বিষয় যে পেপার থেকে এসেছে তার নামে দেওয়া।",
          "caption": "একাধিক পেপারের review যেসব পেপার থেকে তৈরি তাদের নাম জানায় এবং প্রতিটি theme-কে তার উৎস পেপারের সঙ্গে যুক্ত করে।",
        },
        {
          "alt": "একটি সংরক্ষিত পেপারের Paper Details ট্যাব, যেখানে ফাইলের নাম, 3 পৃষ্ঠা, extract করা 7,393 অক্ষর, 6 KB ফাইলের আকার, একক ডকুমেন্ট হিসেবে বিশ্লেষিত, মডেল claude-opus-5, সংরক্ষণের তারিখ এবং content truncated: No দেখানো।",
          "caption": "মাপা ডকুমেন্ট-তথ্য, মডেলের তৈরি যেকোনো কিছু থেকে আলাদা রাখা।",
        },
      ],
    },
    {
      "heading": "Interface",
      "body": [
        "Frontend হলো Next.js 16 ও React 19, strict mode-এ TypeScript এবং component library-র বদলে সাধারণ CSS। Light ও dark theme সংরক্ষিত পছন্দ বা operating system অনুসরণ করে, সরু screen-এ navigation একটি menu-তে গুটিয়ে যায়, আর ফাঁকা ও error অবস্থার লেখাগুলো জানায় আসলে কী ঘটেছে, যেমন ফাঁকা লাইব্রেরি আর সংযুক্ত নয় এমন লাইব্রেরির মধ্যে পার্থক্য করা।",
      ],
      "figures": [
        {
          "alt": "Dark theme-এ সংরক্ষিত পেপারের view, Research Gaps ট্যাব খোলা, যেখানে লেখকদের উল্লেখ করা সাতটি সীমাবদ্ধতা দেখা যাচ্ছে।",
          "caption": "Dark theme। লেখকদের উল্লেখ করা সীমাবদ্ধতাগুলো বিশ্লেষণে চিহ্নিত gap-গুলো থেকে আলাদা করে তালিকাভুক্ত।",
        },
        {
          "alt": "পাশাপাশি দুটি mobile screenshot। বাঁয়ে: শিরোনাম, পূর্ণ-প্রস্থের Get Started ও See How It Works বোতাম এবং তিনটি প্রতিশ্রুতিসহ landing page। ডানে: email ও password field, Sign In, Continue with Google এবং account তৈরির একটি link-সহ sign-in screen।",
          "caption": "Mobile প্রস্থে landing ও sign-in। Google sign-in PKCE flow ব্যবহার করে, তাই কোনো token কখনো URL-এ দেখা যায় না।",
        },
      ],
    },
    {
      "heading": "ডকুমেন্ট ingestion",
      "body": [
        "একটি upload দুবার validate করা হয়। Browser ধরন, ফাঁকা কি না ও আকার যাচাই করে; backend আসল byte সংখ্যা আবার যাচাই করে এবং নিশ্চিত করে যে ফাইলটি সত্যিই একটি PDF signature দিয়ে শুরু হয়েছে, তাই নাম বদলানো কোনো ফাইল কেবল content type দেখিয়ে পার পায় না।",
        "Encrypt করা ফাইলে একটি ফাঁকা password দিয়ে decrypt করার চেষ্টা হয়, যা সাধারণ printing-সীমাবদ্ধ ক্ষেত্রটি কভার করে; অন্যথায় অনুমান না করে প্রত্যাখ্যান করা হয়। যে ফাইল থেকে extract করলে প্রায় কোনো text পাওয়া যায় না, সেটি text layer ছাড়া একটি scan করা ছবি; ফাঁকা ফলাফল না দিয়ে ব্যাখ্যাসহ এটি প্রত্যাখ্যান করা হয়।",
        "Extract করা text সতর্কভাবে পরিষ্কার করা হয়: ligature normalise করা, hyphen দিয়ে ভাঙা লাইনের শব্দ আবার জোড়া লাগানো, পরপর space একটিতে নামানো কিন্তু কখনো newline পেরিয়ে নয়, কারণ অনুচ্ছেদের কাঠামো অংশগুলো কোথায় শুরু হয় তার একটি আসল সংকেত। পরিষ্কারের কোনো ধাপ বিষয়বস্তু সরায় না।",
        "Chunking ইচ্ছাকৃতভাবে শর্তসাপেক্ষ। যে পেপার আঁটে সেটি পুরোটাই পাঠানো হয়, কারণ gap বিশ্লেষণ ঠিক বিভিন্ন অংশ জুড়ে যুক্তির ওপরই নির্ভর করে এবং chunking তা নষ্ট করে দিত। কেবল সত্যিকারের অতিরিক্ত বড় ডকুমেন্টই map ধাপে যায়, এবং এর সীমানা যতটা সম্ভব অনুচ্ছেদের বিরতিতে বেছে নেওয়া হয়, না পারলে বাক্যের শেষে, এবং কেবল তারপর একটি নির্দিষ্ট offset-এ।",
      ],
    },
    {
      "heading": "Testing",
      "body": [
        "538টি test পাস করে: pytest দিয়ে 522টি backend ও Vitest দিয়ে 16টি frontend, এছাড়া পরিকল্পিতভাবে skip করা 5টি live-provider test। Suite-এর কোনো test কোনো paid interface call করে না। প্রতিটি provider FastAPI-র dependency-override ব্যবস্থার মাধ্যমে একটি fake দিয়ে প্রতিস্থাপিত হয়, আর বাস্তবে এ কারণেই endpoint নিজে provider তৈরি না করে dependency হিসেবে নেয়।",
        "বণ্টনটি সমান নয়, ইচ্ছাকৃত। Authentication সবচেয়ে বড় module, 61টি test, এই বিবেচনায় যে সেখানে নীরব ব্যর্থতার মূল্য সবচেয়ে বেশি। তারপর LLM provider-এ 49টি, প্রতিটি database access path-এ 48টি, rate-limit শনাক্তকরণ ও retry শৃঙ্খলায় 42টি, এবং provider router-এ 36টি।",
        "শুধু automated test যথেষ্ট ছিল না। ওপরে বর্ণিত বিচ্ছিন্নতার ত্রুটিটি production-এ ভুল থাকা অবস্থায়ও সবগুলো test পাস করেছিল, কারণ মালিকানার test-গুলো একটি stub দিয়ে Row Level Security-র অনুকরণ করত। এটি যাচাই করতে deploy করা সিস্টেমের বিপরীতে দুজন ভিন্ন ব্যক্তি হিসেবে একটি পরিস্থিতি চালানো live script লেগেছিল। Unit, integration ও live testing-কে আলাদা স্তর হিসেবে রাখার যুক্তি এটাই: একটি ব্যর্থ হলেও অন্যটি পাস করতে পারে।",
      ],
    },
    {
      "heading": "প্রযুক্তিগত সিদ্ধান্ত",
      "body": [
        "মডেলের tier বেছে নেওয়া হয়েছে কোনো benchmark নয়, প্ল্যাটফর্মের একটি সীমাবদ্ধতার বিপরীতে। একটি Vercel function-এর সীমা 300 সেকেন্ড, এবং পরপর তিনটি schema-নিয়ন্ত্রিত call এর মধ্যেই শেষ হতে হবে। গভীর যুক্তির একটি মডেল মাত্র একটি environment variable দূরে, কোনো code পরিবর্তন ছাড়াই।",
        "দ্রুততর বিকল্পগুলোর বদলে pypdf বেছে নেওয়া হয়েছে licensing-এর কারণে। সবচেয়ে দ্রুত বিকল্পটি native binary-সহ আসে এবং AGPL, যা প্রকাশ্যে পড়ার জন্য তৈরি একটি MIT repository-র সঙ্গে অসামঞ্জস্যপূর্ণ। কেবল একটি function এই library ব্যবহার করে, তাই পরে বদলাতে হলে একটি function-ই পরিবর্তন করতে হবে।",
        "Provenance column-গুলো একসঙ্গে নয়, migration অনুযায়ী ধাপে ধাপে কমে: যে database পরের কোনো migration এখনো চালায়নি, সেটি পুরো write ব্যর্থ না করে কেবল ওই migration-এ যোগ হওয়া field-গুলো হারায়। একটি schema পরিবর্তন rollout চলাকালীন feature-টি বন্ধ করে দিতে পারা উচিত নয়।",
      ],
    },
    {
      "heading": "Deployment",
      "body": [
        "এটি localhost-এ থেমে থাকেনি। একটি Vercel প্রকল্প single origin-এর পেছনে দুটি service-ই চালায়: API ছাড়া সবকিছু serve করা একটি Next.js frontend, এবং /health ও /api/* serve করা একটি FastAPI backend, routing প্রকল্পের configuration-এ ঘোষিত, আর 300 সেকেন্ডের function সীমা যার মধ্যে বিশ্লেষণকে শেষ হতে হয়।",
        "Single origin সেই সিদ্ধান্ত যা বাকি সবকিছুকে কার্যকর করে। দুটি service একই origin-এ উত্তর দেওয়ায় frontend একটি relative path দিয়ে API call করে, ফলে custom domain, .vercel.app domain ও প্রতিটি preview URL এক build থেকেই কাজ করে, এবং প্রতিটি environment-এর জন্য আলাদা base URL ভুল হওয়ার সুযোগ থাকে না।",
        "Production configuration নিজেই একটি বড় কাজ: application, database ও দুটি মডেল provider জুড়ে environment ও secret management, এমন একটি guard যা private key প্রয়োজন এমন জায়গায় publishable key দিলে নীরবে ফাঁকা লাইব্রেরি না দেখিয়ে প্রত্যাখ্যান করে, এবং একটি health endpoint যা কেবল process চালু আছে তা নয়, auth ও লাইব্রেরি আসলে সংযুক্ত কি না তা জানায়।",
      ],
    },
    {
      "heading": "Production debugging",
      "body": [
        "সবচেয়ে শিক্ষণীয় ত্রুটিটি ছিল ডেটা বিচ্ছিন্নতায়, এবং এটি শিক্ষণীয় ঠিক এই কারণে যে কিছুই এটি ধরতে পারেনি। Backend-এর একটি আগের সংস্করণ একটি privileged key দিয়ে database-এ সংযুক্ত হতো, যে ধরনের key Row Level Security এড়িয়ে যাওয়ার জন্যই তৈরি। প্রতিটি policy উপস্থিত ছিল। প্রতিটি policy সঠিকভাবে লেখা ছিল। প্রতিটি policy অকার্যকর ছিল। অ্যাপ্লিকেশন কাজ করছিল, প্রতিটি feature ঠিকঠাক আচরণ করছিল, এবং পুরো automated suite পাস করছিল, কারণ unit স্তরে কোনো ভুল ছিল না।",
        "এটি ধরা পড়েছিল দ্বিতীয় একটি আসল account দিয়ে sign in করে প্রথম account-এর পেপারগুলো দেখা যায় কি না যাচাই করে। সমাধান ছিল sign in করা ব্যবহারকারী হিসেবে সংযুক্ত হওয়া, যাতে PostgreSQL নিজেই caller-এর পরিচয় নির্ধারণ করে। এই ঘটনাই বিচ্ছিন্নতাকে প্রতিটি query-কে মনে রাখতে হয় এমন কিছু থেকে database-এর বাধ্যতামূলক করা কিছুতে পরিণত করেছে।",
        "একটি content delivery network আসল error-গুলো লুকিয়ে রেখেছিল। Custom domain একটি CDN-এর মাধ্যমে serve হয়, যা origin-এর error body-কে একটি ছোট সাধারণ বার্তা দিয়ে প্রতিস্থাপন করে, ফলে প্রতিটি ব্যর্থ বিশ্লেষণ একই রকম দেখাত এবং কোনো ব্যাখ্যা থাকত না। সরাসরি application origin-এ request পাঠালে provider-এর আসল বার্তা ফেরত আসত, আর এভাবেই পুরো মূল্যায়নের পেছনের free-tier token সীমা শনাক্ত হয়েছিল। এই ধাপ ছাড়া কেন্দ্রীয় ফলাফলটি অদৃশ্য থেকে যেত।",
        "একটি schema পরিবর্তন লাইব্রেরির প্রতিটি read ভেঙে দিয়েছিল। Query-গুলো মিলে যাওয়া migration প্রয়োগের আগেই নতুন provenance ও cache column select করছিল, আর database কেবল অনুপস্থিত column নয়, পুরো request-ই প্রত্যাখ্যান করছিল, ফলে সব read একসঙ্গে ব্যর্থ হচ্ছিল। সমাধানটি এক এক migration স্তর করে retry করে ও নামিয়ে আনে, পুরোপুরি ব্যর্থ না হয়ে যে column-গুলো আছে সেগুলো ফেরত দেয়।",
        "Rate limiting এসেছিল সাধারণ server error-এর ছদ্মবেশে। Handling এমনভাবে নতুন করে লেখা হয়েছে যাতে এটি vendor-নিরপেক্ষ হয়: rate limit-কে rate limit হিসেবেই শনাক্ত করা হয়, retry তথ্য এগিয়ে দেওয়া হয়, শেষ হয়ে যাওয়া quota-কে সাময়িক throttling থেকে আলাদা করা হয়, এবং client library-গুলোর ভেতরের লুকানো retry বন্ধ করা হয়েছে, কারণ এগুলো caller-কে না জানিয়ে খরচ কয়েক গুণ বাড়ায়।",
        "Sign-out, sign-in ও same-origin routing প্রতিটির জন্য আলাদা সমাধান লেগেছিল: PKCE flow নির্দিষ্ট করা এবং প্রতিটি redirect চলমান origin থেকে নির্ধারণ করা, logout দ্রুত কার্যকর করা, এবং backend-কে same-origin হিসেবে call করা যাতে custom domain ও প্রতিটি preview URL এক build থেকে কাজ করে।",
      ],
    },
    {
      "heading": "রক্ষণাবেক্ষণ",
      "body": [
        "প্রথম কার্যকর সংস্করণেই কাজ থেমে থাকেনি। বিশ্লেষণের path live হওয়ার পর সিস্টেমে যোগ হয়েছে authentication ও ব্যক্তিগত লাইব্রেরি, Google sign-in, owner-নিয়ন্ত্রিত availability-সহ দ্বিতীয় একটি provider, account settings, বিশ্লেষণ পুনর্ব্যবহার এবং provenance রেকর্ড করা, যার প্রতিটির জন্য আগে থেকে কাজ করা code আবার দেখতে হয়েছে।",
        "এর কিছু অংশ ছিল আগের সিদ্ধান্তে কিছু যোগ করা নয়, সেগুলো সংশোধন করা। মূল vendor-এর rate limit অকার্যকর প্রমাণিত হলে provider architecture নতুন করে তৈরি করা হয়, frontend একটি রিসার্চ dashboard হিসেবে নতুন করে তৈরি হয়, এবং schema-অমিলের ব্যর্থতার পর provenance column-গুলোকে একসঙ্গে ব্যর্থ হতে না দিয়ে migration অনুযায়ী ধাপে ধাপে কমার মতো করে বদলানো হয়।",
        "Caching-এর একটি সূক্ষ্ম বিষয় নীরবে ঠিক না করে রেকর্ড করা হয়েছে: cache-এর key ব্যবহারকারী বা provider নয়, বিষয়বস্তু, তাই যেখানে নতুন বিশ্লেষণ প্রত্যাশিত সেখানে cached ফলাফল ফেরত আসতে পারে। মূল্যায়নের সময় এটি দুবার পরিমাপকে প্রভাবিত করেছিল। কোনোটিই cache-এর ত্রুটি ছিল না, cache ডিজাইন অনুযায়ীই আচরণ করেছিল; দুটিই ছিল পরিমাপের ত্রুটি, যা মাপার আগে সংশ্লিষ্ট row মুছে সমাধান করা হয়। বিষয়টি উল্লেখযোগ্য, কারণ সঠিকতা বজায় রাখা একটি optimisation নীরবে কোনো পরীক্ষাকে অকার্যকর করে দেওয়া একটি সাধারণ ঝুঁকি, একবারের ঘটনা নয়।",
      ],
    },
    {
      "heading": "ফলাফল",
      "body": [
        "Account, ব্যক্তিগত রিসার্চ লাইব্রেরি ও রেকর্ড করা provenance-সহ একটি কার্যকর, deploy করা অ্যাপ্লিকেশন, যা যা বলে তা-ই করে এবং যা করে না তা জানিয়ে দেয়। বিশ্লেষণ ও লাইব্রেরির path সম্পূর্ণ এবং production-এ আছে; সংরক্ষিত corpus-এর ওপর retrieval কেবল embedding request তৈরি পর্যন্ত লেখা হয়েছে, এবং interface ও ডকুমেন্টেশন দুটোই অন্য কিছু বোঝানোর বদলে সেটিই বলে।",
        "Deploy করা সিস্টেমে মাপা: একটি পূর্ণ পেপারের নতুন বিশ্লেষণে median সময় 98.8 সেকেন্ড, মূল্যায়ন corpus জুড়ে 72.6 থেকে 115.2 পর্যন্ত, কারণ পুরো ডকুমেন্টের ওপর তিনটি আলাদা pass হয়। একটি cache hit 2.7 থেকে 3.2 সেকেন্ডে ফেরত আসে।",
        "মূল্যায়ন একটি নেতিবাচক ফলাফলও দিয়েছে, যা উল্লেখ করার মতো। দুটি provider-এর মধ্যে পরিকল্পিত তুলনাটি সম্পন্ন করা যায়নি: fallback সরিয়ে দিলে configured primary প্রতিটি request প্রত্যাখ্যান করেছিল, কারণ এর free tier প্রতি মিনিটে 7,000 input token অনুমোদন করে, আর corpus-এর প্রতিটি পেপারের একটি call-এই এর চেয়ে বেশি লাগত। Architecture দুটি provider সমর্থন করে এবং fallback যাচাই করা, কিন্তু পুরো একটি পেপার গ্রহণ করতে পারে এমন primary configure না করা পর্যন্ত সিস্টেমটি কার্যত একক-provider।",
      ],
    },
  ],
  "status": [
    {
      "label": "PDF upload, validation ও extraction",
      "detail": "Live। দুবার validation, signature যাচাই, encrypt করা ও scan করা ফাইল প্রত্যাখ্যান।",
    },
    {
      "label": "সারসংক্ষেপ, gap বিশ্লেষণ, literature review",
      "detail": "Live। তিনটি schema-নিয়ন্ত্রিত মডেল call, প্রতিটি ফেরত আসার পর validate করা।",
    },
    {
      "label": "Account ও authentication",
      "detail": "Live। Email ও password-সহ Supabase Auth, এবং Google sign-in। Deploy করা /health endpoint জানায় auth চালু।",
    },
    {
      "label": "ব্যক্তিগত রিসার্চ লাইব্রেরি",
      "detail": "Live এবং database-নির্ভর। পেপার, বিশ্লেষণ ও review Postgres Row Level Security দিয়ে একটি account-এ সীমাবদ্ধ।",
    },
    {
      "label": "Provider abstraction ও স্বয়ংক্রিয় fallback",
      "detail": "Groq qwen3.6-27b configured primary এবং Anthropic claude-opus-5 fallback। Router তৈরির সময়েই availability বাধ্যতামূলক করা হয়, তাই বন্ধ করা provider কখনো তৈরি হয় না।",
    },
    {
      "label": "রেকর্ড করা provenance",
      "detail": "প্রতিটি বিশ্লেষণ সংরক্ষণ করে কোন provider ও মডেল এটি তৈরি করেছে, fallback ব্যবহৃত হয়েছে কি না, এবং অতিবাহিত সময়।",
    },
    {
      "label": "বিশ্লেষণ পুনর্ব্যবহার",
      "detail": "আগে বিশ্লেষণ করা পেপার extract করা text-এর content hash দিয়ে মেলানো হয় এবং এর সংরক্ষিত বিশ্লেষণ পুনর্ব্যবহার হয়।",
    },
    {
      "label": "দীর্ঘ পেপারের জন্য শর্তসাপেক্ষ chunking",
      "detail": "ডিফল্টভাবে পুরো ডকুমেন্ট; কেবল configure করা অক্ষর-সীমার ওপরে map-reduce।",
    },
    {
      "label": "একাধিক পেপারের literature review",
      "detail": "Live। দুই বা ততোধিক সংরক্ষিত পেপারের সংরক্ষিত বিশ্লেষণ থেকে একটি মডেল call-এ তৈরি, এবং যে পেপারগুলো কভার করে তাদের link-সহ সংরক্ষিত।",
    },
    {
      "label": "সংরক্ষিত একাধিক পেপারের review আবার খোলা",
      "detail": "Review-গুলো সংরক্ষিত হয় এবং একটি API route এগুলোর তালিকা দেয়, কিন্তু এখনো কোনো screen ওই route পড়ে না, তাই interface থেকে সংরক্ষিত review আবার খোলা যায় না।",
    },
    {
      "label": "প্রমাণভিত্তিক Q&A chat ও export",
      "detail": "প্রকল্প পরিকল্পনায় পরিকল্পিত (F8, F10)। তৈরি হয়নি। ফলাফল অংশ অনুযায়ী copy করা যায়; কোনো ফাইল export নেই।",
    },
    {
      "label": "Embedding provider",
      "detail": "Provider interface ও request তৈরির অংশ লেখা হয়েছে এবং offline-এ unit-test করা। HTTP call ইচ্ছাকৃতভাবে বাস্তবায়ন করা হয়নি, তাই কোনো embedding কখনো তৈরি হয় না।",
    },
    {
      "label": "Retrieval ও vector search",
      "detail": "বাস্তবায়িত নয়। বিশ্লেষণের path কোনো retrieval করে না: এটি retrieve করা অংশ নয়, ডকুমেন্টটি পাঠায়। এটি কোনো RAG সিস্টেম নয়।",
    },
  ],
  "limitations": [
    "কার্যত একক-provider। দুই-provider architecture কাজ করে এবং fallback test করা, কিন্তু configured primary-র free tier একটি পূর্ণ পেপার গ্রহণ করতে পারে না, তাই আজ প্রকৃত redundancy অর্জিত হয়নি।",
    "প্রমাণভিত্তিক মানেই সঠিক নয়। Output দেওয়া ডকুমেন্টের মধ্যে সীমাবদ্ধ এবং নিয়ম না মানা output বাতিল হয়, কিন্তু কোনো সারসংক্ষেপ সঠিক কি না তা কিছুই নিশ্চিত করে না। তৈরি করা বিষয়বস্তুর ওপর নির্ভর বা উদ্ধৃত করার আগে যাচাই করা প্রয়োজন।",
    "কোনো labelled benchmark নেই, তাই কোনো accuracy সংখ্যা জানানো হয়নি। মূল্যায়ন এর বদলে সম্পন্ন হওয়া, fallback আচরণ, provenance, latency ও খরচ এড়ানো মাপে।",
    "মূল্যায়নে আছে একটি বিষয়ের পাঁচটি ইংরেজি ভাষার পেপার, প্রতিটি configuration-এ একবার বিশ্লেষিত এবং স্বাধীনভাবে নয়, প্রকল্প দলের দ্বারা মূল্যায়িত।",
    "বাতিল করা একটি session প্রায় পাঁচ সেকেন্ড পর্যন্ত বৈধ থাকে, যা প্রতিটি request-এ auth service-এর সঙ্গে যোগাযোগ এড়ানোর একটি ইচ্ছাকৃত বিনিময়।",
    "OCR নেই, তাই text layer ছাড়া scan করা পেপার প্রক্রিয়া না করে প্রত্যাখ্যান করা হয়।",
    "Literature review কেবল একটি পেপারে আলোচিত পূর্ববর্তী কাজ কভার করে। এটি কোনো corpus-এ search করে না।",
    "Upstream provider-এর rate limit handle করা হয় এবং retry-এর ইঙ্গিতসহ দেখানো হয়, কিন্তু অ্যাপ্লিকেশন নিজের ব্যবহারকারীদের rate-limit করে না।",
    "পেপার চিহ্নিত হয় ফাইলের নাম ও content hash দিয়ে: bibliographic metadata extraction বাস্তবায়িত নয়।",
    "সংরক্ষিত corpus-এর ওপর retrieval পরিকল্পিত, তৈরি হয়নি।",
    "Dashboard-এর How ResearchForge works প্যানেল এখনো বলে যে পেপার Gemini-তে যায়, যা পুরোনো তথ্য, কারণ Gemini routing থেকে অবসরপ্রাপ্ত। এটি লেখার একটি সংশোধন, যা এখনো করা হয়নি।",
  ],
  "roadmap": [
    "আগে থেকে থাকা list ও fetch route ব্যবহার করে interface-এ সংরক্ষিত একাধিক পেপারের review দেখানো।",
    "Dashboard-এ Gemini নিয়ে পুরোনো লেখা সংশোধন করা।",
    "এমন একটি primary provider configure করা যার সীমা পুরো একটি পেপার গ্রহণ করে, যাতে fallback স্বাভাবিক পথ না হয়ে redundancy হয়।",
    "প্রকল্প পরিকল্পনায় পরিকল্পিত, শুরু হয়নি: সংরক্ষিত লাইব্রেরির ওপর embedding ও retrieval (F3), একাধিক পেপার জুড়ে প্রমাণভিত্তিক প্রশ্নোত্তর (F8), পৃষ্ঠা-পর্যায়ের citation (F9) এবং Markdown বা PDF export (F10)।",
  ],
  "links": [
    {
      "label": "Live অ্যাপ্লিকেশন",
    },
    {
      "label": "GitHub-এ source code",
    },
    {
      "label": "Startup Research Hub কেস স্টাডি",
    },
  ],
};
