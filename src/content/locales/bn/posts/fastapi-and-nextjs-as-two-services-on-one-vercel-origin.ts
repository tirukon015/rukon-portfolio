// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একটি Vercel origin-এর পেছনে দুটি service হিসেবে FastAPI ও Next.js চালানো",
  "description": "একটি Vercel প্রজেক্ট, একই origin-এ একটি Next.js frontend ও একটি FastAPI backend। routing, এতে সমাধান হওয়া CORS বিভ্রাট, হারিয়ে যাওয়া image optimizer, আর Python packaging-এর খুঁটিনাটি।",
  "tags": [
    "Vercel",
    "FastAPI",
    "Next.js",
    "Python",
    "Deployment",
    "CORS",
  ],
  "seoTitle": "একটি Vercel origin-এ FastAPI + Next.js",
  "sections": [
    {
      "heading": "সমস্যা: একটি Python backend ও একটি Next.js frontend, একটি deployment",
      "body": [
        "[ResearchForge](/work/researchforge) একটি বিশ্ববিদ্যালয় প্রজেক্ট, যা আমি University of Cyberjaya-তে BIT4543 Artificial Intelligence-এর জন্য তৈরি করেছি। sign-in করা user একটি academic PDF upload করেন এবং একটি সারসংক্ষেপ, একটি research-gap বিশ্লেষণ ও একটি literature review ফেরত পান। বিশ্লেষণের pipeline Python ও FastAPI-তে; interface Next.js 16-এ। এই নিবন্ধ তাঁদের জন্য, যাঁরা Vercel-এ এই জুটি চান দুটি প্রজেক্ট, দুটি ডোমেইন, আর অ্যাপটি কোনোদিন যত URL থেকে serve হবে তার প্রতিটির জন্য ঠিক রাখতে হয় এমন CORS কনফিগারেশন ছাড়াই।",
        "শেষ পর্যন্ত আমার উত্তর ছিল একটি Vercel প্রজেক্ট, যা একটি origin-এর পেছনে দুটি service চালায়। সেখানে পৌঁছাতে লেগেছে একটি বিভ্রাট, একটি হারানো লোগো আর একটি packaging error, আর শুরু করার আগে এর প্রতিটি সম্পর্কে জেনে রাখা কাজে লাগবে।",
      ],
    },
    {
      "heading": "একটি vercel.json, দুটি service, তিনটি rewrite",
      "body": [
        "পুরো ব্যবস্থাটি প্রজেক্ট কনফিগারেশনে ঘোষিত। frontend service-এর root হলো `app/`, backend-এর root repository-র root, আর FastAPI অ্যাপ তার entrypoint:",
        {
          "caption": "ResearchForge repository-র vercel.json।",
        },
        "ক্রম গুরুত্বপূর্ণ: catch-all সবার শেষে, তাই এটি শুধু সেটুকুই পায় যা দুটি backend নিয়ম দাবি করেনি। `maxDuration: 300` আছে কারণ একটি বিশ্লেষণে তিনটি model call হয় এবং এক থেকে তিন মিনিট লাগে; এটি ছাড়া তৃতীয় call ফেরার অনেক আগেই function default সীমায় পৌঁছে যায়। `excludeFiles` frontend source, virtual environment, test, documentation ও মূল্যায়নের ফলাফল Python bundle-এর বাইরে রাখে, কারণ backend-এর root হলো পুরো repository।",
        "দুটি service কখনো একে অপরকে কল করে না। এরা একটি origin শেয়ার করে, আর ব্রাউজার দুটির সঙ্গেই কথা বলে।",
      ],
    },
    {
      "heading": "Same-origin কেন custom domain-এর সমস্যা মেটাল, আর কেন preview-এর জন্য CORS এড়ায়",
      "body": [
        "প্রথম production build-এ `NEXT_PUBLIC_API_BASE_URL` প্রজেক্টের `.vercel.app` ঠিকানায় সেট করা ছিল, আর Next.js build-এর সময় `NEXT_PUBLIC_` মানগুলো bundle-এ বসিয়ে দেয়। ফলে custom domain থেকে serve হওয়া একটি পেজ অন্য host থেকে `/health` fetch করত। FastAPI-র CORS allow-list-এ custom domain-এর নাম ছিল না, ব্রাউজার উত্তরটি আটকে দিল, আর ঠিক যে ডোমেইনটি গুরুত্বপূর্ণ সেখানেই interface দেখাল \"Backend offline\", অথচ `.vercel.app` URL কাজ করে যাচ্ছিল, কারণ ঘটনাচক্রে সেটি নিজেই নিজের অনুমোদিত origin ছিল।",
        "API-কে একটি নির্দিষ্ট absolute host-এ বেঁধে রাখাই ছিল bug। এতে বাকি প্রতিটি host, custom domain ও প্রতিটি preview URL, হয়ে যায় cross-origin কলকারী, যার প্রত্যেকের নিজস্ব CORS entry লাগে। যেহেতু rewrite-গুলো আগে থেকেই `/api/*`-কে পেজ serve করা যেকোনো host-এ উত্তর দেওয়ায়, সমাধান ছিল host-এর নাম দেওয়াই বন্ধ করা:",
        {
          "caption": "Production build-এ খালি base URL প্রতিটি call-কে একটি relative, same-origin path বানিয়ে দেয়।",
        },
        "Local development-ই একমাত্র সত্যিকারের দুই-origin ক্ষেত্র, port 3000-এ Next.js আর 8000-এ uvicorn, তাই এটি বেছে নেওয়া হয় `NODE_ENV` দিয়ে, এমন কোনো variable দিয়ে নয় যা কাউকে মনে রাখতে হবে। production-এ variable-টি সরিয়ে ফেলা হয়েছে। same-origin request-এ CORS প্রযোজ্যই নয়, তাই custom domain, `.vercel.app` ডোমেইন আর প্রতিটি preview deployment একটি build থেকেই কাজ করে, environment অনুযায়ী কিছু যোগ করতে হয় না। CORS allow-list এখনো আছে, একটি স্পষ্ট তালিকা হিসেবে, কখনো `*` নয়, এবং এখনো custom domain-এর নাম রাখে; শুধু এটি আর critical path-এ নেই।",
      ],
    },
    {
      "heading": "যে image optimizer সেখানে ছিল না",
      "body": [
        "পরের production-কেন্দ্রিক ত্রুটি ছিল একটি হারানো লোগো। প্রতিটি Next.js `<Image>` `/_next/image`-এর দিকে নির্দেশ করত, আর এই দুই-service routing-এ সেই request-এর উত্তর দিত platform-এর optimizer নয়, অ্যাপ্লিকেশনের নিজের catch-all, তাই যেখানে ছবি থাকার কথা সেখানে ব্রাউজার পেত একটি 404 HTML পেজ। local-এ `next start` স্বাভাবিকভাবে optimizer serve করত, তাই সমস্যাটি দেখা দিয়েছিল শুধু deploy করার পর। মূল asset বরাবরই 200 ফেরত দিচ্ছিল।",
        "সমাধান ছিল `next.config.mjs`-এ `images: { unoptimized: true }`, যাতে `<Image>` সাধারণ static path দেয়। `width` ও `height` এখনো জায়গা সংরক্ষণ করে, তাই load-এর সময় কিছু সরে না। এর ফল হলো source ফাইল যেমন আছে তেমনই যায়, তাই ছবিগুলো হাতে ছোট করতে হয়েছে: header-এর চিহ্নটি 1420 by 1108 pixel ও 629 KB থেকে হয়েছে 192 by 150 ও 22 KB।",
      ],
    },
    {
      "heading": "Python packaging, environment variable ও deploy",
      "body": [
        "তিনটি ছোট বিষয়ে সময় গেছে, আর এগুলো লিখে রাখার মতো:",
        {
          "head": [
            "লক্ষণ",
            "কারণ",
            "সমাধান",
          ],
          "rows": [
            [
              "Build ব্যর্থ হয় \"No `project` table found\" দিয়ে",
              "Vercel-এর Python builder `uv` চালায়, যা দুটোই থাকলে `requirements.txt`-এর চেয়ে `pyproject.toml`-কে অগ্রাধিকার দেয়",
              "`pyproject.toml`-এ runtime dependency-সহ একটি `[project]` table এবং `[tool.uv] package = false` দিন, কারণ এটি একটি অ্যাপ্লিকেশন, library নয়",
            ],
            [
              "নতুন environment variable-এর কোনো প্রভাব নেই",
              "Backend-এর মান cold start-এ পড়া হয়; `NEXT_PUBLIC_` মান build-এর সময় compile হয়ে যায়",
              "প্রতিটি পরিবর্তনের পর আবার deploy করুন",
            ],
            [
              "Push-এর পর production পুরোনো কোড দেখায়",
              "Vercel প্রজেক্টে কোনো Git integration নেই, তাই push কিছুই build করে না",
              "একটি working copy থেকে `vercel deploy --prod` দিয়ে deploy করুন",
            ],
          ],
          "caption": "ResearchForge repository-র deployment নোট থেকে।",
        },
        "শেষটি platform-এর সীমা নয়, প্রজেক্টের সিদ্ধান্ত, কিন্তু deployment ডকুমেন্টের শুরুতে লিখে রাখার আগে এটি আমাকে দুবার বিপদে ফেলেছে। push-এর পর production পুরোনো দেখালে যাচাই করুন, কোনো কিছু আদৌ এটি build করার কথা ছিল কি না।",
      ],
    },
    {
      "heading": "এই বিন্যাস আপনাকে কী দেয়",
      "body": [
        "একটি build প্রজেক্টের প্রতিটি ডোমেইন serve করে। frontend-কে কখনো জানতে হয় না backend কোথায় থাকে। environment variable-এর একটিই set, আর rollback করার একটিই deployment। এর বিনিময়ে Python function-এ প্রতিটি route-এর জন্য একই 300 সেকেন্ডের সীমা থাকে, platform `/_next/*`-এর মালিক হবে ধরে নেওয়া Next.js feature-গুলো যাচাই করতে হয়, আর backend-এর bundle নিয়মে frontend-কে স্পষ্টভাবে বাদ দিতে হয়।",
        "সিস্টেমের বাকি অংশ, বিশ্লেষণ কীভাবে সেই 300 সেকেন্ডে আঁটে তা-সহ, আছে [ResearchForge কেস স্টাডি](/work/researchforge/case-study)-তে। backend-এর ভেতরে চলা provider স্তরের বর্ণনা আছে [কখন অন্য AI provider-এ fallback করা উচিত নয়](/blog/when-not-to-fall-back-to-another-ai-provider)-এ।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
