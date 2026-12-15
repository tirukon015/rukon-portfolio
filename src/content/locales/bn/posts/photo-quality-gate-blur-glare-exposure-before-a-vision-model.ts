// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Vision model-এর আগে photo quality gate: raw pixel থেকে blur, exposure ও glare",
  "description": "RPOMS AI কীভাবে কোনো model call করার আগেই সাধারণ pixel হিসাব দিয়ে ঝাপসা, অন্ধকার, অতি-উজ্জ্বল ও glare-ভরা ছবি বাতিল করে, আর threshold কীভাবে calibrate করা হলো।",
  "tags": [
    "Computer Vision",
    "ছবির মান",
    "Blur শনাক্তকরণ",
    "TypeScript",
    "Laplacian",
    "Vision Model",
  ],
  "seoTitle": "Vision model-এর আগে image quality gate",
  "sections": [
    {
      "heading": "খারাপ ছবি কেন model দেখার আগেই থামাতে হবে",
      "body": [
        "এটি তাঁদের জন্য যাঁরা একটি photo upload-এর পেছনে vision model বসাচ্ছেন: একজন মানুষ ছবি তোলেন, একটি model সেটির বর্ণনা দেয়, আর পরবর্তী কোনো ধাপ সেই বর্ণনা অনুযায়ী কাজ করে। Model-কে যা দেওয়া হয় তা-ই সে বর্ণনা করবে। একটি ঝাপসা দাগ বা glare-এর রেখায় ভরা frame-ও বর্ণনা পায়, আর সেই বর্ণনা আত্মবিশ্বাসী শোনাতে পারে।",
        "[RPOMS AI](/work/rpoms-ai) casing-এর একটি মাত্র ছবি থেকে refurbished router-এর বাহ্যিক অবস্থা পরীক্ষা করে। Casing-গুলো চকচকে কালো plastic-এর। Gate-এর commit note-এ আমি যুক্তিটি লিখে রেখেছিলাম: উজ্জ্বল আলোয় সেই plastic-এর ওপর specular রেখা হুবহু scratch-এর মতো দেখায়, আর সেই ছবি পাওয়া একটি model আত্মবিশ্বাসের সঙ্গে এমন ক্ষতির বর্ণনা দেবে যা আসলে নেই। ভালো model এটি ঠিক করে না। ছবি বাতিল করলে ঠিক হয়।",
        "তাই pipeline-এর প্রথম ধাপ একটি quality gate যা কোনো model-ই ব্যবহার করে না। কোনো ছবি এতে ব্যর্থ হলে উত্তর হয় নির্দিষ্ট কারণসহ আবার ছবি তোলার অনুরোধ, আর কোনো inference চালানো হয় না। বৃহত্তর নকশা, যেখানে model শুধু পর্যবেক্ষণ করে আর নিয়ম সিদ্ধান্ত নেয়, তার বর্ণনা আছে [শুধু পর্যবেক্ষণ করে এমন একটি vision model](/blog/a-vision-model-that-only-observes)-এ। এই লেখা সামনের gate-টি নিয়ে।",
        {
          "steps": [
            "ছবি",
            "Decode",
            "Surface পরিমাপ",
            "Quality gate",
            "Vision model (শুধু ব্যবহারযোগ্য হলে)",
            "নিয়ম",
          ],
          "caption": "Quality gate ব্যর্থ হলে pipeline কোনো বিশ্লেষণ লেখে না, আর decision engine উত্তর দেয় \"retake photo\"।",
        },
      ],
    },
    {
      "heading": "সাধারণ pixel হিসাব থেকে চারটি পরিমাপ",
      "body": [
        "Gate decode করা ছবিকে লম্বা দিকে 512 pixel-এ ছোট করে, luma-তে রূপান্তর করে এবং কয়েকটি সংখ্যা মাপে। সবকিছুই সাধারণ typed-array হিসাব: কোনো native module নেই, কোনো WebAssembly নেই। ফলে একই code একটি Vercel function-এ, Vitest-এ এবং evaluation script-এ চলে।",
        "Sharpness হলো 4-neighbour Laplacian-এর variance। ধারালো ছবির edge-এ শক্তিশালী local second derivative থাকে, তাই response অনেক ওঠানামা করে। ঝাপসা ছবি মসৃণ, তাই variance ভেঙে পড়ে। Brightness হলো frame-এর গড় luma। Over-exposure হলো 250-এর ওপরের pixel-এর অনুপাত, অর্থাৎ পুরো সাদা হয়ে যাওয়া। মূল ছবির ছোট দিকটিও লেখা হয়, কারণ কিছু resolution surface-এর খুঁটিনাটি দেখানোর জন্য স্রেফ খুব কম।",
        {
          "caption": "নির্দিষ্ট 512 px কাজের আকারে Laplacian-এর variance, src/lib/analysis/quality.ts থেকে।",
        },
        "নির্দিষ্ট কাজের আকারটি গুরুত্বপূর্ণ। Laplacian variance scale-এর ওপর নির্ভর করে, তাই ছবি যে আকারে এসেছে সে আকারেই মাপলে একটি threshold ভিন্ন ভিন্ন ছবির জন্য ভিন্ন অর্থ বহন করত। আগে ছোট করলে খরচও নির্দিষ্ট থাকে। Raster toolkit একটি integral image থেকে box sum হিসাব করে, তাই radius যা-ই হোক প্রতিটি operation-এর খরচ O(pixels)।",
      ],
    },
    {
      "heading": "Glare, coverage ও obstruction-এর জন্য আগে বস্তুটি দরকার",
      "body": [
        "পুরো frame-এর সংখ্যা আপনাকে বলতে পারে না যে glare ঠিক সেই অংশে বসে আছে যা আপনার কাছে গুরুত্বপূর্ণ। একটি আলাদা surface-analysis ধাপ আগে device-টি খুঁজে বের করে: প্রধান অন্ধকার, বর্ণহীন অঞ্চল, যা পাওয়া যায় 110-এ সীমিত luma-র ওপর Otsu threshold আর একটি chroma সীমা থেকে, morphology দিয়ে পরিষ্কার করে। সেই mask থেকে এটি আরও তিনটি সংখ্যা জানায়।",
        {
          "items": [
            "Device coverage: frame-এর কতটা অংশ device দখল করে আছে।",
            "Inspectable fraction: silhouette-এর প্রান্ত, vent grid (ঘন অন্ধকার ছিদ্র) আর ছাপা logo (ঘন অতি-উজ্জ্বল কালি) বাদ দেওয়ার পর device-এর সমতল surface-এর কতটা বাকি থাকে। Vent ছিদ্রের মাঝের highlight আর সাদা ছাপা লেখা দুটোই হুবহু দাগের মতো দেখায়।",
            "Surface glare: সেই inspectable ভেতরের অংশে device এলাকার যে অনুপাত 235 luma-র চেয়ে উজ্জ্বল।",
          ],
        },
        "Gate এগুলো ব্যবহার করে কেবল তখনই যখন সত্যিই একটি device আছে। Coverage frame-এর 6%-এর নিচে হলে একমাত্র তোলা সমস্যা `no_device`। অন্যথায় এটি পরীক্ষা করে device পরীক্ষার জন্য খুব ছোট কি না (15%-এর নিচে), glare surface-এর 12% ছাড়িয়েছে কি না, আর surface-এর 12%-এর কম inspectable কি না।",
      ],
    },
    {
      "heading": "Threshold-গুলো, আর সেগুলো কোথা থেকে এল",
      "body": [
        {
          "head": [
            "পরীক্ষা",
            "Threshold",
            "তোলা সমস্যা",
          ],
          "rows": [
            [
              "ছোট দিক",
              "320 px-এর নিচে",
              "too_small",
            ],
            [
              "Laplacian variance",
              "40-এর নিচে",
              "blur",
            ],
            [
              "গড় luma",
              "35-এর নিচে",
              "too_dark",
            ],
            [
              "গড় luma বা পুরো সাদা হওয়া অনুপাত",
              "215-এর বেশি, অথবা 25%-এর বেশি pixel 250-এর ওপরে",
              "too_bright",
            ],
            [
              "Device coverage",
              "6%-এর নিচে",
              "no_device",
            ],
            [
              "Device coverage",
              "15%-এর নিচে",
              "too_far",
            ],
            [
              "Surface glare",
              "device-এর 12%-এর বেশি",
              "glare",
            ],
            [
              "Inspectable fraction",
              "12%-এর নিচে",
              "obstructed",
            ],
          ],
          "caption": "QUALITY_THRESHOLDS, quality-1.0.0 হিসেবে versioned। এগুলো ছবির মান সীমিত করে। এগুলো গ্রহণযোগ্যতার মানদণ্ড নয়।",
        },
        "Gate-এর প্রথম version-এ এই threshold-গুলো null ছিল, আর একমাত্র প্রয়োগ করা নিয়ম ছিল resolution। আমার যুক্তি commit message-এ আছে: অনুমান করা যে threshold ভালো ছবি বাতিল করে, তা ছবি তোলা মানুষদের gate-এর সঙ্গে লড়াই করতে শেখায়, আর যেটি খারাপ ছবি গ্রহণ করে তা নিঃশব্দে পরের সবকিছু বিষিয়ে দেয়।",
        "এরপর আসল উপাদানের ওপর সেগুলো calibrate করা হলো। Programme-এর লিখিত মানদণ্ডের সঙ্গে তেরোটি হাতে-ধরা reference ছবি আসে। এর প্রতিটিকে gate পার করতে হবে, আর একই ছবির ঝাপসা, অন্ধকার করা, অতি-উজ্জ্বল ও device-বিহীন কপিগুলোকে ব্যর্থ হতে হবে, প্রতিটি সঠিক কারণে। `quality.test.ts` মূল ছবি থেকে সেই নিম্নমানের কপিগুলো তৈরি করে (একটি box blur, একটি brightness map, একটি একরঙা frame) এবং প্রতিটি পরিবর্তনে দুই অংশই আবার পরীক্ষা করে। কোনো threshold সামান্য বদলালে যদি কোনো অংশ ভাঙে, suite ব্যর্থ হয়।",
        {
          "label": "Calibration-এর সীমা আছে",
          "text": "তেরোটি ছবি একটি ছোট calibration set, আর এর কোনোটিই আসল inspection station থেকে আসেনি। Gate-টি স্পষ্টভাবে অব্যবহারযোগ্য জিনিস বাতিল করার জন্য সাজানো। সেরা ছবি খোঁজার জন্য সাজানো নয়। আসল station-এর ছবির বিপরীতে আবার calibrate করার কাজ এখনো বাকি।",
        },
      ],
    },
    {
      "heading": "Gate যা ধরেছিল",
      "body": [
        "22 September 2026-এর পুনরাবৃত্তিযোগ্য evaluation-এ চারটি নিম্নমানের control ছিল, প্রতিটির প্রত্যাশা \"গ্রহণ করা যাবে না\"। একটি বাতিল reference-এর scratch-এর ওপর glare এঁকে দেওয়া হয়েছিল। দ্বিতীয় একটি বাতিল reference এত ঝাপসা করা হয়েছিল যে তার scratch অদৃশ্য হয়ে যায়। একটি গৃহীত reference-এর উজ্জ্বলতা 7%-এ নামানো হয়েছিল। চতুর্থটি ছিল router-বিহীন একটি ফাঁকা frame। চারটিই model-এ পৌঁছানোর আগে quality gate-এ PHOTO_QUALITY_FAILED হিসেবে থেমে গেছে।",
        "প্রতিটি ব্যর্থতা সহজ ভাষায় আবার ছবি তোলার পরামর্শও দেয়। `QUALITY_ISSUE_TEXT` প্রতিটি সমস্যাকে এমন একটি বাক্যে map করে যার ভিত্তিতে সাধারণ মানুষ কাজ করতে পারেন, যেমন \"The router is too small in the frame, move closer\" বা \"Strong glare is hiding part of the surface\"। যে retake অনুরোধ সমস্যার নাম বলে, তা একটি সাধারণ error-এর চেয়ে ভালো দ্বিতীয় ছবি পায়।",
      ],
    },
    {
      "heading": "একই pixel, ভিন্ন কাজে",
      "body": [
        "Surface ধাপটি সমতল surface-এ উজ্জ্বল অবশিষ্ট দাগও জানায়। এগুলোকে সস্তা defect detector হিসেবে ব্যবহার করার লোভ হয়েছিল। আমি তেরোটি reference-এ বৃত্ত আঁকা অঞ্চলের বিপরীতে এগুলোর হিসাব করলাম, আর শনাক্ত হওয়া প্রায় পাঁচটি দাগের মধ্যে মাত্র একটি কোনো বৃত্তের ভেতরে পড়েছিল। ছবির মান মাপতে আর একজন administrator-কে surface কোথায় উজ্জ্বল ছিল তা দেখাতে এটুকু যথেষ্ট। কোনো unit গ্রহণ বা বাতিল করার জন্য এটি একেবারেই যথেষ্ট নয়, তাই decision engine কখনো এগুলো পড়ে না।",
        "এই gate থেকে আমি এই সাধারণ শিক্ষাই নেব। Deterministic image পরিমাপ \"কেউ কি এই ছবি বিচার করতে পারবে?\" প্রশ্নের উত্তরে নির্ভরযোগ্য, আর \"এই বস্তুতে কী সমস্যা?\" প্রশ্নে অনির্ভরযোগ্য। এগুলোকে প্রথম প্রশ্নেই রাখুন, তাহলে model-কে কেবল সেই ছবি নিয়েই জিজ্ঞেস করা হবে যা জিজ্ঞেস করার মতো।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রকল্প",
    },
    {
      "label": "শুধু পর্যবেক্ষণ করে এমন একটি vision model",
    },
  ],
};
