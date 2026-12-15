// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "খোলা tab দিয়ে অন্য web app-কে print করতে দেওয়া: BroadcastChannel, Web Locks ও COOP",
  "description": "একটি ছোট relay পেজ কীভাবে অন্য web application-কে খোলা tab-এর Bluetooth printer-এ print করতে দেয়: Web Lock দিয়ে একটি tab উত্তর দেয় এবং printer-এর আসল ফলাফল ফেরত জানায়।",
  "tags": [
    "BroadcastChannel",
    "Web Locks API",
    "Web Bluetooth",
    "COOP",
    "Browser API",
    "TypeScript",
  ],
  "seoTitle": "BroadcastChannel ও Web Locks দিয়ে cross-app printing",
  "sections": [
    {
      "heading": "সমস্যা: printer একটি tab-এর দখলে",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) একটি browser tab থেকে Web Bluetooth-এর মাধ্যমে একটি NIIMBOT label printer চালায়। browser-এ একটি Bluetooth connection সেই পেজের, যে এটি খুলেছে। এটি অন্য পেজের সাথে ভাগ করা যায় না, এবং খুলতে browser-এর device chooser ও একটি click লাগে।",
        "তারপর দ্বিতীয় একটি application-এর label দরকার হলো। প্রযুক্তি কোম্পানিটির inventory system, [ITMS](/work/itms), অন্য একজন developer-এর তৈরি একটি web app, নিজের পেজ থেকে একটি device-এর QR label print করতে চাইল। operator ITMS-এ কাজ করেন; Print Engine অন্য একটি tab-এ printer connected অবস্থায় থাকে। প্রশ্ন ছিল, মাঝখানে কোনো server ছাড়া এবং reload ছাড়া, এক সাইটের একটি পেজ কীভাবে অন্য সাইটের এমন একটি tab দিয়ে label print করাবে যা আগে থেকেই connection ধরে রেখেছে। এই নিবন্ধ আমার তৈরি উত্তর, এবং এটি এমন যেকোনো ক্ষেত্রে প্রযোজ্য যেখানে একটি tab একটি device বা session-এর মালিক এবং অন্য পেজের সেটি ব্যবহার করা দরকার।",
      ],
    },
    {
      "heading": "সহজ পদ্ধতি কেন প্রতিবার একটি ঠান্ডা tab খুলত",
      "body": [
        "প্রথম integration ছিল একটি link। calling সাইট query string-এ label data-সহ একটি Print Engine URL খুলত, এবং Print Engine পেজ সেটি পড়ে print করত। এটি কাজ করত, কিন্তু প্রতিটি click একটি নতুন tab খুলত: Bluetooth connection ছাড়া একটি cold start, যেখানে label অপেক্ষা করত কেউ Connect চেপে chooser থেকে printer বেছে নেওয়া পর্যন্ত।",
        "কারণ একটি security header। Print Engine `Cross-Origin-Opener-Policy: same-origin` সহ serve হয়। এই policy থাকলে অন্য origin-এর যে পেজ Print Engine খোলে, সে খোলা window-এর handle রাখতে পারে না, তাই বিদ্যমান tab খুঁজে আবার ব্যবহার করতে পারে না, এবং তাতে `postMessage` করতেও পারে না। COOP শিথিল করলে এটি ঠিক হতো, কিন্তু printer ধরে রাখা পেজের isolation দুর্বল হতো। আমি header রেখে দিয়েছি এবং হস্তান্তরটি Print Engine-এর নিজস্ব origin-এর ভেতরে সরিয়ে এনেছি।",
      ],
    },
    {
      "heading": "Printer-এর নিজস্ব origin-এ একটি relay পেজ",
      "body": [
        "Relay হলো একটি ছোট static পেজ, যা Print Engine নিজেই তার নিজস্ব path-এ serve করে। calling সাইট label data-সহ এটি খোলে। relay ও Print Engine tab একই origin-এর বলে দুটি একটি `BroadcastChannel`-এর মাধ্যমে কথা বলতে পারে, যা browser profile-এর প্রতিটি same-origin tab-এ পৌঁছায়।",
        {
          "steps": [
            "Calling সাইট: window.open(hash-এ label data-সহ relay পেজ)",
            "Relay: BroadcastChannel-এ একটি random id-সহ print request পাঠানো",
            "Web Lock ধরে রাখা Print Engine tab: যাচাই, queue, print",
            "Print Engine: progress পাঠানো, তারপর printer-এর আসল ফলাফল",
            "Relay: ফলাফল দেখানো; printer নিশ্চিত করলে নিজেকে বন্ধ করা",
          ],
          "caption": "কিছুই reload হয় না এবং Bluetooth connection আবার ব্যবহৃত হয়।",
        },
        "Label data query string-এ না গিয়ে URL hash-এ যায়। hash কখনো network বা service worker-এর request-এ পৌঁছায় না, তাই workstation offline থাকলেও cache করা relay পেজ load হয়। online অবস্থায় query string-ও কাজ করে। relay যেকোনো Print Engine tab-এর উত্তরের জন্য 1.5 সেকেন্ড অপেক্ষা করে। কেউ উত্তর না দিলে কোনো tab খোলা নেই, এবং এটি পুরো print পেজ খোলার পুরোনো আচরণে ফিরে যায়।",
      ],
    },
    {
      "heading": "ঠিক একটি tab উত্তর দেয়: আজীবন ধরে রাখা একটি Web Lock",
      "body": [
        "একটি BroadcastChannel message প্রতিটি খোলা Print Engine tab-এ পৌঁছায়। দুটি tab খোলা থাকলে দুটিই label queue করত, এবং সেটি দুবার print হতো, অথবা এমন tab-এ একবার যেখানে কোনো printer নেই। একটি tab-কেই উত্তর দিতে হবে।",
        "Web Locks API একটি সহজ leader election দেয়। প্রতিটি Print Engine tab একই নামের lock চায়, এমন একটি callback দিয়ে যা কখনো resolve হয় না। প্রথম tab এটি পায় এবং যতক্ষণ বেঁচে থাকে ধরে রাখে; পরের প্রতিটি tab লাইনে অপেক্ষা করে। leader বন্ধ হলে browser তার lock ছেড়ে দেয় এবং লাইনের পরের tab leader হয়। শুধু leader relay message সামলায়।",
        {
          "caption": "Relay listener থেকে। সবচেয়ে পুরোনো খোলা tab-টিই উত্তর দেয়।",
        },
        "এর পাশে দুটি ছোট সুরক্ষা আছে। প্রতিটি request একটি timestamp বহন করে, এবং 15 সেকেন্ডের বেশি পুরোনো যেকোনো কিছু উপেক্ষা করা হয়, তাই sleep থেকে জেগে ওঠা একটি tab পুরোনো request আবার চালায় না। আর প্রতিটি request id একটি সীমিত set-এ মনে রাখা হয়, তাই দুবার দেখা message একবারই সামলানো হয়। listener channel ও locks object-কে inject করা interface হিসেবে নেয়, আর এ কারণেই এর test-গুলো Node-এ fake দিয়ে চলতে পারে।",
      ],
    },
    {
      "heading": "\"Queued\" নয়, printer-এর ফলাফল জানান",
      "body": [
        "প্রথম relay label queue হওয়ার সঙ্গে সঙ্গেই acknowledge করত। calling সাইটের জন্য এটি ভুল উত্তর। \"Queued\" মানে print হওয়া নয়, এবং সবুজ টিক দেখা একজন operator চলে যান।",
        "Relay এখন নিজের job-গুলো অনুসরণ করে যতক্ষণ না printer প্রতিটি নিশ্চিত বা প্রত্যাখ্যান করে, 60 সেকেন্ডের সীমার মধ্যে, এবং কয়েকটি নির্দিষ্ট ফলাফলের একটি জানায়: print হয়েছে; print হয়নি; কিছু হয়েছে, কিছু হয়নি; নিশ্চিত নয়, অর্থাৎ printer শুরু করেছিল এবং label থাকতেও পারে, না-ও পারে; অথবা সময়সীমার মধ্যে কোনো নিশ্চিতকরণ আসেনি। এগুলো সরাসরি মিলে যায় [page counter দিয়ে একটানা printing](/blog/continuous-label-printing-page-counter-and-uncertain-jobs)-এ বর্ণিত queue state-এর সাথে, যেখানে printer গ্রহণ করার পরে ব্যর্থ হওয়া job একজন মানুষের যাচাইয়ের জন্য ধরে রাখা হয়।",
        "একটি ক্ষেত্রে ইচ্ছাকৃত সিদ্ধান্ত দরকার ছিল। printer শুরু করার আগে link কেটে গেলে সাধারণ queue job অপেক্ষা করে এবং printer ফিরে এলে স্বয়ংক্রিয়ভাবে print হয়। relay করা request-এর জন্য সেটি হতো অপ্রত্যাশিত: calling সাইটকে বলা হয়েছিল \"print হয়নি\", অথচ পরে একটি label ঠিকই বেরিয়ে আসে। তাই relay অপেক্ষা বন্ধ করলে তখনো অপেক্ষমাণ relay করা job বাতিল করা হয়, এবং caller সহজেই আবার চেষ্টা করতে পারেন। নিয়ম হলো, caller যে উত্তর পেয়েছেন তা সত্যই থাকবে।",
        "কোনো printer connected না থাকলে, এখনো connect হচ্ছে এমন অবস্থায়, অথবা printer-এর ত্রুটিতে queue paused থাকলে relay queue না করেই সরাসরি প্রত্যাখ্যান করে। \"Printer connect করুন, তারপর আবার print করুন\" এমন একটি সমস্যার পেছনে queue হওয়া label-এর চেয়ে ভালো উত্তর, যেদিকে কেউ তাকাচ্ছে না।",
      ],
    },
    {
      "heading": "নিরাপত্তার সিদ্ধান্ত",
      "body": [
        {
          "items": [
            "যেকোনো web পেজ একটি URL খুলতে পারে, তাই default হিসেবে relay করা request শুধু Print Engine tab-এ label প্রস্তুত করে এবং Print-এ একটি click-এর অপেক্ষা করে। click ছাড়া print করা একটি setting, যা একজন administrator-কে চালু করতে হয়।",
            "Print Engine tab-কে device-label module-এ access-সহ signed in থাকতে হবে, যা server প্রতি ব্যবহারকারীকে দেয়। নইলে relay প্রত্যাখ্যাত হয়।",
            "Engine যা print করে সেই মানগুলো কখনো তৈরি বা পরিবর্তন করে না। এটি দেখে সেগুলো আছে কি না, print-যোগ্য কি না এবং label-এর জন্য যথেষ্ট ছোট কি না, এবং যেমন পেয়েছে ঠিক তেমনই print করে।",
            "একটি `window.open` ছাড়া কিছুই origin পার হয় না। COOP `same-origin`-ই থাকে।",
          ],
        },
        "একটি ব্যবহারিক পরিণতি দ্রুত দেখা দিল: print করার সময় Print Engine tab এখন সাধারণত background-এ থাকে, এবং Chrome background timer throttle করে। এতে প্রতিটি label ধীর হচ্ছিল, যতক্ষণ না print পথের অপেক্ষাগুলো একটি Web Worker-এ সরানো হলো, যা বর্ণনা করা হয়েছে [background-tab throttling নিবন্ধে](/blog/chrome-background-tab-timer-throttling-web-worker)।",
      ],
    },
    {
      "heading": "অবস্থা",
      "body": [
        "Relay ও device-label module Print Engine-এর সাথে deploy করা এবং test দিয়ে কভার করা: request parsing, leader পরিচালনা, এবং একটি fake queue-এর বিপরীতে ফলাফল জানানো। ITMS-এর দিকে আমি ওই repository-র একটি branch-এ একটি ছোট print service ও print button তৈরি করেছি। সেখানে এটি এখনো merge বা deploy হয়নি।",
      ],
    },
  ],
};
