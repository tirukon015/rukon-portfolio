// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Render করা raster-এর hash দিয়ে CI-তে label ডিজাইন স্থির রাখা",
  "description": "একটি Vitest পরীক্ষা, যা প্রতিটি label template-এর JSON ও তার হুবহু 1-bit print raster-এর hash নেয়, যাতে একটিমাত্র ছাপা বিন্দু সরানো যেকোনো পরিবর্তন build ও deploy ব্যর্থ করে।",
  "tags": [
    "Vitest",
    "Snapshot টেস্টিং",
    "Regression টেস্টিং",
    "CI",
    "Label প্রিন্টিং",
    "TypeScript",
  ],
  "seoTitle": "Raster hash পরীক্ষা দিয়ে label template স্থির রাখা",
  "sections": [
    {
      "heading": "প্রয়োজনীয়তা: ছাপা label একচুলও সরবে না",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) একটি 50 × 30 mm thermal printer-এ router ও box-এর label ছাপে। engine তৈরির আগেই router label-এর ডিজাইন চূড়ান্ত ছিল: লাইনে আগে থেকে থাকা label-গুলোর সঙ্গে এটি মিলত। পরের প্রতিটি পরিবর্তন, নতুন template editor, নতুন করে লেখা renderer, দ্বিতীয় একটি label module, একই নির্দেশ নিয়ে এসেছে: ছাপা output বদলানো চলবে না।",
        "\"সাবধানে থাকুন\" কোনো নিয়ন্ত্রণ নয়। renderer ঠিক সেই ধরনের কোড যেখানে নিরীহ দেখানো একটি refactor, rounding-এর পরিবর্তন, ভিন্নভাবে load হওয়া একটি font, যোগ হওয়া একটি default property, একটি barcode-কে এক বিন্দু ডানে সরিয়ে দেয়। code review-তে কেউ সেটা দেখে না। তাই নির্দেশটি একটি পরীক্ষায় পরিণত হলো। এই নিবন্ধে তার বর্ণনা, তাঁদের জন্য যাঁদের তৈরি করা output-এ, label হোক বা অন্য কিছু, pixel-নিখুঁত নিশ্চয়তা দরকার।",
      ],
    },
    {
      "heading": "পরীক্ষাটি কীসের hash নেয়",
      "body": [
        "প্রতিটি built-in template-এর জন্য পরীক্ষাটি আসল renderer দিয়ে template-টিকে তার নিজের সংরক্ষিত নমুনা ডেটাসহ render করে, তারপর চারটি জিনিস রেকর্ড করে:",
        {
          "head": [
            "যা রেকর্ড হয়",
            "যা ধরে",
          ],
          "rows": [
            [
              "createdAt ও updatedAt বাদে template JSON-এর SHA-256",
              "ডিজাইনে যেকোনো সম্পাদনা",
            ],
            [
              "print raster byte-এর SHA-256",
              "printer যা পাবে তাতে যেকোনো পরিবর্তন",
            ],
            [
              "Raster-এর প্রস্থ ও উচ্চতা",
              "জ্যামিতি বা printhead-এর পরিবর্তন, আরও স্পষ্ট বার্তাসহ",
            ],
            [
              "প্রতিটি element, id:type@x,y w×h আকারে",
              "সরানো বা আকার বদলানো element, ব্যর্থতার diff-এ পাঠযোগ্য",
            ],
          ],
        },
        "Raster hash-ই আসল। এটি নেওয়া হয় চূড়ান্ত 1-bit bitmap-এর ওপর, ঠিক সেই byte-গুলো যা row packet-এ ভাগ হয়ে Bluetooth দিয়ে পাঠানো হয়, কোনো preview ছবির ওপর নয়। শুধু এই স্তরেই \"label বদলায়নি\" একটি নির্ভুল বক্তব্য। মিলিমিটারের একটি template থেকে সেই raster কীভাবে তৈরি হয়, তা বর্ণনা করা আছে [576-dot printhead-এর জন্য label rasterise করা](/blog/rendering-labels-for-a-576-dot-thermal-printhead)-এ।",
        "অন্য entry-গুলো আছে ব্যর্থতা পড়া মানুষটির জন্য। শুধু hash না মিললে বোঝা যায় কিছু বদলেছে। element তালিকা জানায় কোন element সরেছে, আর JSON hash জানায় দায় template-এর না renderer-এর।",
        {
          "caption": "tests/templateRegression.test.ts থেকে।",
        },
        "দ্বিতীয় একটি, অনেক সরল পরীক্ষা router template-এর কাঠামো নাম ধরে নির্দিষ্ট করে: ঠিক পাঁচটি element, ক্রমানুসারে logo, rule, model, barcode ও serial, যেখানে model-এর লেখা `{{MODEL}}`-এ আর barcode ও serial-এর লেখা দুটিই `{{SERIAL}}`-এ bind করা। এটি ইচ্ছা করেই hash-এর সঙ্গে পুনরাবৃত্তি। baseline কখনো অসাবধানে নতুন করে তৈরি হলেও এটি সবচেয়ে গুরুত্বপূর্ণ পরিবর্তনে ব্যর্থ হবে, অর্থাৎ এমন barcode যা আর serial encode করে না।",
      ],
    },
    {
      "heading": "একই font দিয়ে Node-এ render করা",
      "body": [
        "পরীক্ষাটি ব্রাউজারে নয়, Node-এর অধীনে Vitest-এ চলে। renderer-এর শুধু একটি canvas দরকার, তাই পরীক্ষা `@napi-rs/canvas`-এর ওপর তৈরি একটি environment দেয় এবং browser build যে Roboto font ফাইলগুলো bundle করে সেগুলোই register করে, যাতে লেখার মাপ মেলে। এটি সম্ভব কারণ renderer কখনো সরাসরি DOM স্পর্শ করে না: এটি canvas factory আর image loader পায় inject করা environment হিসেবে।",
        {
          "label": "যে সীমা বলে রাখা দরকার",
          "text": "Hash স্থির করে Node canvas যা তৈরি করে তা। ব্রাউজারের canvas ভিন্ন একটি implementation, আর তাত্ত্বিকভাবে threshold-এর আগে এটি লেখাকে ভিন্নভাবে anti-alias করতে পারে। পরীক্ষাটি নিশ্চিত করে যে আমার কোড output বদলায়নি; এটি প্রমাণ করে না যে Node আর ব্রাউজার বিন্দুতে বিন্দুতে একমত। ব্রাউজারের দিক কভার করা হয় offline পরীক্ষার সময় একটি আসল headless browser-এ স্থির template render করে, যা যাচাই করে label-এ কালি আছে, এর hash মেলে কি না তা নয়।",
        },
      ],
    },
    {
      "heading": "Baseline হালনাগাদ করা হতে হবে একটি সচেতন কাজ",
      "body": [
        "Baseline হলো repository-তে commit করা hash-এর একটি JSON ফাইল। এটি না থাকলে পরীক্ষা এটি লিখে দেয় এবং পাস করে। একটি আসল ডিজাইন পরিবর্তন গ্রহণ করতে আপনি ফাইলটি মুছে আবার চালান। এটি ইচ্ছা করেই ঝামেলাপূর্ণ। একসঙ্গে অনেক snapshot হালনাগাদের পার্শ্বফল হিসেবে এটি ঘটতে পারে না, আর মুছে আবার তৈরি হওয়া ফাইলটি diff-এ দেখা যায়।",
        "আরও দুটি পাহারা baseline পরিবর্তনকে অলক্ষ্যে ঢুকে পড়তে দেয় না:",
        {
          "items": [
            "Test suite-এর পর CI baseline ফাইল ও `templates/` ফোল্ডারে `git diff --exit-code` চালায়। পরীক্ষা চালানোয় এর কোনোটি বদলালে job ব্যর্থ হয়।",
            "Deploy script অ্যাপ build করার আগে আলাদাভাবে freeze পরীক্ষা চালায়। পরীক্ষা যে label পরিবর্তন প্রত্যাখ্যান করে, তা দিয়ে server হালনাগাদ করা যায় না।",
          ],
        },
      ],
    },
    {
      "heading": "স্থির label না সরিয়ে নতুন feature যোগ করা",
      "body": [
        "Freeze নতুন renderer feature কীভাবে লেখা হবে তা নির্ধারণ করেছে। দ্বিতীয় একটি label module-এর যখন hyphen-এর পরে বা space-এ ভাঙা লেখা দরকার হলো, wrapping হলো text element-এর একটি opt-in property। যে template এটি সেট করে না, সেগুলো পুরোনো কোড পথে যায়, তাই চারটি স্থির template আগের মতোই render হয় এবং তাদের hash বদলায়নি। নতুন module নিজস্ব template store আর নিজস্ব built-in template-ও পেয়েছে, স্থির তালিকার বাইরে, আর এর কোনো template router label store-এ import করার চেষ্টা প্রত্যাখ্যান করা হয়।",
        "সেই নতুন label-এর নিজস্ব পরীক্ষা আছে, ভিন্ন ধাঁচে। এটি print raster থেকে QR code আবার পড়ে এবং module ধরে ধরে হুবহু input মানের encoding-এর সঙ্গে তুলনা করে। যে label-এর বিষয়বস্তু বদলায়, তার জন্য output সঠিক ডেটায় decode হয় কি না যাচাই করা একটি নমুনা স্থির রাখার চেয়ে বেশি কাজের।",
      ],
    },
    {
      "heading": "Freeze পরীক্ষা নিজের মধ্যেই যে bug খুঁজে পেল",
      "body": [
        "27 September 2026-এ কোনো template-এ কোনো পরিবর্তন ছাড়াই একটি Windows মেশিনে freeze পরীক্ষা ব্যর্থ হলো। fixture path তৈরি হয়েছিল `new URL(...).pathname` দিয়ে, যা Windows-এ `/C:/Users/...`-এর মতো কিছু দেয়, space-গুলো `%20` হিসেবে encode করা। Node সেই path খুলতে পারেনি, তাই পরীক্ষা নিজের baseline খুঁজে পায়নি। একই ভুল ছিল database migration runner-এও। সমাধান ছিল দুই জায়গাতেই `fileURLToPath`। hash অপরিবর্তিত ছিল, আর পরীক্ষাটি এখন Windows, macOS ও Linux-এ পাস করে।",
        "এটি মনে করিয়ে দেয় যে পাহারাদার পরীক্ষাও কোড। ভুল কারণে ব্যর্থ হওয়া freeze পরীক্ষা মানুষকে baseline মুছে ফেলতে শেখায়, আর ঠিক সেটাই আটকানোর জন্য এটি আছে।",
      ],
    },
  ],
};
