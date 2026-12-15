// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একই plan থেকে preview ও commit: হুবহু উল্টানো যায় এমন stock transfer",
  "description": "RPOMS-এ একটি pure function একটি stock transfer-এর plan করে: preview সেটি দেখায়, commit আবার চালায়, আর void সংরক্ষিত executed plan হুবহু উল্টে দেয়।",
  "tags": [
    "ইনভেন্টরি",
    "Pure Function",
    "Transaction",
    "TypeScript",
    "ব্যবসায়িক নিয়ম",
  ],
  "seoTitle": "preview ও commit-এর জন্য একই plan, আর হুবহু উল্টানো",
  "sections": [
    {
      "heading": "সমস্যা: যে preview মিথ্যা বলে, আর যে undo অনুমান করে",
      "body": [
        "RPOMS, একটি রাউটার-রিফার্বিশমেন্ট লাইনের জন্য আমার তৈরি অপারেশনস সিস্টেম, এতে Ecommerce টিম stock চায় আর একজন admin তাদের কাছে তা transfer করেন। নিশ্চিত করার আগে admin একটি preview দেখেন: কতগুলো রাউটার, charger আর ছোট বক্স বেরোবে, আর কোন stock-এর অঙ্কগুলো বদলাবে। পরে একটি transfer void করা হতে পারে, আর তখন stock ফিরে আসতে হয়।",
        "দুটি ধাপেরই একটি চিরাচরিত ব্যর্থতা আছে। preview আর commit যদি ভিন্ন কোড দিয়ে হিসাব হয়, তবে আগে বা পরে স্ক্রিন একটা প্রতিশ্রুতি দেয় আর database আরেকটা করে। উল্টানোটা যদি আসলে যা ঘটেছিল তা থেকে নয়, আজকের নিয়ম থেকে হিসাব হয়, তবে transfer আর void-এর মাঝে নিয়ম বদলালে ভুল পরিমাণ ফেরত আসে। এই লেখায় সেই কাঠামো বর্ণনা করেছি যা দুটি সমস্যাই দূর করে, তাঁদের জন্য যাঁরা এমন একটি operation বানাচ্ছেন যা একটি পরিবর্তনের preview দেখায় এবং পরে তা undo করে।",
      ],
    },
    {
      "heading": "একটি pure function plan তৈরি করে",
      "body": [
        "`planDeduction(request, source, stock)` নেয় request, admin-এর বেছে নেওয়া stock-এর উৎস আর stock-এর একটি snapshot, এবং একটি `DeductionPlan` ফেরত দেয়। plan-এ থাকে raw inventory-তে চিহ্নসহ পরিবর্তন, প্রতিটি মডেলের write, প্রতিটি packed-stock অঙ্কের পরিবর্তন, transfer সম্ভব কি না, আর সম্ভব না হলে কারণগুলো ভাষায়। function-টি কিছুই পড়ে না, কিছুই লেখে না।",
        {
          "steps": [
            "stock-এর snapshot",
            "planDeduction()",
            "preview plan-টি দেখায়",
            "admin নিশ্চিত করেন",
            "transaction নিজের snapshot নেয়",
            "আবার planDeduction()",
            "plan কার্যকর করা",
            "executed plan event row-তে সংরক্ষণ",
          ],
          "caption": "একই function দুবার চলে। ব্রাউজারের কপির ওপর কখনো ভরসা করা হয় না।",
        },
        "preview plan-টি দেখায়। commit ব্রাউজারকে দেখানো plan গ্রহণ করে না। transaction-এর ভেতরে এটি নিজের snapshot নেয় এবং একই function আবার call করে, তাই preview একটি প্রদর্শন মাত্র, কখনো reservation নয়। মাঝখানে stock বদলে গেলে commit তা দেখে এবং plan-এর নিজস্ব সমস্যার বার্তা দিয়ে প্রত্যাখ্যান করে। দুটি call একই pure function ব্যবহার করে বলে তারা ভিন্ন হিসাব ব্যবহার করতে পারে না।",
        "client কখনো accessory-র পরিমাণও পাঠায় না। একটি request একটি ধরন (রাউটার, বা দশটির বক্স) আর একটি পরিমাণ জানায়। server সেখান থেকে রাউটারের সংখ্যা এবং প্রতি রাউটারে একটি charger ও একটি ছোট বক্স বের করে।",
      ],
    },
    {
      "heading": "ব্যবসায়িক নিয়মটিই কোডের আকার",
      "body": [
        "stock তিনটি জায়গা থেকে আসতে পারে, আর তাদের মধ্যকার পার্থক্যই পুরো দ্বিগুণ-গণনার নিয়ম:",
        {
          "head": [
            "উৎস",
            "এটি কী",
            "plan কী সরায়",
          ],
          "rows": [
            [
              "Partner Inventory",
              "কোনো বক্সে না থাকা আনপ্যাকড রাউটার",
              "raw stock থেকে charger আর ছোট বক্স। রাউটার নয়: গৃহীত হওয়ার সময়েই সেগুলো খরচ হয়ে গেছে।",
            ],
            [
              "Partner Storeroom",
              "মালয়েশিয়ার No. 1 ই-বর্জ্য রিসাইক্লিং কোম্পানিতে থাকা packed stock",
              "কেবল packed-stock-এর অঙ্ক। raw delta সবই শূন্য।",
            ],
            [
              "Company Storeroom",
              "মালয়েশিয়ার একটি প্রতিষ্ঠিত প্রযুক্তি কোম্পানিতে থাকা packed stock",
              "ওপরের মতোই, মালয়েশিয়ার একটি প্রতিষ্ঠিত প্রযুক্তি কোম্পানির জন্য।",
            ],
          ],
        },
        "দৈনিক রিপোর্ট যখন রাউটারগুলোকে গৃহীত হিসেবে রেকর্ড করে, তখন সেগুলো raw stock থেকে বেরিয়ে যায়। রাউটার প্যাক হলে charger আর ছোট বক্স বেরিয়ে যায়। তাই Partner Inventory থেকে transfer করা একটি আনপ্যাকড রাউটার প্রথমবারের মতো তার accessory সঙ্গে নেয়, অথচ packed stock প্যাক হওয়ার সময়েই সবকিছুর দাম মিটিয়ে ফেলেছে। আবার raw stock থেকে এর কিছু কাটলে একই ভৌত ইউনিট দুবার গোনা হতো।",
        "কোড এটি প্রকাশ করে তিনটি শাখা দিয়ে, আর storeroom-এর শাখাগুলোতে স্রেফ কোনো raw delta নেই: `raw` সবই শূন্য আর `variantWrites` খালি। executor-এর বাদ দেওয়ার কিছু নেই, উল্টো করে ফেলার মতো কোনো শর্তও নেই, কারণ অনুপস্থিতিটা plan-এর ভেতরেই।",
        {
          "caption": "src/lib/ecommerce.ts-এর planDeduction() থেকে সরলীকৃত।",
        },
        "প্রতিটি উৎসের পাশে স্ক্রিনে একটি ছোট ব্যাখ্যাও দেখানো হয়, কারণ ভুল উৎস বেছে নেওয়াই সেই একমাত্র ভুল যা কোড ধরতে পারে না। planner যা পারে তা যাচাই করে: Partner Inventory-র জন্য যথেষ্ট charger ও ছোট বক্স, আর storeroom-এর জন্য মোট সংখ্যার পাশাপাশি সেই মডেলেরও যথেষ্ট রাউটার। একাধিক variant প্রযোজ্য হতে পারলে এটি একটি charger-কে কোনো নির্দিষ্ট variant-এর সঙ্গে যুক্ত করে না, কারণ RPOMS-এ কিছুই charger-এর rating-কে রাউটার মডেলের সঙ্গে map করে না। বরং এটি item-এর মোট কমায় আর breakdown-এ হাত দেয় না, ঠিক যে নিয়ম দৈনিক রিপোর্ট ব্যবহার করে, যা আছে [যে stock কখনো সংরক্ষণ করেন না](/blog/derived-inventory-from-a-ledger-not-a-stored-balance) লেখায়।",
      ],
    },
    {
      "heading": "যা কার্যকর হয়েছে তা সংরক্ষণ করুন, তারপর উল্টে দিন",
      "body": [
        "transfer commit হলে executed plan-টি TRANSFERRED event row-তে সংরক্ষিত হয়। একটি void তার উল্টানো তৈরি করে সেই সংরক্ষিত কপি থেকে, কখনো বর্তমান নিয়ম থেকে নতুন করে হিসাব করে নয়:",
        {},
        "এ কারণেই উল্টানো হুবহু সেটুকুই ফেরত দেয় যা transfer নিয়েছিল, এর বেশি কিছু নয়। একটি storeroom transfer কোনো raw চলাচল লেখেনি, তাই এর উল্টানোও কিছু লেখে না। একটি Partner Inventory transfer charger আর ছোট বক্স নিয়েছিল, তাই ঠিক সেগুলোই ফিরে আসে, request নম্বর আর reversal শব্দ দিয়ে লেবেল করা ledger row হিসেবে। transfer কী কাটবে তার নিয়ম আগামী মাসে বদলালেও পুরোনো transfer-এর void সেই transfer-গুলো আসলে যা করেছিল তা-ই undo করে।",
      ],
    },
    {
      "heading": "concurrency-তে যা একে সৎ রাখে",
      "body": [
        "একই storeroom থেকে transfer করা দুজন admin প্রত্যেকে একই প্রাপ্যতা পড়ে দুজনেই commit করে ফেলতে পারতেন। তাই প্রতিটি transfer প্রথমে `SELECT … FOR UPDATE` দিয়ে একটি শেয়ার করা row, `lock:transfer`, lock করে, ফলে transfer-গুলো একটি একটি করে চলে। RPOMS একটি transaction pooler-এর পেছনে চলে, যেখানে session-স্তরের advisory lock পাওয়া যায় না, এ কারণেই lock-টি একটি সাধারণ row। কেবল transfer হওয়া request-টি lock করলে কাজ হতো না, কারণ দুটি ভিন্ন request একই stock থেকে নেয়। সপ্তাহে হাতে গোনা কয়েকবার transfer হয়, তাই এগুলো ক্রমানুসারে চালানোর খরচ চোখে পড়ার মতো নয়। একই row-lock কৌশল request নম্বরও দেয়, যা বর্ণনা করেছি [যে মাসিক Request নম্বর কখনো বাদ পড়ে না](/blog/gapless-monthly-request-numbers-in-postgres) লেখায়।",
      ],
    },
    {
      "heading": "প্যাটার্নটি",
      "body": [
        {
          "items": [
            "একটি pure function দিয়ে পরিবর্তনটিকে ডেটা হিসেবে হিসাব করুন, আর তা থেকে preview দেখান।",
            "commit-এর ভেতরে transaction-এর নিজস্ব snapshot-এর বিরুদ্ধে সেই function আবার চালান। preview কোনো reservation নয়।",
            "plan-এর কাঠামোকেই নিয়মটি ধারণ করতে দিন। যে ক্ষেত্রে কোনো অঙ্ক নড়া উচিত নয়, সেখানে তার কোনো delta-ই থাকা উচিত নয়, executor-কে বাদ দিতে বলা কোনো flag নয়।",
            "executed plan সংরক্ষণ করুন, আর সেই সংরক্ষিত plan উল্টে reversal তৈরি করুন, কখনো বর্তমান নিয়ম থেকে নয়।",
            "ব্যবহারকারী আসলে যা সিদ্ধান্ত নেন, তা থেকে server-এ পরিমাণ বের করুন।",
          ],
        },
        "এটি [RPOMS](/work/rpoms)-এর Ecommerce module-এর অংশ, যা Ecommerce টিম সেপ্টেম্বর 2026 থেকে আসল request-এর জন্য ব্যবহার করছে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
