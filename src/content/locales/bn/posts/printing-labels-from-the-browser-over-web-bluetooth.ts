// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Web Bluetooth দিয়ে browser থেকে label print: RPOMS Print Engine",
  "seoTitle": "Web Bluetooth দিয়ে browser থেকে label print করা",
  "description": "Chrome থেকে সরাসরি NIIMBOT B1 Pro চালানো একটি scan-to-label workflow, কোনো vendor app বা backend ছাড়া। Protocol-এর কাজ, printer ছাড়া 116টি test, আর প্রথম আসল print-এর শিক্ষা।",
  "tags": [
    "Web Bluetooth",
    "TypeScript",
    "হার্ডওয়্যার",
    "Vite",
    "টেস্টিং",
    "বারকোড",
  ],
  "sections": [
    {
      "heading": "কাজটি",
      "body": [
        "RPOMS যে refurbishment line চালায়, সেখানে প্রতিটি router তার serial-এর barcode-সহ একটি label পায়, আর প্রতিটি pack করা box তার নম্বরের QR code-সহ একটি label পায়। Printer হলো NIIMBOT B1 Pro, একটি ছোট Bluetooth thermal printer যা 50 x 30 mm label নেয়। Vendor-এর পথ হলো তাদের নিজস্ব app, আর বাস্তবে সেটিকে খাওয়ানো একটি Excel sheet। আমি যে workflow চেয়েছিলাম তা হলো: একটি USB barcode scanner দিয়ে একটি serial scan করুন, আর একটি label বেরিয়ে আসবে। কোনো app নয়, কোনো spreadsheet নয়, মাঝখানে কোনো server নয়।",
        "Web Bluetooth এটি browser থেকে সম্ভব করে, তবে সত্যিকারের সীমাসহ: শুধু desktop-এ Chrome ও Edge, Firefox নয়, iPhone-এ কোনো browser নয়, আর page-কে HTTPS বা localhost থেকে serve করতে হবে। একটি printer-এর পাশে থাকা নির্দিষ্ট workstation-এর জন্য এই সীমাগুলো ঠিক আছে। Print engine হলো একটি স্বতন্ত্র Vite ও React app, production RPOMS-এ কিছু ছোঁয়ার আগে আলাদাভাবে বানানো ও যাচাই করা।",
      ],
    },
    {
      "heading": "যেসব layer একে অপরকে চেনে না",
      "body": [
        {
          "steps": [
            "USB স্ক্যানার",
            "ScannerService",
            "RouterPrintWorkflow",
            "TemplateService ও renderer",
            "PrintQueue",
            "B1 Pro-এর adapter",
            "Web Bluetooth",
            "প্রিন্টার",
          ],
          "caption": "Scanner কখনো Bluetooth ছোঁয় না; UI কখনো কোনো frame বা opcode দেখে না।",
        },
        "Device layer BLE link, শনাক্তকরণ, status আর print sequence জানে, এবং serial বা template সম্পর্কে জানা চলবে না। Print service হলো একটি FIFO queue, একবারে একটি job, যা printer-এ fault হলে job ধরে রাখে এবং আবার চালু হলে retry করে। Template service millimetre-এ JSON template রাখে, text, logo, Code 128, QR, line ও rectangle element আর `{{VARIABLE}}` binding-সহ, এবং Bluetooth সম্পর্কে জানা চলবে না। Renderer millimetre-কে dot-এ রূপান্তর করে এবং 300 dpi-তে 576-dot printhead-এর জন্য একটি one-bit raster তৈরি করে। Workflow-গুলো scan-কে template-এর সঙ্গে আর template-কে queue-এর সঙ্গে যুক্ত করে। UI শুধু একটি মাত্র `PrintEngine` object-এর সঙ্গে কথা বলে।",
        "Core-এর কিছুই React import করে না, আর DOM-এর ব্যবহার Web Bluetooth transport আর একটি browser-environment shim-এ সীমাবদ্ধ। এটাই বাকি প্রতিটি module-কে Node-এ চলতে দেয়, আর test এভাবেই সেগুলো চালায়।",
      ],
    },
    {
      "heading": "116টি test আর একটি নকল printer",
      "body": [
        "Protocol হলো packet: checksum-সহ একটি frame, একটি connect packet, শনাক্তকরণের read, তারপর raster data-র সারি যা বিষয়বস্তু অনুযায়ী দুইভাবে encode হয়, একটি page end আর একটি acknowledgement। এর সবই printer ছাড়া test করা যায়, এবং করা হয়। Test helper-এর একটি simulated B1 Pro শনাক্তকরণের উত্তরে সঠিক model id দেয়, ভুলটি প্রত্যাখ্যান করে, print sequence-এর হুবহু byte পরীক্ষা করে, error code ফেরত দেয়, আর job-এর মাঝপথে বন্ধ করে দেওয়া যায়, এটা প্রমাণ করতে যে queue job ধরে রাখে এবং আবার connect হলে কোনো label দ্বিগুণ না করে আবার print করে।",
        "অন্য suite-গুলো যাচাই করে barcode encoder, template validation আর raster, scanner service, box-range parser, serial থেকে model শনাক্ত করা router registry, template store-এর version আর import-export round trip, আর একটি performance suite যা প্রতিটি template-এর render সময়, raster byte ও packet সংখ্যার একটি table print করে। Router page-টিকে একটি আসল headless Chrome-এ simulated scanner keystroke দিয়েও চালানো হয়েছিল।",
        {
          "label": "নকলটি যা প্রমাণ করে",
          "text": "Simulated printer প্রমাণ করে যে আমাদের দিকটি নিজের সঙ্গে সামঞ্জস্যপূর্ণ। Printer একমত কি না তা প্রমাণ করে শুধু আসল hardware। Protocol document প্রতিটি তথ্যকে VERIFIED, REFERENCE বা UNVERIFIED tag দেয়, সেটি vendor file থেকে বা আমাদের নিজস্ব unit-এ নিশ্চিত করা হয়েছে, এমন একটি project জানিয়েছে যা আসল B1 Pro-তে যাচাই করেছে, নাকি এমন কিছু থেকে লেখা হয়েছে যা যাচাই করেনি, তার ওপর নির্ভর করে।",
        },
        "Protocol লেখা হয়েছিল vendor-এর নিজস্ব device data file আর দুটি open-source Web Bluetooth project-এর ভিত্তিতে, যারা আসল printer-এ তাদের কাজ যাচাই করেছিল। কোনো code copy করা হয়নি; যা পুনরায় ব্যবহার হয়েছে তা হলো আচরণের বর্ণনা।",
      ],
    },
    {
      "heading": "Scanner হলো খুব দ্রুত টাইপ করা একটি keyboard",
      "body": [
        "একটি USB barcode scanner হলো keyboard wedge: যে field-এ focus আছে তাতে serial টাইপ করে, তারপর Enter পাঠায়। তাই scanner service একটি input শোনে এবং Enter পেলে scan সম্পূর্ণ ধরে নেয়। নকশা এটাই ছিল। তারপর আসল scanner নিয়ে প্রথম দিনেই পরপর scan করা ছয়টি serial space দিয়ে আলাদা হয়ে একটি মানে পৌঁছাল এবং একটি অবৈধ serial হিসেবে প্রত্যাখ্যাত হলো। এই scanner Enter পাঠাচ্ছিল না।",
        "Service এখন নিচের যেকোনোটিতে scan সম্পূর্ণ করে: Enter বা numpad Enter, Tab, কিছু wedge driver-এর text হিসেবে ঢোকানো একটি line break, buffer-এ whitespace, অথবা machine-গতির টাইপের পর 120 ms নীরবতা, যেখানে প্রতিটি key 40 ms-এর কম ব্যবধানে এসেছে। Serial-এ কখনো whitespace থাকে না, তাই কয়েকটি serial ধারণ করা buffer ক্রম বজায় রেখে প্রতি serial-এ একটি scan-এ ভাগ হয়। মানুষের টাইপ কখনো idle নিয়মের যোগ্য হয় না, তাই কারও অর্ধেক টাইপ করা মান নিজে নিজে submit হয় না। একটি Scanner test page একটি scanner যে raw key পাঠায় তা দেখায়, কারণ পরের scanner আবার ভিন্ন হবে।",
      ],
    },
    {
      "heading": "প্রথম আসল print যা মাপল",
      "body": [
        "Router label হলো 132টি row packet, প্রায় 10.8 kB, আর render হয় আট থেকে দশ millisecond-এ। প্রথম hardware report-এ এটি transfer করতে প্রায় 2,294 ms দেখা গিয়েছিল, যার 1,320 ms ছিল ইচ্ছাকৃত: 132টি packet-এর প্রতিটির পর 10 ms-এর একটি sleep, write-এর সময়ের ওপর চাপানো। Pacer এখন write-গুলোর মধ্যে একই 10 ms ন্যূনতম ব্যবধান রাখে, কিন্তু যে write ইতিমধ্যে বেশি সময় নিয়েছে তাতে সেটি যোগ করে না। দ্রুততর setting আছে, ছোট pace, fast write, batching, আর Hardware page-এর একটি benchmark দশে দশটি ভালো label না দেখানো পর্যন্ত সেগুলো বন্ধ থাকে। সেই সংখ্যা না আসা পর্যন্ত hardware-এ গতি বৃদ্ধির কোনো দাবি করা হচ্ছে না।",
        "প্রথম print আরেকটি জিনিস শিখিয়েছিল: vendor app-এর বিপরীতে, প্রতিটি label-এর পর printer কাগজ বাইরে ঠেলে দিত এবং পরেরটির আগে আবার টেনে নিত। কারণ ছিল প্রতি label-এ একটি printer job। Continuous printing, অর্থাৎ অপেক্ষমাণ label-গুলো একটি job হিসেবে পাঠানো, এখন default।",
        {
          "head": [
            "আসল printer-এ যাচাই করা",
            "অবস্থা",
          ],
          "rows": [
            [
              "Connect, শনাক্তকরণ (model 4097, 300 dpi, 576-dot head)",
              "যাচাই করা হয়েছে",
            ],
            [
              "একটি router label, প্রতিটি acknowledgement-সহ পূর্ণ sequence",
              "যাচাই করা হয়েছে",
            ],
            [
              "Label-এর মান, copy, error code, power-cycle থেকে পুনরুদ্ধার, গতির benchmark",
              "Hardware-এ এখনো করা হয়নি",
            ],
          ],
          "caption": "24 September 2026 অনুযায়ী অবস্থা। প্রতিটি সারির software আচরণ simulator-এর বিপরীতে test করা।",
        },
      ],
    },
    {
      "heading": "RPOMS-এর সঙ্গে সীমানা",
      "body": [
        "এটি যাচাই হওয়ার সময় production RPOMS-এ হাত দেওয়া হয়নি। Integration-এর সীমানা হলো দুটি read-only data provider: একটি serial দিলে router-এর print data বা একটি not-found ফলাফল ফেরত দেয়; একটি box নম্বর দিলে box-টি ফেরত দেয়। Not-found একটি স্বাভাবিক ফলাফল, exception নয়: কর্মী একটি message দেখেন, কিছুই print হয় না, আর scan field আবার প্রস্তুত হয়। Authentication, আর কে template সম্পাদনা করতে পারবে, তা RPOMS-এর এখতিয়ার, আর সে কারণেই লেখার সময় স্বতন্ত্র app-টিতে কোনো login ছিল না।",
        "পুরো জিনিসটি কয়েক হাজার লাইনের framework-মুক্ত TypeScript আর একটি পাতলা UI। আপনি যদি browser থেকে hardware চালান, তাহলে যে দুটি সিদ্ধান্ত আমি আবার নেব তা হলো protocol layer-কে label কী তা জানে এমন যেকোনো কিছু থেকে মুক্ত রাখা, আর প্রতিটি protocol তথ্য কোথা থেকে জেনেছেন তা লিখে রাখা।",
        "এটি যে সিস্টেমকে সেবা দেয় তার বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে।",
      ],
    },
    {
      "heading": "হালনাগাদ: এটি লেখার পর যা বদলেছে",
      "body": [
        "এই লেখা engine-কে বর্ণনা করে সেপ্টেম্বর 2026-এর শেষে যেমন ছিল, যখন print পথ 116টি test আর একটি আসল label দিয়ে যাচাই করা হয়েছিল। এরপর engine-এ যোগ হয়েছে Google sign-in, device provisioning ও sync-সহ একটি ঐচ্ছিক Node.js ও PostgreSQL backend, device label-এর জন্য দ্বিতীয় একটি module, আর একটি relay page যা অন্য একটি web application-কে একটি খোলা workstation-এর মাধ্যমে print করতে দেয়। এটি print.rukon.dev-এ একটি self-hosted Ubuntu server-এ deploy করা, আর suite বেড়ে 218টি app test ও 26টি backend test হয়েছে।",
        "যা বদলায়নি: scan-to-print পথ এখনো কোনো network request করে না, আর RPOMS এখনো engine-কে data দেয় না। বর্তমান অবস্থা, কী live আর কী নয় তা-সহ, আছে [Print Engine কেস স্টাডি](/work/rpoms-print-engine)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
