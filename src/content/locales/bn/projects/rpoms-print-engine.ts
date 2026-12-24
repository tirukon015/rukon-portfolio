// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "RPOMS Print Engine: Web Bluetooth দিয়ে label প্রিন্টিং",
  "fullName": "RPOMS refurbishment line-এর জন্য offline-first label প্রিন্টিং workstation",
  "tagline": "Router scan করুন, সঠিক label প্রিন্ট হবে: একটি browser অ্যাপ, যা মাঝখানে কোনো server ছাড়াই একটি Bluetooth thermal printer চালায়।",
  "summary": "TypeScript ও React-এ তৈরি একটি Progressive Web App, যা Chrome ও Bluetooth-যুক্ত যেকোনো PC-কে একটি NIIMBOT B1 Pro-এর label station-এ পরিণত করে। একটি USB scanner router-এর serial পড়ে, একটি prefix-ও-দৈর্ঘ্যের নিয়ম মডেলের নাম নির্ধারণ করে, একটি নির্দিষ্ট 50 by 30 mm template printer-এর raster-এ render হয় এবং একটি স্থায়ী Web Bluetooth session-এ প্রিন্ট হয়। প্রিন্টের পথ কখনো network ছোঁয় না, অ্যাপটি cache ও IndexedDB থেকে offline-এ চালু হয়, আর একটি Node.js ও PostgreSQL backend যোগ করে Google sign-in, device provisioning ও sync। Self-hosted একটি Ubuntu server-এ nginx-এর পেছনে deploy করা, সঙ্গে একটি দ্বিতীয় module যা প্রযুক্তি কোম্পানির inventory সিস্টেম ITMS-এর জন্য QR device label প্রিন্ট করে, এবং একটি link যার মাধ্যমে RPOMS চলমান engine tab-এ router label পাঠায়। আমার নিজস্ব স্বতন্ত্র প্রকল্প: 29 November 2026 তারিখে CI-তে 430টি অ্যাপ test পাস করেছে, এবং 10 November 2026 তারিখের শেষ যে CI run-এ backend test চলেছিল, তাতে 39টি backend test।",
  "hrOverview": {
    "valueProposition": "Offline-first browser workstation, যা production line-এ শূন্য server latency-তে একটি Bluetooth thermal printer চালায়।",
    "role": "একক ডেভেলপার",
    "roleScope": "Hardware protocol driver, Canvas 2D renderer, offline PWA ও backend",
    "context": "Enterprise Device Circularity Programme (hardware workstation হিসেবে)",
    "highlights": [
      "একটি scan-এই প্রিন্ট হওয়া browser workstation দিয়ে হাতে চালানো phone অ্যাপ ও spreadsheet বাদ দেওয়া হয়েছে",
      "Network call ছাড়াই barcode serial-এর prefix ও দৈর্ঘ্য থেকে deterministic মডেল শনাক্তকরণ",
      "গঠনগতভাবেই offline PWA architecture, যা service worker ও IndexedDB থেকে চালু হয় ও প্রিন্ট করে",
      "একটানা Web Bluetooth session ব্যবস্থাপনা, যা label-এর মাঝে কাগজ পিছিয়ে যাওয়া ও feed-এর ঝাঁকুনি দূর করে",
      "Canvas-first template editor, স্বয়ংক্রিয় raster hash freeze-সহ, যাতে physical label-এর অবস্থান নিশ্চিতভাবে ঠিক থাকে",
      "Self-hosted Ubuntu server-এ (nginx, systemd, PostgreSQL) deploy করা ও চালু, সঙ্গে Google sign-in, role-নিয়ন্ত্রিত admin পৃষ্ঠা, sign-in rate limiting ও একটি audit log",
      "একটি relay পৃষ্ঠার মাধ্যমে অন্য একটি web অ্যাপ্লিকেশন খোলা ও সংযুক্ত workstation-এ label পাঠাতে পারে, আর এভাবেই প্রযুক্তি কোম্পানির ITMS device label প্রিন্ট করে",
      "যাচাই: 29 November 2026 তারিখে CI-তে 430টি অ্যাপ test পাস এবং শেষ যে CI run-এ backend test চলেছিল (10 November) তাতে 39টি backend test, simulated printer, headless Chrome যাচাই ও PostgreSQL store test-সহ",
    ],
    "technologies": [
      "TypeScript",
      "React 19",
      "Web Bluetooth",
      "Canvas 2D",
      "IndexedDB",
      "Vite 8",
      "Workbox",
      "Vitest",
    ],
  },
  "role": "একক ডেভেলপার",
  "roleScope": "Hardware protocol driver, Canvas 2D renderer, offline PWA ও backend",
  "period": "September 2026 – বর্তমান (deploy করা; hardware যাচাই চলছে)",
  "affiliation": "Enterprise Systems ও Refurbishment Programme",
  "home": {
    "line": "একটি স্বতন্ত্র প্রিন্টিং সার্ভিস, যা Chrome-সহ যেকোনো PC-কে NIIMBOT B1 Pro-র লেবেল স্টেশনে পরিণত করে, যা RPOMS ও ITMS ব্যবহার করে।",
    "points": [
      "Web Bluetooth-এর মাধ্যমে ব্রাউজার থেকে প্রিন্টার; প্রিন্টের পথ অফলাইনেও কাজ করে",
      "একটি নির্দিষ্ট 50 × 30 mm টেমপ্লেটে বারকোড SKU ও group SKU QR লেবেল",
      "একটি relay পেজ, যার মাধ্যমে অন্য অ্যাপ্লিকেশনগুলো প্রিন্ট করে এবং আসল ফলাফল ফেরত পায়",
      "একটি self-hosted Ubuntu সার্ভারে Node.js, TypeScript ও PostgreSQL backend",
    ],
  },
  "ecosystem": {
    "label": "সম্পর্কিত সিস্টেম",
    "systems": [
      {
        "relation": "কোম্পানির inventory সিস্টেম, প্রিন্টিং integration live",
        "summary": "প্রযুক্তি কোম্পানির inventory ম্যানেজমেন্ট সিস্টেম, যা অন্য একজন ডেভেলপার তৈরি করেছেন এবং আমি সহায়তা করি। এটি এই engine-এর relay দিয়ে device label প্রিন্ট করে; 4 October 2026 তারিখে merge ও deploy করা হয়েছে।",
      },
      {
        "relation": "মূল সিস্টেম, RPOMS link দিয়ে router label",
        "summary": "RPOMS-এর Printing পৃষ্ঠা একটি নির্দিষ্ট নামের Print Engine tab খোলে এবং প্রতিটি সংরক্ষিত scan একটি first-party channel-এ label request হিসেবে পাঠায়; সংযুক্ত printer যে tab-এ আছে সেটি উত্তর দেয়। Engine-এর দিকে 19 October 2026 থেকে live।",
      },
    ],
  },
  "tech": [
    "TypeScript",
    "React 19",
    "Vite 8",
    "Web Bluetooth",
    "Canvas 2D",
    "IndexedDB",
    "Service worker (Workbox দিয়ে)",
    "Node.js 24",
    "PostgreSQL",
    "Google OpenID Connect দিয়ে sign-in",
    "nginx ও Ubuntu",
    "Vitest",
  ],
  "techGroups": [
    {
      "label": "Workstation অ্যাপ",
      "items": [
        "TypeScript",
        "React 19",
        "Vite 8",
        "Tailwind CSS v4",
        "Lucide icon",
      ],
    },
    {
      "label": "Print engine (framework-মুক্ত core)",
      "items": [
        "Web Bluetooth",
        "NIIMBOT B1 Pro-এর protocol",
        "Canvas 2D rendering",
        "Code 128 encoder",
        "qrcode",
        "Print queue",
        "Web Worker timer",
        "BroadcastChannel দিয়ে relay",
        "কাঠামোবদ্ধ tracing",
      ],
    },
    {
      "label": "Offline ও storage",
      "items": [
        "IndexedDB",
        "Service worker (vite-plugin-pwa ও Workbox দিয়ে)",
        "Web app manifest",
      ],
    },
    {
      "label": "Backend (ঐচ্ছিক)",
      "items": [
        "Node.js 24 http",
        "PostgreSQL (pg)",
        "PKCE-সহ Google OIDC",
        "HMAC-signed session",
        "Device token",
      ],
    },
    {
      "label": "Hosting",
      "items": [
        "নিজস্ব hardware-এ Ubuntu server",
        "nginx",
        "systemd",
        "Deploy, backup ও restore script",
      ],
    },
    {
      "label": "যাচাই",
      "items": [
        "Vitest",
        "fake-indexeddb",
        "Simulated printer",
        "Headless Chrome (DevTools protocol দিয়ে)",
        "GitHub Actions",
      ],
    },
  ],
  "highlights": [
    "একটি scan-এ একটি label প্রিন্ট: Enter scan সম্পন্ন করে, দ্বিতীয় কোনো click নেই, Fast mode-এ কোনো preview নেই এবং কোথাও serial খোঁজা হয় না",
    "মডেল শনাক্ত হয় prefix ও দৈর্ঘ্য দিয়ে, সবচেয়ে লম্বা prefix জেতে; অজানা serial হলে সেটিই জানানো হয় এবং কিছুই প্রিন্ট হয় না",
    "পুরো shift-এর জন্য একটি Bluetooth session: queue-তে থাকা label-গুলো একটি একটানা printer job হিসেবে যায়, এবং printer-এর page counter যেটি পার হয় সেটিকে সম্পন্ন চিহ্নিত করা হয়",
    "Printer গ্রহণ করেছে কিন্তু নিশ্চিত করেনি এমন job Uncertain চিহ্নিত হয় এবং একজন মানুষের সিদ্ধান্তের জন্য রেখে দেওয়া হয়; কোনো কিছুই কখনো স্বয়ংক্রিয়ভাবে আবার প্রিন্ট হয় না",
    "চালু থাকা চারটি label template একটি test দিয়ে freeze করা, যা এদের JSON ও render করা raster hash করে; ডিজাইনে পরিবর্তন হলে build ব্যর্থ হয়",
    "scan → print-এর মধ্যে কোনো কিছু network request করলে একটি guard test ব্যর্থ হয়",
    "Network বিচ্ছিন্ন অবস্থায় cache থেকে চালু ও render হয়, যা একটি স্বয়ংক্রিয় headless-Chrome test প্রমাণ করে, যে সংযোগ কেটে দিয়ে আবার reload করে",
    "Google হলো identity provider, RPOMS হলো কর্তৃপক্ষ: ব্যবহারকারীরা pending অবস্থায় শুরু করেন, administrator তাঁদের সক্রিয় করেন, আর workstation-গুলো বাতিলযোগ্য, hash করা device token দিয়ে provision হয়",
    "RPOMS link: একটি RPOMS পৃষ্ঠা একটি নির্দিষ্ট নামের engine tab খোলে, যা allow-list-এ থাকা RPOMS origin থেকে আসা label request-এর উত্তর নিজেই একটি first-party BroadcastChannel-এ দেয়; হারিয়ে যাওয়া উত্তরকে অজানা হিসেবে জানানো হয়, কখনো প্রিন্ট হয়েছে বলে নয়",
    "Category-ভিত্তিক template routing: একটি RPOMS print request-এ এমন একটি category থাকতে পারে যা একজন administrator একটি label template-এর সঙ্গে map করেছেন; category না থাকলে বা ব্যবহারযোগ্য না হলে label ডিফল্ট template দিয়ে প্রিন্ট হয় (27 থেকে 29 November 2026-এ যোগ করা)",
    "Release নিয়ন্ত্রিত: migration একটি আলাদা অনুমোদিত ধাপ, deploy-এর সময় service restart-এর আগে typecheck, test ও build চলে, restore কখনো live database drop করে না, এবং health endpoint deploy করা commit জানায়",
  ],
  "workflow": [
    "Router scan করুন",
    "Serial থেকে মডেল শনাক্ত",
    "Freeze করা template নির্ধারণ ও render",
    "যা প্রিন্ট হচ্ছে তার পেছনে queue-তে",
    "খোলা Bluetooth session-এ প্রিন্ট",
  ],
  "sections": [
    {
      "heading": "সংক্ষিপ্ত বিবরণ",
      "body": [
        "RPOMS যে refurbishment line চালায়, সেখানে প্রক্রিয়া করা প্রতিটি router-এ একটি sticker লাগে, যাতে মডেলের নাম এবং barcode হিসেবে serial নম্বর থাকে, আর প্যাক করা প্রতিটি বাক্সে QR code হিসেবে তার নম্বরসহ একটি sticker লাগে। Printer-টি একটি NIIMBOT B1 Pro, 50 by 30 mm label-এর জন্য একটি ছোট Bluetooth thermal printer। Print Engine হলো সেই workstation যা এই label-গুলো তৈরি করে: একটি Progressive Web App, যা Chrome বা Edge-এ চলে, Web Bluetooth দিয়ে printer-এর সঙ্গে যোগাযোগ করে, এবং internet না থাকলেও কাজ চালিয়ে যায়।",
        "এটি প্রথমে স্বতন্ত্রভাবে তৈরি হয়েছিল, RPOMS-এর জন্য একটি স্পষ্ট সীমানাসহ, যাতে দৈনন্দিন ব্যবহারে থাকা কোনো সিস্টেম না ছুঁয়েই printer protocol, label rendering ও queue test ও যাচাই করা যায়। 19 October 2026 থেকে RPOMS ওই সীমানা পেরিয়ে router label পাঠাচ্ছে।",
      ],
      "figures": [
        {
          "alt": "RPOMS Print Engine-এর Router পৃষ্ঠা: একটি বড় scan field, NIIMBOT B1 Pro Not connected লেখা একটি status card ও একটি Connect বোতাম, এবং পাশে একটি ফাঁকা print queue।",
          "caption": "কর্মীর পুরো screen: একটি scan field, printer-এর অবস্থা, queue। প্রযুক্তিগত কিছুই নেই।",
        },
      ],
    },
    {
      "heading": "সমস্যা",
      "body": [
        "এই printer-এর জন্য vendor-এর পথ হলো তাদের নিজস্ব phone অ্যাপ, যা বাস্তবে একটি spreadsheet থেকে তথ্য পেত, যেখানে serial থেকে মডেল বের করা হতো। অর্থাৎ প্রতিটি label-এর জন্য phone-এ একবার করে কাজ, আর মডেল নির্ধারণের যুক্তি একটি formula-তে। এটি এমন একজন কর্মীর সঙ্গে তাল মেলাতে পারে না যিনি একটির পর একটি router scan করেন, এবং প্রতিটি label-এর সঠিকতা হাতে তুলে লেখার ওপর নির্ভর করে।",
        "Requirement ছিল সোজাসাপ্টা: USB scanner দিয়ে একটি serial scan করুন, আর সঠিক label বেরিয়ে আসবে। একটানা, একটি সাধারণ PC-তে, scan ও printer-এর মাঝখানে কোনো vendor অ্যাপ, spreadsheet বা server ছাড়া।",
      ],
    },
    {
      "heading": "যে সীমাবদ্ধতাগুলো এর রূপ দিয়েছে",
      "body": [
        "Installer ছাড়া browser থেকে একটি Bluetooth printer-এ পৌঁছানোর একমাত্র উপায় Web Bluetooth, এবং এর কিছু সীমা আছে: কেবল desktop-এর Chromium browser, HTTPS বা localhost, এবং একটি native device chooser যা পৃষ্ঠা নিজে style করতে বা খুলতে পারে না। অ্যাপটি এই সীমাগুলোর বিরুদ্ধে নয়, এগুলোকে ঘিরেই ডিজাইন করা: chooser-টি Chrome-এর, আর এর আগে ও পরের সবকিছু অ্যাপের।",
        "Label-এর ডিজাইন শুরু থেকেই নির্দিষ্ট ছিল। Owner-এর কাছে এমন একটি template ছিল যা আগে থেকে ব্যবহৃত label-এর সঙ্গে মেলে, এবং পরের প্রতিটি পরিবর্তনের শর্ত ছিল physical output এক চুলও সরতে পারবে না। এই সীমাবদ্ধতা একটি test-এ পরিণত হয়েছে: চালু থাকা প্রতিটি template-এর JSON ও render করা raster একটি baseline-এর সঙ্গে hash করে মেলানো হয়, এবং যেকোনো পার্থক্যে suite ব্যর্থ হয়।",
        "প্রিন্টিংকে বাকি সবকিছু থেকে স্বাধীন হতে হতো। কোনো server বন্ধ থাকলে বা internet না থাকলে line থেমে যেতে পারে না, তাই scan থেকে printer পর্যন্ত গুরুত্বপূর্ণ পথটি গঠনগতভাবেই local, এবং একটি test প্রমাণ করে যে এটি কোনো network request করে না।",
      ],
    },
    {
      "heading": "এটি কীভাবে কাজ করে",
      "body": [
        "একটি input field-এর সঙ্গে যুক্ত scanner service Enter, Tab, whitespace, যুক্ত হওয়া line break বা মেশিন-গতির অক্ষরের পর একটি ছোট বিরতিতে scan সম্পন্ন করে, ফলে ভিন্ন suffix setting-এর scanner-গুলোও কাজ করে এবং কেউ হাতে type করলে তা কখনো স্বয়ংক্রিয়ভাবে submit হয় না। Workflow মডেল শনাক্ত করে, template নির্ধারণ করে এবং একটি promise chain-এ render করে, তাই একটি label প্রিন্ট হওয়ার সময় করা scan-গুলো হারিয়ে না গিয়ে ক্রমানুসারে প্রক্রিয়া হয়।",
        "শনাক্তকরণ একটি নিয়মের টেবিল: একটি serial prefix ও নির্দিষ্ট দৈর্ঘ্য একটি মডেল নির্ধারণ করে, এবং সবচেয়ে লম্বা মিলে যাওয়া prefix জেতে। ইচ্ছাকৃতভাবেই কোনো database-এ serial খোঁজা হয় না; কোনো নিয়মের সঙ্গে মিলে যাওয়া যেকোনো router-এর জন্য line প্রিন্ট করে, আর অজানা serial কেবল “No matching detection rule.” বার্তাটি দেখায়, আর কিছু নয়।",
        "Queue একটি printer session খোলা রাখে। Printer ব্যস্ত থাকার সময় অপেক্ষমাণ label-গুলো দুই পৃষ্ঠার look-ahead-সহ একটি একটানা printer job হিসেবে পাঠানো হয়, আর এটিই label-এর মাঝে কাগজ বেরিয়ে আবার পিছিয়ে যাওয়া বন্ধ করে। Driver printer-এর page counter poll করে জানায়; counter যে label পার হয় queue সেটিকে সম্পন্ন চিহ্নিত করে। Printer একটি job গ্রহণ করার পর link বিচ্ছিন্ন হলে counter যে label-গুলোতে পৌঁছায়নি সেগুলো Uncertain চিহ্নিত হয় এবং একজন মানুষের Reprint বা Discard বেছে নেওয়ার অপেক্ষায় থাকে।",
      ],
      "figures": [
        {
          "alt": "Detection rules পৃষ্ঠা: prefix, দৈর্ঘ্য ও মডেলের নামসহ নিয়ম যোগ করার একটি form, একটি test field যেখানে একটি serial তার prefix ও দৈর্ঘ্যসহ Enterprise Dual-Band Wi-Fi 6 Gateway-এর সঙ্গে মিলেছে দেখানো হচ্ছে, এবং বর্তমান নিয়মগুলোর একটি টেবিল।",
          "caption": "শনাক্তকরণের নিয়ম: prefix ও দৈর্ঘ্য, সবচেয়ে লম্বা prefix জেতে। Test field প্রিন্ট না করেই দেখায় একটি scan কোন মডেলে গিয়ে দাঁড়াবে।",
        },
      ],
    },
    {
      "heading": "Template editor",
      "body": [
        "Administrator-রা একটি canvas-first editor-এ template সম্পাদনা করেন: label পুরো screen জুড়ে থাকে, একটি ভাসমান icon toolbar দিয়ে text, ছবি, barcode, QR code, রেখা ও আয়তক্ষেত্র যোগ করা যায়, আর layer ও property-গুলো এমন drawer-এ থাকে যা চাওয়া না পর্যন্ত বন্ধ থাকে। নির্বাচিত element-এর ওপরে একটি contextual toolbar কেবল ওই element-এর control দেখায়। Field-গুলো সহজে পড়া যায় এমন chip হিসেবে দেখা যায়, Serial number ও Model, আর template-এর নিজস্ব syntax Advanced-এর নিচে রাখা।",
        "Editor কেবল administrator-এর draft পরিবর্তন করে। চালু থাকা template-গুলো কারও অগোচরে বদলাতে পারে না, কারণ freeze test প্রতিটি run-এ এদের render করা raster-কে গৃহীত baseline-এর সঙ্গে তুলনা করে।",
      ],
      "figures": [
        {
          "alt": "Router label canvas জুড়ে থাকা template editor: telecommunications provider-এর লোগো, divider, মডেলের text, Code 128 barcode ও serial-এর text। Label-এর ওপরে একটি ভাসমান toolbar এবং নিচে একটি zoom control।",
          "caption": "কিছু নির্বাচিত না থাকা অবস্থায় editor: label-টিই মূল, tool-গুলো ভাসমান।",
        },
        {
          "alt": "মডেলের text নির্বাচিত অবস্থায় template editor: font, আকার, bold ও alignment control-সহ একটি contextual toolbar, বাঁয়ে layers drawer খোলা, এবং ডানে properties drawer খোলা, যেখানে Model field একটি chip হিসেবে দেখা যাচ্ছে।",
          "caption": "মডেলের text নির্বাচন: একটি contextual toolbar, layers drawer, এবং template syntax-এর বদলে field chip-সহ inspector।",
        },
      ],
    },
    {
      "heading": "গঠনগতভাবেই offline",
      "body": [
        "প্রথম online visit একটি service worker install করে, যা template-এর প্রয়োজনীয় font ও লোগোসহ পুরো build cache করে। Template, শনাক্তকরণের নিয়ম, settings, প্রিন্টের ইতিহাস ও অপেক্ষমাণ পরিবর্তন workstation-এর IndexedDB-তে থাকে। এরপর কর্মী অ্যাপ খুলে কাজ করেন; network বিচ্ছিন্ন থাকলেও অ্যাপ cache থেকে চালু হয় এবং local ডেটা থেকে শনাক্ত, render ও প্রিন্ট করে।",
        "একটি স্বয়ংক্রিয় test এটি প্রমাণ করে: headless Chrome online অবস্থায় build করা অ্যাপ load করে, worker-এর জন্য অপেক্ষা করে, protocol স্তরে network কেটে দেয়, reload করে, এবং যাচাই করে যে Router পৃষ্ঠা চালু হয়, template cache থেকে render হয় এবং diagnostics প্যানেল Offline Ready জানায়।",
      ],
      "figures": [
        {
          "alt": "Administrator-এর System প্যানেলে Offline Ready: YES দেখাচ্ছে, সঙ্গে cached asset, service worker, local database, শনাক্তকরণের নিয়ম, template, Bluetooth, অপেক্ষমাণ sync ও শেষ sync-এর সারি, এবং header-এ একটি Offline নির্দেশক।",
          "caption": "Network কাটা অবস্থায় নেওয়া administrator-এর প্রস্তুতি-যাচাই: প্রিন্টের পথে যা দরকার তার সবকিছু local।",
        },
      ],
    },
    {
      "heading": "পরিচয়, provisioning ও sync",
      "body": [
        "একাধিক station-এর জন্য কোম্পানির নিজস্ব Ubuntu server-এ একটি ঐচ্ছিক backend Google sign-in, RPOMS authorisation, device provisioning ও synchronisation দেয়। Google হলো identity provider; কে প্রিন্ট করতে পারবেন তা RPOMS ঠিক করে। Allow-list-এ না থাকলে নতুন ব্যবহারকারী pending অবস্থায় শুরু করেন, একজন administrator তাঁকে সক্রিয় করেন, এবং প্রথম সক্রিয় login নীরবে workstation-কে একটি device পরিচয় ও একটি বাতিলযোগ্য, hash করা token দিয়ে provision করে। এরপর local session শেষ online যাচাইয়ের পর ত্রিশ দিন পর্যন্ত station-টিকে offline-এ ব্যবহারযোগ্য রাখে।",
        "Sync local-first এবং নিজস্ব timer-এ চলে, কখনো প্রিন্টের পথে নয়: আগে local write হয়, engine প্রিন্টের ইতিহাস ও সম্পাদনা push করে, তারপর server-এ নতুন version থাকলে configuration pull করে। Conflict policy লিখিত: template-এ timestamp অনুযায়ী last-writer-wins, হেরে যাওয়া local সম্পাদনা বিজয়ীর পাশে রাখা হয়; নিয়মে server-wins, local backup-সহ; settings কখনো sync হয় না। Backend URL না থাকলে অ্যাপ স্বতন্ত্রভাবে চলে, আর hardware-এর কাজ এভাবেই করা হয়।",
        "19 October-এর build-এর পর, 27 ও 28 November 2026 তারিখে sync আরও মজবুত করা হয়েছে। Server পাঁচবার প্রত্যাখ্যান করা একটি event park করা হয়: কারণসহ রেখে দেওয়া হয়, আর পাঠানো হয় না, এবং নতুন event-গুলোকেও আর আটকে রাখে না। Network ব্যর্থতা কখনো এর মধ্যে গণনা হয় না। যে workstation-এর কাছে এমন sync ডেটা আটকে আছে যা কখনো পাঠানো যাবে না, সেটি এখন অ্যাপের ভেতরে নিশ্চিতকরণসহ একটি action দেয়, যা না-পাঠানো sync ডেটা বাতিল করে server থেকে আবার sync করে, session, device পরিচয়, প্রিন্টের ইতিহাস ও settings অপরিবর্তিত রেখে।",
      ],
      "note": "Backend একটি fake identity provider ও in-memory store-এর বিপরীতে তৈরি ও test করা হয়েছিল, তারপর deploy করা হয়: এটি এখন nginx ও systemd-এর পেছনে একটি self-hosted Ubuntu server-এ চলে, PostgreSQL store ও Google sign-in configure করা, এবং এর health endpoint দুটোই জানায়। PostgreSQL store test-গুলো CI-তে একটি আসল Postgres 16-এর বিপরীতেও চলে। Production-এ sign-in, activation ও provisioning-এর একটি সম্পূর্ণ round trip এখনো রেকর্ড করা হয়নি।",
    },
    {
      "heading": "Device label ও অন্য অ্যাপ্লিকেশনের জন্য print relay",
      "body": [
        "দ্বিতীয় module-টি এসেছে ভিন্ন একটি সমস্যা থেকে। প্রযুক্তি কোম্পানির inventory ম্যানেজমেন্ট সিস্টেম ITMS-এর জন্য label প্রিন্টিং একটি সমস্যা হয়ে দাঁড়িয়েছিল, এবং আমার manager আমাকে এটি সমাধান করতে বলেন। Module-টি প্রতিটি device-এর barcode SKU-র একটি QR code তার group SKU ও লোগোসহ প্রিন্ট করে। এর নিজস্ব dashboard, quick ও direct print পৃষ্ঠা, job-এর ইতিহাস, printer, template ও settings আছে, এবং প্রতিটি module-এ access একজন super admin প্রতি ব্যবহারকারীর জন্য অনুমোদন করেন, যা server-এ বাধ্যতামূলক করা হয়।",
        "27 ও 28 November 2026 তারিখে তৃতীয় একটি কাজ যোগ করা হয়েছে, কেবল super administrator-দের জন্য: 50 by 30 mm label-এর জন্য একটি স্বতন্ত্র label designer, নিজস্ব template, print run ও ইতিহাসসহ। এটি কেবল local। এর ডেটা workstation-এই থাকে এবং কখনো synchronise হয় না, তাই এর কোনো server API নেই।",
        "অন্য web অ্যাপ্লিকেশনগুলো সরাসরি printer-এর সঙ্গে যোগাযোগ না করে একটি relay পৃষ্ঠার মাধ্যমে প্রিন্ট করে। Call করা সাইট label-এর ডেটা দিয়ে relay খোলে, relay একটি same-origin BroadcastChannel-এ job-টি সেই Print Engine tab-কে দেয় যার কাছে আগে থেকেই Bluetooth সংযোগ আছে, এবং একটি Web Lock নিশ্চিত করে যে ঠিক একটি খোলা tab-ই উত্তর দেয়। Relay printer-এর আসল ফলাফলের জন্য অপেক্ষা করে এবং তা ফেরত জানায়, আর কোনো printer সংযুক্ত না থাকলে বা queue থামানো থাকলে queue-তে রাখা job-কে প্রিন্ট হয়েছে বলে না জানিয়ে সরাসরি প্রত্যাখ্যান করে।",
        "ITMS-এ ওই integration-এর অন্য দিকটিও আমি তৈরি করেছি, যা কোম্পানির অন্য একজন ডেভেলপারের তৈরি একটি Next.js ও Supabase অ্যাপ্লিকেশন এবং যা আমি সহায়তা ও রক্ষণাবেক্ষণ করি: একটি ছোট print service যা SKU যাচাই করে relay খোলে, এবং নতুন-device form, device-এর বিস্তারিত ও device drawer-এ print বোতাম। Print Engine নিজে, এই module-সহ, আমার নিজস্ব স্বতন্ত্র ডেভেলপমেন্ট।",
      ],
      "note": "ITMS-এর পরিবর্তনগুলো 4 October 2026 তারিখে ITMS-এ merge ও deploy করা হয়েছে।",
    },
    {
      "heading": "যা ভুল হয়েছিল, এবং তা থেকে যা শিখেছি",
      "body": [
        "Printer label-এর মাঝে কাগজ বের করে আবার পিছিয়ে নিচ্ছিল। কারণ ছিল প্রতি label-এ একটি printer job; সমাধান ছিল look-ahead-সহ বহু-পৃষ্ঠার job, এবং একটানা প্রিন্টিং ডিফল্ট হয়ে যায়। কোনো timing-এর খুঁটিনাটি পরিবর্তনের চেয়ে device-এর নিজস্ব session মডেলের সঙ্গে মেলানো বেশি গুরুত্বপূর্ণ ছিল।",
        "একটি scanner Enter পাঠাত না, ফলে ছয়টি serial একটি মান হিসেবে এসে প্রত্যাখ্যাত হয়েছিল। কাঁচা key event রেকর্ড করা একটি scanner-test প্যানেল দেখিয়েছে device আসলে কী পাঠাচ্ছে, এবং scan service এখন scanner-গুলোর ব্যবহৃত যেকোনো suffix-এ scan শেষ করে।",
        "Offline build নীরবে কিছুই cache করছিল না। Worker সক্রিয় ছিল, cache ফাঁকা ছিল, আর reload করলে Chrome-এর error পৃষ্ঠা দেখা যাচ্ছিল। DevTools protocol দিয়ে service worker-এ যুক্ত হয়ে লোগোর জন্য একটি duplicate precache entry নিয়ে Workbox-এর একটি error ধরা পড়ে, যা একবার একটি glob দিয়ে এবং একবার সরাসরি তালিকাভুক্ত ছিল। Worker register হয়েছে কি না নয়, worker কী cache করেছে তা যাচাই করুন।",
        "একটি performance gate একই code-এর জন্য কয়েক millisecond-এর metric-এ regression চিহ্নিত করছিল। এই মাপের একক run হলো timer-এর jitter; gate এখন তিনটি run-এর median তুলনা করে এবং দশ millisecond-এর নিচের যেকোনো কিছু উপেক্ষা করে।",
        "Workstation-এর tab background-এ থাকলেই label-এর সময় প্রায় চার সেকেন্ড থেকে তেরো বা তার বেশি সেকেন্ডে বেড়ে যেত। Chrome লুকানো tab-এর timer ধীর করে দেয়, আর Bluetooth pacing ও status poll ছিল সাধারণ timer। এই অপেক্ষাগুলো এখন একটি নির্দিষ্ট Web Worker-এ চলে, যা একইভাবে ধীর করা হয় না: লুকানো tab-এ পঞ্চাশটি দশ-millisecond অপেক্ষা 49.5 সেকেন্ড থেকে 0.84-এ নেমে আসে, এবং label আবার প্রায় চার সেকেন্ডে ফেরে।",
      ],
    },
    {
      "heading": "Testing ও যাচাই",
      "body": [
        "430টি অ্যাপ test ও 39টি backend test printer ছাড়াই চলে: একটি simulated B1 Pro নথিভুক্ত protocol-এ কথা বলে, তাই framing, শনাক্তকরণ, প্রিন্টের ক্রম, error code, সংযোগ বিচ্ছিন্নতা থেকে পুনরুদ্ধার, queue, দুটি workflow, storage, offline প্রস্তুতি, auth, sync ও backend সবই Node-এ পরীক্ষা হয়। Template freeze test ও no-network guard এদের সঙ্গে চলে, freeze baseline বদলালে একটি GitHub Actions workflow ব্যর্থ হয়, এবং PostgreSQL store test-গুলো CI-তে একটি Postgres 16 service-এর বিপরীতে চলে। অ্যাপের সংখ্যাটি 29 November 2026-এর CI run থেকে; backend-এর সংখ্যাটি 10 November-এর, শেষ যে CI run-এ backend test চলেছিল।",
        "দুটি headless-Chrome script তা যাচাই করে যা unit test পারে না: offline boot, এবং desktop, tablet ও phone প্রস্থে editor-এর আচরণ। একটি benchmark টুল pre-build baseline ও বর্তমান tree-তে pipeline চালায় এবং regression হলে ব্যর্থ হয়।",
        "আসল printer-এ, 24 September 2026 তারিখের একটি session-এ B1 Pro সংযুক্ত হয়েছে, 576-dot head-সহ model 4097 হিসেবে নিজের পরিচয় দিয়েছে, এবং প্রতিটি acknowledgement-সহ একটি router label প্রিন্ট করেছে। Hardware-এ একাধিক label, scanner ও offline run হলো যাচাইয়ের পরবর্তী ধাপ, এবং অ্যাপ নিজেই সেগুলোর সময় রেকর্ড করে।",
      ],
      "figures": [
        {
          "alt": "Template editor, যেখানে template তালিকা বাঁয়ে একটি সরু icon rail-এ গুটিয়ে আছে, ফলে label canvas পুরো প্রস্থ পাচ্ছে।",
          "caption": "Headless UI যাচাই যে অবস্থাগুলো পরীক্ষা করে তার একটি: template তালিকা কেবল-icon rail-এ গুটানো, আর canvas প্রস্থ ফিরে পাচ্ছে।",
        },
      ],
    },
  ],
  "status": [
    {
      "label": "Scan থেকে প্রিন্ট, শনাক্তকরণ, queue, template, editor",
      "detail": "সম্পূর্ণ এবং automated suite দিয়ে কভার করা। আসল printer-এ একবার যাচাই করা: সংযোগ, শনাক্তকরণ এবং প্রতিটি acknowledgement-সহ একটি router label।",
    },
    {
      "label": "Physical printer-এ একটানা প্রিন্টিং",
      "detail": "বাস্তবায়িত এবং simulated printer-এর বিপরীতে test করা। B1 Pro-তে 10, 25, 50 ও 100-label run এবং scanner-ক্রমের run যাচাইয়ের পরবর্তী ধাপ; Hardware test পৃষ্ঠা সেগুলোর সময় রেকর্ড করে।",
    },
    {
      "label": "Offline boot ও প্রিন্টিং",
      "detail": "Cache ও IndexedDB থেকে boot স্বয়ংক্রিয় headless test দিয়ে প্রমাণিত। Printer সংযুক্ত অবস্থায় একই run এখনো রেকর্ড করা হয়নি।",
    },
    {
      "label": "Google sign-in, provisioning ও sync",
      "detail": "PostgreSQL store ও Google sign-in configure করে deploy করা, এবং CI-তে Postgres 16-এর বিপরীতে test করা। Production-এ sign-in, activation ও provisioning-এর একটি পূর্ণ round trip এখনো রেকর্ড করা হয়নি।",
    },
    {
      "label": "Device-label module ও print relay",
      "detail": "Engine-এর সঙ্গে deploy করা: QR device label, super admin-এর অনুমোদিত প্রতি-module access, এবং একটি relay পৃষ্ঠা যা printer-এর আসল ফলাফল call করা সাইটে ফেরত জানায়।",
    },
    {
      "label": "ITMS প্রিন্টিং integration",
      "detail": "Relay-এর মাধ্যমে নতুন-device form, device-এর বিস্তারিত ও device drawer থেকে প্রিন্ট। 4 October 2026 তারিখে ITMS-এ merge ও deploy করা (commit 0f67de6)।",
    },
    {
      "label": "Production-এ deployment",
      "detail": "29 September 2026 থেকে print.rukon.dev-এ live, এবং October থেকে print.neksdev.tech-এও, প্রতিটি hostname-এ sign-in-সহ, একটি self-hosted Ubuntu server-এ: nginx, একটি systemd service ও PostgreSQL। Health endpoint PostgreSQL store ও Google sign-in জানায়।",
    },
    {
      "label": "Release 1.0.1: একাধিক origin-এর RPOMS link",
      "detail": "9 November 2026 তারিখে release হয়েছে এবং print.rukon.dev-এ serve হচ্ছে (live অ্যাপ bundle 1.0.1 জানায়): একাধিক বিশ্বস্ত RPOMS origin, RPOMS-এর Printing পৃষ্ঠার উত্তর আসে এর খোলা Print Engine tab থেকে, এবং production engine local পৃষ্ঠার request প্রত্যাখ্যান করে। November-এর শেষের কাজ (category-ভিত্তিক template routing, স্বতন্ত্র label designer ও sync মজবুতকরণ) 1.0.1 tag-এর পরে master-এ আছে।",
    },
    {
      "label": "Dashboard, নিয়ন্ত্রিত deploy, অনুমোদিত migration",
      "detail": "RPOMS অংশসহ প্রতি-account পরিসংখ্যানের dashboard; deploy gate, আলাদাভাবে অনুমোদিত ধাপ হিসেবে migration, কখনো drop না করা restore এবং একটি update checker; 413 দিয়ে প্রত্যাখ্যাত sync push ভাগ করা হয় এবং অতিরিক্ত বড় event park করা হয়। 19 October-এর production build-এ আছে।",
    },
    {
      "label": "RPOMS-এ integration",
      "detail": "RPOMS link পৃষ্ঠা ও tab entry allow-list-এ থাকা RPOMS origin থেকে router label request-এর উত্তর দেয়, 19 October 2026 থেকে live; RPOMS-এর Printing পৃষ্ঠা এর 20 October release থেকে এটি ব্যবহার করছে।",
    },
  ],
  "limitations": [
    "Web Bluetooth মানে desktop বা Android-এ Chrome বা Edge; Firefox নেই, iPhone নেই।",
    "29 November 2026 পর্যন্ত master-এর CI run ব্যর্থ হচ্ছে: dependency audit ও backend typecheck ধাপ ব্যর্থ হয়, তাই typecheck-এর পরের backend test-গুলো চলে না, অন্যদিকে অ্যাপের typecheck, test ও build পাস করে।",
    "B1 Pro-তে আসল label প্রিন্ট হয়েছে, কিন্তু hardware-এ 10, 25, 50 বা 100-label run, scanner run বা offline run এখনো রেকর্ড করা হয়নি।",
    "Workstation-এর IndexedDB-তে থাকা device token ওই PC-তে local access থাকা যে কেউ পড়তে পারে; এর প্রতিকার হলো OS login ও server-এর দিক থেকে বাতিল করা।",
    "Repository-টি private। অনুরোধে access দেওয়া যেতে পারে।",
  ],
  "image": {
    "alt": "RPOMS Print Engine-এর wordmark",
  },
  "links": [
    {
      "label": "GitHub প্রোফাইল (Print Engine repository private)",
    },
    {
      "label": "লেখাটি পড়ুন",
    },
  ],
};
