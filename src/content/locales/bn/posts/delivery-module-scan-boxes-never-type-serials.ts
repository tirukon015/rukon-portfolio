// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Delivery module ডিজাইন: box scan করুন, serial টাইপ নয়, যা গেছে তা স্থির করুন",
  "description": "RPOMS-এর delivery module কীভাবে কাজ করে: টাইপ করা serial-এর বদলে scan করা box, পরিমাণের সঙ্গে মিলতে হবে এমন load, এবং আসলে যা গেছে তার snapshot।",
  "tags": [
    "গুদাম",
    "ডেলিভারি",
    "ডেটার অখণ্ডতা",
    "Transactions",
    "অপারেশনস",
  ],
  "seoTitle": "Box scan ও snapshot দিয়ে একটি delivery module ডিজাইন",
  "sections": [
    {
      "heading": "সমস্যা: ঠিক কী ভবন ছেড়ে গেল?",
      "body": [
        "delivery হলো সেই জায়গা, যেখানে একটি operations system গ্রাহকের সঙ্গে মেলে। একবার ট্রাক চলে গেলে \"ওই delivery-তে কোন router-গুলো গেল?\" প্রশ্নের উত্তর একটাই হতে হবে, এবং গ্রাহক যে কাগজে সই করেছেন তার সঙ্গে মিলতে হবে। spreadsheet-এ সেই উত্তর হাতে টাইপ করা হয়, চোখে গোনা হয়, এবং পরে কোনো চিহ্ন ছাড়াই বদলানো হয়।",
        "RPOMS একটি router-refurbishment লাইনের জন্য আমার তৈরি operations system। এই লেখায় বর্ণনা করছি এর delivery module কীভাবে ডিজাইন করা হয়েছে, যাতে একটি delivery-র record উদ্দেশ্যের ভিত্তিতে নয়, গুনে তৈরি হয়, এবং পরে নিঃশব্দে বদলাতে না পারে। এটি তাঁদের জন্য, যাঁরা serial number-যুক্ত পণ্যের dispatch বা delivery যাচাই ডিজাইন করছেন।",
      ],
    },
    {
      "heading": "Box scan করুন; serial আসে registry থেকে",
      "body": [
        "delivery-র আগে router-গুলো নম্বরযুক্ত box-এ ভরা হয়, এবং packing scan থেকে প্রতিটি box-এর ভেতরের জিনিস আগেই serial registry-তে থাকে। তাই একটি delivery তৈরি হয় box নম্বর scan করে, কখনো router serial নয়। প্রতিটি box-এর ভেতরের serial আসে registry থেকে, কখনো টাইপ করা হয় না।",
        {
          "steps": [
            "গ্রাহকের location বেছে নেওয়া",
            "CUSTOMER ও SHIP TO ভরে যায়",
            "DO নম্বর প্রস্তাবিত হয়",
            "পরিমাণ বেছে নেওয়া",
            "Box scan করা",
            "Load মিলেছে? Save",
            "একটি transaction সব লেখে",
          ],
          "caption": "একটি delivery তৈরি, যেভাবে বাস্তবায়িত।",
        },
        "registry-তে নেই এমন box প্রত্যাখ্যাত হয়, এবং একই box দুবার scan করা যায় না। scan করার সময় operator casing-এর রংও বেছে নেন, কারণ গ্রাহকের tracker model-টি তার রংসহ print করে। সেটি delivery-র অংশ, registry-র নয়।",
        "গ্রাহকের location বেছে নিলে stored data থেকে CUSTOMER ও SHIP TO block ভরে যায় এবং কোনো box scan করার আগেই দেখানো হয়, তাই ঠিকানা যাচাই হয় কাগজপত্র তৈরির আগে, পরে নয়। গ্রাহকদের data হিসেবে রাখা হয়, তাই নতুন গ্রাহকের জন্য কোনো release লাগে না। গ্রাহকের তথ্য সংশোধন সীমিত; অন্য সবার জন্য block-টি read-only, এবং কার অনুমতি লাগবে তা জানায়।",
      ],
    },
    {
      "heading": "Load-কে তার নির্ধারিত পরিমাণের সঙ্গে মিলতে হবে",
      "body": [
        "প্রতিটি delivery একটি পরিমাণের জন্য তৈরি হয়: standard আকারগুলোর একটি (250, 500, 750, 1,000 বা 1,250) অথবা একটি সীমিত custom সংখ্যা। box scan হওয়ার সঙ্গে সঙ্গে screen সেটির বিপরীতে গোনে, যেমন \"250-এর মধ্যে 20, 230 কম\", এবং count পরিমাণের সমান না হওয়া পর্যন্ত Save নিষ্ক্রিয় থাকে।",
        "বাটন লুকানো নিয়মটি কার্যকর করে না। server একই যাচাই প্রয়োগ করে, এবং কম বা বেশি load কেবল একজন Super Admin save করতে পারেন। অন্য role-এর জন্য override নিষ্ক্রিয় অবস্থায় দেখানো হয় না; একেবারেই render হয় না। পরিমাণটি delivery-র সঙ্গে সংরক্ষিত থাকে, তাই Delivery Order ও তার tracker সেই সংখ্যাই বহন করে যার বিপরীতে load যাচাই হয়েছিল, এবং কাগজের সংখ্যাটি আসলে গোনা।",
        {
          "label": "কেন দুটোই",
          "text": "নিষ্ক্রিয় বাটন সৎ ভুল থামায়। server-side যাচাই বাকি সব থামায়, যার মধ্যে আছে একটি পুরোনো browser tab, একটি script, এবং ভবিষ্যতের এমন একটি screen যা নিয়মটি ভুলে যায়।",
        },
      ],
    },
    {
      "heading": "একবার save, একটি transaction-এ",
      "body": [
        "save করলে delivery, তার box-গুলো এবং প্রতিটি router-এর delivered অবস্থা একটি transaction-এ লেখা হয়। হয় পুরো delivery থাকে, নয়তো কিছুই থাকে না। আংশিক save হওয়া delivery, যেখানে box রেকর্ড হয়েছে কিন্তু router চিহ্নিত হয়নি, registry-কে দাবি করতে দিত যে router-গুলো এখনো তাকে আছে।",
        "delivered অবস্থাটি নিজেই পরে যোগ হয়েছিল। registry মূলত একটি router-এর তিনটি অবস্থা জানত: absent, accepted ও boxed। box-এ ভরা router যে চলে গেছে, তা কিছুই রেকর্ড করত না। এখন একটি `delivered_at` column তা রেকর্ড করে, এই transaction-এর মাধ্যমে লেখা, এবং বিদ্যমান row-গুলো নতুন করে ব্যাখ্যা না করে অজানা হিসেবে রাখা হয়েছিল।",
      ],
    },
    {
      "heading": "Serial-এর snapshot নিন, reference নয়",
      "body": [
        "প্রতিটি delivered box delivery-র মুহূর্তে তাতে থাকা serial-গুলোর একটি কপি রাখে, registry-র reference নয়। এই সিদ্ধান্তই ডিজাইনের মূল। পরে registry-তে কোনো router সম্পাদিত, নতুন করে pack বা সরানো হলেও, আসলে কী ভবন ছেড়ে গেছে তার record বদলায় না। reference থাকলে আজকের registry গত মাসের delivery নতুন করে লিখে ফেলতে পারত।",
        "একই কারণে save করা delivery কখনো আংশিক সম্পাদনা করা হয় না। একটি delivery হয় save করা অবস্থাতেই থাকে, নয়তো পুরোপুরি সরানো হয়। সরানো কেবল Super Admin পারেন, কারণ এটি ভুল করে দেওয়া কিছু সংশোধন করে, নিয়মিত গোছানো নয়। এটি যা কিছু ছুঁয়েছিল সব একটি transaction-এ ফিরিয়ে নেওয়া হয়: যে router-কে এটি delivered চিহ্নিত করেছিল তা চিহ্নমুক্ত হয়, যদি না অন্য কোনো delivery এখনো সেটি ধরে রাখে, এবং যে Delivery Order এটি তালিকাভুক্ত করেছিল তা আর তালিকাভুক্ত করে না। এটি লেখার আগে, মোছা delivery তার router-গুলোকে চিরকালের জন্য delivered চিহ্নিত রেখে যেত এবং কাগজপত্রে তার id ঝুলে থাকত। একটি delivery অন্য গ্রাহকের কাছে সরানোও একইভাবে সীমিত, কারণ location হলো পণ্য বাস্তবে যেখানে গেছে।",
      ],
    },
    {
      "heading": "কাগজপত্র record থেকেই আসে",
      "body": [
        "Delivery Order মাস অনুযায়ী নম্বর পায়, `DO{YY}/ORG{MM}{NNN}`, এবং পরের নম্বর সেই মাসে ইতিমধ্যে ব্যবহৃত সর্বোচ্চটি থেকে প্রস্তাব করা হয়, তাই হাতে দেওয়া নম্বর কখনো আবার ব্যবহৃত হয় না। একটি Delivery Order একজন গ্রাহকের এক বা একাধিক delivery কভার করতে পারে, যেখানে লাইনগুলো model ও রং অনুযায়ী সাজানো। delivered চিহ্নিত হলে এটি চূড়ান্ত, আর সম্পাদনা করা যায় না।",
        "note-টি তৈরি হয় অফিসের নিজস্ব Word template থেকে, আর tracker তৈরি হয় গ্রাহকের column বিন্যাসে একটি Excel file হিসেবে। দুটোরই বর্ণনা আছে [Node.js-এ একটি Word template পূরণ](/blog/fill-a-word-template-in-nodejs-with-jszip) লেখায়। Delivery history প্রতিটি delivery তার box ও serial সহ তালিকাভুক্ত করে, এবং প্রতিটি row থেকে document ও tracker এক ক্লিক দূরে।",
      ],
    },
    {
      "heading": "যে ডিজাইন নিয়মগুলো রাখার মতো",
      "body": [
        {
          "items": [
            "ইতিমধ্যে রেকর্ড করা সবচেয়ে বড় একক (box) scan করুন, এবং বিস্তারিত record থেকে টেনে আনুন।",
            "প্রত্যাশিত পরিমাণকে delivery-র অংশ করুন, এবং count না মেলা পর্যন্ত save আটকে দিন, screen-এর পাশাপাশি server-এও।",
            "delivery এবং প্রতিটি এককের অবস্থার পরিবর্তন একটি transaction-এ লিখুন।",
            "যা delivered হয়েছে তার snapshot নিন। ইতিহাস এমন live record-এর ওপর নির্ভর করা উচিত নয়, যা বদলাতে পারে।",
            "আংশিক সম্পাদনা নয়, সরানোর সুযোগ দিন, এবং সরানো যেন record-এর ছোঁয়া সবকিছু ফিরিয়ে নেয়।",
          ],
        },
        "এই screen-গুলোর scanning দিকটি আছে [একটি barcode scanner ঘিরে web screen তৈরি](/blog/barcode-scanner-web-app-scan-paste-and-beep) লেখায়। delivery module [RPOMS](/work/rpoms)-এর অংশ। এটি সম্পূর্ণ, এবং project পেজের screenshot-গুলো synthetic data-তে এটি চালিয়ে নেওয়া, তবে প্রোগ্রাম sign-off-এর কাজ শেষ না করা পর্যন্ত production-এ এটি write lock-এর পেছনে আটকে রাখা হয়েছে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
