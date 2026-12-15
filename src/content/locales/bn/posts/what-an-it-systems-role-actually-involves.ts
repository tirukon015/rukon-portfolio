// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একটি IT সিস্টেমস ভূমিকায় আসলে কী কী কাজ থাকে",
  "description": "শুধু কম্পিউটার ঠিক করার সংকীর্ণ ধারণার বাইরে, IT সিস্টেমসের কাজ প্রতিদিন কী কী জুড়ে থাকে তার একটি বাস্তবভিত্তিক বিবরণ।",
  "tags": [
    "IT সিস্টেমস",
    "IT সাপোর্ট",
  ],
  "sections": [
    {
      "heading": "একটি IT সিস্টেমস ভূমিকায় আসলে কী কী কাজ থাকে?",
      "body": [
        "একটি IT সিস্টেমস ভূমিকা পুরো ব্যবসা যে প্রযুক্তির ওপর চলে তার দায়িত্ব নেয়: হার্ডওয়্যার সাপোর্ট, সফটওয়্যার troubleshooting, সিস্টেম configuration, এবং ক্রমশ বেশি করে, ব্যবসা যে internal tool-গুলোর ওপর নির্ভর করে সেগুলো তৈরি বা রক্ষণাবেক্ষণ করা। কাজটি হলো এই অংশগুলোকে একসাথে সচল রাখা, এর কোনো একটির মালিক হওয়া নয়।",
      ],
    },
    {
      "heading": "একটি IT সিস্টেমস ভূমিকা কেন হার্ডওয়্যার, সফটওয়্যার ও অপারেশনস জুড়ে বিস্তৃত?",
      "body": [
        "বেশিরভাগ বর্ণনায় এই ভূমিকাকে 'কম্পিউটার ঠিক করে' পর্যন্ত চ্যাপ্টা করে ফেলা হয়, যাতে এর আসল কাজের বেশিরভাগটাই বাদ পড়ে যায়: একটি ব্যবসার সিস্টেম, হার্ডওয়্যার, সফটওয়্যার ও ডেটা কীভাবে একসাথে খাপ খায় তা বোঝা, এবং সেই পুরো চিত্রটিকে সচল রাখা।",
      ],
    },
    {
      "heading": "আমার কাজে এটি কেমন দেখায়",
      "body": [
        "আমার নিজের কাজের মধ্যে আছে হার্ডওয়্যার troubleshooting ও installation, ওয়েবসাইট ও সিস্টেম রক্ষণাবেক্ষণ, এবং RPOMS ডিজাইন ও তৈরি করা, যে অপারেশনাল সিস্টেমের ওপর একটি production line নির্ভর করে। এগুলো আলাদা আলাদা চাকরি নয়, এগুলো একটি ব্যবসার IT প্রয়োজনের পুরো stack জুড়ে থাকা একটিই ভূমিকা।",
        "RPOMS-এর পাশাপাশি, এই ভূমিকার মধ্যে আছে Laptop QC & SMBIOS Tool, refurbishment technician-দের জন্য একটি portable .NET Framework utility, এবং অন্য একজন developer-এর তৈরি একটি inventory সিস্টেমের জন্য label-printing integration।",
      ],
    },
    {
      "heading": "IT সিস্টেমসের কাজ স্তরে স্তরে কী কী জুড়ে থাকে?",
      "body": [
        "IT সিস্টেমসের কাজ ছয়টি স্তর জুড়ে থাকে, মানুষ যে ডিভাইস ব্যবহার করে সেখান থেকে শুরু করে ব্যবসা যে production সিস্টেমের ওপর নির্ভর করে সেখান পর্যন্ত। টেবিলে প্রতিটি স্তরের সাথে আমার নিজের কাজ থেকে একটি উদাহরণ দেওয়া হলো।",
        {
          "head": [
            "স্তর",
            "কাজটি কী",
            "আমার নিজের ভূমিকা থেকে উদাহরণ",
          ],
          "rows": [
            [
              "ডিভাইস ও ব্যবহারকারী",
              "Troubleshooting, installation, কাউকে আবার কাজে ফেরানো",
              "হার্ডওয়্যার troubleshooting ও installation",
            ],
            [
              "ওয়েবসাইট ও বিদ্যমান সিস্টেম",
              "যা ইতিমধ্যে চলছে তাকে সঠিক ও হালনাগাদ রাখা",
              "ওয়েবসাইট ও সিস্টেম রক্ষণাবেক্ষণ",
            ],
            [
              "অপারেশনাল spreadsheet",
              "একটি টিম যে sheet-গুলোর ওপর নির্ভর করে সেগুলোর formula, validation ও documentation",
              "Dynamic formula ও log করা status পরিবর্তনসহ একটি Excel stock tracker",
            ],
            [
              "নির্দিষ্ট উদ্দেশ্যে তৈরি ছোট tool",
              "বারবার করা কোনো manual যাচাই সরিয়ে দেয় এমন utility",
              "Refurbishment technician-দের জন্য একটি portable .NET Framework utility",
            ],
            [
              "Integration",
              "ভিন্ন ভিন্ন মানুষের তৈরি সিস্টেমগুলোকে যুক্ত করা",
              "অন্য একজন developer-এর তৈরি inventory সিস্টেমে label printing যোগ করা",
            ],
            [
              "Production সিস্টেম",
              "একটি line যে সিস্টেমের ওপর নির্ভর করে তা ডিজাইন, তৈরি ও পরিচালনা করা",
              "RPOMS, যে প্ল্যাটফর্মের ওপর একটি router-refurbishment line চলে",
            ],
          ],
        },
        "Spreadsheet স্তরটিকে সহজেই অবহেলা করা যায়, অথচ প্রায়ই এটিই ব্যবসাকে বয়ে নিয়ে চলে। একে code-এর মতো একই শৃঙ্খলায় দেখার বিষয়টি [Versioning an Operational Spreadsheet Like Software](/blog/versioning-an-operational-spreadsheet-like-software) লেখাটির বিষয়বস্তু।",
      ],
    },
    {
      "heading": "IT সিস্টেমস ভূমিকা কি IT সাপোর্ট বা software development-এর মতোই?",
      "body": [
        "এটি দুটোর সাথেই মেলে, কিন্তু কোনোটিই নয়। IT সাপোর্ট একজন মানুষের জন্য কার্যকর অবস্থা ফিরিয়ে আনে। Software development একটি specification অনুযায়ী প্রোডাক্ট তৈরি করে। IT সিস্টেমসের কাজ এ দুটোর মাঝখানে বিস্তৃত: কোন সমস্যার জন্য একটি tool দরকার তা ঠিক করে, সেই tool তৈরি বা integrate করে, এবং তারপর সেটিকে চালু রাখে।",
        "এই বিস্তার কাজে লাগে, কারণ সমস্যাগুলো পরস্পর যুক্ত। একটি হার্ডওয়্যার audit থেকে ডেটার সমস্যা বেরিয়ে আসতে পারে, যেমন generated stock prefix একই মেশিনের একাধিক refurbishment লুকিয়ে রেখেছিল, যা [Why Hardware Identity Matters](/blog/hardware-identity-vs-generated-stock-prefixes-refurbishment) লেখায় বর্ণনা করা হয়েছে। যিনি কেবল একটি স্তর দেখেন, তিনি এটি খুঁজে পেতেন না।",
      ],
    },
    {
      "heading": "একটি production সিস্টেমের দায়িত্ব এই ভূমিকায় কী যোগ করে?",
      "body": [
        "Release-এর পরের দায়িত্ব। একটি line যখন সফটওয়্যারের ওপর নির্ভর করে, তখন এই ভূমিকার মধ্যে আসে deployment, একটি staging environment, শুধু নেওয়া নয় বরং restore করে দেখা backup, এবং incident write-up। এগুলো [Why System Maintenance Matters After Deployment](/blog/why-system-maintenance-matters-after-deployment) লেখায় আলোচনা করা হয়েছে।",
      ],
    },
    {
      "heading": "IT সিস্টেমসের কাজে যিনি আসছেন, তাঁর কী আশা করা উচিত?",
      "body": [
        "হার্ডওয়্যার ও সফটওয়্যারের সমস্যা প্রায়ই পরস্পর যুক্ত। একটিকে ভালোভাবে নির্ণয় করতে সাধারণত দুটোই বুঝতে হয়।",
        "Internal tool তৈরি করাও IT সিস্টেমসের কাজ, সাপোর্ট ও রক্ষণাবেক্ষণ থেকে আলাদা কোনো বিভাগ নয়।",
        "Documentation ও স্পষ্ট যোগাযোগ technical সমাধানের মতোই গুরুত্বপূর্ণ, কারণ বেশিরভাগ সমস্যার সাথে এমন কেউ জড়িত থাকেন যিনি technical নন।",
      ],
    },
    {
      "heading": "উপসংহার",
      "body": [
        "IT সিস্টেমসের কাজ এর সুনামের চেয়ে অনেক বিস্তৃত ও গঠনমূলক। এটি যতটা ঠিক করার, ততটাই তৈরি ও রক্ষণাবেক্ষণ করার।",
      ],
    },
  ],
  "related": [
    {
      "label": "একটি প্রতিষ্ঠিত মালয়েশীয় প্রযুক্তি কোম্পানিতে আমার অভিজ্ঞতা",
    },
  ],
};
