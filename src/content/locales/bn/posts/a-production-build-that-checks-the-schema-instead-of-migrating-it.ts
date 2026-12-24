// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যে production build database migrate করার বদলে schema যাচাই করে",
  "description": "ডিসেম্বর পর্যন্ত RPOMS-এর production build compile করার আগে database migrate করত। এখন এটি একটি read-only transaction খুলে schema marker যাচাই করে, আর database প্রস্তুত না থাকলে build করতে অস্বীকার করে।",
  "tags": [
    "PostgreSQL",
    "Migration",
    "Vercel",
    "Next.js",
    "রিলিজ ইঞ্জিনিয়ারিং",
    "অপারেশনস",
  ],
  "seoTitle": "যে production build schema migrate না করে যাচাই করে",
  "sections": [
    {
      "heading": "একটি production build কি database migration চালানো উচিত?",
      "body": [
        "না। build হলো এমন একটি কাজ যা আপনি অনেকবার, অনেক মেশিনে, প্রায়ই না ভেবেই চালান: একটি preview, একটি অস্থির ধাপের পর retry, একটি environment variable নেওয়ার জন্য redeploy। আর migration হলো এমন একটি কাজ যা আপনি একবার, ইচ্ছাকৃতভাবে, এটি কী বদলাবে তা পড়ে এবং হাতে ব্যাকআপ নিয়ে চালান। দ্বিতীয়টিকে প্রথমটির ভেতরে বসানো মানে প্রতিটি build-ই production database বদলানোর একটি সুযোগ, আর deploy চাপা ব্যক্তির হয়তো জানাও থাকতে পারে না যে একটি migration অপেক্ষমাণ ছিল।",
        "[RPOMS](/work/rpoms), অর্থাৎ একটি চালু রাউটার-রিফার্বিশমেন্ট লাইনের পেছনের অপারেশনস সিস্টেম, আগেই অ্যাপ্লিকেশনকে runtime-এ নিজের schema বদলানো থেকে বন্ধ করেছিল; [আগের লেখা](/blog/refusing-runtime-ddl-on-production-schema-stamps-and-a-gate)-য় সেই stamp-গুলো বর্ণিত, যেগুলো অ্যাপকে তা করতে অস্বীকার করায়। সেই অস্বীকৃতি নিরাপদ, তবে বিনামূল্যে নয়। ২০২৬ সালের নভেম্বরে দুবার একটি production deployment তার migration প্রয়োগ হওয়ার আগেই লাইভ হয়ে গিয়েছিল: অ্যাপ্লিকেশন পেজ ধরে ধরে এমন একটি schema স্পর্শ করতে অস্বীকার করেছিল যা সে চিনত না, আর একটি ফিচার প্রথমবার বিশ মিনিট এবং দ্বিতীয়বার দুই দিন অনুপলব্ধ ছিল।",
        "২১ নভেম্বরের সমাধান যাচাইকে এগিয়ে এনেছিল, প্রথম অনুরোধ থেকে build-এ। build command তিনটি ধাপে পরিণত হয়: release migration চালানো, schema যাচাই করা, তারপর compile করা। যাচাইটি ঠিক ছিল; প্রথম ধাপটি নয়। এর মানে ছিল একটি deploy তখনো পার্শ্বপ্রতিক্রিয়া হিসেবে production-এ schema পরিবর্তন ঢুকিয়ে দিতে পারত।",
      ],
    },
    {
      "heading": "build এখন কী করে",
      "body": [
        "১৫ ডিসেম্বর ২০২৬-এর রিলিজ থেকে production build schema gate চালায় এবং তারপর স্বাভাবিক Next.js build, আর কিছুই নয়। migration ধাপটি চলে গেছে। gate একটি সংযোগ খোলে, একটি read-only transaction শুরু করে, যে টেবিল সিস্টেমের প্রতিটি অংশের schema marker সংরক্ষণ করে তা পড়ে, এবং কোড যে marker দাবি করে তার সঙ্গে মেলায়। সেগুলো মিললে build চলতে থাকে। কোনোটি অনুপস্থিত বা ভিন্ন হলে build ব্যর্থ হয়, সঙ্গে কোড কী দাবি করে আর database-এ কী আছে তার একটি তালিকা, এবং কিছুই deploy হয় না।",
        "read-only নিশ্চিত করে database নিজে, ভালো উদ্দেশ্য নয়: read-only transaction-এর ভেতরে PostgreSQL যেকোনো লেখা প্রত্যাখ্যান করে, তাই gate-এ কোনো বাগ থাকলেও সে একটি সারি বদলাতে পারে না। migration তখন হয়ে যায় যা তার সবসময় হওয়া উচিত ছিল: একটি আলাদা ধাপ, যা একজন ব্যক্তি চালান ও অনুমোদন করেন, তার প্রয়োজনীয় build-এর আগে।",
        {
          "label": "রিলিজের আগে যাচাই করা",
          "text": "production environment flag সেট করা অবস্থায় একটি লগিং PostgreSQL-এর বিরুদ্ধে build পথটি চালানো হয়েছিল। লগে দেখা গেল gate থেকে একটি সংযোগ, একটি read-only transaction-এর ভেতরে একটি SELECT, আর Next.js build থেকে কোনো statement নেই। আগে ও পরে সারির সংখ্যা ও schema হুবহু একই ছিল।",
        },
      ],
    },
    {
      "heading": "একটি read-only schema gate কী যাচাই করে?",
      "body": [
        "শুধু database কোডের সঙ্গে মিলেছে কি না। এটি ডেটা পরিদর্শন করে না, প্রতিটি column মেলায় না এবং কিছু মেরামত করার চেষ্টাও করে না। RPOMS-এর যে অংশের টেবিল আছে সে তার schema তৈরি বা migrate হওয়ার সময় একটি ছোট version marker লেখে, আর কোড তার প্রত্যাশিত marker বহন করে। gate দুটি তালিকা মেলায়। database-এ কোনো marker অনুপস্থিত বা ভিন্ন হলে তার মানে database ও কোড একমত নয়, সাধারণত কারণ কোনো migration চালানো হয়নি, আর build সেটিকেই যথার্থভাবে প্রত্যাখ্যান করতে পারে। পৌঁছানো যায় না এমন একটি database-ও প্রত্যাখ্যাত হয়: যে production build যাচাই করা যায় না, তা তৈরি হয় না।",
        "যাচাইকে এত সংকীর্ণ রাখা ইচ্ছাকৃত। পুরো schema মেলানোর চেষ্টা করা একটি gate ধীর, ভঙ্গুর হতো এবং যা পেত তা ঠিক করার লোভে পড়ত। একটি ছোট টেবিলের বিরুদ্ধে একটি query প্রতিটি production build-এ চালানোর মতো দ্রুত এবং বিশ্বাস করার মতো সরল।",
      ],
    },
    {
      "heading": "একটি রিলিজের ক্রম",
      "body": [
        "gate একটি রিলিজের ক্রম স্পষ্ট করে, আর build তা বলবৎ করে।",
        {
          "items": [
            "migration ফাইল হিসেবে লেখা হয়, পর্যালোচনা করা হয় ও staging-এ পরীক্ষা করা হয়।",
            "একজন ব্যক্তি ব্যাকআপ নিয়ে production-এ সেগুলো চালান এবং তা রেকর্ড করেন।",
            "production build চলে, gate দেখে database হালনাগাদ, এবং নতুন সংস্করণ deploy হয়।",
          ],
        },
        "দ্বিতীয় ধাপ ভুলে গেলে তৃতীয় ধাপ নিজে থেকেই থেমে যায়, এমন কোডে কোনো ট্রাফিক পৌঁছানোর আগেই যা এমন টেবিল আশা করে যেগুলো সেখানে নেই। এই পরিবর্তনের আগে দ্বিতীয় ধাপ ভুলে গেলে build নীরবে তা ঠিক করে দিত, আর এ ধরনের সংশোধনেই একজন মানুষের দরকার হওয়া উচিত।",
      ],
    },
    {
      "heading": "রিলিজের বাকি অংশ",
      "body": [
        "একই রিলিজে ড্যাশবোর্ডের Inventory Balance breakdown টাচ স্ক্রিনেও কাজ করে: ডেস্কটপে hover এখনো সেগুলো খোলে, চাপলে একটি স্থির খোলা থাকে, আর দ্বিতীয় চাপ, বাইরে চাপ বা Escape তা বন্ধ করে। চারটি কার্ডই এখন ফোনে খোলে, আর ১০২৪ পিক্সেলের নিচে breakdown নিজের কার্ডের নিচে খোলে, iPhone Safari-তে কার্ড তাকে কেটে দেয় না। এটি dependency audit-এ চিহ্নিত তিনটি dependency-ও হালনাগাদ করেছে।",
        "merge-এর আগে পূর্ণ স্যুট পাস করেছে: ২৮৭টি টেস্ট ফাইলজুড়ে ৩৬৯২টি টেস্ট পাস, ১৩১টি skip। রিলিজটি কোনো database schema, API বা backend আচরণ বদলায়নি, আর সেটাই মূল কথা: সবচেয়ে নিরাপদ রিলিজ হলো সেটি, production-এ যার প্রভাব হুবহু যা সে বলে।",
      ],
    },
  ],
};
