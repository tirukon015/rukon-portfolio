// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Supabase Row Level Security ব্যবহারের দুটি উপায়: Server-এর পেছনে Deny-All, নাকি প্রতি-মালিক Policy",
  "description": "পাঁচটি প্রজেক্টে RLS দুটি কাজের একটি করে: বিশ্বস্ত server কাজ করার সময় Data API বন্ধ রাখা, অথবা প্রতিটি row-এর মালিক কে তা Postgres-কে দিয়ে প্রয়োগ করানো। কখন কোনটি বেছে নেবেন।",
  "tags": [
    "Supabase",
    "Row Level Security",
    "PostgreSQL",
    "নিরাপত্তা",
    "Next.js",
    "FastAPI",
  ],
  "seoTitle": "Supabase RLS: Deny-All বনাম প্রতি-ব্যবহারকারী Policy",
  "sections": [
    {
      "heading": "কোনো ব্রাউজার আপনার database-এর সঙ্গে কথা না বললেও RLS কেন গুরুত্বপূর্ণ",
      "body": [
        "Supabase তার Data API দিয়ে `public` schema প্রকাশ করে। সেখানে Row Level Security ছাড়া একটি table প্রজেক্টের public anon key থাকা যে কেউ পড়তে ও লিখতে পারে, আর সেই key নকশাগতভাবেই public। তাই আপনার অ্যাপ কখনো Data API ব্যবহার করুক বা না করুক, প্রতিটি table-এ RLS চালু থাকা দরকার। পার্থক্য হলো RLS কীসের জন্য।",
        "Supabase-এ আমি যে প্রজেক্টগুলো তৈরি করেছি, সেগুলোতে এটি দুটি কাজের একটি করে। হয় এটি Data API পুরোপুরি বন্ধ করে দেয় এবং একটি বিশ্বস্ত server সব পড়া ও লেখার কাজ করে, নয়তো এটিই সেই ব্যবস্থা যা ঠিক করে কোন row কোন সাইন-ইন করা ব্যবহারকারীর। এই লেখা আসল migration ব্যবহার করে দুটির তুলনা করে, সেই ডেভেলপারদের জন্য যাঁরা ঠিক করছেন তাঁদের অ্যাপে কোনটি দরকার।",
      ],
    },
    {
      "heading": "Pattern A: RLS চালু, কোনো policy নেই, সবকিছু করে একটি server",
      "body": [
        "rukon-link, যোগাযোগের অনুরোধ ও একটি admin ড্যাশবোর্ড-সহ আমার লিংক পেজ, সবচেয়ে স্পষ্ট উদাহরণ। এর migration শুরুতেই মডেলটি বলে দেয়: প্রতিটি table-এ RLS চালু, কোনো policy নেই, এবং `anon` ও `authenticated` থেকে সব privilege প্রত্যাহার করা। ব্রাউজার এই table-গুলো একেবারেই পড়তে বা লিখতে পারে না। Next.js server প্রতিটি request যাচাই করে, তারপর service-role key ব্যবহার করে।",
        {
          "caption": "rukon-link migration থেকে, সংক্ষিপ্ত।",
        },
        "RLS চালু করার পাশাপাশি privilege প্রত্যাহার করা দ্বিগুণ সতর্কতা: পরে ভুলবশত একটি policy যোগ হলেও সেটি কাজ করার মতো কোনো table privilege পাবে না। database function-গুলোও একই আচরণ পায়, শুধু `service_role` কল করতে পারে। application-এর দিকে, service-role client থাকে এমন একটি module-এ যা `server-only` import করে, তাই কোনো client component কখনো এটি import করলে build fail করে।",
        "RPOMS AI একই কাজ অন্যভাবে করে। অ্যাপটি একটি connection string দিয়ে table owner হিসেবে সরাসরি Postgres-এ সংযুক্ত হয়, যাকে RLS সীমাবদ্ধ করে না। এটি কখনো Data API ব্যবহার করে না। তাই একটি migration `public`-এর প্রতিটি table-এর ওপর loop চালিয়ে কোনো policy ছাড়া RLS চালু করে, যা application-কে প্রভাবিত না করে API-এর পথ বন্ধ করে দেয়। এর comment ঠিক এটিই বলে: RLS ছাড়া একটি table anon key থাকা যে কেউ পড়তে ও লিখতে পারে, আর এই অ্যাপ কখনো সেই API ব্যবহার করে না।",
        "Pattern A মানানসই যখন ব্রাউজারের হাতে কোনো প্রতি-ব্যবহারকারী ডেটা নেই: admin অংশ-সহ একটি public পেজ, এমন একটি internal tool যার server নিজেই মানুষকে authenticate করে, বা যেকোনো কিছু যেখানে server-ই একমাত্র client। এর দুর্বলতা হলো, ব্যবহারকারী থাকলে তাঁদের মধ্যে বিচ্ছিন্নতা পুরোপুরি application কোডের ওপর নির্ভর করে।",
      ],
    },
    {
      "heading": "Pattern B: প্রতি-মালিক policy, ব্যবহারকারীর নিজস্ব token দিয়ে",
      "body": [
        "ResearchForge, ব্যক্তিগত লাইব্রেরি-সহ একটি AI গবেষণাপত্র সহকারী, এর উল্টোটা চেয়েছিল। প্রতিটি পেপার, analysis ও review ঠিক একটি অ্যাকাউন্টের, আর \"মালিক অনুযায়ী filter করতে মনে রাখা\" কোনো নিশ্চয়তা নয়। তাই নিয়মটি database-এ চলে গেল:",
        {
          "caption": "ResearchForge-এর migration থেকে। একই আকারের policy analysis ও literature review-ও কভার করে।",
        },
        "`USING` ঠিক করে একটি query কোন row দেখতে পারবে; `WITH CHECK` কাউকে এমন row লিখতে দেয় না যার মালিক সে হবে না। এটি কাজ করার মূল অংশ হলো backend কোন credential ব্যবহার করে। FastAPI backend দুটি header দিয়ে PostgREST কল করে: `apikey` বহন করে public key, যা শুধু request-কে প্রজেক্টে পৌঁছে দেয়, আর `Authorization` বহন করে সেই ব্যবহারকারীর নিজস্ব access token। এরপর Postgres `auth.uid()` সেই ব্যক্তি হিসেবে মূল্যায়ন করে, আর ভুলে যাওয়া একটি filter সবকিছু নয়, কিছুই ফেরত দেয় না। repository class constructor argument হিসেবে token বাধ্যতামূলক করে, কোনো default ছাড়া, কারণ token ঐচ্ছিক হলে \"কোনো token নেই\" একটি নীরব, বৈধ অবস্থা হয়ে যেত।",
        "native অ্যাপগুলোও একই pattern ব্যবহার করে। DriveKeep-এর iOS sync এমন table-এ লেখে যার policy প্রতিটি row-কে তার মালিকের মধ্যে সীমাবদ্ধ রাখে; এটি আছে, কিন্তু default-ভাবে বন্ধ। SpenDrop-এর ঐচ্ছিক cloud backup RLS policy-সহ Supabase Auth, Storage ও Postgres ব্যবহার করে। SpenDrop নিয়ে আমি নির্ভুল থাকতে চাই: এর policy-গুলো একটি simulated server-এর বিপরীতে টেস্ট করা হয়েছে, এখনো কোনো live Supabase প্রজেক্টে চালানো হয়নি।",
      ],
    },
    {
      "heading": "ResearchForge দুটোই ব্যবহার করেছিল, পরপর",
      "body": [
        "ResearchForge শিক্ষণীয়, কারণ এটি Pattern A হিসেবে শুরু হয়েছিল। এর প্রথম migration কোনো policy ছাড়া RLS চালু করেছিল এবং backend-কে service-role key ব্যবহার করতে দিয়েছিল, যা RLS bypass করে, তাই database ব্রাউজারের জন্য বন্ধ থাকা অবস্থায় API কাজ করছিল। প্রতি-ব্যবহারকারী policy-গুলো আগেভাগেই লেখা হয়েছিল, authentication-এর জন্য প্রস্তুত, সঙ্গে একটি comment যা ব্যাখ্যা করত কেন ওই পর্যায়ে এগুলো নিরীহ: service-role key-এর জন্য `auth.uid()` null, আর `user_id = NULL` কখনো সত্য নয়।",
        "ভুল হয়েছিল পরিবর্তনের সময়েই। policy-গুলো সঠিক ছিল, কিন্তু backend যতক্ষণ RLS bypass করা key ধরে রেখেছিল, ততক্ষণ এগুলো কিছুই প্রয়োগ করেনি, আর প্রতিটি স্বয়ংক্রিয় টেস্ট পাস করেছিল কারণ টেস্টগুলো একটি stub দিয়ে RLS-এর মডেল তৈরি করেছিল। সেই ত্রুটি ও তা কীভাবে খুঁজে পাওয়া গেল, তার বর্ণনা আছে [প্রতিটি Policy সঠিক ছিল, এবং প্রতিটি Policy নিষ্ক্রিয় ছিল](/blog/every-policy-was-correct-and-every-policy-was-inert) লেখায়। এই তুলনার শিক্ষা: Pattern A থেকে Pattern B-তে যাওয়া policy থাকলেই শেষ হয় না। শেষ হয় যখন server ব্যবহারকারীর request-এর জন্য সেগুলো bypass করা key ধরে রাখা বন্ধ করে।",
      ],
    },
    {
      "heading": "দুটির মধ্যে বেছে নেওয়া",
      "body": [
        {
          "head": [
            "",
            "A: deny-all + বিশ্বস্ত server",
            "B: প্রতি-মালিক policy",
          ],
          "rows": [
            [
              "কে Postgres-এর সঙ্গে কথা বলে",
              "শুধু server, service_role বা table owner হিসেবে",
              "server (বা অ্যাপ), সাইন-ইন করা ব্যবহারকারী হিসেবে",
            ],
            [
              "ব্যবহারকারীদের বিচ্ছিন্নতা কোথায় থাকে",
              "Application কোড",
              "Database",
            ],
            [
              "Policy",
              "নেই; privilege প্রত্যাহার করা",
              "owner column-এ USING ও WITH CHECK",
            ],
            [
              "ভুলে যাওয়া একটি filter",
              "ব্যবহারকারী থাকলে অন্য ব্যবহারকারীদের row ফেরত দেয়",
              "কিছুই ফেরত দেয় না",
            ],
            [
              "মানানসই",
              "admin অংশ-সহ public পেজ, owner হিসেবে সংযুক্ত internal অ্যাপ",
              "ব্যক্তিগত প্রতি-ব্যবহারকারী ডেটা: লাইব্রেরি, log, backup",
            ],
            [
              "যেখানে ব্যবহৃত",
              "rukon-link, RPOMS AI",
              "ResearchForge, DriveKeep-এর iOS sync, SpenDrop-এর backup",
            ],
          ],
        },
        "এগুলো চালানো থেকে দুটি ব্যবহারিক নোট। প্রথমত, যে pattern-ই বেছে নিন, `public`-এর প্রতিটি table-এ RLS চালু করুন; RPOMS AI-এর মতো migration-এ `pg_tables`-এর ওপর একটি loop থাকলে এটি ভুলে যাওয়া কঠিন হয়। দ্বিতীয়ত, দুটি অ্যাপ যদি একটি Supabase প্রজেক্ট ভাগ করে, যেমন rukon-link DriveKeep-এরটি ভাগ করে, তাহলে প্রতিটি table ও function-এ prefix দিন (সেখানে `link_`), যাতে দুটির সীমানা প্রতিটি query ও প্রতিটি policy তালিকায় দৃশ্যমান থাকে।",
        "[rukon-link](/work/rukon-link), [ResearchForge](/work/researchforge) ও [RPOMS AI](/work/rpoms-ai)-এর প্রজেক্ট পেজে এই migration-গুলো যে সিস্টেমের, তার বর্ণনা আছে।",
      ],
    },
  ],
  "related": [
    {
      "label": "LinkNest কেস স্টাডি",
    },
  ],
};
