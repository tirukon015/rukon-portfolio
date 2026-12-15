// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একটি storage interface, তিনটি backend: RPOMS কীভাবে database বাছে",
  "description": "Vercel-এ PostgreSQL, cPanel-এ MySQL, বা laptop-এ JSON file, কোন environment variable আছে তা দেখে বাছাই। লাভ, খরচ, আর pooled connection ও ফিরে না আসা read নিয়ে production-এর শিক্ষা।",
  "tags": [
    "PostgreSQL",
    "MySQL",
    "Supabase",
    "Next.js",
    "আর্কিটেকচার",
    "Vercel",
  ],
  "sections": [
    {
      "heading": "কেন তিনটি",
      "body": [
        "RPOMS, একটি router-refurbishment line-এর জন্য আমার তৈরি operations system, তার জীবনকালে তিনটি বেশ আলাদা জায়গায় চলার দরকার ছিল। কোনো database ছাড়াই একটি laptop-এ, যাতে পুরো সিস্টেম offline-এ নিয়ে কাজ করা ও দেখানো যায়। MySQL-সহ shared cPanel hosting-এ, যেখানে মালয়েশিয়ার অনেক ছোট ব্যবসা ইতিমধ্যে hosting-এর জন্য টাকা দেয়। আর Supabase-এর PostgreSQL-সহ Vercel-এ, যেখানে শেষ পর্যন্ত production গিয়েছিল।",
        "একটি বেছে নিয়ে বাকিগুলোকে কষ্টকর না করে, storage layer হলো একটি interface যার তিনটি implementation, আর কোনটি চলবে তা startup-এর সময় ঠিক হয় কোন environment variable উপস্থিত তা দেখে: একটি Postgres connection string থাকলে Postgres, MySQL-এর host, name ও user variable থাকলে MySQL, আর কিছুই না থাকলে local file store। এদের মধ্যে interface, API route বা UI-তে কিছুই বদলায় না।",
        {
          "head": [
            "Backend",
            "কখন বাছাই হয়",
            "কোথায় চলে",
          ],
          "rows": [
            [
              "PostgreSQL (Supabase-এ)",
              "`DATABASE_URL` সেট থাকলে",
              "Vercel-এ, production",
            ],
            [
              "MySQL",
              "`DB_HOST`, `DB_NAME`, `DB_USER` সেট থাকলে",
              "cPanel-এর shared hosting",
            ],
            [
              "Local file store",
              "কোনোটিই সেট না থাকলে",
              "development ও offline demo",
            ],
          ],
        },
      ],
    },
    {
      "heading": "চাহিদামতো table, আর সেই সুবিধার দাম",
      "body": [
        "প্রতিটি store প্রথম ব্যবহারে নিজের table ও index তৈরি করে, তাই নতুন deployment-এ কোনো migration ধাপ লাগে না। যে সিস্টেমকে কেউ একটি text file দেখে দেখে একটি cPanel account-এ চালু করবে, তার জন্য এটাই ঠিক সিদ্ধান্ত ছিল।",
        "এর একটি দাম আছে যা আমি প্রথমে বুঝিনি: যে deployment code চালায়, সেটি প্রথম request পাওয়ার সময়ই তার নির্দেশিত database বদলে দেয়, preview-ও এর মধ্যে পড়ে। যে branch কোনো store-এর schema stamp বদলায়, সে database-ও বদলায়। শেষ সমাধান চাহিদামতো তৈরি সরিয়ে ফেলা ছিল না, বরং নিশ্চিত করা যে কোনো preview কখনো production-এর দিকে নির্দেশিত হতে পারবে না, যা পরের অংশের বিষয়।",
      ],
    },
    {
      "heading": "যে preview deployment production database প্রত্যাখ্যান করে",
      "body": [
        "প্রথম connection-এর আগে একটি environment guard একটি প্রশ্ন করে: এই ধরনের deployment কি এই database খোলার অনুমতি পায়? যে preview বা development deployment-এর connection string production project-এর নাম বলে, সেটি connect না করে exception throw করে। Staging লেবেলযুক্ত database-এ থাকা production deployment-ও throw করে। Production-এর দিকে নির্দেশিত laptop-ও throw করে। প্রতিটি ক্ষেত্রে একমাত্র বৈধ ব্যবহারের জন্য একটি নির্দিষ্ট নামের override আছে, যা default নয়, বরং scoped variable হিসেবে সেট করা হয়।",
        "লেবেলের চেয়ে reference বেশি গুরুত্ব পায়: যে connection string production project-এর নাম বলে সেটি production, মানুষের লেখা environment লেবেল যা-ই বলুক, তাই একটি ভুল টাইপ করা লেবেল কোনো preview-এর জন্য production খুলে দিতে পারে না। আর guard প্রত্যাখ্যান করলে middleware প্রতিটি request-এর উত্তরে কারণসহ একটি 503 দেয়, কখনো কোনো secret নয়, এমন page দেখানোর বদলে যা চুপচাপ default দিয়ে render হয়ে শুধু খালি দেখায়। শেষ অংশটি শেখা হয়েছিল একটি production build-কে নকল preview হিসেবে চালিয়ে, যেখানে সেটি দেখতে ঠিকঠাক লাগছিল অথচ log বলছিল সেটি connect করতে অস্বীকার করেছে।",
        "File store-এরও নিজস্ব প্রত্যাখ্যান আছে। Vercel-এ database variable ছাড়া একটি deployment আগে প্রতিটি save এমন disk-এ গ্রহণ করত যা পরের cold start-এ মুছে যায়। এখন সেটি স্পষ্টভাবে ব্যর্থ হয়, যদি না কোনো variable বলে যে এটি ইচ্ছাকৃতভাবে একটি ফেলে দেওয়ার মতো demo।",
      ],
    },
    {
      "heading": "Transaction pooler কী বদলায়",
      "body": [
        "Production port 6543-এ Supabase-এর transaction-mode pooler দিয়ে connect করে। Transaction pooling মানে একটি connection একবারে একটি transaction-এর জন্য একটি client-কে দেওয়া হয়, যা serverless function থেকে খোলা নিরাপদ করে, আর এর মানে prepared statement সমর্থিত নয়, কারণ পরের statement অন্য একটি underlying connection-এ চলতে পারে। তাই Postgres client তৈরি করা হয় prepared statement বন্ধ রেখে। এটা এক লাইন, আর এটাই সেই লাইন যা না থাকলে বিভ্রান্তিকরভাবে ব্যর্থ হয়।",
        "অনেকদিন pool size ছিল পাঁচ, আর যে page একসঙ্গে সাতটি প্রশ্ন করত, তার দুটি সবসময় queue-তে অপেক্ষা করত। সবকিছু দ্রুত হলে ক্ষতিহীন; একটি read আটকে গেলে সর্বনাশ, কারণ তার পেছনের সবকিছুও আটকে যায়। Supabase জানাচ্ছিল ষাটটি connection উপলব্ধ আর সাতটি ব্যবহৃত, তাই জায়গা সবসময়ই ছিল। এখন এটি দশ।",
        "Connection যত সুস্থই দেখাক, এক মিনিট পর সেগুলো অবসরে পাঠানো হয়। Vercel-এর Fluid Compute-এ একটি instance request-এর মাঝে freeze হয়ে যেতে পারে, আর pooler যেসব connection-কে idle মনে করে সেগুলো ফেলে দেয়, কিন্তু client-কে এর কোনোটিই জানানো হয় না। Client এমন socket ধরে রাখে যেগুলোকে সে খোলা ভাবে অথচ খোলা নয়, আর তার কোনোটিতে পাঠানো query এমন উত্তরের অপেক্ষায় থাকে যা কখনো আসে না।",
      ],
    },
    {
      "heading": "প্রতিটি read-এর একটি deadline আছে",
      "body": [
        "শুরুতে কোনোটিরই ছিল না। যে query আটকে যেত, lock-এ বা ওই মৃত socket-এর কোনোটিতে, সেটি request যতক্ষণ বেঁচে থাকত ততক্ষণ আটকে থাকত, আর page তার loading skeleton-এ বসে থাকত, কখনো শেষ হতো না। Live site-এ মেপে দেখা গেছে, একই page এক চেষ্টায় 1.2 সেকেন্ডে ফিরেছে আর পরের দুই চেষ্টায় নব্বই সেকেন্ড পরেও ঝুলে ছিল।",
        "এখন প্রতিটি read আট সেকেন্ডের deadline-এর মধ্যে চলে, আর read ব্যর্থ হলে caller যা দেখাত সেটিতে ফিরে যায়। সুস্থ অবস্থায় database এক অঙ্কের millisecond-এ উত্তর দেয়, তাই এই deadline কোনো স্বাভাবিক read-এর নাগালে আসে না; এটি আছে যাতে আটকে যাওয়া read হাল ছেড়ে দেয় আর page তাকে ছাড়াই render হতে পারে।",
        {
          "label": "যেখানে fallback মিথ্যা বলবে",
          "text": "দৈনিক report-এর একটি timed-out read যদি null ফেরত দেয়, তার মানে দাঁড়ায় \"ওই দিনের কোনো report নেই\", আর যে caller তা বিশ্বাস করে সে এমন একটি দিনের জন্য খালি form দেবে যার report ইতিমধ্যে আছে। তাই যেসব read-এ অনুপস্থিতি আর ব্যর্থতা একরকম দেখানো চলবে না, সেগুলো পায় একটি আলাদা sentinel value, আর উত্তর না পাওয়া read-এর অর্থ কী তা তারা নিজেরাই ঠিক করে।",
        },
      ],
    },
    {
      "heading": "File store খেলনা নয়",
      "body": [
        "JSON-file backend-কে development-এর সুবিধা হিসেবে দেখে ভঙ্গুর রেখে দেওয়ার লোভ হয়। কিন্তু প্রতিটি demo এই backend-এই চলে, তাই এটিও একই যত্ন পেয়েছে। Write atomic: file প্রথমে একটি temporary path-এ লেখা হয়, তারপর rename করা হয়, তাই লেখার মাঝপথে থেমে যাওয়া process এমন অর্ধেক-লেখা file রেখে যেতে পারে না যা খালি হিসেবে পড়া হয়। প্রতিটি backend-এ stock হিসাব করা হয় adjustment ও consumption-এর পূর্ণ ইতিহাস থেকে, কখনো running total হিসেবে সংরক্ষণ করা হয় না, তাই যে সংখ্যা ভুল মনে হয় তাকে পিছিয়ে সেই দিন পর্যন্ত খুঁজে নেওয়া যায় যেদিন সেটি তৈরি হয়েছিল।",
      ],
    },
    {
      "heading": "একই কাজ যিনি করছেন তাঁকে যা বলব",
      "body": [
        {
          "items": [
            "Backend বাছুন environment থেকে, config flag থেকে নয়, যাতে কোনো deployment অর্ধেক-configure হয়ে ভুলটিতে চলে না যায়।",
            "Table চাহিদামতো তৈরি হলে, আগেই ঠিক করুন কোন deployment কোন database ছুঁতে পারবে, আর প্রথম connection-এর আগে code-এ তা বাধ্যতামূলক করুন।",
            "Client-এর documentation-এর আগে pooler-এর documentation পড়ুন। কোন client feature থাকবে তা pooling mode-ই ঠিক করে।",
            "প্রতিটি read-কে একটি deadline ও একটি fallback দিন, আর যেসব read-এ অনুপস্থিতির অর্থ আছে সেগুলোকে \"আমি জানি না\" বলার একটি উপায় দিন।",
          ],
        },
        "এটি যে সিস্টেম থেকে এসেছে তার বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে, কোন module live আর কোনগুলো এখনো বন্ধ রাখা তা-সহ।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
