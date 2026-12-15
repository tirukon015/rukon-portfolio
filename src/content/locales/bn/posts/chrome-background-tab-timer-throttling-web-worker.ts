// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Chrome আমার Bluetooth printer ধীর করেছিল: timer গেল Web Worker-এ",
  "description": "Print tab background-এ গেলেই label প্রায় 4 সেকেন্ড থেকে 13 বা তার বেশি সেকেন্ডে নেমে যেত। কারণ Chrome-এর timer throttling; সমাধান অপেক্ষাগুলোর দায়িত্বে একটি ছোট Web Worker।",
  "tags": [
    "Chrome",
    "Web Worker",
    "setTimeout",
    "Web Bluetooth",
    "পারফরম্যান্স",
    "TypeScript",
  ],
  "seoTitle": "Web Worker দিয়ে background tab-এর timer throttling ঠিক করা",
  "sections": [
    {
      "heading": "লক্ষণ: tab লুকানোর আগ পর্যন্ত printing দ্রুত ছিল",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) একটি browser app, যা একটি Bluetooth label printer চালায়। scan থেকে কাগজে আসতে একটি label-এর প্রায় চার সেকেন্ড লাগত। তারপর অন্য web application-গুলো এর মাধ্যমে print করা শুরু করল: operator অন্য একটি সাইটে কাজ করেন, যা label-টি সেই Print Engine tab-এ পাঠায় যেটি আগে থেকেই Bluetooth connection ধরে রেখেছে। প্রযুক্তি কোম্পানিটির inventory system, [ITMS](/work/itms), এভাবেই engine-এর মাধ্যমে device label print করে। এই ব্যবস্থায় Print Engine tab প্রায় সবসময়ই background-এ থাকে।",
        "আর background-এ label-এ লাগত তেরো সেকেন্ড বা তার বেশি। একই printer, একই label, একই কোড। বদলেছিল শুধু tab-টি দৃশ্যমান কি না। আপনার browser app যদি hardware নিয়ে সময়-সংবেদনশীল কিছু করে, এবং ব্যবহারকারী tab বদলাতে পারেন, তাহলে এই লেখা আপনার জন্য।",
      ],
    },
    {
      "heading": "লুকানো tab কেন Bluetooth print ধীর করে",
      "body": [
        "বিদ্যুৎ বাঁচাতে Chrome লুকানো tab-এ timer throttle করে। লুকানো tab-এ timer callback-গুলো একসাথে জড়ো করে সর্বোচ্চ প্রায় সেকেন্ডে একবার জাগানো হয়, এবং tab কয়েক মিনিট লুকানো থাকলে chained timer আরও সীমিত হতে পারে, প্রায় মিনিটে একবার। বেশিরভাগ পেজে এটি চোখে পড়ে না। একটি printer driver-এর জন্য এটি মারাত্মক, কারণ print-এর পথ ছোট ছোট অপেক্ষায় ভরা:",
        {
          "head": [
            "অপেক্ষা",
            "দৈর্ঘ্য",
            "কেন আছে",
          ],
          "rows": [
            [
              "Acknowledge-বিহীন Bluetooth write-এর মাঝে বিরতি",
              "কমপক্ষে 10 ms",
              "write খুব দ্রুত এলে printer row ফেলে দেয়",
            ],
            [
              "Page-counter-এর status poll",
              "40 ms",
              "পেজটি বাস্তবে কখন print হয়েছে তা ধরা",
            ],
            [
              "SetPageSize-এর আগে বিরতি",
              "প্রতি পেজে 30 ms",
              "Protocol-এর একটি অদ্ভুততা, যা দুটি reference driver-ই রাখে",
            ],
            [
              "Buffer ভরা থাকলে write retry",
              "4 ms",
              "শুধু ক্ষণস্থায়ী write ব্যর্থতায়",
            ],
            [
              "Reply timeout",
              "কয়েকশো ms থেকে কয়েক সেকেন্ড",
              "ঊর্ধ্বসীমা; reply-এর সাথে প্রতিযোগিতায় চলে",
            ],
          ],
        },
        "একটি router label-এ 132টি row packet। প্রতিটি 10 ms বিরতি প্রায় এক সেকেন্ডের দিকে টেনে লম্বা হলে, এবং প্রতিটি status poll-ও লম্বা হলে, হিসাবটাই লক্ষণ ব্যাখ্যা করে। কিছুই ভাঙেনি। প্রতিটি অপেক্ষা শুধু চাওয়ার চেয়ে অনেক লম্বা হচ্ছিল। অপেক্ষাগুলো যৌক্তিক কারণেই protocol-এ আছে, যা আলোচনা করা হয়েছে [B1 Pro protocol নিবন্ধে](/blog/niimbot-b1-pro-ble-protocol-print-sequence), তাই এগুলো ছোট করা বা সরিয়ে ফেলা কোনো বিকল্প ছিল না।",
      ],
    },
    {
      "heading": "সমাধান: একটি worker, যা শুধু ms পরে উত্তর দেয়",
      "body": [
        "Dedicated Web Worker লুকানো পেজের main-thread timer-এর মতো throttle হয় না। তাই অপেক্ষাগুলো একটি worker-এ সরানো হলো। worker-টি আট লাইনের, এবং এটি ঠিক একটি কাজ করে: একটি id আর একটি সময়কাল নেয়, এবং সময়কাল পেরোলে id-টি ফেরত পাঠায়।",
        {},
        "পেজের দিকে একটি `sleep(ms)` function আছে, যা print পথের প্রতিটি অপেক্ষা এখন call করে: write pacer, adapter-এর বিরতি ও status poll, এবং protocol স্তরের reply timeout। এটি id অনুযায়ী অপেক্ষমাণ promise-গুলোর একটি map রাখে এবং worker id ফেরত পাঠালে প্রতিটি resolve করে।",
        {
          "caption": "sleep.ts থেকে। প্রথম ব্যবহারের সময় worker-টি lazily তৈরি হয়।",
        },
      ],
    },
    {
      "heading": "Fallback কখনো কোনো অপেক্ষা ছোট করবে না",
      "body": [
        "দুটি পরিস্থিতিতে worker থাকে না: Node test environment, যেখানে `Worker` বা `document` নেই, এবং এমন browser যেখানে worker চালু হতে ব্যর্থ হয়। দুই ক্ষেত্রেই `sleep` একটি সাধারণ `setTimeout`-এ ফিরে যায়। এতে simulated printer-এর বিপরীতে print পথ চালানো test-গুলো অপরিবর্তিত থাকে।",
        "সূক্ষ্ম ক্ষেত্রটি হলো, অপেক্ষা চলাকালীন worker মারা যাওয়া। লোভনীয় শর্টকাট হলো সব অপেক্ষমাণকে একসাথে resolve করে দেওয়া। তাতে পরের Bluetooth packet-গুলো কোনো বিরতি ছাড়াই পাঠানো হতো, আর ঠিক এটিই printer-কে row ফেলে দিতে বাধ্য করে। তাই error handler প্রতিটি অপেক্ষমাণ অপেক্ষাকে তার মূল সময়কাল দিয়ে main thread-এ আবার schedule করে, তারপর থেকে `setTimeout` ব্যবহার করে:",
        {},
        "ধীর label বিরক্তিকর। row হারানো label ভুল label। fallback থাকলে সেটি ধীর হওয়ার দিকেই ব্যর্থ হওয়া উচিত।",
      ],
    },
    {
      "heading": "পরিমাপ",
      "body": [
        "পরিবর্তনটি মাপা হয়েছে সরাসরি সেই জিনিসটি পরীক্ষা করে যা ভাঙা ছিল: লুকানো tab-এ পঞ্চাশটি 10 ms অপেক্ষা। main-thread timer দিয়ে লেগেছিল 49.5 সেকেন্ড, প্রায় ঠিক প্রতি অপেক্ষায় এক সেকেন্ড। worker দিয়ে লেগেছিল 0.84 সেকেন্ড। worker বসানোর পর background tab থেকে print করা label আবার প্রায় চার সেকেন্ডে ফিরে এসেছে।",
        "এই প্রক্রিয়ায় কোনো protocol অপেক্ষা, timeout, pacing মান বা retry বদলানো হয়নি। বদলেছে শুধু অপেক্ষাটি কোথায় হয়। এটি ইচ্ছাকৃত: pacing মানগুলো printer কতটা সহ্য করে তার সাথে বাঁধা, এবং সেগুলো বদলানো hardware-এ আলাদা, মাপা একটি benchmark-এর কাজ।",
      ],
    },
    {
      "heading": "আর কোথায় এটি প্রযোজ্য",
      "body": [
        "ব্যবহারকারী অন্যদিকে তাকিয়ে থাকার সময় web পেজে যা কিছুর ছন্দ বজায় রাখতে হয়, তারই এই সমস্যা আছে: Web Bluetooth, Web Serial বা WebUSB-এর ওপর device protocol, local hardware-এর সাথে কথা বলা polling loop, বা যেকোনো ধরনের pacing। worker পেজকে background-এ বেশি কাজ করায় না। এটি শুধু একটি ছোট অপেক্ষাকে ঠিক ততক্ষণই নেওয়ায় যতক্ষণ বলা হয়েছে।",
        "Pattern-টি কপি করলে দুটি কথা মনে রাখুন। worker-টিকে একেবারে ছোট রাখুন, কারণ এর দায়িত্ব শুধু সময়; protocol-এর logic পেজেই থাকে। আর user interface-এর জন্য গুরুত্বপূর্ণ অপেক্ষাগুলো, যেমন toast বা debounce timer, সাধারণ timer-এই রাখুন। লুকানো অবস্থায় নির্ভুল হওয়া দরকার শুধু hardware পথের অপেক্ষাগুলোর।",
        "যে cross-application ব্যবস্থা সমস্যাটি সামনে এনেছিল, সেটি relay পেজ নিয়ে আলাদা একটি লেখার বিষয়, আর এটি যে queue আচরণের ওপর নির্ভর করে তা আছে [page counter দিয়ে একটানা label printing](/blog/continuous-label-printing-page-counter-and-uncertain-jobs) লেখায়।",
      ],
    },
  ],
};
