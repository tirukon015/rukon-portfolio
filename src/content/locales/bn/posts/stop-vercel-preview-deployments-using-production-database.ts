// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vercel preview deployment-কে production database থেকে দূরে রাখা",
  "description": "RPOMS-এর প্রতিটি preview production connection string বহন করত। এখন code-এর একটি guard এই জোড়া প্রত্যাখ্যান করে, কারণসহ 503 দেয়, আর বাইরে থেকে যাচাই করা যায়।",
  "tags": [
    "Vercel",
    "Supabase",
    "Environment",
    "Preview deployment",
    "Next.js Middleware",
    "নিরাপত্তা",
  ],
  "seoTitle": "Vercel preview যেন production database ব্যবহার না করে",
  "sections": [
    {
      "heading": "প্রতিটি deployment-এর জন্য একটিই connection string",
      "body": [
        "23 September 2026-এ আমি এমন একটি বিষয় যাচাই করলাম যা কিছুদিন ধরে আধা-আধা জানতাম। RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি operations system, তার প্রতিটি Vercel deployment একই `DATABASE_URL` বহন করত: production, operator-দের ব্যবহৃত preview alias, আর প্রতিটি feature branch। এর পরিণাম ছিল বাস্তব। কোনো branch-এর প্রথম cold start production schema বদলে দিত, কারণ table চাহিদামতো তৈরি হয়। Preview-তে একটি test transfer আসল stock সরিয়ে দিত। তিন দিন পরে, production-এর connection pool ভাগ করে নেওয়া preview-গুলো [একটি outage](/blog/supabase-session-pooler-emaxconnsession-postmortem)-এর অংশ ছিল।",
        "প্রথম প্রতিরক্ষা হলো environment variable: Preview-কে একটি staging database-এর দিকে নির্দেশ করা উচিত। সেটি configuration, আর configuration ভুল হতে মাত্র একটি ভুল paste-ই যথেষ্ট। এই লেখাটি দ্বিতীয় প্রতিরক্ষা নিয়ে, application-এর ভেতরেই, যাতে production string দেওয়া হলে preview সেটি ব্যবহার করতে অস্বীকার করে। এর সংক্ষিপ্ত রূপ আছে [এক storage interface, তিন backend](/blog/one-storage-interface-three-backends) লেখায়; এখানে পুরো কৌশল আর আমি কীভাবে যাচাই করেছি তা আছে।",
      ],
    },
    {
      "heading": "তিনটি তথ্য, যার কোনোটিই গোপন নয়",
      "body": [
        "Guard-টি environment-এর ওপর একটি pure function, প্রথম connection খোলার আগে call হয়। এটি তিনটি বিষয় দেখে সিদ্ধান্ত নেয়:",
        {
          "items": [
            "Deployment কোথায় চলছে: Vercel-এ `VERCEL_ENV` হয় production, preview বা development, আর laptop বা self-hosted server-এ এটি থাকে না।",
            "Connection string কোন database-এর নাম বলে: একটি Supabase URL project reference বহন করে, আর একটি variable তালিকা দেয় কোন reference-গুলো production, ডিফল্ট হিসেবে production যেটি ব্যবহার করে সেটি।",
            "Operator database-টিকে কী বলছেন: URL-এর পাশে set করা একটি label variable, সেই database-এর জন্য যাদের URL-এ কোনো reference নেই।",
          ],
        },
        {
          "head": [
            "Deployment",
            "Database",
            "রায়",
          ],
          "rows": [
            [
              "preview বা development",
              "production",
              "প্রত্যাখ্যান (প্রতি branch-এর একটি নির্দিষ্ট override)",
            ],
            [
              "production",
              "staging বা অন্য কিছু হিসেবে label করা",
              "প্রত্যাখ্যান",
            ],
            [
              "production",
              "কোনো পরিচিত production reference নেই",
              "অনুমতি, নতুন reference register করার warning সহ",
            ],
            [
              "laptop বা script",
              "production",
              "প্রত্যাখ্যান (প্রতি command-এর একটি নির্দিষ্ট override)",
            ],
            [
              "preview",
              "staging",
              "অনুমতি",
            ],
          ],
        },
        "প্রতিটি প্রত্যাখ্যানের জন্য একটি মাত্র বৈধ ক্ষেত্রে ঠিক একটি ইচ্ছাকৃত override আছে, scoped variable হিসেবে set করা, যাতে ব্যতিক্রম হয় কারও নেওয়া সিদ্ধান্ত, ডিফল্ট নয়। Preview override ছিল Ecommerce build-এর জন্য, যা নিজের production deployment হতে পারার আগ পর্যন্ত production database-এ preview হিসেবে চলত। Override ব্যবহার হলে প্রতিবার চালু হওয়ার সময় log জানায় যে প্রতিটি write একটি production write।",
      ],
    },
    {
      "heading": "Label-এর চেয়ে reference-এর গুরুত্ব বেশি",
      "body": [
        "Label ভুল হতে মাত্র একটি variable লাগে, আর এটি অনুমান নয়: পরে Preview variable-গুলো ঠিক সেই অবস্থায় পাওয়া গেছে, production connection string একটি `staging` label-এর পাশে বসে আছে। তাই নিয়ম আরও কড়া করা হলো যাতে connection string-ই জেতে: যে URL একটি production project reference-এর নাম বলে তা production, label যা-ই বলুক। Label শুধু তখনই সিদ্ধান্ত নেয় যখন URL কোনো পরিচিত production reference-এর নাম বলে না।",
        {
          "caption": "RPOMS environment guard থেকে।",
        },
        "Function-টি একটি env object পড়ে রায় ফেরত দেয় বলে প্রতিটি সমন্বয় একটি unit test। প্রথম commit-এ matrix জুড়ে তেরোটি test ছিল, আর reference-beats-label নিয়মের জন্য আলাদা একটি test যোগ হয়।",
      ],
    },
    {
      "heading": "শুধু connect করতে অস্বীকার করা যথেষ্ট ছিল না",
      "body": [
        "যাচাই করতে আমি local-এ একটি production build নকল preview হিসেবে চালু করে তাকে production reference দিলাম। Guard কাজ করল এবং log করল যে এটি database খুলতে অস্বীকার করেছে। আর প্রতিটি page 200 ফেরত দিল। যেসব read-এর নিরাপদ ডিফল্ট আছে সেগুলো ডিফল্টে ফিরে গেল, তাই site render হলো, শুধু ফাঁকা দেখাল। যে preview নীরবে শূন্য দেখায় তা production ডেটা দেখানো preview-এর প্রায় সমান বিভ্রান্তিকর।",
        "তাই সিদ্ধান্তটি middleware-এও নেওয়া হলো। এটি module load-এর সময় একবার একই জোড়া মূল্যায়ন করে, আর প্রত্যাখ্যাত হলে প্রতিটি request কারণসহ একটি 503 পায়: API-র জন্য JSON, অন্যথায় একটি সাধারণ page। কারণে কোনো গোপন তথ্যের নাম থাকে না।",
        {
          "caption": "RPOMS middleware থেকে সরলীকৃত।",
        },
        "এরপর সেই নকল preview `/`, `/admin`, Ecommerce portal, report API আর sign-in API-তে 503 দিল, আর কোনো response বা log-এ password ছিল না। একই build production হিসেবে চালু করলে স্বাভাবিকভাবে চলল।",
      ],
    },
    {
      "heading": "জোড়াটি বাইরে থেকে যাচাইযোগ্য করুন",
      "body": [
        "Environment variable code না বদলেই বদলায়, আর একটি Vercel variable কোনো deployment-এ পৌঁছায় শুধু সেটি আবার build হলে। তাই প্রতিটি variable পরিবর্তনের পরে কাউকে sign in না করে এবং কোনো গোপন তথ্য না দেখে প্রতিটি domain যাচাই করতে পারতে হবে। Authentication ছাড়া একটি `/api/health` শুধু ধরন ফেরত দেয়, কখনো URL বা host নয়:",
        {
          "caption": "1 October 2026-এ production health endpoint যা ফেরত দিয়েছিল।",
        },
        "Connection string, host, সংখ্যা আর সময়ের হিসাব থাকে super-admin diagnostics route-এর পেছনে। একটি ছোট script, `npm run verify:env`, প্রতিটি domain-এর health endpoint fetch করে, deployment আর database প্রত্যাশিত matrix-এর সঙ্গে মেলায়, আর কোনো অমিল বা প্রত্যাখ্যানে non-zero দিয়ে exit করে, তাই এটি একটি release আটকাতে পারে। একটি route-level test নিশ্চিত করে যে health endpoint ইচ্ছে করেই খোলা থাকে এবং কখনো URL বা host ফেরত দেয় না।",
      ],
    },
    {
      "heading": "যা এখনও হয়নি",
      "body": [
        "Guard production-কে preview থেকে রক্ষা করে। এটি preview-কে যাওয়ার অন্য কোনো জায়গা দেয় না। একটি আলাদা staging database-এর design হয়ে গেছে এবং তার bootstrap SQL লেখা হয়েছে, কিন্তু আরেকটি database project তৈরি hosting-plan-এর সীমা আর account permission-এর কারণে আটকে ছিল, তাই এটি এখনও নেই। তা না হওয়া পর্যন্ত guard সহ build হওয়া preview শুধু serve করতে অস্বীকার করে, আর guard-এর আগের পুরনো preview alias-গুলো জানা ব্যতিক্রম, যা সেভাবেই নথিভুক্ত।",
        "File store-এরও একই রকম প্রত্যাখ্যান আছে। Vercel-এ database variable ছাড়া কোনো deployment আগে প্রতিটি সেভ এমন একটি disk-এ গ্রহণ করত যা পরের cold start-এ মুছে যায়। এখন এটি একটি বার্তাসহ প্রত্যাখ্যান করে, যদি না কোনো variable বলে যে একটি ফেলে দেওয়ার মতো demo উদ্দেশ্য।",
        {
          "items": [
            "প্রথম connection-এর আগে code-এ ঠিক করুন কোন ধরনের deployment কোন database খুলতে পারবে।",
            "মানুষের লেখা যেকোনো label-এর চেয়ে connection string-কে বেশি বিশ্বাস করুন।",
            "Guard প্রত্যাখ্যান করলে প্রতিটি request দৃশ্যমানভাবে প্রত্যাখ্যান করুন। ডিফল্ট দিয়ে render হওয়া site সমস্যাটি লুকিয়ে রাখে।",
            "একটি public health endpoint-এ জোড়াটি প্রকাশ করুন, গোপন তথ্য কখনো নয়, আর যাচাইটি script করুন।",
          ],
        },
        "System-টির বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
