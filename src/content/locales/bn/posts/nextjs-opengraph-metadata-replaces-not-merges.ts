// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Next.js-এর Open Graph metadata প্রতিস্থাপন করে, merge করে না",
  "description": "যে child route নিজের openGraph object সেট করে, সে নীরবে layout-এর og:image ও og:locale বাদ দেয়। Next.js কেন এমন করে, আর এই সাইট কোন helper দিয়ে তা ঠেকায়।",
  "tags": [
    "Next.js",
    "Open Graph",
    "Metadata API",
    "টেকনিক্যাল SEO",
    "TypeScript",
  ],
  "seoTitle": "Next.js openGraph override og:image ও locale বাদ দেয়",
  "sections": [
    {
      "heading": "লক্ষণ: share card থেকে ছবি হারিয়ে যায়",
      "body": [
        "আপনি root layout-এর `openGraph`-এ একটি default share image আর `og:locale` সেট করলেন। তারপর একটি পেজ ঠিকঠাক শিরোনাম দিতে নিজের `openGraph` সেট করল। কোনো মেসেজিং অ্যাপ বা সোশ্যাল নেটওয়ার্কে শেয়ার করলে সেই পেজে এখন কোনো ছবি নেই, আর এর head থেকে locale tag উধাও। কোনো error নেই। এই নোটটি তাঁদের জন্য যাঁরা Next.js App Router Metadata API ব্যবহার করেন এবং এই সমস্যায় পড়েছেন, বা পড়তে যাচ্ছেন।",
      ],
    },
    {
      "heading": "কারণ: metadata shallow-ভাবে merge হয়",
      "body": [
        "Next.js root layout থেকে নিচে পেজ পর্যন্ত metadata মূল্যায়ন করে এবং object-গুলো shallow-ভাবে merge করে। `generateMetadata`-র জন্য এর নিজস্ব ডকুমেন্টেশন বলে, আগের segment-এ সংজ্ঞায়িত `openGraph` ও `robots`-এর মতো nested field সেগুলো সংজ্ঞায়িত করা শেষ segment দ্বারা overwrite হয়। অর্থাৎ `openGraph` একটি key। পেজ যদি এটি আদৌ সংজ্ঞায়িত করে, তবে পেজের object layout-এর পুরো object প্রতিস্থাপন করে, আর পেজ যে field-গুলো পুনরাবৃত্তি করেনি, `images`, `locale`, `siteName`, `type`, সব চলে যায়।",
        "`title` ও `description`-এর মতো top-level key প্রত্যাশামতোই আচরণ করে, আর এ কারণেই মানুষ ফাঁদে পড়ে: পেজের শিরোনাম ট্যাবে ও সার্চ ফলাফলে ঠিকঠাক দেখা যায়, ভুল থাকে কেবল share preview-তে।",
      ],
    },
    {
      "heading": "এই সাইটের সমাধান: default আবার প্রয়োগ করে এমন একটি helper",
      "body": [
        "প্রতিটি পেজে default মনে রাখার বদলে, প্রতিটি route `src/lib/seo.ts`-এর দুটি helper দিয়ে নিজের `openGraph` ও `twitter` block তৈরি করে। default image-এর comment-এ কারণটি লেখা আছে:",
        {
          "caption": "src/lib/seo.ts থেকে, alt text বাদ দিয়ে।",
        },
        "`openGraphFor()` পেজের শিরোনাম, বিবরণ, URL ও type নেয়, আর একটি পূর্ণাঙ্গ object ফেরত দেয়: সাইটের নাম যুক্ত শিরোনাম, `siteName`, `locale` (এখানে `en_MY`), আর `images` যা হয় পেজের নিজস্ব ছবি, নয়তো default। `type: \"article\"`-এর ক্ষেত্রে দেওয়া থাকলে এটি `authors`, `publishedTime`, `modifiedTime`, `section` ও `tags`-ও যোগ করে। `twitterFor()` Twitter card-এর জন্য একই কাজ করে, default হিসেবে `summary_large_image` আর একই ছবি।",
        {
          "caption": "কেস স্টাডি পেজের generateMetadata থেকে সরলীকৃত: যে প্রজেক্টের নিজস্ব share image আছে সেটি তা পাঠায়; বাকিরা default-এ ফিরে যায়।",
        },
      ],
    },
    {
      "heading": "file convention দিয়ে প্রতিটি নিবন্ধের নিজস্ব ছবি",
      "body": [
        "প্রতিটি নিবন্ধ নিজের card পায়। `src/app/blog/[slug]/opengraph-image.tsx` `ImageResponse` দিয়ে 1200 বাই 630-এ নিবন্ধের শিরোনাম, বিভাগ আর সাইটের wordmark আঁকে, আর `generateStaticParams` প্রকাশিত নিবন্ধগুলোর তালিকা দেয়। এটি কোনো remote font ব্যবহার করে না, তাই সব জায়গায় একই রকম render হয়, আর 60 অক্ষরের বেশি লম্বা শিরোনামের জন্য headline-এর আকার কমিয়ে দেয়।",
        "নিবন্ধের পেজও কেবল file convention-এর ওপর নির্ভর না করে নিজের `openGraph` ও `twitter` block-এ সেই ছবির নাম স্পষ্টভাবে দেয়, সঙ্গে width, height আর alt text হিসেবে শিরোনাম। file-ভিত্তিক metadata অবশ্যই metadata object-এর চেয়ে অগ্রাধিকার পায়, কিন্তু নাম দিলে দেখা যায় JSON-LD `image` field, Open Graph tag আর Twitter tag এক জায়গায় একই URL থেকে তৈরি। structured-data-র দিকটি বর্ণনা করেছি [একজন মানুষ, সব জায়গায় রেফারেন্স](/blog/one-json-ld-graph-person-referenced-by-id) লেখায়।",
      ],
    },
    {
      "heading": "নিজের সাইট কীভাবে যাচাই করবেন",
      "body": [
        "হোমপেজ নয়, একটি গভীর পেজের source দেখুন, আর `og:image` ও `og:locale` খুঁজুন। `openGraph` সেট করা কোনো পেজে এর যেকোনোটি না থাকলে, কারণ এটাই। সমাধানে কোনো library লাগে না: একটি function যা পূর্ণাঙ্গ object ফেরত দেয়, প্রতিটি route সেটি ব্যবহার করে। সংশ্লিষ্ট canonical-URL সমস্যা, যেখানে `og:url` এমন একটি URL দেখাত যা redirect করে, তা বর্ণনা করেছি [যে Canonical-গুলো একটি Redirect-এর দিকে নির্দেশ করত](/blog/canonical-urls-apex-www-308-sitemap-redirects-nextjs) লেখায়।",
      ],
    },
  ],
};
