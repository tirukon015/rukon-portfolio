// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Production-এ runtime DDL প্রত্যাখ্যান: schema stamp, একটি gate ও schema-only migration",
  "description": "RPOMS আগে cold start-এ নিজের টেবিল নিজেই বানাত। শেয়ার করা production ডেটাবেসে তা race ও ঝুঁকি, তাই অ্যাপ এখন production schema বদলাতে অস্বীকার করে, আর রিলিজ আসে rollback block সহ ক্রমানুসারী schema-only migration ফাইল হিসেবে।",
  "tags": [
    "PostgreSQL",
    "Migration",
    "Supabase",
    "Next.js",
    "রিলিজ ইঞ্জিনিয়ারিং",
    "অপারেশনস",
  ],
  "seoTitle": "Production-এ runtime DDL প্রত্যাখ্যান: schema stamp ও gate",
  "sections": [
    {
      "heading": "যে সুবিধা বিপদ হয়ে উঠেছিল",
      "body": [
        "[RPOMS](/work/rpoms)-এর একটি স্টোরেজ ইন্টারফেস আর তিনটি ব্যাকএন্ড আছে, আর প্রতিটি store নিজের schema জানে: প্রথম ব্যবহারে সে নিজের টেবিল ও index তৈরি করে এবং schema stamp-এর একটি ছোট টেবিলে একটি marker লিখে রাখে। লোকাল Postgres, in-process টেস্ট ডেটাবেস আর নতুন staging environment-এর জন্য এটিই ঠিক; অ্যাপ নিজের কাঠামো সঙ্গে আনে, আর টেস্টগুলো তা প্রমাণ করে।",
        "Production-এ এটি ভুল ডিফল্ট। আগের একটি incident-এ দেখা গিয়েছিল একটি ডেটাবেস শেয়ার করা দুটি deployment cold start-এ schema বানাতে race করছে এবং তা করার সময় একটি exclusive lock ধরে রাখছে। আরও সাধারণভাবে বললে, ALTER TABLE চালানোর জন্য একটি web রিকোয়েস্ট ভুল জায়গা: যিনি deploy করছেন তিনি কী বদলাবে তা পড়ার সুযোগ পান না, আগে কোনো backup নেওয়া হয় না, আর মাঝপথে ব্যর্থ হলে এমন একটি কাঠামো থেকে যায় যা কেউ লিখে রাখেনি।",
      ],
    },
    {
      "heading": "ডেটাবেসের চেয়ে এগিয়ে থাকা stamp প্রত্যাখ্যাত হয়",
      "body": [
        "প্রতিটি store একটি stamp বহন করে, একটি ছোট string, যেমন রেজিস্ট্রির cleaning-link সংস্করণ, আর ডেটাবেস রাখে সর্বশেষ যে stamp অনুযায়ী তা তৈরি হয়েছিল সেটি। নতুন নিয়ম শুধু production ডেটাবেসে এ দুটি তুলনা করে। কোডের stamp ডেটাবেসের চেয়ে এগিয়ে থাকলে store নিজের নাম উল্লেখ করে একটি বার্তাসহ প্রত্যাখ্যান করে, আর যে পেজ বা route-এর এটি দরকার ছিল সেটি production বদলানোর বদলে দৃশ্যমানভাবে ব্যর্থ হয়। Staging, লোকাল Postgres আর টেস্ট স্যুট আগের মতোই build করে, কারণ gate production প্রজেক্টের সঙ্গে বাঁধা, আর ইচ্ছাকৃত override হিসেবে একটি স্পষ্ট environment variable আছে।",
        "প্রত্যাখ্যানটাই মূল কথা। যে production পেজের store তার marker-এর চেয়ে পিছিয়ে, সেটি store-এর নামসহ একটি বার্তা দিয়ে ব্যর্থ হয়, যা অপারেটরকে ঠিক বলে দেয় কোন migration ফাইল চালানো হয়নি। বিকল্পটি, অর্থাৎ যা নেই তা নিঃশব্দে তৈরি করে ফেলা, ঠিক এভাবেই একটি ডেটাবেসে এমন কাঠামো জমে যা repository-র কোনো ফাইল বর্ণনা করে না।",
        {
          "label": "Production, read-only, 20 অক্টোবর 2026",
          "text": "Postgres 17.6; 25টি public টেবিল, সবগুলোতে Row Level Security চালু এবং policy শূন্য, তাই REST API-কে বাইরে রাখার একমাত্র জিনিস RLS; 17টি schema marker উপস্থিত; রেজিস্ট্রিতে 2,928টি রাউটার, সঙ্গে 8,332 সারির একটি ঐতিহাসিক archive। রিলিজ নোটে এটি রেকর্ড করা হয়েছে, যাতে migration পরিকল্পনা আসলে যা আছে তার সঙ্গে মিলিয়ে দেখা হয়।",
        },
      ],
    },
    {
      "heading": "তার বদলে একটি রিলিজ কী নিয়ে আসে",
      "body": [
        "Gate চালু থাকায় একটি রিলিজকে তার schema ফাইল হিসেবে বয়ে আনতে হয়, আর 20 অক্টোবরের handover প্যাকেজে এমন পাঁচটি ফাইল production-এ যে ক্রমে দরকার সেই ক্রমে তালিকাভুক্ত। প্রতিটি ফাইল schema-only: ধ্রুব ডিফল্টসহ ALTER TABLE ADD COLUMN, CREATE TABLE IF NOT EXISTS, CREATE INDEX IF NOT EXISTS, ENABLE ROW LEVEL SECURITY, আর store-এর marker-এর একটি INSERT। কোনো ফাইল ব্যবসার কোনো সারি update, delete, truncate বা drop করে না। প্রতিটির শেষে একটি rollback block আছে, আর runbook বলে সেগুলো ON_ERROR_STOP দিয়ে চালাতে, যাতে একটি ব্যর্থতা পুরো ক্রম থামিয়ে দেয়।",
        {
          "items": [
            "রাউটার রেজিস্ট্রিতে খালি-string ডিফল্টসহ সাতটি cleaning কলাম আর একটি partial index যা খালি অবস্থায় শুরু হয়: একটি ALTER, পাঁচ সেকেন্ডের lock timeout-এর অধীনে কয়েক মিলিসেকেন্ডের জন্য একটি ACCESS EXCLUSIVE lock।",
            "Refining session ও scan: নতুন টেবিল, চারটি index, দুটিতেই RLS।",
            "Print attempt: একটি খালি টেবিলে চারটি কলাম আর একটি নতুন টেবিল।",
            "প্রতি scan-এর একটি category কলাম, শুধু metadata।",
            "Account, account service ও service setting: Google সাইন-ইন ও প্রতি-service অ্যাক্সেসের জন্য নতুন টেবিল, আর ঐচ্ছিক, কারণ এগুলো ছাড়াও password লগইন কাজ করে।",
          ],
        },
        "কী চালানো যাবে না, সে বিষয়েও প্যাকেজটি সমান স্পষ্ট। পুরোনো delivery সারিগুলোর ডেটা পুনর্লিখনকারী একটি normalisation দরকার নেই বলে তালিকাভুক্ত, কারণ অ্যাপ দুই আকারই পড়ে। ঐতিহাসিক archive-এর script-গুলো ইতিমধ্যে প্রয়োগ করা এবং কখনো আবার তৈরি করা যাবে না বলে তালিকাভুক্ত, কারণ archive লাইভ ডেটা। আর শুধু staging-এর RLS backfill-কে production-এ নিরীহ কিন্তু অপ্রয়োজনীয় হিসেবে চিহ্নিত করা হয়েছে, কারণ production তার policy পায় টেবিল তৈরির ফাইলগুলো থেকে।",
      ],
    },
    {
      "heading": "আলাদা অনুমোদন ছাড়া কিছুই বদলায়নি",
      "body": [
        "রিলিজ নোট শুরু হয় \"শুধু staging\" কথাটি দিয়ে। ওপরের schema-তথ্যের জন্য production দুবার পড়া হয়েছে, read-only, আর কোনোভাবেই বদলানো হয়নি; production-এর প্রতিটি ধাপ আলাদাভাবে অনুমোদিত হয়। Deployment-এর ক্রম gate থেকেই আসে: আগে migration, তারপর build, কারণ ফাইলগুলো চালানোর আগে যে build ট্রাফিক সামলায়, সেটি Refining ও Printing পেজগুলোকে store-এর নামসহ ব্যর্থ করবে যতক্ষণ না সেগুলো চালানো হয়।",
        "এটি feature flag থেকে ভিন্ন ধরনের নিরাপত্তা। কোড কোনো সক্ষমতা লুকাচ্ছে না; সে এমন একটি কাজ করতে অস্বীকার করছে যা backup আর terminal হাতে থাকা একজন মানুষের করার কথা। রিলিজ branch-এ 1,637টি স্বয়ংক্রিয় টেস্ট পাস করে, আর সেগুলোর কোনোটিও production-এর বিরুদ্ধে DDL চালাতে পারে না, কারণ টেস্ট ডেটাবেস হলো WebAssembly-তে compile করা PostgreSQL, যা in-process চালানো হয়।",
      ],
    },
  ],
};
