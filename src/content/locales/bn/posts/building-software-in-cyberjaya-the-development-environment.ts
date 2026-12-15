// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "সাইবারজায়ায় সফটওয়্যার তৈরি: কাজের পেছনের ডেভেলপমেন্ট পরিবেশ",
  "seoTitle": "সাইবারজায়ায় সফটওয়্যার তৈরি: ডেভেলপমেন্ট পরিবেশ",
  "description": "সাইবারজায়ার একটি ল্যাপটপে production operations সিস্টেম, ক্লায়েন্ট ওয়েবসাইট, AI research assistant ও vision inspector কীসে তৈরি হয়: মেশিন, stack, hosting ও কোডে স্থানীয় প্রভাব।",
  "location": "সাইবারজায়া, মালয়েশিয়া",
  "tags": [
    "সাইবারজায়া",
    "মালয়েশিয়া",
    "ডেভেলপার workflow",
    "Next.js",
    "Vercel",
    "Supabase",
    "Ollama",
  ],
  "sections": [
    {
      "heading": "কোথা থেকে লিখছি",
      "body": [
        "আমি কাজ করি সেলাঙ্গরের সাইবারজায়া থেকে, কুয়ালালামপুর থেকে গাড়িতে অল্প দূরত্বে। আমি University of Cyberjaya-তে Information Technology-তে B.Sc. শেষ করছি এবং একটি প্রতিষ্ঠিত মালয়েশীয় টেকনোলজি কোম্পানিতে কাজ করি, সেটিও সাইবারজায়ায়, যেখানে আমি একটি router-refurbishment প্রোগ্রামের সিস্টেমের দিকটি নেতৃত্ব দিই। এই সাইটের প্রজেক্টগুলো এখানেই তৈরি: [RPOMS](/work/rpoms), যে operations সিস্টেমে সেই প্রোগ্রাম চলে; [National E-Waste Circularity Platform](/work/e-waste-circularity-platform)-এর production হোমপেজ, একটি মালয়েশীয় ই-বর্জ্য সেবা যার সাইবারজায়ায় একটি 24 ঘণ্টার drop-off পয়েন্ট আছে; [ResearchForge](/work/researchforge), একটি বিশ্ববিদ্যালয়ের AI প্রজেক্ট; এবং RPOMS AI inspector।",
        "মানুষ মাঝে মাঝে জানতে চান বাস্তবে এর জন্য কী লাগে, তাই এখানে পরিবেশটি যেমন আসলে তেমনই দেওয়া হলো, সংখ্যাগুলো স্মৃতি থেকে নয়, মেশিন থেকে পড়ে। এখানে অস্বাভাবিক কিছুই নেই। সেটাই আংশিকভাবে মূল কথা।",
      ],
    },
    {
      "heading": "মেশিন",
      "body": [
        {
          "head": [
            "উপাদান",
            "বিবরণ",
          ],
          "rows": [
            [
              "ল্যাপটপ",
              "Windows 11 Pro",
            ],
            [
              "CPU",
              "11তম প্রজন্মের Intel Core i5-1145G7, 4 core, 8 thread",
            ],
            [
              "মেমরি",
              "32 GB",
            ],
            [
              "গ্রাফিক্স",
              "Intel Iris Xe, integrated; আলাদা কোনো GPU নেই",
            ],
            [
              "স্টোরেজ",
              "512 GB NVMe",
            ],
            [
              "Runtime",
              "Node.js 24, npm 12 ও Git 2.55",
            ],
            [
              "এডিটর ও shell",
              "VS Code, Git Bash, সাথে WSL-ও আছে",
            ],
          ],
          "caption": "24 সেপ্টেম্বর 2026-এ মেশিন থেকে পড়া।",
        },
        "Xcode-এর জন্য একটি Apple M4 MacBook ব্যবহার করা হয়, কারণ side project-গুলোর একটি native iOS অ্যাপ, এবং প্রথম local vision-model run-গুলো সেখানেই হয়েছিল। এই সাইটের stack-এর সবকিছু শুধু Windows ল্যাপটপেই build হয় এবং চলে।",
        "CPU-র চেয়ে 32 GB বেশি গুরুত্বপূর্ণ। একটি Next.js dev server, সাইটসহ একটি ব্রাউজার, একটি local Postgres, আর একটি প্রজেক্টের জন্য একই সময়ে মেমরিতে রাখা একটি 7 GB vision model, এটা একটি সাধারণ বিকেল।",
      ],
    },
    {
      "heading": "প্রজেক্ট অনুযায়ী stack",
      "body": [
        {
          "items": [
            "এই portfolio: App Router-সহ Next.js 16, React 19, strict TypeScript, Tailwind CSS v4। পাঁচটি runtime dependency। কনটেন্ট repository-তে typed ডেটা, কোনো CMS নেই।",
            "RPOMS: Next.js 15, TypeScript, Tailwind v4, production-এ Supabase-এ PostgreSQL, বিকল্প deployment হিসেবে cPanel-এ MySQL, এবং ল্যাপটপ ও ডেমোর জন্য একটি JSON file store। test-এর জন্য Vitest।",
            "RPOMS AI: Next.js 16, PostgreSQL, ডেভেলপমেন্টের জন্য local database হিসেবে PGlite, মডেলের জন্য Ollama। মডেলের output যে প্রতিটি schema পার হয়, তার জন্য Zod।",
            "ই-বর্জ্য প্ল্যাটফর্মের হোমপেজ: Vite 7 দিয়ে bundle করা static HTML, CSS ও vanilla JavaScript, সাথে একটি post-build যাচাইয়ের script।",
            "ResearchForge: একটি Next.js 16 frontend-এর পেছনে Python 3.12 ও FastAPI, দুটি service একটি origin-এর পেছনে একটি Vercel প্রজেক্টে; Row Level Security-সহ Supabase Auth ও Postgres; pytest ও Vitest।",
            "RPOMS print engine: Vite, React এবং framework-মুক্ত TypeScript, যা Chrome থেকে একটি Bluetooth লেবেল প্রিন্টার চালায়, সাথে 116টি test যা একটি simulated প্রিন্টারের বিপরীতে চলে।",
          ],
        },
        "সবগুলোর মধ্যে ধরনটি একই: সামনে TypeScript, পেছনে Next.js route handler অথবা FastAPI, নিচে Postgres, Vercel-এ deploy করা, একটিমাত্র ব্যতিক্রম একটি static সাইট যার একটি static host-এর বেশি কিছু লাগেনি।",
      ],
    },
    {
      "heading": "ইচ্ছাকৃতভাবে database ছাড়া কাজ করা",
      "body": [
        "দুটি সিস্টেম কোনো database কনফিগার না করেই চলতে পারে। RPOMS JSON ফাইলের একটি ফোল্ডারে ফিরে যায়; RPOMS AI একটি local port-এ PGlite, একটি embedded Postgres, চালায়। দুটি সিদ্ধান্তই এসেছে একই জায়গা থেকে: ট্রেনে একটি ল্যাপটপ, খারাপ Wi-Fi-সহ মিটিং রুমে একটি ডেমো, নতুন কারও প্রথম বিকেল, সিস্টেম কাজ করতে দেখার জন্য যাঁর credentials লাগা উচিত নয়। কোন environment variable আছে তা দেখে backend বেছে নেওয়ায় একই build তিন জায়গাতেই চলে, আর এর মূল্য কী ছিল তা আলোচিত হয়েছে [storage নিবন্ধে](/blog/one-storage-interface-three-backends)।",
      ],
    },
    {
      "heading": "integrated graphics-এ একটি vision model চালানো",
      "body": [
        "এই ল্যাপটপের সবচেয়ে কঠিন কাজ হলো RPOMS AI-এর জন্য একটি 7-billion-parameter vision model host করা, কারণ প্রজেক্টের নিয়ম হলো আবশ্যিক AI খরচ শূন্য। Ollama default-এ integrated GPU উপেক্ষা করে, যাতে পুরো মডেলটি CPU-তে চলে প্রতি ছবিতে 119 সেকেন্ড নিত। একটি environment variable Vulkan-এর মাধ্যমে Iris Xe চালু করে, আর তখন একটি নতুন ছবিতে median নেমে আসে 41 সেকেন্ডে, GPU 96 শতাংশ সময় ব্যস্ত থাকে এবং process প্রায় 7 GB মেমরি ধরে রাখে। এই 41 সেকেন্ডের মধ্যে প্রায় 28 সেকেন্ড যায় ছবি encode করতে, এজন্যই pipeline মডেলকে দেখানো ছবি লম্বা দিকে 896 px-এ সীমিত রাখে।",
        "এটা ধীর, এবং এটা সবচেয়ে ভালো run থেকে উদ্ধৃত নয়, সৎভাবে মাপা। এটা ডেভেলপ ও evaluate করার জন্য যথেষ্টও, আর একটি ডেভেলপমেন্ট মেশিন সেজন্যই। উদ্দিষ্ট স্থায়ী host একটি নিবেদিত সার্ভার, এবং documentation স্পষ্টভাবে বলে যে সেখানে সরালে availability বদলায়, নির্ভুলতা নয়। evaluation আছে [RPOMS AI নিবন্ধে](/blog/a-vision-model-that-only-observes)।",
      ],
    },
    {
      "heading": "hosting, এবং deployment-এর পথ",
      "body": [
        "Vercel host করে portfolio, ResearchForge, RPOMS এবং RPOMS AI। production ও preview deployment আলাদা secret পায়, আর RPOMS কোনো preview-কে production database খুলতেই দেয় না। Supabase Postgres দেয়, এবং ResearchForge-এর জন্য authentication-ও। MySQL-সহ cPanel RPOMS-এর একটি সমর্থিত deployment হিসেবে রয়ে গেছে, সেই ক্ষেত্রের জন্য যেখানে কোনো ব্যবসা আগে থেকেই shared hosting-এর টাকা দেয় এবং সিস্টেমটি নিজের subdomain-এ চায়। দুটির deployment ধাপই repository-তে সাধারণ text ফাইল, এমনভাবে লেখা যাতে আমি ছাড়া অন্য কেউ সেগুলো অনুসরণ করতে পারেন।",
        "Vercel-এর পথ একটি জিনিস দুবার শিখিয়েছে: একটি environment variable বদলালে আগে থেকে থাকা কোনো deployment-এ তার প্রভাব পড়ে না। সম্পাদনা করুন, তারপর redeploy করুন, নইলে পুরোনো মানগুলোই live থাকে।",
      ],
    },
    {
      "heading": "যে স্থানীয় খুঁটিনাটি কোডে জায়গা পেয়েছে",
      "body": [
        "মালয়েশীয় ব্যবহারকারী ও একটি মালয়েশীয় operation-এর জন্য তৈরি করায় কোডে এমন সব ছাপ পড়েছে যা কোনো tutorial কখনো উল্লেখ করবে না।",
        {
          "items": [
            "সময়। সার্ভার UTC মেনে চলে আর গুদাম UTC+8, তাই সার্ভারের ঘড়ি থেকে না পড়ে [ব্যবসার দিন Asia/Kuala_Lumpur-এ নির্ধারণ করা হয়](/blog/the-business-day-is-not-the-server-day)।",
            "তারিখ। অফিস দিন আগে লেখে, 24/07/2026, তাই [CSV import](/blog/staged-csv-import-for-operational-data) সেভাবেই পড়ে এবং দ্ব্যর্থহীন মানগুলো দিয়ে নিয়মটি যাচাই করে।",
            "Bandwidth। ই-বর্জ্য প্ল্যাটফর্মের হোমপেজ শুরু হয়েছিল 12 MB ছবি দিয়ে, যা মোবাইল ডেটায় আসল খরচ। [এটি 2.7 MB-তে প্রকাশিত হয়েছে](/blog/cutting-a-page-image-payload-from-12mb-to-under-3mb), self-hosted, কোনো third-party request ছাড়া।",
            "ভাষা। RPOMS তার dashboard ইংরেজি ও আরবিতে প্রকাশ করে, right-to-left রেন্ডারিংসহ, এবং এর অনুবাদগুলো ইংরেজির বিপরীতে typed, তাই কোনো string অনুপস্থিত থাকলে build ব্যর্থ হয়।",
            "টাকা। আমি যে ব্যক্তিগত iOS খরচ ট্র্যাকার তৈরি করছি, তা মালয়েশীয় রসিদ ও e-wallet ফরম্যাট parse করে, RM 25.90, MYR 25.90 ইত্যাদি, সম্পূর্ণ ডিভাইসেই, কারণ স্থানীয় রসিদ এমনই দেখতে।",
          ],
        },
      ],
    },
    {
      "heading": "যা এখানে নেই",
      "body": [
        "কোনো cloud development environment নেই, GPU ভাড়া নেই, monorepo tooling নেই, hosting প্ল্যাটফর্ম যা দেয় তার বাইরে কোনো infrastructure নেই। এগুলোর দরকার আমার পড়েনি। এই প্রতিটি প্রজেক্টের আকর্ষণীয় সমস্যাগুলো ছিল domain, ডেটা এবং সিস্টেমের সততায়, toolchain-এ নয়, আর যথেষ্ট মেমরিসহ একটি মাঝারি মানের ল্যাপটপই সাইবারজায়া থেকে এর সবগুলোতে কাজ করার জন্য যথেষ্ট হয়েছে।",
        "আপনি যদি ক্লাং ভ্যালির একজন ছাত্র বা ক্যারিয়ারের শুরুতে থাকা ডেভেলপার হন এবং ভাবেন সত্যিকারের কিছু তৈরি করতে কী লাগে: আপনি যা ভাবছেন তার চেয়ে কম, আর আপনি যা ভাবছেন তার চেয়ে বেশি মেমরি।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
    {
      "label": "National E-Waste Circularity Platform কেস স্টাডি",
    },
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
