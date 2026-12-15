// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "পাবলিক ছবি আপলোড সুরক্ষিত করা: magic bytes, header-এর মাপ ও দুবার EXIF মোছা",
  "description": "ছবি decode করে এমন একটি anonymous endpoint সহজেই অপব্যবহার করা যায়। RPOMS AI কীভাবে ব্রাউজারে ছবি re-encode করে, সার্ভারে কিছুই বিশ্বাস করে না, আর আপলোড করা বাইট কখনও রাখে না।",
  "tags": [
    "ফাইল আপলোড",
    "নিরাপত্তা",
    "EXIF",
    "Next.js",
    "ইমেজ প্রসেসিং",
    "গোপনীয়তা",
  ],
  "seoTitle": "নিরাপদ ছবি আপলোড: EXIF, magic bytes, re-encode",
  "sections": [
    {
      "heading": "ছবি decode করে এমন একটি anonymous endpoint",
      "body": [
        "এই লেখাটি তাঁদের জন্য, যাঁরা Next.js বা এ ধরনের সার্ভারে সাধারণ মানুষের কাছ থেকে ছবি নেন। [RPOMS AI](/work/rpoms-ai)-এর পাবলিক checker-এ কোনো অ্যাকাউন্ট লাগে না। যে কেউ একটি router-এর casing-এর ছবি তুলে জমা দিতে পারেন। ফলে `POST /api/check` সাইটে অপব্যবহারের সবচেয়ে সস্তা জিনিস: এটি যেকোনো বাইট নেয়, ছবি হিসেবে decode করে এবং সত্যিকারের কাজ করে।",
        "দুটি ঝুঁকি ডিজাইনকে রূপ দিয়েছে। প্রথমটি শত্রুভাবাপন্ন ইনপুট: যে ফাইল ছবি নয়, অযৌক্তিক মাপের ছবি, polyglot। দ্বিতীয়টি গোপনীয়তা: ফোনের ছবিতে EXIF metadata থাকে, প্রায়ই GPS স্থানাঙ্ক ও ডিভাইসের বিবরণসহ, আর যে সিস্টেম ছবি রাখে তার সেগুলো রাখা উচিত নয়। পদ্ধতিটি হলো গোপনীয়তার কাজ ব্রাউজারে করা, তারপর ধরে নেওয়া যে ব্রাউজার কিছুই করেনি এবং সার্ভারে সবকিছু আবার করা।",
      ],
    },
    {
      "heading": "ব্রাউজারে: ছোট করা ও re-encode",
      "body": [
        "আপলোডের আগে পেজটি বাছাই করা ছবি decode করে, লম্বা দিকে সর্বোচ্চ 1600 px মাপে একটি canvas-এ আঁকে, এবং quality 0.9-এ একটি নতুন JPEG export করে। canvas export-এ শুধু pixel থাকে, তাই EXIF ও GPS ডেটা টিকে থাকে না।",
        {
          "caption": "src/app/checker.tsx থেকে সরল করা (fallback সেখানে inline করা আছে)।",
        },
        "`imageOrientation: \"from-image\"` গুরুত্বপূর্ণ। ফোন প্রায়ই ছবি কাত করে রাখে, সঙ্গে একটি EXIF orientation tag দিয়ে। আগে rotation প্রয়োগ না করে metadata মুছে ফেললে ছবিটি কাত হয়ে পৌঁছায়। orientation প্রয়োগ করে decode করে তারপর আঁকলে tag হারানোর আগেই rotation pixel-এ স্থায়ী হয়ে যায়।",
        "এই ধাপের দ্বিতীয় একটি সুবিধা আছে। picker ফাইলের নাম দেখে HEIC ও WebP-ও নেয়। ব্রাউজার পারলে সেগুলো decode করে, আর পেজ থেকে যা বের হয় তা সবসময় একটি JPEG, আপলোডের সীমার অনেক নিচে।",
      ],
    },
    {
      "heading": "সার্ভারে: বাইট দেখে ধরন ঠিক করা",
      "body": [
        "ব্রাউজারের কোনো ধাপের ওপরই নির্ভর করা যায় না, কারণ একটি script যা খুশি পাঠাতে পারে। তাই সার্ভার ক্রমানুসারে পরীক্ষা করে:",
        {
          "items": [
            "Origin। request অবশ্যই সাইট থেকেই আসতে হবে, অন্য সাইট থেকে আসা post পায় 403।",
            "ঘোষিত আকার। 4 MB সীমা ও form envelope-এর জন্য সামান্য বাড়তি জায়গার চেয়ে বড় `Content-Length` হলে body পড়ার আগেই 413 দিয়ে প্রত্যাখ্যান করা হয়। 4 MB সীমাটি Vercel-এর 4.5 MB request body সীমার নিচে।",
            "আসল আকার। ফাইলটি খালি হতে পারবে না এবং সর্বোচ্চ 4 MB হতে পারবে।",
            "ধরন, magic bytes দিয়ে। `FF D8 FF` হলো JPEG, আর আট বাইটের PNG signature হলো PNG। বাকি সব প্রত্যাখ্যাত হয়, যার মধ্যে executable, SVG, HTML, PDF এবং ভুল শুরুর বাইটযুক্ত polyglot আছে। client-এর ঘোষিত ধরন শুধু `image/` দিয়ে শুরু হলেই চলে, আর সিদ্ধান্ত কখনও সেটি দিয়ে হয় না।",
            "মাপ, header থেকে, decode করার আগে। প্রস্থ ও উচ্চতা পড়া হয় PNG-র IHDR chunk বা JPEG-এর start-of-frame marker থেকে, আর কোনো দিকে 8000 px-এর বেশি হলে একটি pixel-ও decode না করে প্রত্যাখ্যান করা হয়।",
          ],
        },
        "JPEG header ঘুরে দেখার একটি খুঁটিনাটি সহজেই ভুল হয়। start-of-frame marker থাকে `0xC0` থেকে `0xCF` পর্যন্ত, কিন্তু এই সীমার তিনটি code frame নয়: `0xC4` (Huffman table), `0xC8` ও `0xCC`। এগুলোকে frame ধরলে Huffman table থেকে অর্থহীন মাপ পড়বেন।",
        {
          "caption": "src/lib/analysis/sniff.ts থেকে।",
        },
      ],
    },
    {
      "heading": "pixel রাখুন, আপলোড করা ফাইল কখনও নয়",
      "body": [
        "সার্ভার যে বাইট পেয়েছে তা কখনও রাখে না। decode করার পর পর্যালোচনার জন্য যে কপি রাখা হয়, তা decode করা pixel থেকে quality 85-এ encode করা একটি নতুন JPEG, লম্বা দিকে সর্বোচ্চ 1600 px। তাই কোনো client ব্রাউজারের ধাপ বাদ দিয়ে EXIF-এ GPS-সহ পূর্ণ আকারের ছবি পাঠালেও সংরক্ষিত ফাইলে কোনো metadata থাকে না, এবং এর আকার সীমিত থাকে।",
        "vision model-এ পাঠানো কপিটি আলাদাভাবে এবং ইচ্ছাকৃতভাবে ভিন্নভাবে সামলানো হয়। 896 px-এর মধ্যে থাকলে আপলোড করা বাইট অপরিবর্তিত যায়, কারণ re-encode করলে যে ছবিতে মডেলটি মূল্যায়ন করা হয়েছিল তা বদলে যাবে। সেই যুক্তি আছে [896 px নিবন্ধে](/blog/capping-image-size-for-a-vision-model-inside-a-60-second-limit)। সেই বাইটগুলো একটি authenticated tunnel দিয়ে self-hosted মডেলে যায় এবং সংরক্ষিত হয় না। রাখা হয় শুধু re-encode করা কপিটি।",
        "এসবের আগে ছবিটিকে deterministic [quality gate](/blog/photo-quality-gate-blur-glare-exposure-before-a-vision-model) পার হতে হয়, তাই ফাঁকা বা আবর্জনা frame-এর উত্তর দেওয়া হয় কোনো inference খরচ না করেই।",
      ],
    },
    {
      "heading": "response কী প্রকাশ করে",
      "body": [
        "ব্যর্থ হলে সাধারণ বার্তা ফেরত আসে, যেমন \"Only JPEG and PNG photos are supported.\" বা \"That photo couldn't be read.\"। বিস্তারিত যায় structured server log-এ, যেখানে কখনও ছবির বাইট, ঠিকানা বা secret থাকে না। সফল response-এ থাকে শুধু রায়, একটি সংক্ষিপ্ত ব্যাখ্যা, সাধারণ পর্যবেক্ষণ এবং সংশ্লিষ্ট মানদণ্ড। এতে কখনও অভ্যন্তরীণ trace, মডেলের পরিচয়, পরিমাপ বা storage id থাকে না, আর response তৈরির কোডে এর কোনো শব্দ দেখা দিলে একটি architecture টেস্ট পুরো suite ব্যর্থ করে দেয়।",
        "সংরক্ষিত ছবি গোপন: সেগুলো শুধু admin-সুরক্ষিত একটি route দিয়ে দেওয়া হয় এবং কখনও কোনো পাবলিক URL থাকে না। কতদিন রাখা হবে তা একটি সেটিং। এসবের সামনে থাকা rate limit-এর key হলো ঠিকানার একটি HMAC, ঠিকানা নিজে নয়। RPOMS AI deploy করা আছে এবং checker আপলোড নেয়, কিন্তু প্রোডাকশনে কোনো মডেল সক্রিয় নেই এবং লাইনের আসল ছবিতে এটি ব্যবহার করা হয়নি।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রজেক্ট",
    },
  ],
};
