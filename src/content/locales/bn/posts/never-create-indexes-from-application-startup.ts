// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "কেন আমার অ্যাপ এখন আর deploy-এর সময় index তৈরি করে না",
  "description": "cold-start schema build-এ সাধারণ CREATE INDEX কোড শিপ করার পার্শ্বফল হিসেবে ব্যস্ত টেবিল লক করে। index-গুলো CONCURRENTLY migration-এ সরানো, আর অ্যাপ এখনো যা করে।",
  "tags": [
    "PostgreSQL",
    "Index",
    "Migration",
    "লকিং",
    "Deployment",
  ],
  "seoTitle": "deploy-এর সময় অ্যাপকে index তৈরি করতে দেবেন না",
  "sections": [
    {
      "heading": "যে preview আমি deploy করিনি",
      "body": [
        "RPOMS, একটি রাউটার-রিফার্বিশমেন্ট লাইনের জন্য আমার তৈরি অপারেশনস সিস্টেম, cold start-এ নিজের PostgreSQL schema নিজেই তৈরি করে, যা instance-গুলোর মধ্যে একবারই দাবি করা হয়, যেমন বর্ণনা করেছি [Cold Start-এ Schema Setup](/blog/schema-setup-on-cold-start-without-a-race) লেখায়। সেপ্টেম্বর 2026-এ একটি remediation branch দুটি index যোগ করে, যেগুলো query-গুলো আগে থেকেই চাইছিল: person filter-এর জন্য `lower(trim(person))`-এর ওপর একটি functional index, আর boxes টেবিলের packed-date কলামে একটি partial index, যা তিনটি পেজে পড়া হলেও কোনো index ছিল না।",
        "স্বাভাবিকভাবে এগুলো রাখার জায়গা ছিল cold-start build, টেবিলগুলোর পাশে। একটি preview deploy করার আগে আমি environment variable-গুলো দেখলাম এবং পেলাম Preview আর Production দুটোর জন্যই একটিমাত্র database connection string। একটি preview লাইভ database-এ যুক্ত হয়ে প্রথম request-এই ওই পরিবর্তনগুলো প্রয়োগ করত, সেটা যে সময়েই হোক, যখন ওয়্যারহাউসে কাজ চলছে। তাই preview-টি deploy করা হয়নি। কেন, তা ভেবে দেখতে গিয়ে বোঝা গেল সমস্যাটি preview ছাড়িয়ে অনেক দূর পর্যন্ত গড়ায়।",
      ],
    },
    {
      "heading": "CREATE INDEX আসলে কী লক করে",
      "body": [
        "একটি সাধারণ `CREATE INDEX` build যতক্ষণ চলে ততক্ষণ টেবিলে write আটকে রাখে। ছোট টেবিলে সেটা মিলিসেকেন্ড। রাউটার রেজিস্ট্রিতে, যেখানে কয়েক দশ হাজার row থাকা সম্ভব, সময়টা এতটাই লম্বা যে প্যাকিং স্ক্রিনের প্রতিটি scan এর পেছনে সারিতে দাঁড়িয়ে যায়। আর cold-start build-এ এটা ঘটে কোড deploy করার অঘোষিত পার্শ্বফল হিসেবে, শেষ পর্যন্ত production deployment-এও ঠিক preview-এর মতোই।",
        "`CREATE INDEX CONCURRENTLY` write আটকে না রেখে build করে, বিনিময়ে টেবিলের ওপর দুবার পাস এবং একটি নিয়ম: এটি transaction block-এর ভেতরে চলতে পারে না। ফলে এটি অ্যাপ্লিকেশন startup কোডের জন্য উপযুক্ত নয়, কিন্তু একজন অপারেটর সচেতনভাবে যে migration চালান, তার জন্য উপযুক্ত।",
      ],
    },
    {
      "heading": "index-গুলো migration-এ যায়; অ্যাপ রাখে একটি ADD COLUMN",
      "body": [
        "পরিবর্তনটি কোডে সহজ, প্রভাবে কঠোর। দুটি index cold-start build থেকে বেরিয়ে গেছে এবং এখন কেবল একটি migration ফাইলে আছে, যা সেগুলো তৈরি করে, আর কিছুই করে না:",
        {
          "caption": "RPOMS migration-এর হেডার ও statement থেকে সংক্ষেপিত।",
        },
        "ফাইলটি বলে এটি transaction pooler নয়, direct connection-এ চালাতে, কারণ transaction-mode pooler statement-গুলোকে এমনভাবে মুড়ে দেয় যা `CONCURRENTLY`-কে ব্যর্থ করতে পারে। নতুন বা খালি database-এর জন্য, যেখানে কিছু লক করার কোনো মূল্য নেই, একটি opt-in variable অ্যাপকে নিজেই সেগুলো build করতে দেয়। শেয়ার করা database-এ এটি সেট করা চলবে না।",
        "অ্যাপ্লিকেশন startup-এ এখনো একটি কাজ করে: এটি একটি constant default সহ নতুন `delivered_at` কলাম যোগ করে। PostgreSQL 11 থেকে constant সহ `ADD COLUMN ... DEFAULT` একটি metadata-only পরিবর্তন, কোনো table rewrite নেই এবং লক মাপা হয় মাইক্রোসেকেন্ডে। অ্যাপ এটি করলে নিশ্চিত হয় যে কলামে লেখার কোড চলার আগেই কলামটি আছে।",
      ],
    },
    {
      "heading": "যে migration লেখা অবস্থায় চলতেই পারত না",
      "body": [
        "পুনর্গঠনের সময় একটি সত্যিকারের ভুল ধরা পড়ল। delivered-state migration-এ index-টি ছিল `BEGIN ... COMMIT` block-এর ভেতরে একটি সাধারণ `CREATE INDEX` হিসেবে, যেখানে `CONCURRENTLY` বৈধই নয়। এখন কলাম আর backfill হলো transaction, আর index-টি `COMMIT`-এর পরে concurrently build হয়।",
        {
          "steps": [
            "BEGIN",
            "ADD COLUMN IF NOT EXISTS (কেবল metadata)",
            "Backfill, শুধু ফাঁকা ঘর পূরণে সীমাবদ্ধ",
            "COMMIT",
            "index তৈরি: CREATE INDEX CONCURRENTLY IF NOT EXISTS",
            "Read-only যাচাই query",
          ],
        },
        "একই ফাইলে একটি constraint আছে যা লেখা হয়েছে কিন্তু ইচ্ছাকৃতভাবে প্রয়োগ করা হয়নি। অডিটে দেখা গিয়েছিল, একই বক্স দুটি ডেলিভারি অর্ডারে থাকা ঠেকানোর কিছু নেই, আর এর সঠিক সমাধান একটি unique index। কিন্তু লাইভ ডেটায় যদি আগে থেকেই এমন একটি জোড়া থাকে, তবে এটি যোগ করা ব্যর্থ হবে, আর জোর করে চালালে দুটি সত্যিকারের ডেলিভারি রেকর্ডের একটি মুছতে হতো। তাই ফাইলে প্রথমে একটি read-only check query আছে, আর constraint-টি comment করে রাখা, যা প্রয়োগ হবে কেবল check কোনো row না ফেরালে।",
      ],
    },
    {
      "heading": "বাড়তি লাভ: stamp-গুলোর লড়াই থামল",
      "body": [
        "দুটি index-এর জন্য রেজিস্ট্রির schema stamp বাড়ানো হয়েছিল। সেগুলো চলে যাওয়ায় build হুবহু তা-ই হলো যা আগের stamp আগে থেকেই বর্ণনা করত, তাই stamp আবার নেমে গেল। এতে একটি branch deployment আর একটি production deployment একসঙ্গে চলার সময় একে অপরের ওপর বারবার rebuild করার কোনো কারণ রইল না। delivery stamp অবশ্য বদলেছে, কারণ সেই build সত্যিই পরিবর্তিত হয়েছে; পুরোনো stamp-এ থাকা database-এ পুনরায় চালানো মানে কয়েকটি `IF NOT EXISTS` no-op আর একটি metadata-only কলাম।",
        "নিট ফল: ওই branch deploy করায় ঠিক একটি schema পরিবর্তন হয়েছে। একজন অপারেটর ইচ্ছা করে migration না চালানো পর্যন্ত আর কিছুই database স্পর্শ করেনি।",
      ],
    },
    {
      "heading": "সীমারেখা এখন কোথায়",
      "body": [
        "এটি বড়, ব্যস্ত টেবিল নিয়ে একটি নিয়ম, startup কোডে `INDEX` শব্দটির ওপর নিষেধাজ্ঞা নয়। পরের additive ধাপগুলো cold start-এ index তৈরি করে, ছোট configuration টেবিলে, যেমন router models আর serial rules, যেখানে build তাৎক্ষণিক। ওই ধাপগুলোর release plan-এ তালিকা আছে প্রথম cold start production-এ কোন কোন statement চালাবে, এবং কোন বিদ্যমান row-তে, যদি থাকে, সেটি লিখবে।",
        {
          "items": [
            "অ্যাপ্লিকেশন startup থেকে কখনো বড়, লাইভ টেবিলে index build করবেন না। এটি `CONCURRENTLY` সহ একটি migration-এ রাখুন।",
            "concurrent index build চালান direct connection-এ, যেকোনো transaction block-এর বাইরে।",
            "constant default সহ metadata-only `ADD COLUMN` কোডের সঙ্গে শিপ করা নিরাপদ।",
            "যে constraint ডেটা ভঙ্গ করতে পারে, সেটি অন্ধ `ALTER` হিসেবে নয়, একটি check query আর একটি comment করা statement হিসেবে লিখুন।",
          ],
        },
        "সিস্টেমটির বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
