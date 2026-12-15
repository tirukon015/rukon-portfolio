// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Deployment-এর পর সিস্টেম রক্ষণাবেক্ষণ কেন গুরুত্বপূর্ণ",
  "description": "একটি অপারেশনাল সিস্টেম ship করা কাজের শুরু, শেষ নয়। চলমান রক্ষণাবেক্ষণে আসলে কী কী থাকে।",
  "tags": [
    "সফটওয়্যার ইঞ্জিনিয়ারিং",
    "রক্ষণাবেক্ষণ",
  ],
  "sections": [
    {
      "heading": "Deployment-এর পর সিস্টেম রক্ষণাবেক্ষণ কী?",
      "body": [
        "সিস্টেম রক্ষণাবেক্ষণ হলো প্রথম deployment-এর পর একটি live, ব্যবহৃত সিস্টেমকে সঠিক ও কার্যকর রাখার সবকিছু: যা ভাঙে তা ঠিক করা, নতুন requirement-এর সাথে খাপ খাওয়ানো, ডেটা সুরক্ষিত রাখা, এবং কী বদলেছে তা document করা।",
      ],
    },
    {
      "heading": "Deployment-এর পর সিস্টেম রক্ষণাবেক্ষণ কেন গুরুত্বপূর্ণ?",
      "body": [
        "একটি অপারেশনাল সিস্টেম কখনো শেষ হয়ে যায় না। এটি যে ব্যবসাকে সহায়তা করে তা বদলাতেই থাকে (নতুন product variant, নতুন নিয়ম, নতুন edge case), এবং সফটওয়্যারকে তাল মিলিয়ে চলতে হয়, নইলে এটি অপারেশনকে সাহায্য না করে উল্টো খরচ বাড়াতে শুরু করে।",
      ],
    },
    {
      "heading": "RPOMS-এ এটি কীভাবে কাজ করে",
      "body": [
        "প্রথম release-এর পর RPOMS কয়েক দফা পরিবর্তনের মধ্য দিয়ে গেছে: নতুন module, নতুন করে লেখা sign-in flow, আগে না থাকা documentation, নিঃশব্দে ঠিক করে ভুলে না গিয়ে সততার সাথে record করা security নোট। প্রতিদিন আসলে ব্যবহৃত সফটওয়্যারের জন্য এটাই স্বাভাবিক।",
        "27 November 2026-এর মধ্যে production branch-এ 779টি commit ছিল, শুধু November-এর 4, 6, 7, 21, 23 ও 27 তারিখেই release হয়েছে। প্রতিটি release record করে এতে কী আছে, কীভাবে যাচাই করা হয়েছে, এবং কোন deployment-এ roll back করতে হবে।",
      ],
    },
    {
      "heading": "রক্ষণাবেক্ষণ আসলে কী নিয়ে গঠিত?",
      "body": [
        "রক্ষণাবেক্ষণের মধ্যে আছে audit ও তার প্রতিকার, incident response, environment নিরাপদ রাখা, backup restore হয় তা প্রমাণ করা, এবং test suite বাড়ানো। RPOMS-এ এর মানে হয়েছে এই পাঁচ ধরনের কাজ, যার কোনোটিই নতুন feature যোগ করা নয়।",
        {
          "items": [
            "Audit ও প্রতিকার। Codebase-এর দুটি read-only audit, যার প্রথমটিতে 44টি finding record করা হয়েছিল, এর মধ্যে ছয়টি P0 মানের। প্রক্রিয়াটি আছে [Working Through a 44-Finding Code Audit](/blog/remediating-a-code-audit-with-p0-findings) লেখায়।",
            "Incident response। প্রায় ছয় মিনিট ধরে admin panel একটি error page দেখাচ্ছিল। কারণ ছিল connection-pool ফুরিয়ে যাওয়া, code নয়, এবং এটি একটি incident হিসেবে লেখা হয়েছে: [When the Supabase Session Pooler Ran Out](/blog/supabase-session-pooler-emaxconnsession-postmortem)।",
            "Environment নিরাপত্তা। প্রতিটি preview deployment production database দিয়ে configure করা ছিল। এখন একটি guard preview-কে তা প্রত্যাখ্যান করায়, এবং October 2026 থেকে staging নিজস্ব database-এ চলে। দেখুন [Stopping Vercel Preview Deployments From Touching the Production Database](/blog/stop-vercel-preview-deployments-using-production-database)।",
            "শুধু নেওয়া নয়, restore করে দেখা backup। November 2026-এ একটি পূর্ণ production dump একটি বিচ্ছিন্ন কপিতে restore করে যাচাই করা হয়েছিল।",
            "সিস্টেমের সাথে বাড়তে থাকা test: September 2026-এর baseline-এ 958টি, 30 November 2026-এর মধ্যে CI-তে 3,666টি pass করছে।",
          ],
        },
      ],
    },
    {
      "heading": "একটি release record-এ কী থাকা উচিত?",
      "body": [
        "RPOMS-এর প্রতিটি release record করে এতে কী আছে, কীভাবে যাচাই করা হয়েছে, এবং কোন deployment-এ roll back করতে হবে। September-এর release একটি লিখিত পরিকল্পনা অনুসরণ করেছিল, যাতে প্রথম cold start-এ চলা additive schema ধাপগুলো, release-এর ক্রম এবং rollback তালিকাভুক্ত ছিল। 20 October-এর handover-এ production-এর প্রয়োজনীয় পাঁচটি schema-only migration ক্রম অনুসারে তালিকাভুক্ত ছিল, প্রত্যেকটির সাথে একটি rollback block।",
        "একটি release-কে এটাও প্রমাণ করতে হয় যে এটি কিছুই মুছে ফেলেনি। একটি data-preservation check আগে ও পরে প্রতিটি table-এর row count তুলনা করে, যা [Proving a Release Deleted Nothing](/blog/data-preservation-check-before-production-release) লেখায় বর্ণনা করা হয়েছে।",
      ],
    },
    {
      "heading": "জানা সীমাবদ্ধতার একটি তালিকা কেন রাখবেন?",
      "body": [
        "কারণ বিকল্পটি হলো কোনো incident চলাকালীন সেগুলো নতুন করে আবিষ্কার করা। RPOMS কেস স্টাডি তার খোলা সীমাবদ্ধতাগুলো প্রকাশ্যে তালিকাভুক্ত করে, যেমন login throttle প্রতি server instance-ভিত্তিক, এবং প্রোগ্রাম-জোড়া কিছু baseline এখনো code-এ constant হিসেবে আছে। লিখে রাখা একটি সীমাবদ্ধতা schedule করা যায়। যেটি শুধু মনে রাখা হয়, সেটি হারিয়ে যায় যখন যিনি মনে রাখেন তিনি ব্যস্ত থাকেন।",
      ],
    },
    {
      "heading": "একটি টিমের কীভাবে রক্ষণাবেক্ষণের পরিকল্পনা করা উচিত?",
      "body": [
        "একটি সত্যিকারের changelog রাখুন। কী বদলেছে এবং কেন, তা জানা পরিবর্তনটির মতোই গুরুত্বপূর্ণ।",
        "নিঃশব্দে patch করা একটি সমস্যার চেয়ে document করা একটি ঘাটতি বা জানা সমস্যাকে বেশি মূল্যবান মনে করুন। নিঃশব্দ সমাধানে শিক্ষাটি হারিয়ে যায়।",
        "শুরু থেকেই রক্ষণাবেক্ষণের জন্য সময় বরাদ্দ রাখুন। এটি কোনো কিছু ভুল হওয়ার লক্ষণ নয়।",
      ],
    },
    {
      "heading": "উপসংহার",
      "body": [
        "Launch-এর এক বছর পরও যে সিস্টেমের রক্ষণাবেক্ষণ চলছে, সেটি সমস্যাগ্রস্ত সিস্টেম নয়। সেটি এমন সিস্টেম যা এখনো ব্যবহৃত হচ্ছে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
