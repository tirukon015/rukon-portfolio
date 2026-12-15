// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "ড্যাশবোর্ডের polling-এর বদলে Server-Sent Events",
  "description": "RPOMS ড্যাশবোর্ড কীভাবে polling বন্ধ করল: Daily Report save হলে Server-Sent Events দিয়ে প্রতিটি খোলা ড্যাশবোর্ডে খবর যায়, অন্য instance-এর জন্য একটি সস্তা version read, fallback হিসেবে polling। রিলিজের মাপ ও যা যাচাই হয়নি।",
  "tags": [
    "Server-Sent Events",
    "Next.js",
    "PostgreSQL",
    "Vercel",
    "রিয়েল-টাইম",
  ],
  "sections": [
    {
      "heading": "ড্যাশবোর্ডের সমস্যা কী ছিল?",
      "body": [
        "RPOMS ড্যাশবোর্ড সেই স্ক্রিন যা production ফ্লোর আর অফিস সারাদিন দেখে: আজকের accepted, cleaned ও packed গণনা, batch-এর অগ্রগতি আর ওয়ার্কফোর্সের দায়িত্ব বণ্টন। কেউ Daily Report save করলে অন্য খোলা ড্যাশবোর্ডগুলো তা জানত একটি version endpoint poll করে, প্রতি স্ক্রিনে মিনিটে ছয়বার। এর মানে save-এর পর দশ সেকেন্ড পর্যন্ত পুরোনো সংখ্যা, আর কিছু না বদলালেও প্রতিটি অলস স্ক্রিন থেকে রিকোয়েস্টের অবিরাম স্রোত।",
      ],
    },
    {
      "heading": "Polling-এর জায়গায় কী এল?",
      "body": [
        "একটি Server-Sent Events route, `GET /api/dashboard/stream`, যা 21 নভেম্বর 2026-এ production-এ রিলিজ হয়। একটি স্ক্রিন একটি দীর্ঘস্থায়ী connection খোলে। Daily Report save বা delete হলে, যে server লেখাটি সামলেছে সে তার সঙ্গে যুক্ত প্রতিটি ড্যাশবোর্ডকে সঙ্গে সঙ্গে জানায়, আর প্রতিটি refresh হয়।",
        "ভিন্ন একটি server instance-এ save হওয়া কঠিন ক্ষেত্র, কারণ ওই instance-এর listener-রা এই instance-এর listener নয়। তাই প্রতিটি instance প্রতি 1.5 সেকেন্ডে একবার ড্যাশবোর্ডের version পড়ে, তবে কেবল যতক্ষণ অন্তত একটি স্ক্রিন তার সঙ্গে যুক্ত থাকে, আর version বদলালে একটি আপডেট পাঠায়। Stream খোলা না গেলে কেবল fallback হিসেবে browser থেকে polling থেকে যায়।",
        {
          "steps": [
            "Daily Report save হলো",
            "একই instance: যুক্ত স্ক্রিনগুলোকে সঙ্গে সঙ্গে জানানো",
            "অন্য instance: স্ক্রিন যুক্ত থাকলে প্রতি 1.5 s-এ version read",
            "প্রতিটি স্ক্রিন একবার refresh হয়",
          ],
          "caption": "একটি save কীভাবে প্রতিটি খোলা ড্যাশবোর্ডে পৌঁছায়।",
        },
      ],
    },
    {
      "heading": "WebSocket-এর বদলে কেন Server-Sent Events?",
      "body": [
        "ট্রাফিক একমুখী: server ঘোষণা করে যে কিছু বদলেছে, আর browser যে route-গুলো আগে থেকে ব্যবহার করে সেগুলো দিয়ে নতুন সংখ্যা fetch করে। Server-Sent Events সাধারণ HTTP, নিজে থেকে আবার connect হয়, route-এর বিদ্যমান authentication-এর মধ্য দিয়ে যায়, আর কোনো পাশেই বাড়তি protocol বা লাইব্রেরি লাগে না। এখানে কোনো কিছুর জন্য browser-কে একই connection দিয়ে বার্তা ফেরত পাঠাতে হয়নি।",
      ],
    },
    {
      "heading": "কীভাবে যাচাই করা হলো?",
      "body": [
        "Server staging-এ, সাইন-ইন করা দুটি session আর staging ডেটা দিয়ে:",
        {
          "head": [
            "পরীক্ষা",
            "ফলাফল",
          ],
          "rows": [
            [
              "ফর্ম দিয়ে save, দ্বিতীয় স্ক্রিন দেখছে",
              "Save 82–121 ms; save-এর রেসপন্সের 8–75 ms পরে অন্য স্ক্রিন refresh শুরু করে; ঠিক একবার refresh, শূন্য poll",
            ],
            [
              "ড্যাশবোর্ড 60 সেকেন্ড খোলা রাখা",
              "আগে মিনিটে 6টি version poll; পরে 0টি রিকোয়েস্ট",
            ],
            [
              "Browser-এর সঙ্গে আরও পাঁচটি stream client",
              "প্রতিটি প্রতি save-এ ঠিক একটি আপডেট পেয়েছে; প্রতি 20 s-এ heartbeat",
            ],
          ],
          "caption": "রিলিজের সঙ্গে রেকর্ড করা staging মাপ।",
        },
        "ডেটাবেসের দিকে খরচ হলো version statement: staging-এ প্রায় 4 ms, যার বেশিরভাগ planning। স্ক্রিন যুক্ত থাকা একটি instance এটি মিনিটে 40 বার চালায়, যেখানে আগে প্রতিটি স্ক্রিন মিনিটে ছয়বার চালাত; এই আকারে তা উল্লেখযোগ্য নয়, আর এর বিনিময়ে instance-এর মধ্যে সর্বোচ্চ 1.5 সেকেন্ডের হালনাগাদ অবস্থা মেলে।",
      ],
    },
    {
      "heading": "Serverless হোস্টিং কী বদলায়?",
      "body": [
        "Vercel-এ একটি খোলা stream একটি অলস function connection ধরে রাখে। Server প্রতিটি stream 240 সেকেন্ডে শেষ করে, route-এর 300 সেকেন্ডের সর্বোচ্চ সীমার ভেতরে, আর browser আবার connect করে। এতে প্রতিটি connection কখনো কাটা পড়বে না এমন ভরসায় না থেকে প্ল্যাটফর্মের সীমার ভেতরে থাকে।",
      ],
    },
    {
      "heading": "Production-এ কী যাচাই হয়নি?",
      "body": [
        "Deployment-এর পর production stream route unauthenticated রিকোয়েস্টে 401 দিয়েছে, যা দেখায় route-টি চালু ও সুরক্ষিত। Production-এ সত্যিকারের save-এর পর ড্যাশবোর্ড আপডেট হচ্ছে কি না দেখতে production ডেটায় সাইন-ইন করা একজন মানুষ দরকার, আর সেই পরীক্ষাটি ধরে নেওয়া হয়নি, বাকি আছে বলে রেকর্ড করা হয়েছে।",
        "এর পেছনের সিস্টেমের বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
