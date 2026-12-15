// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Filter বদলালে এলোমেলো response: শুধু সর্বশেষ request লিখতে পারবে",
  "description": "বদলানোমাত্র প্রয়োগ হওয়া filter একসঙ্গে কয়েকটি fetch পাঠায়, আর ধীর বড় query প্রায়ই শেষে আসে। React ref-এ প্রতি request-এর একটি ticket screen-কে বর্তমান প্রশ্নের উত্তরে রাখে।",
  "tags": [
    "React",
    "Race condition",
    "Fetch",
    "Next.js",
    "Frontend",
  ],
  "seoTitle": "React-এ পুরনো fetch যেন নতুন ফলাফল মুছে না দেয়",
  "sections": [
    {
      "heading": "কিছুই ভুল দেখাচ্ছিল না, অথচ তালিকাটি ছিল ভুল filter-এর",
      "body": [
        "RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি operations system, তার router registry-তে accepted router-এর তালিকা থাকে serial, model, ব্যক্তি আর তারিখের filter সহ। Filter-গুলো submit বোতামে নয়, বদলানোমাত্রই প্রয়োগ হয়, তাই একটি serial টাইপ করা বা dropdown-এ একের পর এক ক্লিক করা প্রতিটি ধাপে একটি request পাঠায়। একসঙ্গে কয়েকটি চলমান থাকে, আর যে ক্রমে পাঠানো হয়েছিল সে ক্রমে ফেরে না।",
        "আরও খারাপ, ক্রমটি ভুল দিকে হেলে থাকে। একটি বিস্তৃত শুরুর query, ধরুন দুই অক্ষরের আংশিক serial, ঠিক এই কারণেই ধীর যে সেটি অনেক কিছুর সঙ্গে মেলে। তার পরের সরু query দ্রুত। তাই বিস্তৃত ফলাফলটি প্রায়ই সরুটির পরে এসে পৌঁছায়, আর তালিকা, মোট সংখ্যা, page size আর highlight করা serial মুছে দিয়ে এমন একটি filter-এর ফল বসায় যা admin ইতিমধ্যে পেরিয়ে এসেছেন। কিছুই ভাঙা দেখায় না। Screen শুধু একটি পুরনো প্রশ্নের উত্তর দেখাচ্ছে।",
        "September 2026-এর একটি code audit এটিকে FE-02 হিসেবে তালিকাভুক্ত করেছিল। এই নোটটি তাদের জন্য, যাদের search box বা filter panel প্রতিটি পরিবর্তনে একটি fetch পাঠায়।",
      ],
    },
    {
      "heading": "প্রতি request-এ একটি ticket",
      "body": [
        "সমাধান হলো একটি ref-এ রাখা counter। প্রতিটি request পাঠানোর আগে পরের সংখ্যাটি নেয়, আর একটি response screen-এ লিখতে পারে কেবল তখনই যখন তার সংখ্যা এখনও সর্বশেষ:",
        {
          "caption": "RPOMS accepted-routers panel থেকে।",
        },
        "State নয়, ref, কারণ response আসার মুহূর্তে যাচাইকে বর্তমান মানটি দেখতে হবে, callback তৈরির সময় ধরা মানটি নয়, আর এটি বাড়ালে কোনো render হওয়া চলবে না।",
        "যাচাই করা হয় দুবার: response parse হওয়ার পরে এবং কোনো state set হওয়ার আগে, আর আবার error path-এ। বাতিল হয়ে যাওয়া request-এর ব্যর্থতা বর্তমান filter-এর ব্যর্থতা নয়, আর যে query-র জন্য কেউ আর অপেক্ষা করছে না তার জন্য error toast দেখানো নিজেই একটি ছোট মিথ্যা হতো।",
      ],
    },
    {
      "heading": "AbortController কেন নয়?",
      "body": [
        "আগের fetch abort করা আরেকটি প্রচলিত উত্তর, আর সেটি কাজ করে। আমি বরং দেরিতে আসা উত্তর পড়ে ফেলে দেওয়াটাই বেছে নিয়েছি। Request-এর খরচ ইতিমধ্যে হয়ে গেছে, server যেভাবেই হোক query শেষ করবে, আর এই আকারের তালিকার জন্য মাঝপথে abort করে কোনো লাভ নেই। Ticket ঠিকঠাক করাও সহজ: response যত state set করত সব একটি তুলনায় ঢাকা পড়ে, আর সত্যিকারের network error থেকে আলাদা করার মতো কোনো aborted-fetch exception থাকে না।",
        "যেখানে একটি component effect-এ ডেটা load করে, সেখানে codebase আগে থেকেই অন্য প্রচলিত pattern ব্যবহার করত, effect-এর cleanup-এ set করা একটি `cancelled` flag। এটি component unmount হওয়া বা তার input বদলানো সামলায়। Ticket এমন কিছু সামলায় যা cleanup সামলায় না: component mounted থাকা অবস্থায় একই callback থেকে কয়েকটি call একে অপরের ওপর পড়া।",
      ],
    },
    {
      "heading": "একই screen-এ সম্পর্কিত একটি খরচ",
      "body": [
        "একই audit দৈনিক report form-এ একটি নিঃশব্দ frontend সমস্যাও পেয়েছিল: form component-এর ভেতরে এক সেকেন্ডের একটি clock ছিল, তাই প্রতিটি tick পুরো form re-render করত, প্রতিটি workforce row সহ, যার কিছুই memoise করা ছিল না। সমাধান ছিল clock-টিকে তার নিজের ছোট component-এ আলাদা করা, যাতে tick শুধু clock-টিকেই re-render করে, আর কিছু নয়। Form-এ টাইপ করার সময় প্রতি সেকেন্ডে পুরো form-এর একটি reconciliation থেকে সংখ্যাটি নেমে এল শূন্যে।",
        {
          "items": [
            "প্রতিটি keystroke বা পরিবর্তনে fetch গেলে ধরে নিন response এলোমেলো ক্রমে আসবে।",
            "প্রতিটি request-কে একটি ref থেকে ticket দিন, আর শুধু সর্বশেষটিকেই state লিখতে দিন, error state সহ।",
            "Unmount-এর জন্য cleanup flag, আর একে অপরের ওপর পড়া call-এর জন্য ticket ব্যবহার করুন; এরা আলাদা সমস্যার সমাধান করে।",
          ],
        },
        "Registry-র বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে, আর operations floor-এ এমন ছোট interface ব্যর্থতা কেন গুরুত্বপূর্ণ তা আছে [Internal software-এরও কেন ভালো UX দরকার](/blog/why-internal-software-needs-good-ux) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
