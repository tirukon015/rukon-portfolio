// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Database server ছাড়াই Postgres-নির্ভর Express 5 API: PGlite, JWT ও নিরাপত্তা পরীক্ষা",
  "description": "DriveKeep-এর backend PGlite দিয়ে একই process-এ PostgreSQL চালায়, HS256 token sign করে, আর এতে 17টি নিরাপত্তা পরীক্ষা আছে। এটি কী ভালো করে, আর আগে কী বদলাতে হবে।",
  "tags": [
    "Express 5",
    "PGlite",
    "PostgreSQL",
    "JWT",
    "API নিরাপত্তা",
    "Node.js",
    "টেস্টিং",
  ],
  "seoTitle": "JWT ও নিরাপত্তা পরীক্ষাসহ Express 5 + PGlite API",
  "sections": [
    {
      "heading": "এমন একটি backend, যার database server লাগে না",
      "body": [
        "[DriveKeep](/work/drivekeep), আমার জ্বালানি ও রক্ষণাবেক্ষণের লগ, তিন অংশের একটি repository: একটি iOS অ্যাপ, একটি Next.js ওয়েব অ্যাপ, আর একটি আলাদা backend API। backend হলো সেই অংশ, যা এখনো কোনো অ্যাপই ব্যবহার করে না। এটি তৈরি হয়েছিল দুই client-এর শেয়ার করা একমাত্র API হওয়ার জন্য, আর এটি নিজে সম্পূর্ণ ও পরীক্ষিত। তাই এটির সৎ বর্ণনা কাজে লাগে: PGlite-এর ওপর একটি Express 5 API দেখতে কেমন, এর নিরাপত্তা পরীক্ষা কী কী কভার করে, আর কোড মনোযোগ দিয়ে পড়লে বোঝা যায় কোনো client-এর কাছে যাওয়ার আগে কী বদলাতে হবে।",
        "এই নিবন্ধ সেই Node.js ডেভেলপারদের জন্য, যাঁরা database server না চালিয়ে একটি ছোট API বা তার পরীক্ষায় আসল PostgreSQL আচরণ চান।",
      ],
    },
    {
      "heading": "PGlite: একই process-এ PostgreSQL",
      "body": [
        "PGlite হলো WebAssembly-তে compile করা PostgreSQL, যা Node.js process-এর ভেতরেই চলে। একটি ফোল্ডার দেখিয়ে দিলে ডেটা সেখানে স্থায়ীভাবে থাকে; ফোল্ডার ছাড়া তৈরি করলে থাকে memory-তে। backend এটিকে একটি ছোট client-এ মুড়ে রাখে, যাতে route-গুলোর দরকারি দুটি method আছে:",
        {
          "caption": "backend/src/db/client.ts থেকে সরল করা।",
        },
        "যেহেতু এটি আসল PostgreSQL, schema আসল feature ব্যবহার করে: UUID key, `timestamptz`, constraint, প্রতিটি রেকর্ডের মালিক একটি `users` টেবিল, একটি audit log, আর sync delete-এর জন্য tombstone। পরে hosted PostgreSQL-এ সরাতে কিছুই নতুন করে লিখতে হবে না; বদলাবে শুধু client। আরেকটি প্রজেক্টে পরীক্ষার জন্য একই ধারণার ব্যবহার দেখানো হয়েছে এই নিবন্ধে: [PGlite দিয়ে Vitest-এ Postgres পরীক্ষা](/blog/testing-postgres-in-vitest-with-pglite-and-postgres-js)।",
      ],
    },
    {
      "heading": "Checksum খাতাসহ migration",
      "body": [
        "Schema পরিবর্তন সাধারণ SQL ফাইল, `001_initial_schema`, `002_receipt_attachments` এবং `003_audit_and_sync_tombstones`, যা একটি ছোট runner ক্রমানুসারে প্রয়োগ করে। এটি প্রতিটি প্রয়োগ করা ফাইল একটি `_schema_migrations` টেবিলে লিখে রাখে, সঙ্গে থাকে ফাইলের বিষয়বস্তুর SHA-256 checksum; প্রতিটি নতুন ফাইল তার খাতার সারিসহ একটি transaction-এর ভেতরে প্রয়োগ করে, আর ব্যর্থ হলে rollback করে। আগে প্রয়োগ করা কোনো ফাইল পরে সম্পাদিত হলে checksum মেলে না এবং runner সতর্ক করে।",
        "এর পাশেই আছে backup, restore ও backup-যাচাইয়ের script, আর backend-এর docs-এ একটি runbook। সেগুলো এই নিবন্ধের আওতার বাইরে।",
      ],
    },
    {
      "heading": "প্রায় আশি লাইনে HS256 JWT",
      "body": [
        "Authentication হলো Node-এর `crypto` ব্যবহার করে হাতে লেখা একটি HS256 JWT module। sign করার সময় header ও payload তৈরি হয়, `iat` ও `exp` যোগ হয়, আর HMAC-SHA256 দিয়ে sign হয়। যাচাইয়ের সময় প্রাপ্ত header ও payload-এর ওপর signature আবার হিসাব করা হয় এবং constant time-এ তুলনা করা হয়:",
        {
          "caption": "backend/src/auth/jwt.ts থেকে।",
        },
        "একটি বৈশিষ্ট্য উল্লেখ করার মতো। verifier কখনো token-এর header পড়ে না, তাই header-এর `alg`-কে কখনো বিশ্বাস করে না। JWT-র পরিচিত আক্রমণগুলো, `alg: none` বা algorithm বদলে দেওয়া, কাজে লাগানোর কিছু পায় না: token নিজের সম্পর্কে যা-ই দাবি করুক, প্রতিটি token HMAC-SHA256 ও server-এর secret দিয়ে যাচাই হয়। middleware `Authorization: Bearer <token>` বাধ্যতামূলক করে, না থাকলে `UNAUTHORIZED` কোডসহ একটি কাঠামোবদ্ধ 401 ফেরত দেয়, আর token-এর `sub`-কে user id হিসেবে request-এ বসায়। এরপর প্রতিটি query সেই id-এর মধ্যে সীমাবদ্ধ থাকে।",
      ],
    },
    {
      "heading": "নিরাপত্তা suite কী কী যাচাই করে",
      "body": [
        "API পরীক্ষা করা হয় আসল Express অ্যাপটিকে একটি ক্ষণস্থায়ী HTTP server-এ চালু করে আসল request পাঠিয়ে। নিরাপত্তা suite-এ আটটি পরিস্থিতিতে 17টি পরীক্ষা আছে:",
        {
          "head": [
            "পরিস্থিতি",
            "প্রত্যাশিত ফল",
          ],
          "rows": [
            [
              "Authorization header নেই",
              "401, কোড UNAUTHORIZED",
            ],
            [
              "জাল signature-যুক্ত token",
              "401, বার্তা \"Invalid signature\"",
            ],
            [
              "100 সেকেন্ড আগে মেয়াদোত্তীর্ণ token",
              "401, মেয়াদ শেষের একটি বার্তা",
            ],
            [
              "User B, user A-এর গাড়ি পড়ে, হালনাগাদ করে বা মুছে ফেলে",
              "প্রতিবার 404",
            ],
            [
              "path parameter-এ SQL injection",
              "UUID validator থেকে 400",
            ],
            [
              "JSON body-তে SQL injection",
              "201, আক্ষরিক নাম হিসেবে সংরক্ষিত; টেবিল এখনো আছে",
            ],
            [
              "ত্রুটিপূর্ণ JSON body",
              "একটি error envelope, crash নয়",
            ],
            [
              "UUID নয় এমন identifier",
              "UUID format ব্যাখ্যা করে 400",
            ],
          ],
        },
        "অন্য user-এর ডেটায় প্রবেশের চেষ্টায় 403 নয়, 404 ফেরত আসে, তাই কলকারী এটুকুও জানতে পারে না যে অন্য user-এর রেকর্ডটি আছে। পূর্ণ run-এ আছে 12টি database পরীক্ষা, 35টি API পরীক্ষা আর এই 17টি: সর্বশেষ commit-এ 64-এর মধ্যে 64। একটি Next.js অ্যাপের প্রতিটি route-এ একই শৃঙ্খলা প্রয়োগের জন্য দেখুন [Session ছাড়া প্রতিটি Next.js API route প্রত্যাখ্যান করে কি না তার পরীক্ষা](/blog/testing-every-nextjs-api-route-refuses-without-session)।",
      ],
    },
    {
      "heading": "কোনো client ব্যবহারের আগে কী বদলাতে হবে",
      "body": [
        "কোড মনোযোগ দিয়ে পড়লে এমন কিছু জিনিস বেরিয়ে আসে যা পরীক্ষায় ধরা পড়ে না, আর সেগুলোর কারণেই backend-কে বলা হচ্ছে তৈরি, প্রস্তুত নয়:",
        {
          "items": [
            "একটি development endpoint, `POST /api/v1/auth/dev-token`, request body-তে থাকা যেকোনো user id-এর জন্য 30 দিনের token দেয়, কোনো authentication ছাড়া এবং server development mode-এ আছে কি না যাচাই না করে। পৌঁছানো যায় এমন server-এ এটি যে-কাউকে যে-কারো পরিচয়ে কাজ করতে দেবে। এটি সরাতে হবে অথবা environment অনুযায়ী আটকাতে হবে।",
            "`JWT_SECRET` সেট না থাকলে JWT secret একটি built-in development মানে ফিরে যায়। এর বদলে production-এ চালু হতেই অস্বীকার করা উচিত।",
            "verifier মেয়াদোত্তীর্ণ token তখনই প্রত্যাখ্যান করে, যখন তাতে `exp` claim থাকে। এই server-এর sign করা token-এ সবসময় এটি থাকে, কিন্তু `exp` না থাকলে প্রত্যাখ্যান করাই উচিত।",
            "ত্রুটিপূর্ণ-JSON পরীক্ষা 400 অথবা 500 দুটোই গ্রহণ করে। parse হয় না এমন body হলো client error, তাই একে 400-তে নির্দিষ্ট করা উচিত।",
            "API ও নিরাপত্তা suite ধরে নেয় database আগেই migrate ও seed করা আছে। নতুন checkout-এ `npm test` database suite পাস করে, তারপর `relation \"users\" does not exist` দিয়ে ব্যর্থ হয়; শুধু `npm run migrate` ও `npm run seed`-এর পরেই এটি 64-এর মধ্যে 64 পাস করে। সমাধান হলো suite নিজেই নিজের in-memory database তৈরি করবে, যা PGlite দিয়ে সহজ।",
          ],
        },
        "আলাদাভাবে, পুরো repository-তে ESLint চালালে backend-এর CommonJS script-এ 30টি error দেখায়, কারণ root কনফিগারেশন সেগুলো বাদ দেয় না; ওয়েবের source lint-এ পরিষ্কার।",
        {
          "label": "অবস্থা",
          "text": "Backend কোনো অ্যাপের সঙ্গেই যুক্ত নয় এবং deploy করা হয়নি। iOS অ্যাপ Supabase-এ sync করে, ওয়েব অ্যাপ (Vercel-এ live, sign-in ছাড়া) নিজের database ব্যবহার করে, আর দুটিকেই একটি backend-এর দিকে নির্দেশ করা roadmap-এ আছে। backend-এর sync delete কীভাবে কাজ করে, তা tombstone নিয়ে নিবন্ধে আলোচনা করা হয়েছে।",
        },
      ],
    },
  ],
};
