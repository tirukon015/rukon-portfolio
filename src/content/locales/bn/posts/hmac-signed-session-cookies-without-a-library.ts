// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "role-প্রতি স্থির cookie থেকে HMAC-signed, মেয়াদি session-এ",
  "description": "RPOMS-এর session cookie প্রত্যেক admin-এর জন্য চিরকাল একই বাইট ছিল। issue time ও session id-সহ একটি signed payload দিয়ে তা বদলানো, সঙ্গে Redis ছাড়া একটি login throttle।",
  "tags": [
    "অথেন্টিকেশন",
    "সেশন",
    "HMAC",
    "Node.js crypto",
    "রেট লিমিটিং",
    "Next.js",
  ],
  "seoTitle": "লাইব্রেরি ছাড়া HMAC-signed session cookie",
  "sections": [
    {
      "heading": "যে cookie প্রতিটি session-এ একই ছিল",
      "body": [
        "RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি operations সিস্টেম, এতে চারটি role আছে: viewer, Ecommerce, admin ও super admin। প্রতিটি role নিজস্ব credential দিয়ে সাইন-ইন করে, আর যে role-এর password কনফিগার করা নেই সেটি কোনো default-এ না গিয়ে পুরোপুরি বন্ধ থাকে। September 2026 পর্যন্ত session cookie দেখতে ছিল এরকম: `<role>.<hmac(\"rpoms-<role>-v1\")>`।",
        "HMAC ঢাকত একটি ধ্রুবককে। এ যাবৎ থাকা প্রতিটি admin session একই বাইট বহন করত, যার তিনটি ফল ছিল। কারও কাঁধের ওপর দিয়ে একবার পড়া cookie যতদিন secret একই থাকত ততদিন একটি admin credential। একমাত্র মেয়াদ ছিল `Max-Age`, আর তা মানে ব্রাউজার, তাই cookie jar থেকে কপি করা মানের মেয়াদ কখনও ফুরাত না। আর কোনো একক session শেষ করা যেত না। একটি code audit একে নিরাপত্তা-সংক্রান্ত finding হিসেবে চিহ্নিত করেছিল, SEC-01। এই লেখাটি তাঁদের জন্য, যাঁরা Node-এ নিজেরাই session cookie sign করেন, library দিয়ে বা ছাড়া।",
      ],
    },
    {
      "heading": "যা একটি session-কে session বানায়, সেটাই sign করুন",
      "body": [
        "নতুন cookie বহন করে একটি version, role, কখন issue করা হয়েছে, এবং একটি র‍্যান্ডম id, আর HMAC চারটিকেই ঢাকে:",
        {
          "caption": "RPOMS auth module থেকে সংক্ষেপিত।",
        },
        "issue time দিয়েই সার্ভার বয়স মাপে, যেখানে client-এর নাগাল নেই। session id প্রতিটি cookie-কে আলাদা করে, যার ওপর একটি revocation list key করবে এবং যার নামে audit log কাজগুলো লিখতে পারে। cookie নিজে httpOnly, sameSite, এবং প্রোডাকশনে secure, আর প্রোডাকশনে `SESSION_SECRET` না থাকলে অনুমানযোগ্য কিছু দিয়ে sign না করে অ্যাপ্লিকেশন থেমে যায়।",
      ],
    },
    {
      "heading": "আগে signature যাচাই, তারপর বয়স",
      "body": [
        {},
        "ক্রম গুরুত্বপূর্ণ। খারাপ signature-যুক্ত cookie-র বয়স দেখার আগেই জাল হিসেবে ফিরিয়ে দেওয়া হয়, তাই কোন field ভুল ছিল সে বিষয়ে কিছু ফাঁস হয় না। তুলনায় ব্যবহার হয় দৈর্ঘ্য পরীক্ষার পেছনে `crypto.timingSafeEqual`, কারণ ভিন্ন দৈর্ঘ্যের buffer পেলে এটি throw করে। viewer-এর session চব্বিশ ঘণ্টা পরে আর কর্মীদের session সাত দিন পরে শেষ হয়, যা সার্ভারে প্রয়োগ করা হয়। এক মিনিটের clock-skew সহনশীলতা এক মুহূর্ত আগে issue করা session-কে ভবিষ্যতে issue করা হিসেবে পড়া থেকে আটকায়।",
      ],
    },
    {
      "heading": "মূল্য: সবাইকে একবার সাইন-ইন করতে হয়",
      "body": [
        "পুরোনো দুই-অংশের ফরম্যাটের cookie আকৃতির পরীক্ষায় ব্যর্থ হয়, তাই নতুন ফরম্যাট নিয়ে আসা deploy প্রতিটি session-কে একবার sign out করে দেয়। এটি ইচ্ছাকৃত ছিল এবং deployment checklist-এ লেখা ছিল, কারণ পুরোনো cookie শুধু বাসি নয়; এটি এমন একটি credential যা কেউ বাতিল করতে পারে না। ভবিষ্যতে version string বাড়ালেও একই হবে।",
        "একসঙ্গে সব session বাতিল করা মানে `SESSION_SECRET` rotate করে আবার deploy করা। credential-এর ক্ষেত্রেও সাধারণভাবে একই কথা: auth module-এর আগের revision-গুলোতে সেই ব্যবস্থা সরানোর আগে source-এ fallback password ছিল। বর্তমান কোডে সেগুলো নেই, কিন্তু repository-র ইতিহাসে এখনও পড়া যায়, তাই নথিভুক্ত সমাধান হলো সেগুলোকে পাবলিক ধরে rotate করা, ইতিমধ্যে clone ও deploy করা repository-র ইতিহাস নতুন করে লেখা নয়।",
      ],
    },
    {
      "heading": "Redis ছাড়া একটি login throttle",
      "body": [
        "একই audit-এ সাইন-ইনের চেষ্টার কোনো সীমা পাওয়া যায়নি (SEC-03)। সমাধান হলো প্রতি ঠিকানায় পাঁচ মিনিটে দশটি চেষ্টা, মেমরিতে, সফল সাইন-ইনে রিসেট:",
        {
          "items": [
            "প্রতিটি key চেষ্টার সময়গুলোর একটি তালিকা রাখে; window-এর চেয়ে পুরোনো সময় পরের পরীক্ষায় ছেঁটে ফেলা হয়।",
            "সীমায় পৌঁছালে প্রত্যাখ্যাত চেষ্টা রেকর্ড করা হয় না। যে আক্রমণকারী চেষ্টা চালিয়ে যায়, সে একজন প্রকৃত ব্যবহারকারীর lockout বাড়াতে থাকতে পারে না।",
            "map-এর আকার সীমিত (ডিফল্টভাবে 10,000টি key) এবং সবচেয়ে পুরোনো key আগে সরানো হয়, তাই প্রতিটি request-এ জাল `X-Forwarded-For` দিয়ে একে instance-এর মেমরি শেষ না হওয়া পর্যন্ত বাড়ানো যায় না।",
            "key হলো সবচেয়ে বাঁয়ের `X-Forwarded-For` এন্ট্রি, যা Vercel-এ প্ল্যাটফর্ম সেট করে। এমন header না থাকলে এটি একটি শেয়ার করা key-তে ফিরে যায়, তাই proxy ছাড়া deployment কাউকেই না আটকে সবাইকে একসঙ্গে throttle করে।",
          ],
        },
        {
          "label": "কোডেই সৎভাবে লেখা",
          "text": "window থাকে একটি সক্রিয় instance-এর মেমরিতে। Vercel-এ তা মানে প্রতি instance-এ একটি counter, প্রতি deployment-এ নয়, তাই অনেক cold start জুড়ে ছড়ানো আক্রমণকারী বেশি সীমা পায়। এটি সস্তা ক্ষেত্রটি দূর করে, অর্থাৎ একটি client একটি endpoint-এ বারবার আঘাত করছে, request path-এ কোনো datastore যোগ না করেই। পরে একই interface-এর পেছনে একটি শেয়ার করা counter এর জায়গা নিতে পারে।",
        },
      ],
    },
    {
      "heading": "এতে কী সম্ভব হলো, আর কীভাবে টেস্ট করা হয়",
      "body": [
        "দেখা গেল session id-র গুরুত্ব নিরাপত্তার বাইরেও। দুটি role-এর প্রতিটির একটি করে শেয়ার করা password আছে, তাই শুধু role দিয়ে দুজন admin-কে আলাদা করা যায় না, কিন্তু প্রতি-session id দিয়ে যায়। এর ফলেই পরে একটি audit log request body-র দাবির ওপর নয়, signed cookie থেকে কে কী করেছে তা রেকর্ড করতে পেরেছে।",
        "টেস্টগুলো নিশ্চিত করে যে একই role-এর দুটি session আলাদা string, signature প্রতিটি field ঢাকে, পুরোনো ফরম্যাট প্রত্যাখ্যাত হয়, এবং মেয়াদ প্রতিটি role অনুযায়ী server-side-এ প্রয়োগ হয়। limiter-এর টেস্ট পরীক্ষা করে যে প্রত্যাখ্যাত চেষ্টা lockout বাড়ায় না এবং key map সীমিত থাকে।",
        "সিস্টেমটির বর্ণনা আছে [RPOMS কেস স্টাডিতে](/work/rpoms)। এই route-গুলোর সামনে থাকা write lock নিয়ে লেখা আছে [নিরাপদে ব্যর্থ হয় এমন একটি প্রোডাকশন write lock](/blog/production-write-lock-read-only-mode-nextjs-middleware) নিবন্ধে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
