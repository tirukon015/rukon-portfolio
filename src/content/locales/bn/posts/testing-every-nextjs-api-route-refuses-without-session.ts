// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "যে টেস্ট session ছাড়া প্রতিটি Next.js API route কল করে",
  "description": "RPOMS-এর পাঁচটি API read কোনো সমস্যা ছাড়াই typecheck ও lint পাস করেছিল, অথচ সবার জন্য খোলা ছিল। built অ্যাপ পরীক্ষা করে এগুলো ধরা পড়ে; এখন একটি টেস্ট প্রতিটি route.ts খুঁজে প্রত্যাখ্যান আশা করে।",
  "tags": [
    "Next.js",
    "অনুমোদন",
    "Vitest",
    "API নিরাপত্তা",
    "Route Handlers",
    "টেস্টিং",
  ],
  "seoTitle": "প্রতিটি Next.js API route-এ auth লাগে কি না টেস্ট করা",
  "sections": [
    {
      "heading": "পেজটি সুরক্ষিত ছিল; তার পেছনের ডেটা নয়",
      "body": [
        "RPOMS, একটি router-refurbishment লাইনের জন্য আমার তৈরি অপারেশনস সিস্টেম, বেশিরভাগ পেজ server-এ render করে এবং সরাসরি database পড়ে। পেজগুলো role যাচাই করে। এগুলোর পাশাপাশি API route handler-ও আছে, এবং 2026 সালের সেপ্টেম্বরে আমি built অ্যাপটি চালিয়ে সাইন ইন না করে প্রতিটি endpoint কল করেছিলাম। পাঁচটি GET handler সাড়া দিয়েছিল।",
        {
          "head": [
            "Endpoint",
            "যা ফেরত দিত",
            "এখন যা লাগে",
          ],
          "rows": [
            [
              "`GET /api/report`",
              "সর্বশেষ দৈনিক রিপোর্ট, নামসহ প্রত্যেক ব্যক্তির output সহ",
              "যেকোনো সাইন-ইন করা session",
            ],
            [
              "`GET /api/routers/box/building`",
              "বক্স স্থানান্তরের ইতিহাস: কে কোন বক্স কখন সরিয়েছে",
              "admin",
            ],
            [
              "`GET /api/employees`",
              "কর্মীদের তালিকা",
              "admin",
            ],
            [
              "`GET /api/inventory`",
              "স্টকের আসা-যাওয়া",
              "admin",
            ],
            [
              "`GET /api/settings`",
              "ব্যবসায়িক কনফিগারেশন",
              "যেকোনো সাইন-ইন করা session",
            ],
          ],
        },
        "ড্যাশবোর্ডের নিজস্ব comment-এ লেখা ছিল ভিজিটর সাইন ইন না করা পর্যন্ত কোনো production ডেটা আনা বা দেখানো হয় না, এবং role ছাড়া যে কারও জন্য এটি একটি গোপনীয়তা gate দেখাত। gate ছিল পেজে, ডেটায় নয়। পাঁচটির একটি ছিল আমারই, দুই commit আগের: এর doc comment-এ লেখা ছিল \"Readable by any admin\", অথচ কোড কিছুই যাচাই করত না।",
        "এই লেখা তাঁদের জন্য, যাঁদের এমন Next.js route handler আছে যেগুলো অ্যাপের কোনো অংশ আর কল করে না, কারণ পেজগুলো সরাসরি database পড়ে। ঠিক এই endpoint-গুলোর দিকেই কেউ তাকায় না।",
      ],
    },
    {
      "heading": "static চেক কেন এটি কখনো দেখে না",
      "body": [
        "পাঁচটিই নিখুঁতভাবে compile, typecheck ও lint পাস করেছিল। একটি অনুপস্থিত `if (!isAdmin())` কোনো type error নয়। handler-গুলোর ওপর আমার নিজের প্রথম grep এমন একটি route-কেও চিহ্নিত করেছিল যা আসলে সুরক্ষিত ছিল, একটি helper-এর মাধ্যমে যা আমার pattern-এর সঙ্গে মেলেনি; অস্তিত্বহীন একটি id দিয়ে live request 401 ফেরত দিয়েছিল, তাই এটি দাবি না করে যাচাই করা হয়েছিল। Grep একটি সূত্র, রায় নয়। রায় হলো handler কল করা।",
        "production write lock-ও কোনো কাজে আসেনি। নকশা অনুযায়ী এটি শুধু write আটকায়, read কখনো নয়। কী বদলানো যাবে তা ঠিক করা lock আর কে দেখতে পাবে তা ঠিক করা access control-এর পার্থক্য এটিই।",
      ],
    },
    {
      "heading": "বর্তমান ও ভবিষ্যতের প্রতিটি route-এর জন্য একটি টেস্ট",
      "body": [
        "পাঁচটির প্রতিটির সমাধান ছিল এক লাইনের। পুরো শ্রেণির সমাধান হলো একটি টেস্ট, যা `src/app/api`-এর নিচের প্রতিটি `route.ts` import করে, প্রতিটি export করা method খালি request ও কোনো cookie ছাড়া কল করে, এবং 401 বা 403 আশা করে, কখনো 200 নয় এবং কখনো 500 নয়:",
        {
          "caption": "RPOMS টেস্ট থেকে সংক্ষিপ্ত। [id]-এর মতো dynamic segment একটি placeholder দিয়ে পূরণ করা হয়।",
        },
        "`import.meta.glob`-ই একে টেকসই করে: আগামীকাল যোগ হওয়া একটি route ফাইলটি তৈরি হওয়ার মুহূর্তেই আওতায় চলে আসে, কাউকে টেস্ট যোগ করার কথা মনে রাখতে হয় না। একটি sanity check যাচাই করে যে glob ত্রিশটির বেশি route খুঁজে পেয়েছে, তাই একটি ভাঙা pattern কিছুই টেস্ট না করে পাস করতে পারে না। প্রতিটি route-কে অন্তত একটি handler export করতে হয়, এবং status ঠিক দেখালেও `ok: true` বলা response body fail করে।",
      ],
    },
    {
      "heading": "ব্যতিক্রমগুলোও যাচাই করা হয়",
      "body": [
        "তিনটি route ইচ্ছাকৃতভাবে খোলা, এবং নীরবে skip না করে প্রতিটির জন্য তার নিজের শর্তে আলাদা টেস্ট আছে:",
        {
          "items": [
            "Sign-in খালি credential 401 দিয়ে প্রত্যাখ্যান করে এবং কোনো cookie সেট করে না।",
            "Sign-out খোলা, কারণ এটি শুধু ব্রাউজারের cookie মুছে দেয়; টেস্ট যাচাই করে cookie মোছা হয়েছে।",
            "health endpoint খোলা এবং ঠিক ছয়টি key ফেরত দেয়, সবগুলো string বা boolean, এবং connection string, host বা `@`-এর সঙ্গে মেলে এমন কিছু নয়।",
          ],
        },
        "একটি ব্যবহারিক বিষয়: spreadsheet বা document লাইব্রেরি টেনে আনা কোনো route-এর প্রথম import ঠান্ডা cache-এ কয়েক দশ সেকেন্ড নিতে পারে, যেখানে handler নিজে মিলিসেকেন্ডে সাড়া দেয়। সেই প্রথম import-এর জন্য প্রতিটি case-কে উদার timeout দেওয়া হয়।",
      ],
    },
    {
      "heading": "তবুও ব্রাউজার হাতে একজন মানুষ দরকার",
      "body": [
        "matrix প্রমাণ করে যে কোনো route বেনামি request-এ সাড়া দেয় না। এটি প্রমাণ করে না যে প্রতিটি route সঠিক role প্রয়োগ করে, বা কোনো পেজ তার নিজের server rendering দিয়ে তথ্য ফাঁস করে না। model-configuration কাজের release review ঠিক এটিই পেয়েছিল: admin পেজটি সাইন-আউট করা, Ecommerce ও viewer session-এর জন্য দিনের রিপোর্ট ও মডেলের নাম পড়ে পাঠিয়ে দিত। পেজটি এখন তাদের জন্য কিছুই পড়ে না, এবং release check রেকর্ড করেছে 32টির মধ্যে 32টি অননুমোদিত write প্রত্যাখ্যাত হয়েছে।",
        "তাই রুটিনে দুটোই আছে: একটি স্বয়ংক্রিয় টেস্ট যা গঠনগতভাবেই প্রতিটি route কভার করে, এবং release-এর আগে সাইন-আউট অবস্থায় ও প্রতিটি role হিসেবে built অ্যাপের পরীক্ষা। session নিয়ে বিস্তারিত আছে [প্রতি-Role একটি স্থির Cookie থেকে HMAC-Signed, মেয়াদসহ Session](/blog/hmac-signed-session-cookies-without-a-library) লেখায়, আর সিস্টেমটি [RPOMS কেস স্টাডি](/work/rpoms)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
