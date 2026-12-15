// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যে canonical একটি redirect-এর দিকে নির্দেশ করত: Next.js-এ www বনাম apex, sitemap ও স্থায়ী redirect",
  "description": "এই সাইটের প্রতিটি canonical, og:url ও sitemap entry এমন URL-এর নাম দিত যা 308 redirect করত। সমাধান, আর Next.js-এ এর চারপাশে নেওয়া sitemap, feed ও redirect-এর সিদ্ধান্ত।",
  "tags": [
    "Technical SEO",
    "Canonical URL",
    "Next.js",
    "Sitemap",
    "Redirect",
    "RSS",
  ],
  "seoTitle": "308 redirect-এর দিকে নির্দেশ করা canonical URL: সমাধান",
  "sections": [
    {
      "heading": "ত্রুটি: canonical যা redirect দিয়ে উত্তর দিত",
      "body": [
        "এই সাইট পরিবেশিত হয় `www.rukon.dev` থেকে। apex, অর্থাৎ `rukon.dev`-এ একটি request গেলে www host-এ একটি `308 Permanent Redirect` পায়। এটি একটি সাধারণ setup। সমস্যা ছিল, সাইটটি তার absolute URL-গুলো তৈরি করত apex থেকে, তাই প্রতিটি canonical link, প্রতিটি `og:url` এবং প্রতিটি sitemap entry এমন URL-এর নাম দিত যা 200 দিয়ে উত্তর দিত না। এটি আসলটির দিকে একটি redirect দিয়ে উত্তর দিত।",
        "কিছুই ভাঙা দেখাত না। পেজ রেন্ডার হতো, link কাজ করত, ব্রাউজার কারও নজরে না পড়েই redirect অনুসরণ করত। এটি ধরা পড়ে সেপ্টেম্বর 2026-এ একটি কনটেন্ট audit-এর সময়, যা এই ধরনের ত্রুটির জন্য স্বাভাবিক: এটি কেবল তখনই দেখা দেয় যখন কেউ একটি পেজের head পড়েন এবং তারপর সেখানে নাম দেওয়া URL-এ request করেন।",
        "এই নিবন্ধটি তাঁদের জন্য যাঁদের Next.js সাইট দুটি hostname-এ উত্তর দেয়। এতে আছে সমাধান এবং sitemap, feed ও স্থায়ী redirect ঘিরে সংশ্লিষ্ট URL সিদ্ধান্তগুলো।",
      ],
    },
    {
      "heading": "যে host 200 দেয়, তার জন্য একটি constant",
      "body": [
        "একটি canonical tag হলো কোন URL-টি আসল, সে সম্পর্কে একটি বিবৃতি। redirect করে এমন URL-এর নাম দিলে crawler-কে বলা হয় একটি hop অনুসরণ করে সেই পেজটি খুঁজতে যাকে আপনি এইমাত্র canonical বলেছেন। সমাধান ছিল domain-এর নাম থেকে host বের করা বন্ধ করে পরিবেশনকারী host-এর নাম স্পষ্টভাবে দেওয়া:",
        {
          "caption": "src/content/site.ts থেকে, comment সংক্ষেপিত।",
        },
        "সব absolute কিছুই এটি থেকে তৈরি হয়। `src/lib/seo.ts`-এ `BASE_URL` হলো `https://` আর সেই host, root layout-এ `metadataBase` হলো `new URL(BASE_URL)`, এবং একটি `absoluteUrl()` helper সাইট-আপেক্ষিক path-কে JSON-LD-এর জন্য absolute path-এ রূপান্তর করে, কারণ JSON-LD absolute URL চায়। এরপর route-গুলো canonical ঘোষণা করে আপেক্ষিক path হিসেবে, যেমন `alternates: { canonical: \"/\" }`, এবং Next.js সেগুলো `metadataBase`-এর বিপরীতে resolve করে।",
        "প্রদর্শনের domain আলাদা রইল। `site.domain` এখনো `rukon.dev`, যা কেবল share ছবিতে টেক্সট হিসেবে ব্যবহৃত। \"আমরা কী ছাপি\" আর \"আমরা কোথায় link দিই\" দুটি ফিল্ডে রাখাই পরের পরিবর্তনকে bug-টি আবার ফিরিয়ে আনা থেকে থামায়।",
      ],
    },
    {
      "heading": "canonical মানে deployment URL নয়",
      "body": [
        "ই-বর্জ্য প্ল্যাটফর্মের হোমপেজ একই ধারণার অন্য দিকটি দেখায়। এটি Vercel-এ deploy করা, কিন্তু এর canonical URL, `og:url`, `robots.txt` এবং `sitemap.xml` সবই ক্লায়েন্টের নিজস্ব domain-এর দিকে নির্দেশ করে, যেমনটা অনুমোদিত ডিজাইন ও requirements নির্দিষ্ট করে। এই মানগুলো ইচ্ছাকৃতভাবে deployment-এর URL যা-ই হোক তা থেকে স্বাধীন, তাই custom domain যুক্ত হলে এগুলো আগে থেকেই সঠিক থাকে। ওই পেজের markup সম্পর্কে আরও আছে [National E-Waste Circularity Platform কেস স্টাডি](/work/e-waste-circularity-platform/case-study)-তে।",
        "দুই ক্ষেত্রেই নিয়ম একই: canonical সেই URL-এর নাম দেয় যা আপনি index করাতে চান এবং যা সেখানে 200 দিয়ে উত্তর দেয়, build যে URL-এ ঘটনাক্রমে চলেছে তা নয়।",
      ],
    },
    {
      "heading": "এমন sitemap যার তারিখের অর্থ আছে",
      "body": [
        "sitemap তৈরি হয় `src/app/sitemap.ts` দিয়ে, প্রতিটি পেজ যে ডেটা পড়ে সেটি থেকেই: প্রজেক্টের তালিকা, আসলে ব্যবহৃত category-গুলো এবং প্রকাশিত নিবন্ধ। দুটি সিদ্ধান্ত নকল করার মতো।",
        "প্রথমত, `lastModified` কখনো build-এর সময় নয়। একটি build timestamp প্রতিটি deploy-এ বদলায় এবং crawler-কে কিছুই বলে না। হোমপেজ, /work, /blog এবং /cv সবচেয়ে নতুন নিবন্ধের তারিখ ব্যবহার করে। category পেজগুলো সেই category-র সবচেয়ে নতুন নিবন্ধের তারিখ ব্যবহার করে। প্রতিটি নিবন্ধ তার নিজের `updated` তারিখ ব্যবহার করে, না থাকলে প্রকাশের তারিখ।",
        "দ্বিতীয়ত, sitemap কেবল প্রকাশিত নিবন্ধের তালিকা দেয়। নিবন্ধে একটি প্রকাশের তারিখ থাকে এবং তার আগেই লেখা যায়। একটি `publishedPosts()` ফাংশন প্রতিটি তারিখকে মালয়েশিয়ার আজকের তারিখের সাথে তুলনা করে এবং পরের যেকোনো কিছু বাদ দেয়। blog route, feed ও sitemap সবাই সেই ফাংশনটি পড়ে এবং `export const revalidate = 3600` সেট করে, তাই একটি নিবন্ধ তার তারিখ আসার এক ঘণ্টার মধ্যে তালিকা, feed ও sitemap-এ দেখা দেয়, তার আগে নয়।",
        "/cv পেজটি sitemap-এ আছে কারণ এটি একটি public, index করার যোগ্য পেজ। এর পেছনের CV নথিটি নয়, এবং যে route এটি পরিবেশন করে তা sitemap থেকে বাদ থাকার ওপর নির্ভর না করে নিজস্ব `X-Robots-Tag: noindex, nofollow` header পাঠায়।",
      ],
    },
    {
      "heading": "একই তালিকা থেকে একটি RSS feed",
      "body": [
        "`/feed.xml`-এ RSS 2.0 feed একটি route handler, একই সাজানো post তালিকা থেকে তৈরি। প্রতিটি item canonical নিবন্ধ URL-কে `link` এবং একটি permalink `guid` দুটো হিসেবেই ব্যবহার করে, আর বিবরণ হিসেবে নিবন্ধের সারাংশ, মূল লেখা নয়। প্রকাশের তারিখ লেখা হয় `publishedAt()` থেকে, যা RSS-এর প্রত্যাশিত RFC 822 রূপে রূপান্তরের আগে নিবন্ধের তারিখকে মালয়েশিয়ার সময়ে মধ্যরাতে (`+08:00`) স্থির করে। সার্ভারের ঘড়ির ওপর ভরসা না করে offset স্থির করার কারণটি একই, যা বর্ণনা করা আছে [ব্যবসার দিন আর সার্ভারের দিন এক নয়](/blog/the-business-day-is-not-the-server-day) লেখায়।",
      ],
    },
    {
      "heading": "স্থায়ী redirect দিয়ে পুরোনো URL সচল রাখা",
      "body": [
        "24 সেপ্টেম্বর 2026-এ blog-এর ছয়টি category ছয়টি নতুন cluster-এ মিশিয়ে দেওয়া হয়, এবং একটি নিবন্ধ যে নিবন্ধের পুনরাবৃত্তি ছিল তার সাথে merge করা হয়। আগে থাকা প্রতিটি URL এখনো উত্তর দেয়, কনটেন্ট এখন যেখানে আছে সেখানে একটি স্থায়ী redirect দিয়ে। এগুলো `next.config.ts`-এ ডেটা হিসেবে ঘোষিত এবং Next.js redirect-এ map করা:",
        {
          "caption": "next.config.ts থেকে সরলীকৃত: মোট সাতটি entry।",
        },
        "`permanent: true` Next.js-কে 308 দিয়ে উত্তর দেওয়ায়। merge করা নিবন্ধটি blog index-এ নয়, টিকে থাকা নিবন্ধটিতে redirect করে, কারণ একটি সাধারণ পেজে redirect কেবল একটি ধীরগতির 404।",
        "এ থেকে যে checklist বেরিয়ে এসেছে: যে host 200 দেয় তা বেছে নিন এবং প্রতিটি absolute URL তা থেকে তৈরি করুন; sitemap-এর তারিখ কনটেন্ট থেকে নিন; অপ্রকাশিত পেজ sitemap ও feed থেকে বাইরে রাখুন; প্রতিটি অবসরপ্রাপ্ত URL-কে তার নিকটতম বিকল্পে একটি স্থায়ী redirect দিন। একই সাইটের structured-data দিকটি আছে [একজন মানুষ, সব জায়গায় উল্লেখিত](/blog/one-json-ld-graph-person-referenced-by-id) লেখায়।",
      ],
    },
  ],
};
