// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "কখন অন্য AI provider-এ fallback করা উচিত নয়",
  "description": "Model vendor-দের মধ্যে automatic failover বানানো সহজ, ভুলভাবে বানানোও সহজ। বেশিরভাগ error-এ এটি কখনো চালু হওয়াই উচিত নয়।",
  "tags": [
    "LLM",
    "AI ইঞ্জিনিয়ারিং",
    "আর্কিটেকচার",
    "নির্ভরযোগ্যতা",
    "Python",
  ],
  "sections": [
    {
      "heading": "আগে abstraction",
      "body": [
        "ResearchForge, যে বিশ্ববিদ্যালয় প্রকল্প থেকে এই অভিজ্ঞতা এসেছে, কোনো vendor SDK নয় বরং একটি provider interface-এর মাধ্যমে generate করে। Analysis service শুধু interface-এর ওপর নির্ভর করে, কখনো কোনো vendor-এর ওপর নয়; প্রতিটি vendor-এর SDK শুধু তার নিজস্ব provider module-এর ভেতরে import করা হয়, এবং concrete provider একটি factory local import ব্যবহার করে তৈরি করে, তাই নতুন vendor যোগ করলে প্রতিটি caller-কে প্রতিটি SDK import করতে বাধ্য হতে হয় না।",
        "ব্যবহারিক লাভটি ছোট কিন্তু স্থায়ী: primary vendor বদলানো মানে একটি environment variable, আর নতুন vendor যোগ করা মানে একটি নতুন file। বড় লাভটি হলো codebase-এর বাকি অংশ কখনো জানতেই পারে না সে কোন model-এর সাথে কথা বলছে, তাই কোনো vendor-এর খামখেয়ালি আচরণ analysis logic-এ ঢুকে নিঃশব্দে অপরিহার্য হয়ে উঠতে পারে না।",
      ],
    },
    {
      "heading": "Fallback-ই সবচেয়ে সহজে ভুল হয়",
      "body": [
        "একটি interface-এর পেছনে দুটি provider থাকলে automatic failover মোটামুটি পনেরো লাইনের কাজ। Error ধরুন, অন্যটি চেষ্টা করুন, যেটি উত্তর দেয় সেটি return করুন। এই সংস্করণটি একেবারে কোনো fallback না থাকার চেয়েও খারাপ।",
        "কারণ বেশিরভাগ error কোনো নির্দিষ্ট vendor-এর নয়। যে PDF validation-এ ব্যর্থ হয়, সেটি অন্য vendor-এও validation-এ ব্যর্থ হবে। যে response schema validation-এ ব্যর্থ হয়, সেটি খুব সম্ভবত আবারও ব্যর্থ হবে। API key না থাকা একটি deployment সমস্যা, এবং দ্বিতীয় vendor চেষ্টা করলে একটি স্পষ্ট configuration error একটি বিভ্রান্তিকর error-এ পরিণত হয়।",
        "এর প্রতিটি ক্ষেত্রে অন্ধ fallback দ্বিতীয় vendor-এর quota খরচ করে, ব্যবহারকারীর অপেক্ষা দ্বিগুণ করে, এবং শেষে সেই একই error দেয়। এটি একটি দ্রুত, স্পষ্ট ব্যর্থতাকে একটি ধীর, জট পাকানো ব্যর্থতায় পরিণত করে।",
      ],
    },
    {
      "heading": "যে নিয়মটি টিকে গেছে",
      "body": [
        "Fallback প্রতি analysis-এ একবার চালু হয়, এবং শুধু rate limit বা provider-এর সাময়িক ব্যর্থতার ক্ষেত্রে।",
        "এই দুটিই পুরো বৈধ বিভাগ: এমন অবস্থা যা সত্যিই ওই মুহূর্তে ওই vendor-সংক্রান্ত, এবং যেখানে অন্য vendor সম্ভবত ভিন্ন ফল দেবে। বাকি সবকিছু আসল কারণসহ সঙ্গে সঙ্গে ব্যর্থ হয়।",
        "প্রতি analysis-এ একবার, এটিও গুরুত্বপূর্ণ। প্রতি model call-এ একবার নয়, প্রতি analysis-এ একবার। তিনটি ধারাবাহিক call-এর প্রত্যেকটিকে নিজস্ব fallback দিলে একটি request ব্যর্থ হওয়ার আগে পাঁচবার vendor-দের মধ্যে ঘুরতে পারে, অথচ সবকিছু একটি 300-second function সীমার মধ্যে আঁটাতে হয়।",
      ],
    },
    {
      "heading": "Error সামলাতে হলে সেগুলোকে আলাদা করে চেনা যেতে হবে",
      "body": [
        "Error-এর ধরনগুলো আগে থেকেই আলাদা করে চেনা না গেলে ওপরের কোনোটিই প্রকাশ করা যায় না, তাই provider সীমানায় vendor exception-গুলোকে প্রকল্পের নিজস্ব type-এ মুড়ে দেওয়া হয়।",
        "API key না থাকাকে অন্যান্য ব্যর্থতা থেকে বিশেষভাবে আলাদা করা হয়েছে, কারণ এটি ব্যবহারকারীর দোষ নয়, operator-এর সমস্যা, এবং এর জন্য আলাদা status code আছে। Status code এমনভাবে বাছা হয়েছে যাতে frontend message text parse না করেই ক্ষেত্রগুলো আলাদা করতে পারে: খুব বড়, অব্যবহারযোগ্য PDF, অব্যবহারযোগ্য model উত্তর, কোনো credential configure করা নেই। প্রত্যাশিত কোনো কিছুই 500 return করে না।",
        "Control flow ঠিক করতে vendor-এর error string parse করা, এখানে ঠিক এটাই এড়িয়ে চলতে হবে। ওই string-গুলো কোনো API নয়, এগুলো কোনো নোটিশ ছাড়াই বদলায়, এবং substring মিলিয়ে বানানো fallback rule সবচেয়ে খারাপ উপায়ে fail open করে, ঠিক যখন vendor-এর ইতিমধ্যেই খারাপ দিন যাচ্ছে।",
      ],
    },
    {
      "heading": "আসলে কে উত্তর দিয়েছে তা record করুন",
      "body": [
        "প্রতিটি সংরক্ষিত analysis record করে যে আসলে কোন provider ও model এটি তৈরি করেছে, fallback ব্যবহার হয়েছে কি না, এবং call-টিতে কত সময় লেগেছে।",
        "দেখা গেল, এটিই সেই feature যা আমি সবচেয়ে কম সরাতে চাইব। এটি ছাড়া, অদ্ভুত দেখানো কোনো output-এর সাথে কোনো ব্যাখ্যা থাকে না, এবং এক সপ্তাহ পরে 'এটা কোন model লিখেছে?' প্রশ্নের উত্তর দেওয়া অসম্ভব হয়ে যায়। এটি থাকলে প্রশ্নটি শুধু একটি column।",
        "এটি fallback-কে অদৃশ্য না রেখে পর্যবেক্ষণযোগ্যও করে। নিঃশব্দ failover আর কোনো failover না থাকা, bill আসা পর্যন্ত, বা এক সপ্তাহ ধরে মান বদলে যাওয়া এবং কেউ কারণ বলতে না পারা পর্যন্ত, দুটোকে আলাদা করা যায় না।",
      ],
    },
    {
      "heading": "সাধারণ কাঠামো",
      "body": [
        "যে অবস্থাগুলো vendor-সংক্রান্ত সেগুলো retry করুন। যে অবস্থাগুলো request-সংক্রান্ত সেগুলোতে দ্রুত ব্যর্থ হোন। Vendor error-গুলোকে নিজের type-এ মুড়ে দিন যাতে দুটোকে আলাদা করতে পারেন। Retry-এর সীমা ঠিক করুন ব্যবহারকারীর operation-এর স্তরে, আলাদা আলাদা call-এর স্তরে নয়। কে উত্তর দিয়েছে তা record করুন।",
        "এর কোনোটিই language model-এর জন্য নির্দিষ্ট নয়। এটি সাধারণ reliability engineering, এবং LLM provider নিয়ে এটি বলার একমাত্র কারণ হলো অপ্রয়োজনীয় retry-এর খরচ অস্বাভাবিক বেশি এবং অস্বাভাবিক সহজে চোখ এড়িয়ে যায়। Output-এ আস্থা রাখার অন্য অর্ধেক, অর্থাৎ source যখন কোনো দাবি সমর্থন করে না তখন model-কে তা বলানো, আছে [Making an LLM Admit the Paper Doesn't Say That](/blog/making-an-llm-admit-the-paper-does-not-say) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
