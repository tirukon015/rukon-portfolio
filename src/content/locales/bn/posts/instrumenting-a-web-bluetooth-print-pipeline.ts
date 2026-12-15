// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "4 সেকেন্ডের একটি লেবেল সময় কোথায় খরচ করে? scan-to-print pipeline মাপা",
  "description": "Web Bluetooth লেবেল প্রিন্টের ধাপে ধাপে tracing, কোডের প্রতিটি sleep-এর audit, আর হার্ডওয়্যারে মাপার আগে গতি বাড়ার দাবি না করার নিয়ম।",
  "tags": [
    "পারফরম্যান্স",
    "ট্রেসিং",
    "Web Bluetooth",
    "থার্মাল প্রিন্টার",
    "প্রোফাইলিং",
    "TypeScript",
  ],
  "seoTitle": "ধাপে ধাপে একটি Web Bluetooth print pipeline প্রোফাইল করা",
  "sections": [
    {
      "heading": "\"ধীর মনে হচ্ছে\" কোনো পরিমাপ নয়",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) প্রতিবার একটি router scan হলে Web Bluetooth দিয়ে একটি NIIMBOT B1 Pro-তে লেবেল প্রিন্ট করে। প্রথম আসল প্রিন্টে, 24 September 2026-এ, শুরু থেকে শেষ পর্যন্ত প্রায় চার সেকেন্ড লেগেছিল। এরপরের প্রশ্নটি ছিল চিরাচরিত: চার সেকেন্ড কোথায় যায়, আর তার কোন অংশ ঠিক করার দায়িত্ব আমাদের?",
        "এই লেখাটি অনুমান ছাড়া সেই প্রশ্নের উত্তর দেওয়া নিয়ে, তাঁদের জন্য যাঁরা হার্ডওয়্যারে গিয়ে শেষ হওয়া কোনো pipeline টিউন করছেন: প্রতিটি ধাপকে একটি timestamp দিন, দুটি জিনিস লুকিয়ে রাখা প্রতিটি সংখ্যা ভাগ করুন, প্রতিটি ইচ্ছাকৃত অপেক্ষা কারণসহ তালিকাভুক্ত করুন, আর হার্ডওয়্যার নিশ্চিত করেনি এমন কোনো উন্নতির দাবি করতে অস্বীকার করুন।",
      ],
    },
    {
      "heading": "প্রতিটি ধাপের জন্য একটি trace event",
      "body": [
        "scan থেকে কাগজ পর্যন্ত প্রতিটি ধাপ একটি নির্দিষ্ট আকারের ring buffer-এ একটি নামযুক্ত event রেকর্ড করে, সঙ্গে একটি `performance.now()` timestamp, যে লেবেলের অংশ সেটি, এবং packet সংখ্যা বা page নম্বরের মতো একটি ছোট detail object:",
        {
          "steps": [
            "স্ক্যান: SCAN_RECEIVED, ENTER_RECEIVED, SCAN_COMPLETE",
            "শনাক্তকরণ ও template: DETECTION_START, DETECTION_END, TEMPLATE_RESOLUTION",
            "রেন্ডার: RENDER_START, RENDER_END",
            "সারি (queue): QUEUE_INSERT, QUEUE_START",
            "Bluetooth-এ পাঠানো: BLE_WRITE_START, PACKET_TRANSFER, ACK",
            "প্রিন্টারের প্রসেসিং: PRINTER_PROCESSING, STATUS",
            "ফল: PRINT_COMPLETE অথবা PRINT_FAILED",
          ],
        },
        "রেকর্ড করা মানে প্রতি লেবেলে কয়েকটি object allocation, এবং এটি কখনও await করে না, তাই যে path মাপে তাকে ধীর করতে পারে না। console-এ কিছুই লেখা হয় না। diagnostics স্ক্রিন buffer পড়ে প্রতিটি লেবেলের সময় বের করে: scan থেকে job, detection, template, render, queue-এ অপেক্ষা, প্রিন্টার সেটআপ, transfer, acknowledgement এবং প্রিন্টিং। Router পেজ ও device-label মডিউলের Print Jobs পেজ শেষ লেবেলের সময় দেখায়, আর একটি continuous print test 10, 25, 50 বা 100টি লেবেল জুড়ে সেগুলো একত্র করে।",
        "পরে পরিমাপের মধ্যেই একটি bug পাওয়া গেল। device-label মডিউলে timer শুরু হতো যখন একটি job queue-তে ঢুকত, যা নিঃশব্দে render-এর সময় লুকিয়ে রাখত। এখন বাকি সবকিছুর মতো এটি শুরু হয় scan থেকে। ব্যবহারকারী যে event অনুভব করেন সেখান থেকে মাপুন, আপনার কোড যেখানে প্রথম job-টি দেখে সেখান থেকে নয়।",
      ],
    },
    {
      "heading": "যে সংখ্যা দুটি জিনিস লুকিয়ে রেখেছিল তা ভাগ করা",
      "body": [
        "প্রথম হার্ডওয়্যার রিপোর্ট চার সেকেন্ডকে এভাবে ভাগ করেছিল:",
        {
          "head": [
            "পর্যায়",
            "সময়",
          ],
          "rows": [
            [
              "সেটআপ: density, label type, PrintStart, page size",
              "প্রায় 378 ms",
            ],
            [
              "Transfer: 132টি row packet এবং PageEnd acknowledgement",
              "প্রায় 2,294 ms",
            ],
            [
              "প্রিন্টারের প্রিন্টিং, এর page counter দিয়ে নিশ্চিত",
              "প্রায় 1,586 ms",
            ],
            [
              "PrintEnd",
              "প্রায় 96 ms",
            ],
          ],
          "caption": "Router লেবেল, প্রথম আসল প্রিন্ট, 24 September 2026।",
        },
        "\"Transfer\" ছিল দুটি ভিন্ন জিনিসের যোগফল: আমাদের Bluetooth write, এবং page-এর শেষ স্বীকার করতে প্রিন্টারের যে সময় লেগেছে। এদের মালিক আলাদা। একটি আমাদের গতি-নিয়ন্ত্রণ (pacing), অন্যটি প্রিন্টারের buffering। এগুলো মেশানো থাকলে transfer সংখ্যার যেকোনো optimisation হতো অনুমাননির্ভর। তাই adapter এখন row-write-এর সময় ও PageEnd-acknowledgement-এর সময় আলাদাভাবে রেকর্ড করে, আর সেটআপ প্রতিটি command অনুযায়ী ভাগ করা, তাই পরের ধীর command নাম ধরে দেখা যায়।",
        "এই ভাগ আমাদের নিয়ন্ত্রণে থাকা সবচেয়ে বড় আইটেমটিও প্রকাশ করল। pacing প্রতিটি packet-এর পর 10 ms sleep করত, write নিজে যে সময় নিত তার ওপরে: 132 × 10 ms মানে সেই 2,294-এর ভেতরে 1,320 ms ইচ্ছাকৃত অলস সময়। pacer এখন একই 10 ms ন্যূনতম রাখে, তবে মাপে এক write-এর শুরু থেকে পরেরটির শুরু পর্যন্ত, তাই write-এর ভেতরে ইতিমধ্যে খরচ হওয়া সময় ব্যবধানের মধ্যে গণ্য হয়। প্রিন্টার এখনও কখনও 10 ms-এর চেয়ে কম ব্যবধানে packet পায় না।",
      ],
    },
    {
      "heading": "কোডের প্রতিটি অপেক্ষার audit",
      "body": [
        "কোনো timing বদলানোর আগে আমি source-এর প্রতিটি `setTimeout`, `setInterval`, sleep, delay ও poll তালিকাভুক্ত করেছি এবং প্রতিটি কেন আছে তা লিখে রেখেছি। বেশিরভাগই রয়ে গেছে, আর টেবিলে কারণ বলা আছে।",
        {
          "head": [
            "অপেক্ষা",
            "মান",
            "সিদ্ধান্ত",
          ],
          "rows": [
            [
              "acknowledgement ছাড়া write-গুলোর মাঝে",
              "10 ms, শুরু থেকে শুরু",
              "default হিসেবে রাখা; দ্রুততর mode শুধু প্রতি-run benchmark-এ",
            ],
            [
              "connect packet-এর পর",
              "প্রতি সংযোগে একবার 200 ms",
              "রাখা; কখনও প্রতি লেবেলে নয়",
            ],
            [
              "SetPageSize-এর আগে",
              "প্রতি page-এ 30 ms",
              "রাখা; দুটি reference থেকেই পাওয়া protocol-এর বৈশিষ্ট্য, একটি লেবেলের 1%-এর কম",
            ],
            [
              "page-counter poll-এর ব্যবধান",
              "40 ms (আগে ছিল 150 ms)",
              "কমানো: এটি শুধু ঠিক করে শেষ হওয়া page আমরা কত দেরিতে টের পাই",
            ],
            [
              "buffer ভর্তি থাকলে write retry",
              "4 ms, সর্বোচ্চ 30 বার",
              "রাখা; শুধু ব্যর্থতায় চলে",
            ],
            [
              "protocol reply-এর timeout",
              "600 থেকে 10,000 ms",
              "রাখা; ঊর্ধ্বসীমা, কখনও পুরোটা sleep করা হয় না",
            ],
            [
              "scanner-এর নিষ্ক্রিয়তায় সমাপ্তি",
              "120 ms",
              "রাখা; যে scanner Enter পাঠায় না তাদের জন্য বিকল্প ব্যবস্থা",
            ],
          ],
        },
        "উপসংহারটি কাজের ছিল ঠিক এ কারণেই যে তা একঘেয়ে। packet-এর ব্যবধান ও poll-এর ব্যবধান ছাড়া print path-এ protocol-এর প্রয়োজন ছাড়া কিছুই নির্দিষ্ট সময়ের জন্য sleep করে না। পাঁচ দিন পরে একই তালিকা একটি ভিন্ন সমস্যার নির্ণয় সহজ করে দিল: যখন একটি background tab ওই প্রতিটি অপেক্ষাকে এক সেকেন্ড পর্যন্ত লম্বা করে দিচ্ছিল, তখন কোন কোড সরাতে হবে তা স্পষ্ট ছিল, যেমন বর্ণনা আছে [background-tab throttling নিবন্ধে](/blog/chrome-background-tab-timer-throttling-web-worker)।",
      ],
    },
    {
      "heading": "audit-এ পাওয়া দুটি সমস্যা, যা গতি নিয়ে নয়",
      "body": [
        "diagnostics log প্রতিটি Bluetooth frame-এ আবার render হতো। status poll চলে প্রতি 40 ms-এ, তাই একটি প্রিন্টের সময় 2,000 লাইনের একটি তালিকা সেকেন্ডে প্রায় 50 বার আবার render হচ্ছিল। log পড়া React hook এখন নোটিফিকেশনগুলোকে প্রতি 120 ms-এ একটি render-এ একত্র করে। কর্মীরা যে পেজগুলো দেখেন সেগুলো কখনও log-এ subscribe-ই করে না।",
        "ডিভাইস বাছাইয়ের সময় একই প্রিন্টার আবার বাছলে একটি দ্বিতীয় `gattserverdisconnected` listener যোগ হতো, তাই পরে সংযোগ হারালে তা দুবার সামলানো হতো। listener এখন যোগ করার আগে সরিয়ে ফেলা হয়। এর কোনোটিই ধাপের সময়ে দেখা যায় না; দুটোই ধরা পড়েছে অপেক্ষা খোঁজার সময় একটি resource-এর প্রতিটি মালিকের কোড পড়তে গিয়ে।",
      ],
    },
    {
      "heading": "সফটওয়্যারের খরচ বনাম পদার্থবিদ্যা",
      "body": [
        "simulated প্রিন্টারের বিপরীতে একটি device label-এর সফটওয়্যার অংশের খরচ খুবই সামান্য: scan handler-এ 0.1 থেকে 0.3 ms, তাই scan field সঙ্গে সঙ্গে আবার খালি হয়; render ও rasterise করতে প্রায় 7 থেকে 12 ms, একটি session-এর প্রথম render-এ প্রায় 40 ms, এ কারণেই start-up-এ template-গুলো warm করা হয়; queue আর প্রিন্টার শুরুর মাঝে কিছুই নয়; এবং এর 179টি row packet তৈরির loop-এ প্রায় 4 ms।",
        "আসল প্রিন্টারে সময়টা protocol ও হার্ডওয়্যারের। packet-গুলো অন্তত 10 ms ব্যবধানে হলে 179টি packet-এর জন্য অন্তত 1.8 সেকেন্ড transfer লাগে, তারপর প্রিন্ট করতে প্রিন্টারের নিজস্ব সময় লাগে। সফটওয়্যার-নিয়ন্ত্রিত সবচেয়ে বড় আইটেম ছিল packet-এর ব্যবধান। সামগ্রিকভাবে সবচেয়ে বড় আইটেম প্রিন্টার নিজেই। continuous printing, অর্থাৎ অপেক্ষমাণ লেবেলগুলো একটি job হিসেবে পাঠানো, প্রতি লেবেলের সেটআপ ও সমাপ্তি সরিয়ে দেয়, প্রায় 470 ms, এবং আগেরটি প্রিন্ট হওয়ার সময়ই পরের লেবেল transfer হতে দেয়।",
      ],
    },
    {
      "heading": "হার্ডওয়্যার ছাড়া গতির কোনো দাবি নয়",
      "body": [
        "কোডে দ্রুততর সেটিং আছে: 5 ms pace, pacing ছাড়া write, batch করা job। Hardware test পেজে এগুলো একবারে একটি benchmark run-এর জন্য বাছাই করা যায় এবং ডিফল্টভাবে বন্ধ থাকে। নিয়ম হলো, একটি সেটিং default হয় কেবল তখনই, যখন আসল প্রিন্টারে দশটি লেবেলের একটি run সম্পূর্ণ, স্পষ্ট ও scan-যোগ্য বের হয়, দশে দশ। সেই run এখনও রেকর্ড করা হয়নি, তাই প্রথম মাপা লেবেলের বাইরে হার্ডওয়্যারে গতি বাড়ার কোনো দাবি করা হচ্ছে না।",
        "সফটওয়্যার অংশের নিজস্ব পাহারা আছে: simulator-এর বিপরীতে একটি baseline-বনাম-বর্তমান benchmark, যার বর্ণনা আছে [যে performance gate মিথ্যা সতর্কতা দেওয়া বন্ধ করেছে](/blog/benchmark-regression-gate-medians-noise-floor) নিবন্ধে। দুটি ভিন্ন জিনিস মাপে এবং কোনোটিই অন্যটির বিকল্প নয়।",
      ],
    },
  ],
};
