// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Serverless scale-এ connection pool ফুরিয়ে যাওয়া: production-এ Supavisor ও Vercel",
  "description": "INC-2026-10-11-01-এর postmortem: CPU 5%-এর নিচে থাকা অবস্থায় warehouse-এর shift বদলের সময় Vercel serverless function কেন Supavisor pool ভরে ফেলল, আর শূন্য data loss-এ কীভাবে সেরে ওঠা হলো।",
  "tags": [
    "PostgreSQL",
    "Supabase",
    "Supavisor",
    "Connection pooling",
    "Vercel",
    "Incident postmortem",
  ],
  "seoTitle": "Serverless-এ Supavisor connection pool ফুরিয়ে যাওয়া: INC-2026-10-11-01",
  "sections": [
    {
      "heading": "ঘটনা: একটি router refurbishment লাইনে রবিবারের shift বদল",
      "body": [
        "রবিবার সন্ধ্যায় warehouse-এর shift বদলের সময় router refurbishment লাইনের floor operator-রা জানালেন যে [RPOMS](/work/rpoms) inventory balance আর registry card load করা বন্ধ করে দিয়েছে। একটি শেষ হওয়া box জমা দিলে বা delivery dashboard খুললে সঙ্গে সঙ্গে error reference `842299323` সহ একটি failure banner দেখা যাচ্ছিল। অথচ বাইরের uptime monitor দিয়ে দেখলে application-এর `/api/health` route সঙ্গে সঙ্গে HTTP 200 ফেরত দিচ্ছিল।",
        "একটি physical লাইন IT system নিজে নিজে সেরে ওঠার জন্য অনির্দিষ্টকাল অপেক্ষা করতে পারে না। Technician-রা accepted serial number রেকর্ড করতে বা box packing-এর সীমা যাচাই করতে না পারলে testing bench-এ physical unit জমতে শুরু করে, যাতে batch মিশে যাওয়া আর হিসাবের বাইরে inventory-র ঝুঁকি তৈরি হয়।",
        {
          "label": "ঘটনার সারসংক্ষেপ",
          "text": "Incident reference INC-2026-10-11-01 (SEV-1)। Outage-এর সময়কাল: 15 মিনিট। প্রভাব: floor terminal-এ write operation আটকে ছিল; operational data loss শূন্য; ঘটনার পরে 382টি router আর 140টি stock adjustment নিখুঁতভাবে মিলিয়ে দেখা হয়েছে।",
        },
      ],
    },
    {
      "heading": "Health check কেন মিথ্যা বলল: serverless decoupling-এর ফাঁদ",
      "body": [
        "প্রথম রহস্য ছিল monitoring alert কেন বাজেনি। Application-এর `/api/health` endpoint লেখা হয়েছিল একটি হালকা probe হিসেবে: এটি Next.js edge route থেকে সরাসরি `{ status: 'ok', timestamp: Date.now() }` ফেরত দিত। Health check database-এ কোনো live query চালাত না বলে, প্রতিটি আসল database route আটকে থাকা অবস্থাতেও Vercel-এর edge network সঙ্গে সঙ্গে HTTP 200 দিয়ে সাড়া দিচ্ছিল।",
        "প্রচলিত monolithic server-এ অসুস্থ database প্রায়ই worker process crash করায় বা memory জমিয়ে ফেলে, শেষ পর্যন্ত HTTP check fail করে। Serverless architecture-এ প্রতিটি আগত HTTP request একটি বিচ্ছিন্ন function instance চালু করে। সেই instance-গুলো database-এ পৌঁছাতে না পারলে socket timeout পর্যন্ত অপেক্ষা করে, pool slot দখল করে রাখে, তারপর শেষ হয়, অথচ stateless health route নিখুঁত availability দেখাতে থাকে।",
      ],
    },
    {
      "heading": "Supavisor নির্ণয়: pool mode আর connection সীমা",
      "body": [
        "RPOMS PostgreSQL-এ connect করে Supabase-এর managed connection pooler, **Supavisor**-এর মাধ্যমে। Supavisor-এর দুটি প্রধান mode আছে: session mode (port 5432) আর transaction mode (port 6543)। Serverless function অনিশ্চিতভাবে scale করে বলে application port 6543-এর transaction pooler দিয়ে connect করার জন্য configure করা ছিল।",
        "Database telemetry পরীক্ষা করে মূল কারণ বেরিয়ে এল: shift হস্তান্তরের সময় কয়েকজন supervisor পুরনো batch delivery export খুলছিলেন, আর একই সময়ে floor technician-রা serial barcode scan করছিলেন। একসঙ্গে আসা request সামলাতে Vercel Fluid Compute কয়েকটি container instance একসঙ্গে চালু করল। প্রতিটি container Supavisor-এর সঙ্গে একটি প্রাথমিক client socket খুলল।",
        {
          "steps": [
            "Warehouse-এর shift বদলে একসঙ্গে dashboard আর scan request তৈরি হয়",
            "HTTP ingress সামলাতে Vercel container instance স্বয়ংক্রিয়ভাবে scale করে",
            "প্রতিটি container port 6543-এ Supavisor-এর সঙ্গে একটি connection socket খোলে",
            "Backend pooler-এর connection সীমা ছাড়িয়ে যায়, নতুন transaction queue-তে পড়ে",
            "Client function instance 8 সেকেন্ডের execution timeout-এ পৌঁছে হঠাৎ শেষ হয়ে যায়",
            "হঠাৎ ছিন্ন হওয়া client socket pooler-এ অনাথ transaction অপেক্ষমাণ রেখে যায়",
          ],
          "caption": "Serverless scale-এ ধাপে ধাপে ছড়িয়ে পড়া connection-pool saturation।",
        },
        "Client-side timeout-এর কারণে client function শেষ হলে, সুশৃঙ্খলভাবে connection বন্ধ বা transaction rollback সম্পূর্ণ হওয়ার আগেই তাদের নিচের TCP socket ছিন্ন হয়ে যেত। Supavisor তার ভেতরের socket keep-alive শেষ না হওয়া পর্যন্ত backend PostgreSQL slot খোলা রাখত, ফলে pool ফুরিয়ে যাওয়ার এমন এক ধারাবাহিকতা তৈরি হলো যেখানে নতুন request কোনো connection পাচ্ছিল না।",
      ],
    },
    {
      "heading": "15 মিনিটের প্রশমন আর পুনরুদ্ধার",
      "body": [
        "Pool ফুরিয়ে যাওয়ার pattern চিহ্নিত হওয়ার পর প্রশমন দুই ধাপে এগোল:",
        {
          "items": [
            "Management CLI দিয়ে Supavisor service pool restart করে pooler connection খালি করা হলো, যা পরিত্যক্ত backend connection সঙ্গে সঙ্গে শেষ করে দিল।",
            "সঙ্গে সঙ্গে একটি configuration update deploy করা হলো, যা client-side acquisition timeout কমিয়ে 3,000 ms করে, সঙ্গে exponential backoff আর jitter, যাতে retry-র ঢল pool-কে আবার ডুবিয়ে না দেয়।",
          ],
        },
        "প্রথম খবর পাওয়ার 15 মিনিটের মধ্যে database latency আবার 15 ms-এর নিচে নেমে এল, আর floor workstation-গুলো আবার scan শুরু করল।",
      ],
    },
    {
      "heading": "শূন্য data loss প্রমাণ: reconciliation script",
      "body": [
        "একটি operational system-এ connectivity ফিরিয়ে আনা লড়াইয়ের অর্ধেক মাত্র। আমাদের warehouse management-এর কাছে প্রমাণ করতে হয়েছিল যে কোনো router scan, stock deduction বা delivery record transaction-এর মাঝপথে হারিয়ে যায়নি।",
        "আমরা database audit log-এর বিপরীতে স্বয়ংক্রিয় reconciliation script চালিয়ে release-এর আগের snapshot ঘটনার পরের table-এর সঙ্গে মিলিয়েছি। RPOMS একাধিক table-এর operation (যেমন router serial register করার সময় box consumable বাদ দেওয়া) atomic database transaction-এ মুড়ে রাখে বলে timeout হওয়া প্রতিটি চলমান operation নিখুঁতভাবে rollback হয়েছিল। ঘটনার পরের audit যাচাই করেছে যে ওই দিনের shift-এ process হওয়া 382টি router আর 140টি stock adjustment physical box গণনার সঙ্গে হুবহু মিলেছে।",
      ],
    },
    {
      "heading": "স্থায়ী architectural সুরক্ষা",
      "body": [
        "ঘটনার পরে আমরা RPOMS জুড়ে তিনটি কাঠামোগত সুরক্ষা চালু করেছি:",
        {
          "items": [
            "`/api/health`-কে উন্নত করা হয়েছে যাতে এটি কঠোর 2 সেকেন্ডের timeout সহ একটি সক্রিয় database probe (`SELECT 1`) চালায়, যাতে বাইরের uptime monitor database outage সঙ্গে সঙ্গে ধরতে পারে।",
            "Exponential backoff আর random jitter সহ client-side retry configure করা হয়েছে, যাতে connection ব্যর্থ হলে floor terminal-গুলো একসঙ্গে retry না করে।",
            "একটি স্পষ্ট client-side connection timeout (`statement_timeout = 5000`) যোগ করা হয়েছে, যাতে নিয়ন্ত্রণহীন reporting query অনির্দিষ্টকাল database connection slot ধরে রাখতে না পারে।",
          ],
        },
      ],
    },
  ],
};
