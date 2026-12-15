// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Duplicate ছাড়া একটানা label printing: page counter ও \"Uncertain\" job",
  "description": "প্রতি label-এ একটি printer job কেন কাগজ বের করে আবার টেনে নিত, multi-page job কীভাবে তা ঠিক করল, এবং print queue কীভাবে নিরাপদ retry ও সম্ভবত ছাপা label-এর মধ্যে সিদ্ধান্ত নেয়।",
  "tags": [
    "Print queue",
    "Thermal printer",
    "Web Bluetooth",
    "Retry-র অর্থ",
    "Idempotency",
    "TypeScript",
  ],
  "seoTitle": "একটানা printing, page counter ও uncertain job",
  "sections": [
    {
      "heading": "একবারে একটি job করে label ছাপার দুটি সমস্যা",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) একজন কর্মী যে router scan করেন তার প্রতিটির জন্য একটি NIIMBOT B1 Pro Bluetooth thermal printer-এ label ছাপে। প্রথম সংস্করণ প্রতিটি label আলাদা printer job হিসেবে পাঠাত। আসল printer নিয়ে প্রথম দিনে, 24 September 2026-এ, এতে দুটি সমস্যা ধরা পড়ল।",
        "দৃশ্যমানটি: প্রতিটি label-এর পরে printer কাগজ বের করে দিত এবং পরেরটির আগে আবার টেনে নিত, যা vendor-এর app করে না। অদৃশ্যটি: job-এর মাঝখানে Bluetooth link কেটে গেলে queue-এর জানার কোনো উপায় ছিল না যে ওই label বের হয়েছে কি না। retry করলে duplicate ছাপা হতে পারত। retry না করলে একটি router label ছাড়া থেকে যেতে পারত। production লাইনে দুটোই ভুল, এবং দ্বিতীয়টি এমন bug যা কেউ টের পায় না যতক্ষণ না দুটি বাক্সে একই serial দেখা যায়।",
        "এই নিবন্ধ তাঁদের জন্য, যাঁরা একটি আসল printer-এর সামনে print queue তৈরি করছেন, বিশেষ করে এমন printer যা প্রতি label-এ পরিষ্কার \"done\" না দিয়ে একটি counter-এর মাধ্যমে অগ্রগতি জানায়।",
      ],
    },
    {
      "heading": "কাগজ কেন বের হয়ে আবার ফিরে যেত",
      "body": [
        "B1 Pro-র protocol-এ একটি job শুরু হয় PrintStart দিয়ে এবং শেষ হয় PrintEnd দিয়ে, আর PrintEnd তৈরি label-টিকে tear bar পর্যন্ত বের করে দেয়। পরের job শুরু করলে printer কাগজকে আবার print অবস্থানে টেনে নেয়। প্রতি label-এ একটি job মানে প্রতি label-এ একবার বের করা আর ফেরানো। এর মানে আরও ছিল, প্রতিটি label-কে পুরো job setup-এর খরচ দিতে হতো (density, label type, PrintStart ও page size, প্রথম hardware timing-এ প্রায় 378 ms) এবং শেষের খরচও, আর label A পুরোপুরি ছাপা না হওয়া পর্যন্ত label B-এর Bluetooth transfer শুরু হতে পারত না।",
        "Protocol-এ উত্তর আগে থেকেই ছিল। PrintStart মোট পেজ সংখ্যা বহন করে। একটি job-এর ভেতরে প্রতিটি পেজ পায় নিজস্ব SetPageSize, তার row-গুলো এবং তার PageEnd, আর শুধু শেষ পেজের পরে আসে PrintEnd। সমাধান ছিল timing টিউন না করে device-এর নিজস্ব session model অনুসরণ করা।",
        {
          "steps": [
            "Queue: অপেক্ষমাণ সবচেয়ে পুরোনো label-গুলো নেওয়া, সর্বোচ্চ 50টি",
            "মোট label সংখ্যাসহ PrintStart",
            "প্রতি পেজে: SetPageSize, row, PageEnd",
            "Printer-এর page counter থেকে সর্বোচ্চ দুই পেজ এগিয়ে থাকা",
            "Counter মোট সংখ্যায় পৌঁছানো পর্যন্ত অপেক্ষা",
            "একটি PrintEnd",
          ],
          "caption": "অপেক্ষমাণ label-গুলো একটি একটানা printer job হিসেবে যায়।",
        },
        "এগিয়ে থাকার সীমা দুই পেজ। পেজ i পাঠানোর পর, যদি পেছনে এমন পেজ থাকে যা printer এখনো ছাপেনি, adapter আরও পাঠানোর আগে counter-এর পেজ i বিয়োগ দুই-তে পৌঁছানোর অপেক্ষা করে। আগেরটি ছাপার সময় পরের label transfer হয়, কিন্তু printer-এর buffer কখনো এমন লম্বা batch-এ ভরে না যা কোনো ব্যর্থতায় অজানা অবস্থায় পড়ে থাকত।",
        "সেই প্রথম দিনের পর একটানা printing default হয়ে যায়। এটি একটি simulated printer-এর বিপরীতে test করা। B1 Pro-তে multi-page job হলো reference আচরণ, যা আমি যে open-source প্রজেক্টগুলো থেকে কাজ করেছি তার একটি আসল B1 Pro-তে যাচাই করেছে, আর আমার নিজের unit-এ 10, 25, 50 ও 100-label-এর পরীক্ষা এখনো রেকর্ড করা বাকি।",
      ],
    },
    {
      "heading": "Label ছাপা হয়েছে তার একমাত্র প্রমাণ page counter",
      "body": [
        "PageEnd-এর acknowledgement আসে যখন printer একটি পেজ buffer করেছে, যখন ছেপেছে তখন নয়। যা আসলে ছাপা ট্র্যাক করে তা হলো PrintStatus reply-এর page counter। adapter প্রতি 40 ms-এ এটি poll করে এবং count job-এর মোটে পৌঁছালেই কেবল PrintEnd পাঠায়, কারণ খুব আগে PrintEnd পাঠালে label কেটে যায়।",
        "প্রথম multi-page সংস্করণে তখনো একটি ত্রুটি ছিল। এটি একটি batch-এর প্রতিটি label সম্পূর্ণ ধরত শুধু পুরো printer job শেষ হলে। 50টি label queue-তে থাকলে শেষ পর্যন্ত 50টিই \"Printing\" দেখাত। আরও খারাপ, label 30-এর পরে link কেটে গেলে label 1 থেকে 30 অনিশ্চিত ধরা হতো, যদিও printer-এর নিজের counter সেগুলো নিশ্চিত করেছিল।",
        "Adapter counter poll করছিল কিন্তু কাউকে জানাচ্ছিল না। সমাধান ছিল adapter-এর status poll থেকে একটি progress callback। queue ছাপার ক্রমে batch-এর মধ্য দিয়ে যায়, প্রতিটি job-এর কপি যোগ করে, এবং counter কোনো job পেরোনোর সঙ্গে সঙ্গে সেটিকে ছাপা হিসেবে চিহ্নিত করে:",
        {
          "caption": "PrintQueue.ts থেকে সরল করা।",
        },
        "একটি test এটি নিশ্চিত করে: একটানা batch-এ প্রতিটি label সম্পূর্ণ হয় যখন printer-এর counter সেটি পেরোয়, batch শেষ হলে নয়।",
      ],
    },
    {
      "heading": "নিরাপদ retry নাকি \"Uncertain\": একটি bit থেকে সিদ্ধান্ত",
      "body": [
        "Print ব্যর্থ হলে প্রশ্ন হলো, কিছু বের হয়ে থাকতে পারে কি না। adapter এর উত্তর দেয় error-এর ওপর একটি flag দিয়ে: `jobStarted`, যা printer PrintStart acknowledge করলেই বসে। এর সাথে error বহন করে `labelsConfirmed`, printer-এর জানানো সর্বশেষ page count। তারপর queue ব্যর্থ batch-এর প্রতিটি label ভাগ করে:",
        {
          "head": [
            "পরিস্থিতি",
            "Label যা হয়",
            "এরপর কী হয়",
          ],
          "rows": [
            [
              "Counter আগেই এই label পেরিয়ে গিয়েছিল",
              "printed",
              "শেষ। printer এটি নিশ্চিত করেছে।",
            ],
            [
              "PrintStart গৃহীত হওয়ার আগেই ব্যর্থতা ঘটেছিল",
              "waiting",
              "Printer আবার প্রস্তুত হলে স্বয়ংক্রিয়ভাবে ছাপা হয়। কিছুই বের হতে পারত না।",
            ],
            [
              "Job-টি অবৈধ ছিল (ভুল কপি, ভুল আকার)",
              "failed",
              "একজন মানুষ input ঠিক করেন।",
            ],
            [
              "PrintStart-এর পরে অন্য যেকোনো কিছু",
              "held (Uncertain হিসেবে দেখায়)",
              "একজন মানুষ printer দেখে Reprint বা Discard বেছে নেন।",
            ],
          ],
        },
        "অজানা error সবচেয়ে খারাপ ক্ষেত্রটি ধরে নেয়: error যদি না বলে job শুরু হয়েছিল কি না, queue ধরে নেয় শুরু হয়েছিল। পুরো নকশা যে নিয়মটি রক্ষা করে তা হলো, queue কখনো নিজে থেকে কোনো label duplicate করে না। একটি অনিশ্চিত label একজন মানুষের জন্য অপেক্ষা করে, যিনি দেখতে পারেন tear bar-এ কোনো label পড়ে আছে কি না। queue panel এটি সোজাসুজি বলে: অনিশ্চিত label ছাপা হয়ে থাকতেও পারে, না-ও পারে, printer দেখুন, কিছুই স্বয়ংক্রিয়ভাবে আবার ছাপা হয় না।",
        "আরও একটি পার্থক্য গুরুত্বপূর্ণ। link চালু থাকা অবস্থায় ব্যর্থতা, যেমন ঢাকনা খোলা থাকা বা label শেষ হয়ে যাওয়া, পুরো queue থামিয়ে দেয় যতক্ষণ না কেউ Resume চাপেন, যাতে পরের label-গুলো একই ত্রুটিতে না পাঠানো হয়। disconnect হলে থামে না: queue printer আবার প্রস্তুত হওয়ার অপেক্ষা করে এবং নিজে থেকেই আবার শুরু করে, held label-গুলো held-ই থাকে।",
      ],
    },
    {
      "heading": "যে status-গুলোর মানে ঠিক একটি জিনিস",
      "body": [
        "প্রতিটি label-এর ফলাফল একটি local history রেকর্ড হয়, যা queue job-টি নিষ্পত্তি করার পরেই লেখা হয়। সেই রেকর্ডই পরে server-এ sync হয়, তাই status-গুলোকে দ্ব্যর্থহীন হতে হয়েছিল:",
        {
          "head": [
            "Status",
            "অর্থ",
          ],
          "rows": [
            [
              "waiting",
              "Local queue-তে আছে, এখনো পাঠানো হয়নি",
            ],
            [
              "printing",
              "Printer-এ পাঠানো হয়েছে, page counter-এর অপেক্ষায়",
            ],
            [
              "printed",
              "Printer-এর counter এটি নিশ্চিত করেছে",
            ],
            [
              "failed",
              "Printer-এ কিছুই পৌঁছায়নি; একজন মানুষের আবার ছাপার জন্য রাখা",
            ],
            [
              "held",
              "PrintStart-এর পরে ব্যর্থ; ছাপা হয়ে থাকতেও পারে, না-ও পারে",
            ],
            [
              "cancelled",
              "একজন মানুষ বাতিল করেছেন; রেকর্ড করা হয় না",
            ],
          ],
        },
        "Printer নিশ্চিত না করলে কোনো কিছুই কখনো printed চিহ্নিত হয় না। \"Sent\" software সম্পর্কে একটি দাবি; \"printed\" হতে হবে label সম্পর্কে একটি দাবি, এবং শুধু printer-এর counter-ই সেটি করতে পারে।",
      ],
    },
    {
      "heading": "অন্য caller-দের ক্ষেত্রে যা প্রযোজ্য থেকে গেল",
      "body": [
        "অন্য application-গুলো engine-এর মাধ্যমে print করা শুরু করলে একই অর্থ আবার গুরুত্বপূর্ণ হয়ে উঠল: একজন caller-কে জানাতে হবে \"printed\", \"ছাপা হয়নি, retry নিরাপদ\" অথবা \"ছাপা হয়ে থাকতে পারে, দেখুন\", কখনো শুধু \"queued\" নয়। এর protocol দিক, যার মধ্যে আছে কেন ব্যর্থতার পরেও সবসময় PrintEnd পাঠানো হয় যাতে label printhead-এর নিচে পড়ে না থাকে, তা আছে [B1 Pro protocol নিবন্ধে](/blog/niimbot-b1-pro-ble-protocol-print-sequence)।",
        "আপনি এমন কিছু তৈরি করলে, অন্যত্র কাজে লাগানোর মতো অংশগুলো ছোট: device আপনাকে যে একটি সংকেত দেয় যার মানে \"বাস্তবে শেষ\", সেটি খুঁজে বের করুন, driver-এর ভেতরে লুকিয়ে না রেখে progress হিসেবে প্রকাশ করুন, এবং ব্যর্থতার মুহূর্তে লিখে রাখুন ফেরার-অযোগ্য বিন্দুটি পেরিয়ে গিয়েছিল কি না। বাকি সব এই দুটি তথ্য থেকেই আসে।",
      ],
    },
  ],
};
