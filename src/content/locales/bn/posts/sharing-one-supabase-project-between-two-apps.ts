// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "দুটি app-এর মধ্যে একটি Supabase project নিরাপদে ভাগ করা",
  "description": "বিদ্যমান Supabase project-এর ভেতরে দ্বিতীয় একটি app: prefix দেওয়া table, policy ছাড়া চালু RLS, প্রত্যাহার করা grant, শুধু-server access এবং shared user তালিকার জন্য admin চেক।",
  "tags": [
    "Supabase",
    "PostgreSQL",
    "Row Level Security",
    "নিরাপত্তা",
    "Next.js",
    "আর্কিটেকচার",
  ],
  "seoTitle": "দুটি app, একটি Supabase project: prefix ও RLS",
  "sections": [
    {
      "heading": "সমস্যা: একটি free project, দুটি application",
      "body": [
        "একটি ছোট app প্রায়ই নিজস্ব একটি Supabase project-এর যোগ্য নয়। [rukon-link](/work/rukon-link), আমার QR link পেজ, [DriveKeep](/work/drivekeep)-এর একই Supabase project-এ থাকে। ভাগ করা ঠিক আছে, কিন্তু এটি দুটি অনুমান বদলে দেয়, যা আপনি সাধারণত করতে পারেন: schema-র প্রতিটি table আপনার, এবং auth system-এর প্রতিটি user আপনারই একজন user। rukon-link এ দুটি কীভাবে সামলায়, এই নিবন্ধ তা নিয়ে, তাঁদের জন্য যাঁরা একটি বিদ্যমান Supabase project-এ দ্বিতীয় একটি app যোগ করছেন।",
      ],
    },
    {
      "heading": "app-এর মালিকানাধীন সবকিছুতে prefix দিন",
      "body": [
        "rukon-link যে table ও function তৈরি করে, তার প্রতিটি `link_` দিয়ে শুরু: `link_analytics_events`, `link_contact_requests`, `link_settings`, `link_daily_stats`, `link_dashboard()` এবং `link_purge()`। এর index ও scheduled job-ও একইভাবে prefix দেওয়া। migration-এর প্রথম comment কারণটি বলে, তাই কারণটি schema-র সাথেই থাকে।",
        "prefix নিরাপত্তা নয়। এটি পড়া যায় এমন মালিকানা: table তালিকা দেখা যে কেউ বুঝতে পারেন কোন table কোন app-এর, একটি cleanup আত্মবিশ্বাসের সাথে একটি app-এ সীমাবদ্ধ রাখা যায়, আর দুটি app একসাথে `settings` নামে table তৈরি করতে পারে না। migration-এর প্রতিটি statement আবার চালানো যায় এমনভাবেও লেখা (`if not exists`, `on conflict do nothing`), যা আরও গুরুত্বপূর্ণ যখন database-এ অন্য কারো data-ও থাকে।",
      ],
    },
    {
      "heading": "ডিফল্টভাবে নিষেধ: RLS চালু, কোনো policy নেই, grant প্রত্যাহার",
      "body": [
        "rukon-link-এ কোনো end-user account নেই। ভিজিটরদের কখনো এই table পড়তে হয় না, আর একমাত্র write হলো page event ও contact request, যা server আগে যাচাই করে। তাই browser কোনো access-ই পায় না:",
        {
          "caption": "rukon-link migration-এর lock-down অংশ।",
        },
        "policy ছাড়া Row Level Security চালু থাকার মানে browser-মুখী role কোনো row দেখে না এবং কিছুই লিখতে পারে না। table privilege-ও প্রত্যাহার করা হলো দ্বিগুণ সতর্কতা: পরে কেউ ভুল করে একটি শিথিল policy যোগ করলেও role-এর privilege থাকবে না। PostgreSQL-এ function ডিফল্টভাবে `public` চালাতে পারে, তাই সেগুলো স্পষ্টভাবে প্রত্যাহার করে শুধু service role-কে দেওয়া হয়।",
        "Next.js server-ই একমাত্র client। এটি service-role key ব্যবহার করে, যা Row Level Security এড়িয়ে যায়, শুধু server কোডে, এবং শুধু request যাচাই করার পর (public write-এর ক্ষেত্রে) বা admin নিশ্চিত করার পর (read-এর ক্ষেত্রে)। key-টি একটি শুধু-server environment variable-এ থাকে, আর যে module এটি ব্যবহার করে, সেটি `server-only` import করে।",
      ],
    },
    {
      "heading": "কেন এখানে server key সঠিক, অথচ অন্যত্র ভুল ছিল",
      "body": [
        "এটি ResearchForge-এ আমি যা করেছিলাম তার উল্টো, যেখানে backend sign in করা user হিসেবে database-এ পৌঁছায়, যাতে Row Level Security প্রতিটি query filter করে, এবং যেখানে privileged key দিয়ে সংযোগ করাটাই ছিল ত্রুটি, যার বিবরণ আছে [Every Policy Was Correct, and Every Policy Was Inert](/blog/every-policy-was-correct-and-every-policy-was-inert) লেখায়। পার্থক্য হলো data কার। ResearchForge প্রত্যেক user-এর ব্যক্তিগত library রাখে, তাই প্রতি-user policy-ই নিশ্চয়তা। rukon-link-এ user-এর মালিকানাধীন কোনো row-ই নেই: প্রতিটি row সাইটের মালিকের data, যা server ভিজিটরদের পক্ষে লেখে। browser-এর জন্য সব নিষেধ এবং সাথে একটি যাচাই করা server পথ, এটিই এর সঠিক মডেল।",
        "ঝুঁকিও সেই অনুযায়ী সরে যায়। server key থাকলে route handler-এর একটি বাগ database ধরে না। এ কারণেই প্রতিটি public route প্রতিটি field যাচাই করে, আর table-গুলো গুরুত্বপূর্ণ সীমাগুলো CHECK constraint হিসেবে আবার রাখে।",
      ],
    },
    {
      "heading": "auth user তালিকাও ভাগ করা",
      "body": [
        "Supabase Auth project-এর, কোনো app-এর নয়। একটি shared project-এ \"user sign in করা আছেন\" শুধু প্রমাণ করে যে ওই project-এ তাঁর একটি account আছে, যা project-টি ব্যবহার করা যেকোনো app-এর জন্য তৈরি হয়ে থাকতে পারে। তাই rukon-link কখনো একটি session-কে অনুমোদন হিসেবে গণ্য করে না। admin access-এর জন্য sign in করা user-এর email-কে configure করা একটি `ADMIN_EMAIL`-এর সমান এবং নিশ্চিত হতে হয়, আর প্রতিটি admin পেজ, server action ও API route এটি যাচাই করে, cookie-তে ভরসা না করে Supabase দিয়ে token যাচাই করে। admin account-টি Supabase dashboard-এ হাতে তৈরি করা; rukon-link-এ কোনো sign-up form-ই নেই।",
        "ভাগ করা থেকে আরও দুটি ছোট বিষয় আসে। project-এর dashboard access থাকা যে কেউ দুটি app-এরই table দেখতে পান, তাই app দুটির মধ্যের সীমানা সাংগঠনিক, নিরাপত্তার সীমানা নয়। আর একটি app-এর migration এমন database-এ চলে, যার ওপর অন্য app নির্ভর করে, যা প্রতিটি migration additive ও prefix দেওয়া রাখার আরও একটি কারণ।",
        "একটি ব্যক্তিগত link পেজের জন্য এই আপস সার্থক ছিল। ভিন্ন মালিক বা ভিন্ন সংবেদনশীলতার দুটি app-এর জন্য আলাদা project-ই সঠিক সিদ্ধান্ত হতো। প্রজেক্টের বিস্তারিত আছে [rukon-link প্রজেক্ট পেজে](/work/rukon-link)।",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
