// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "rukon-link: সুরক্ষিত যোগাযোগের তথ্যসহ QR লিংক হাব",
  "fullName": "rukon-link: সুরক্ষিত যোগাযোগের তথ্য ও নিজস্ব analytics-সহ QR লিংক হাব",
  "tagline": "একটি QR কোডের জন্য লিংক পেজ, যা সোশ্যাল লিংক খোলাখুলি দেখায় আর যোগাযোগের তথ্য দেয় শুধু অনুরোধ করলে।",
  "summary": "একটি QR কোডের জন্য তৈরি ব্যক্তিগত লিংক হাব: পাবলিক সোশ্যাল লিংক, আর ইমেইল, ফোন ও WhatsApp দেওয়া হয় কেবল তখনই, যখন কোনো ভিজিটর একটি যাচাই করা, rate-limited ফর্মের মাধ্যমে চান। এতে আছে নিজস্ব গোপনীয়তা-প্রথম analytics (কোনো third-party tracker নেই, cookie নেই, IP address সংরক্ষণ নেই) এবং যোগাযোগ-অনুরোধের inbox ও ডেটা সংরক্ষণের সেটিংসসহ একটি প্রাইভেট admin ড্যাশবোর্ড। Next.js 16, TypeScript ও Supabase PostgreSQL, Vercel-এ link.rukon.dev ঠিকানায় deploy করা।",
  "hrOverview": {
    "valueProposition": "প্রতিটি প্রোফাইলের জন্য একটি QR কোড, পেজে ব্যক্তিগত যোগাযোগের তথ্য না রেখেই।",
    "role": "একক ডেভেলপার",
    "roleScope": "প্রোডাক্ট, Full-Stack নির্মাণ, Database, নিরাপত্তা ও Analytics",
    "context": "ব্যক্তিগত প্রজেক্ট",
    "highlights": [
      "যোগাযোগের তথ্য থাকে শুধু server-side environment variable-এ এবং প্রতি অনুরোধে দেওয়া হয়, কখনো পেজের সঙ্গে পাঠানো হয় না",
      "same-site চেক, একটি honeypot, ন্যূনতম পূরণের সময়, validation এবং database-ভিত্তিক rate limit-সহ যোগাযোগ ফর্ম",
      "cookie বা third-party tracker ছাড়া নিজস্ব analytics; address সংরক্ষিত হয় শুধু প্রতিদিন বদলানো salted hash হিসেবে",
      "Admin ড্যাশবোর্ড: ট্রাফিক, উৎস, ডিভাইস ও অবস্থান, প্রতি লিংকের ক্লিক, এবং যোগাযোগ-অনুরোধের inbox",
      "নির্ধারিত purge-সহ ডেটা সংরক্ষণের সেটিংস, যা পুরোনো event-গুলোকে দৈনিক মোট সংখ্যায় গুটিয়ে আনে",
    ],
    "technologies": [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Tailwind CSS v4",
    ],
  },
  "role": "একক ডেভেলপার",
  "roleScope": "প্রোডাক্ট, Full-Stack নির্মাণ, Database, নিরাপত্তা ও Analytics",
  "period": "October 2026 (চালু)",
  "affiliation": "ব্যক্তিগত প্রজেক্ট",
  "tech": [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Supabase Auth",
    "PostgreSQL",
    "pg_cron",
  ],
  "techGroups": [
    {
      "label": "অ্যাপ্লিকেশন",
      "items": [
        "Next.js 16 (App Router সহ)",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Server action",
      ],
    },
    {
      "label": "ডেটা",
      "items": [
        "Supabase-এ PostgreSQL",
        "Row Level Security (ডিফল্টভাবে নিষেধ)",
        "SQL aggregate ফাংশন",
        "pg_cron দিয়ে ডেটা সংরক্ষণের job",
      ],
    },
    {
      "label": "নিরাপত্তা",
      "items": [
        "Supabase Auth (admin-এর জন্য)",
        "HMAC-স্বাক্ষরিত reveal token",
        "Same-site চেক",
        "Rate limiting",
        "Security header",
      ],
    },
  ],
  "highlights": [
    "ব্যক্তিগত যোগাযোগের তথ্য শুধু সার্ভারে থাকে এবং প্রতি অনুরোধে দেওয়া হয়, সঙ্গে একটি স্বাক্ষরিত token, যা একই ভিজিটরকে 24 ঘণ্টা আবার তা দেখতে দেয়",
    "যোগাযোগ ফর্ম same-site origin, একটি honeypot, পূরণের সময় ও প্রতিটি ঘর যাচাই করে, এবং database-এ hash করা address অনুযায়ী rate-limited",
    "cookie বা third party ছাড়া analytics: পেজ ভিউ ও লিংক ক্লিক beacon দিয়ে পাঠানো হয়, bot ফিল্টার করা হয়, IP address কখনো সংরক্ষিত হয় না",
    "একটি SQL ফাংশন একটিই round trip-এ ড্যাশবোর্ডের প্রতিটি সংখ্যা ফেরত দেয়",
    "পুরোনো event দৈনিক মোট সংখ্যায় গুটিয়ে নির্ধারিত সময়ে মুছে ফেলা হয়, আর সংরক্ষণের মেয়াদ admin প্যানেল থেকে ঠিক করা যায়",
  ],
  "workflow": [
    "QR কোড স্ক্যান করুন",
    "একটি সোশ্যাল লিংক খুলুন, বা যোগাযোগের তথ্য চান",
    "অনুরোধ যাচাই ও rate-limit করা",
    "শুধু চাওয়া মাধ্যমগুলো দেওয়া",
    "Admin প্যানেলে অনুরোধ ও ট্রাফিক পর্যালোচনা",
  ],
  "sections": [
    {
      "heading": "সংক্ষিপ্ত পরিচিতি",
      "body": [
        "rukon-link হলো একটি ব্যক্তিগত QR কোডের পেছনের পেজ। এটি সোশ্যাল প্রোফাইল ও এই পোর্টফোলিওর লিংক খোলাখুলি দেখায়, আর ইমেইল, ফোন ও WhatsApp পেজের বাইরে রাখা হয় এবং কোনো ভিজিটর চাইলে তবেই দেওয়া হয়। এর পেছনে আছে অনুরোধগুলো ও পেজের নিজস্ব analytics-এর জন্য একটি প্রাইভেট admin প্যানেল।",
      ],
    },
    {
      "heading": "অনুরোধ করলে যোগাযোগের তথ্য",
      "body": [
        "ব্যক্তিগত তথ্য শুধু server-side environment variable-এ থাকে, তাই ভিজিটর যে HTML বা JavaScript ডাউনলোড করেন তাতে কখনো থাকে না। যে ভিজিটর তথ্যগুলো চান, তিনি নাম, ইমেইল ও সম্মতি দিয়ে একটি ছোট ফর্ম পূরণ করেন। সার্ভার যাচাই করে অনুরোধটি একই সাইট থেকে এসেছে কি না, পূরণ করা honeypot বা অবিশ্বাস্য দ্রুত পূরণ করা ফর্ম প্রত্যাখ্যান করে, প্রতিটি ঘর validate ও পরিষ্কার করে, এবং hash করা address-এর বিপরীতে database-এ সংরক্ষিত একটি rate limit প্রয়োগ করে: দশ মিনিটে তিনটি অনুরোধ, দিনে দশটি।",
        "তারপর এটি শুধু ভিজিটরের চাওয়া মাধ্যমগুলো ফেরত দেয়, সঙ্গে constant time-এ তুলনা করা একটি স্বাক্ষরিত token, যা দ্বিতীয়বার না চেয়েই 24 ঘণ্টা আবার তথ্যগুলো দেখতে দেয়। প্রতিটি অনুরোধ admin inbox-এ জমা হয়, যেখানে সেটিকে যোগাযোগ করা বা সম্পন্ন হিসেবে চিহ্নিত করা, কিংবা মুছে ফেলা যায়।",
      ],
    },
    {
      "heading": "গোপনীয়তা-প্রথম analytics",
      "body": [
        "পেজ ভিউ ও লিংক ক্লিক সাইট নিজেই রেকর্ড করে, কোনো third-party tracker বা cookie ছাড়া। আসল IP address কখনো সংরক্ষিত হয় না: শুধু একটি গোপন salt ও তারিখসহ তার একটি hash, যা প্রতিদিন বদলায় এবং ভিন্ন দিনের মধ্যে মেলানো যায় না। দেশ ও শহর আসে hosting edge থেকে, আর bot ট্রাফিক বাদ দেওয়া হয়।",
        "Admin ড্যাশবোর্ড আজ, গতকাল, সাত বা ত্রিশ দিন, এই মাস বা একটি কাস্টম সময়সীমার জন্য ভিউ, ভিজিট, অনন্য ভিজিটর, লিংক ক্লিক ও যোগাযোগ-অনুরোধ দেখায়, সঙ্গে একটি ট্রাফিক চার্ট এবং উৎস, ডিভাইস, অপারেটিং সিস্টেম, ব্রাউজার ও অবস্থান অনুযায়ী বিভাজন। একটিই SQL ফাংশন এক round trip-এ পুরো ড্যাশবোর্ড হিসাব করে। সংরক্ষণের মেয়াদের (ডিফল্ট 90 দিন, admin প্যানেল থেকে বদলানো যায়) চেয়ে পুরোনো event একটি নির্ধারিত job দৈনিক মোট সংখ্যায় গুটিয়ে মুছে ফেলে।",
      ],
    },
    {
      "heading": "আর্কিটেকচার ও নিরাপত্তা",
      "body": [
        "Vercel-এ একটি Next.js 16 অ্যাপ্লিকেশন, পেছনে Supabase PostgreSQL। চারটি টেবিল, সবগুলো prefix-যুক্ত এবং Row Level Security চালু কিন্তু কোনো policy নেই, তাই শুধু সার্ভারই সেগুলো পড়তে বা লিখতে পারে। Admin অ্যাক্সেস হলো Supabase ইমেইল সাইন-ইন, একটি নিশ্চিত address-এ সীমিত, যা প্রতিটি admin পেজ ও API route-এ যাচাই করা হয়; request proxy শুধু session রিফ্রেশ করে এবং admin response-গুলোকে প্রাইভেট ও index-অযোগ্য হিসেবে চিহ্নিত করে।",
        "সাইটটি security header-এর একটি প্রচলিত সেট পাঠায়, নিজের সোশ্যাল শেয়ার ছবি নিজেই তৈরি করে, এবং admin অংশ ও API সার্চ ইঞ্জিনের বাইরে রাখে।",
      ],
    },
  ],
  "status": [
    {
      "label": "পাবলিক লিংক পেজ, যোগাযোগ-অনুরোধ, analytics, admin প্যানেল",
      "detail": "Vercel-এ link.rukon.dev ঠিকানায় চালু, admin অংশ ও API সার্চ ইঞ্জিন থেকে বাদ দেওয়া।",
    },
    {
      "label": "নতুন যোগাযোগ-অনুরোধের নোটিফিকেশন",
      "detail": "তৈরি করা হয়নি: নতুন অনুরোধ শুধু admin inbox-এ দেখা যায়।",
    },
  ],
  "limitations": [
    "কোনো স্বয়ংক্রিয় টেস্ট বা CI নেই; শুধু lint ও type চেক।",
    "এখনো কোনো Content Security Policy নেই, আর analytics endpoint-এর rate limit প্রতি সার্ভার instance অনুযায়ী।",
    "একটিই admin অ্যাকাউন্ট।",
    "Repository-টি প্রাইভেট। অনুরোধ করলে অ্যাক্সেস দেওয়া যেতে পারে।",
  ],
  "links": [
    {
      "label": "লাইভ সাইট",
    },
    {
      "label": "GitHub প্রোফাইল (rukon-link repository প্রাইভেট)",
    },
    {
      "label": "LinkNest কেস স্টাডি",
    },
  ],
};
