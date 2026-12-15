// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Internal সফটওয়্যারের কেন ভালো UX দরকার",
  "description": "Public প্রোডাক্টের তুলনায় internal tool ডিজাইনে কম মনোযোগ পায়, অথচ যাঁরা এগুলো ব্যবহার করেন তাঁদের ব্যবহার না করে উপায় নেই।",
  "tags": [
    "UI/UX",
    "সফটওয়্যার ইঞ্জিনিয়ারিং",
    "Admin সিস্টেম",
  ],
  "sections": [
    {
      "heading": "Internal সফটওয়্যারের জন্য ভালো UX মানে কী?",
      "body": [
        "Internal সফটওয়্যারের জন্য ভালো UX মানে হলো কর্মীরা সারাদিন যে tool ব্যবহার করেন তাতে সেই একই যত্ন দেওয়া (স্পষ্ট layout, যুক্তিসঙ্গত default, কী ঘটেছে তা জানায় এমন error), যা একটি কোম্পানি একটি public প্রোডাক্টে দিত। মাপকাঠি হলো কম পরিশ্রমে কাজটি সঠিকভাবে হচ্ছে কি না, screen দেখতে কেমন তা নয়।",
      ],
    },
    {
      "heading": "Internal সফটওয়্যারের কেন ভালো UX দরকার?",
      "body": [
        "Tool বিভ্রান্তিকর হলে internal সফটওয়্যারের ব্যবহারকারীরা কোনো প্রতিযোগীর কাছে চলে যেতে পারেন না। সাধারণত একে এর ডিজাইনে কম বিনিয়োগ করার কারণ হিসেবে ধরা হয়, অথচ হওয়া উচিত উল্টোটা: তাঁরা প্রতিদিন এতে থাকবেন, তাই ঝামেলা দ্রুত জমে বাড়ে।",
      ],
    },
    {
      "heading": "RPOMS-এ এটি কীভাবে কাজ করে",
      "body": [
        "RPOMS-এর প্রতিটি admin screen একটি সাধারণ form না হয়ে floor-এর একটি নির্দিষ্ট কাজের (packing, delivery, registry) জন্য সীমাবদ্ধ, কারণ যাঁরা এটি ব্যবহার করেন তাঁরা বারবার সেই একটি কাজই করছেন, এবং interface-কে কাজের সাথে মিলতে হবে, database schema-র সাথে নয়।",
        "Scanning station প্রতিটি scan-এর জবাব দেয় success, duplicate ও error-এর জন্য একটি করে শব্দ দিয়ে, যাতে একজন operator প্রতিটির পর screen না দেখে router ও scanner-এর ওপর চোখ রাখতে পারেন।",
      ],
    },
    {
      "heading": "ইতিমধ্যে ব্যস্ত হাত ও চোখের জন্য ডিজাইন করুন",
      "body": [
        "একটি scanning station-এ operator একটি router ও একটি scanner ধরে থাকেন। প্রতিটি scan-এর পর screen-এর দিকে তাকানোই ধীর অংশ। RPOMS-এ ছয়টি scanning module জুড়ে audio feedback আছে: Intake, Acceptance, Refining, Packing, Delivery Loading এবং Dispatch। গৃহীত একটি ইউনিট একটি শব্দ পায়, আর প্রত্যাখ্যাত, assign না করা বা duplicate serial পায় আরেকটি ভিন্ন শব্দ। শব্দটি browser-এ synthesise করা হয়, তাই এটি network-এর জন্য অপেক্ষা করে না।",
        "একটি scanner-কে ঘিরে screen তৈরি করার নিজস্ব কিছু ফাঁদ আছে, যা [Building a Web Screen Around a Barcode Scanner](/blog/barcode-scanner-web-app-scan-paste-and-beep) লেখায় বর্ণনা করা হয়েছে।",
      ],
    },
    {
      "heading": "ভুল কাজটি কঠিন করুন, আর ইচ্ছাকৃত কাজটি সম্ভব রাখুন",
      "body": [
        "অজানা, গৃহীত নয় বা ইতিমধ্যে অন্য box-এ থাকা কোনো serial নিয়ে একটি packing box বন্ধ হবে না, যদি না ইচ্ছাকৃতভাবে জোর করে বন্ধ করা হয়। Scan করা load যে পরিমাণের জন্য delivery তৈরি হয়েছিল তার সাথে না মেলা পর্যন্ত delivery save করা যায় না। ধারণক্ষমতার কম অবস্থায় বন্ধ করা একটি box তালিকায় সে কথা জানায়। এর কোনোটিই আসল কারণ থাকা একজন supervisor-কে আটকায় না। এগুলো দুর্ঘটনা থামায় এবং ব্যতিক্রমটির একটি চিহ্ন রেখে দেয়।",
      ],
    },
    {
      "heading": "কী ভুল এবং কোথায় ঠিক করতে হবে, তা বলুন",
      "body": [
        {
          "items": [
            "Configuration-এর সমস্যাগুলো প্রতিটি প্রভাবিত module-এর একটি strip-এ এবং একটি Needs attention তালিকায় চিহ্নিত করা হয়, পাশে সমাধানসহ।",
            "কোনো rule চিনতে পারে না এমন একটি serial রেখে দেওয়া হয়, চিহ্নিত করা হয় এবং তালিকার শীর্ষে দেখানো হয়, নিঃশব্দে বাদ দেওয়া হয় না।",
            "একটি label printer-এ পাঠানোর পর উত্তর হারিয়ে গেলে status অজানা হিসেবে দেখানো হয়, কখনো save হয়নি হিসেবে নয়।",
            "যেখানে fallback অসৎ হতো, সেখানে screen শূন্যের মতো দেখায় এমন খালি ফলাফলের বদলে একটি আলাদা পড়া-যায়নি মান পায়।",
          ],
        },
        "সবগুলোর সাধারণ সূত্র হলো, সফটওয়্যার কখনো এমনভাবে অনুমান করে না যাতে সমস্যাটি এমন মানুষের কাছ থেকে লুকিয়ে যায় যিনি সেটি ঠিক করতে পারতেন।",
      ],
    },
    {
      "heading": "Internal UX এখনো যেখানে অসম্পূর্ণ",
      "body": [
        "শুধু dashboard অনূদিত। Admin panel কেবল English-এ, এবং দৈনিক report form একটি বিশাল component। Internal tool-ও তাদের ঘাটতি নিয়ে public tool-এর মতোই সততা পাওয়ার যোগ্য।",
      ],
    },
    {
      "heading": "বাস্তবে ভালো internal UX দেখতে কেমন?",
      "body": [
        "প্রতিটি screen ডিজাইন করুন কেউ আসলে যে কাজটি করছেন তাকে ঘিরে, ভেতরের data structure-কে ঘিরে নয়।",
        "Error যে মুহূর্তে ঘটে তখনই দেখান, ব্যবহারকারী বোঝেন এমন ভাষায়, একটি সাধারণ ব্যর্থতার বার্তা হিসেবে নয়।",
        "Tool-টি প্রতিদিন আসলে কীভাবে ব্যবহৃত হয় তা লক্ষ করুন। বাস্তব ব্যবহার এমন ঝামেলা প্রকাশ করে যা কোনো spec কখনো করবে না।",
      ],
    },
    {
      "heading": "উপসংহার",
      "body": [
        "Internal tool-এ ভালো UX থাকলে-ভালো এমন কিছু নয়। এটি হলো এমন tool যার সাথে মানুষকে লড়তে হয় আর এমন tool যা নিয়ে তাঁদের ভাবতেই হয় না, এই দুইয়ের মধ্যকার পার্থক্য।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
