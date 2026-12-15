// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "INDIRECT ও named range দিয়ে নির্ভরশীল drop-down, এবং এর রক্ষণাবেক্ষণের খরচ",
  "description": "INDIRECT ও প্রতি brand-এ একটি named range দিয়ে তৈরি Brand → Model drop-down প্রথম দিন ভালো চলে। দুটি আলাদা হালনাগাদ পদ্ধতি, অনাথ #REF! নাম আর স্থির range হলো পরের খরচ।",
  "tags": [
    "Excel",
    "Data Validation",
    "INDIRECT",
    "Named Ranges",
    "রেফারেন্স ডেটা",
    "রক্ষণাবেক্ষণ",
  ],
  "seoTitle": "INDIRECT দিয়ে Excel-এর নির্ভরশীল drop-down: রক্ষণাবেক্ষণের খরচ",
  "sections": [
    {
      "heading": "সমস্যা: model তালিকা brand-এর ওপর নির্ভর করা উচিত",
      "body": [
        "কর্মীরা একটি laptop গ্রহণ করলে আগে তার brand, তারপর model বেছে নেন। সব brand-এর model একসঙ্গে থাকা একটি তালিকা লম্বা হয়, এবং কেউ Dell-এর জন্য Lenovo-র model বেছে ফেলতে পারেন। সেই ভুল জোড়া তারপর label-এ print হওয়া barcode SKU-তে চলে যায়। Excel-এর প্রচলিত সমাধান হলো নির্ভরশীল drop-down: দ্বিতীয় তালিকা প্রথমটির সঙ্গে বদলায়।",
        "অভ্যন্তরীণ Stock Tracker, প্রযুক্তি কোম্পানিটির laptop stock-এর জন্য যে Excel workbook-এ আমি কাজ করেছি ও রক্ষণাবেক্ষণ করেছি (project পেজ: [/work/itms](/work/itms)), এই pattern-এর ক্লাসিক INDIRECT ও named range সংস্করণ ব্যবহার করত। এই লেখা দেখায় এটি কীভাবে কাজ করে, তারপর বেশির ভাগ সময় দেয় এটি চালু রাখার খরচে, কারণ এই অংশ খুব কমই tutorial-এ জায়গা পায়।",
      ],
    },
    {
      "heading": "INDIRECT ও named range কীভাবে একটি তালিকাকে অন্য cell-এর ওপর নির্ভরশীল করে",
      "body": [
        "সব রেফারেন্স তালিকা থাকে একটি sheet-এ, Ref, যার উপরের row-এ লেখা \"DO NOT TOUCH\"। এতে brand, CPU, generation, RAM, SSD, source ও status-এর column আছে, সঙ্গে প্রতি brand-এর জন্য model-এর একটি করে column। প্রতিটি model column-এর একটি workbook-স্তরের নাম আছে, যা হুবহু বড় হাতের অক্ষরে brand-এর নাম: DELL নামটি Dell model-গুলোর cell নির্দেশ করে, HP নামটি HP model-গুলো, এভাবে।",
        "brand column-এর validation একটি সাধারণ list, যা Ref-এর brand column নির্দেশ করে। model column-এর validation একটি formula:",
        {
          "caption": "D হলো Brand column। যে row-এ Brand \"Dell\", সেখানে source হয়ে যায় DELL নামের range।",
        },
        "INDIRECT text-কে reference-এ পরিণত করে। brand cell-এ text থাকে, UPPER সেটিকে নামের বানানে আনে, এবং INDIRECT সেই text-কে একটি নাম হিসেবে resolve করে। column D-এর reference row-আপেক্ষিক বলে, পুরো column-এ প্রয়োগ করা একটি rule প্রতিটি row-কে তার নিজস্ব নির্ভরশীল তালিকা দেয়।",
        "ছোট, স্থিতিশীল catalogue-এর জন্য এটি ভালো pattern। এতে কোনো helper column বা macro লাগে না, এবং একজন অ-প্রযুক্তিগত ব্যবহারকারী ঠিক যেমন আশা করেন তেমন আচরণই দেখেন।",
      ],
    },
    {
      "heading": "একটি item যোগ করার দুটি আলাদা উপায়",
      "body": [
        "খরচটা দেখা দেয় catalogue প্রথমবার বদলালে। tracker-এর নিজস্ব \"How to add drop down\" sheet, যা 2025 সালের September-এ user guide-এর সঙ্গে যোগ হয়েছিল, দুটি আলাদা পদ্ধতি শেখাতে বাধ্য, কারণ দুই ধরনের তালিকা আলাদাভাবে সংযুক্ত।",
        {
          "head": [
            "যোগ করছেন…",
            "guide যে ধাপগুলো দেয়",
          ],
          "rows": [
            [
              "একটি brand, CPU, generation, RAM, SSD বা source",
              "Ref unhide করুন, মানটি তার তালিকায় যোগ করুন, Receiving sheet-এ সেই column-এর যেকোনো cell বেছে নিন, Data Validation খুলুন, বড় source range আবার বেছে নিন, \"Apply these changes to all other cells with the same settings\" টিক দিন।",
            ],
            [
              "বিদ্যমান brand-এর জন্য একটি model",
              "Ref-এ সেই brand-এর column-এর নিচে যোগ করুন, Formulas → Name Manager খুলুন, brand-এর নামটি edit করে নতুন cell অন্তর্ভুক্ত করতে \"Refers to\" বাড়ান।",
            ],
            [
              "নতুন brand-এর জন্য একটি model",
              "Ref-এ একটি নতুন column যোগ করুন, তারপর Name Manager-এ brand-এর হুবহু বানানে একটি নতুন নাম তৈরি করে শুধু model cell-গুলো নির্দেশ করুন, heading নয়।",
            ],
          ],
          "caption": "tracker-এর workbook-এর ভেতরের guide থেকে নিজের ভাষায়।",
        },
        "প্রতিটি পদ্ধতি আলাদাভাবে যুক্তিসঙ্গত। একসঙ্গে এগুলো একজন operations ব্যবহারকারীর কাছে চায় যে তিনি জানবেন brand তালিকা ও model তালিকা Excel-এর আলাদা অংশে থাকে, ইচ্ছা করে লুকানো একটি sheet খুঁজে পাবেন, এবং Name Manager ব্যবহার করবেন, যে dialog বেশির ভাগ spreadsheet ব্যবহারকারী কখনো খোলেন না। guide শেষ হয় workbook-এর সবচেয়ে সৎ লাইন দিয়ে: নির্দেশনা কাজ না করলে রক্ষণাবেক্ষণকারীর সঙ্গে যোগাযোগ করুন।",
      ],
    },
    {
      "heading": "সময়ের সঙ্গে কী ভুল হয়",
      "body": [
        "2026 সালের April-এর কপিতে workbook-এর defined name-গুলো পড়লে বোঝা যায় এই pattern কী ধরনের ক্ষয় জমায়। কোনোটিই নাটকীয় নয়, কিন্তু প্রতিটি পরের মানুষের জন্য একটি ছোট ফাঁদ।",
        {
          "items": [
            "অনাথ নাম। brand নয়, model-এর বানানে লেখা তিনটি নাম এখন #REF!-এ resolve হয়। সেগুলো যে cell নির্দেশ করত তা মুছে ফেলার সময় এগুলো রয়ে গিয়েছিল। cell চলে যাওয়ার পরও Name Manager নামটি রেখে দেয়, এবং কিছুই সতর্ক করে না।",
            "স্থির আকারের range। প্রতিটি brand-এর নাম cell-এর একটি স্থির block নির্দেশ করে। block-এর এক row নিচে টাইপ করা model Ref-এ থাকে, কিন্তু কেউ হাতে নামটি না বাড়ানো পর্যন্ত drop-down-এ কখনো দেখা যায় না, আর ঠিক এই ধাপটিই guide-কে ব্যাখ্যা করতে হয়।",
            "খণ্ডিত rule। \"Apply to all other cells with the same settings\" কেবল সেই cell-গুলোতে পৌঁছায়, যাদের rule এখনো হুবহু এক। 2026 সালের April-এর কপিতে brand column-এর validation বিভক্ত: বেশির ভাগ row দশ-item-এর একটি brand তালিকা নির্দেশ করে, এবং পরের একটি row-block এগারো-item-এরটি। generation column-এ বেশির ভাগ row-এর জন্য একটি source range, এবং দুটি একক cell-এ লম্বা range। প্রতিটি খণ্ড এমন একটি row, যেখানে নতুন মান দেখানো হতেও পারে, না-ও পারে, সেটি কোন rule উত্তরাধিকার সূত্রে পেয়েছে তার ওপর নির্ভর করে।",
            "অগোছালো অবস্থান। বেশির ভাগ brand-এর নিজস্ব column আছে, কিন্তু দুটি brand একটি column-এ ভিন্ন উচ্চতায় ভাগাভাগি করে। এটি কাজ করে, কিন্তু Ref sheet আর বলে না পরের তালিকা কোথায় যাবে।",
            "একটি string চুক্তি। একটি brand ও তার model তালিকার সংযোগ কেবল এটুকু যে brand-এর text বড় হাতের অক্ষরে একটি নামের সমান। যে brand-এর নামে space বা hyphen আছে, তা লেখা অবস্থায় defined name হতে পারে না, এবং brand তালিকায় ভিন্নভাবে টাইপ করা brand শুধু একটি খালি model drop-down তৈরি করে।",
          ],
        },
        "INDIRECT একটি volatile function-ও, যা বড় sheet জুড়ে cell formula-য় ব্যবহার করলে গুরুত্বপূর্ণ। data validation-এর ভেতরে এটি কেবল তালিকা ব্যবহারের সময় evaluate হয়, তাই এখানে সেটি সমস্যা নয়। ওপরের সমস্যাগুলো রক্ষণাবেক্ষণ নিয়ে, গতি নিয়ে নয়।",
      ],
    },
    {
      "heading": "Excel-এ থাকলে সস্তা বিকল্প",
      "body": [
        "tracker এগুলো ব্যবহার করেনি, তাই এগুলোকে এই workbook থেকে পরীক্ষিত পরামর্শ নয়, বিকল্প হিসেবে দেখুন। দুটি পরিবর্তন বেশির ভাগ রক্ষণাবেক্ষণ দূর করে। প্রথমত, প্রতিটি তালিকা একটি Excel table-এ রাখুন এবং নামটিকে table column নির্দেশ করান (যেমন `=tblDell[Model]`)। table-এর ঠিক নিচে টাইপ করলে table বড় হয়, তাই \"Refers to বাড়ানো\" ধাপটি উঠে যায়। দ্বিতীয়ত, এবং আরও ভালো, প্রতি brand-এ একটি column-এর বিন্যাসের বদলে brand ও model জোড়ার একটি দুই-column-এর table রাখুন। model যোগ করা মানে একটি row যোগ করা, আর কিছু বদলায় না। তারপর একটি helper এলাকায় FILTER দিয়ে নির্ভরশীল তালিকা তৈরি করা যায়, `=FILTER(Models[Model], Models[Brand]=selectedBrand)`, যা একটি validation rule spill range হিসেবে reference করতে পারে। একটি একক entry cell-এর জন্য, যেমন একটি scan-and-edit panel, এটি পরিষ্কারভাবে কাজ করে। লম্বা table-এর প্রতিটি row-এর জন্য এটি কম সুবিধাজনক, কারণ প্রতিটি row-এর নিজস্ব filter করা তালিকা লাগে।",
      ],
    },
    {
      "heading": "Database-এ এটি কোথায় গিয়ে দাঁড়ায়",
      "body": [
        "workflow যখন web ITMS-এ সরে গেল, যা কোম্পানির আরেকজন developer তৈরি করেছিলেন, এই পুরো ব্যবস্থা সাধারণ relational data হয়ে গেল। brand, model, CPU, generation, RAM, storage ও source-এর জন্য reference table আছে। প্রতিটি row-এর একটি id, একটি display name ও একটি ছোট code আছে, এবং একটি model row তার brand-এর id বহন করে। নির্ভরশীল তালিকা হলো সেই foreign key-এর ওপর একটি filter, নতুন model মানে একটি নতুন row, এবং ভুল বানানের brand কিছুই অনাথ করতে পারে না, কারণ কিছুই text দিয়ে মেলানো হয় না।",
        "code column একটি লক্ষ করার মতো বিষয়। spreadsheet-এ SKU formula LEFT দিয়ে display name থেকে code কেটে নিত, যেমন বর্ণনা করা আছে [Excel-এ barcode ও group SKU তৈরি](/blog/generating-inventory-skus-in-excel-with-let-and-textjoin) লেখায়। প্রতিটি reference row-এ আলাদা code থাকায়, label code আর নামের বানানের ওপর নির্ভর করে না।",
      ],
    },
  ],
};
