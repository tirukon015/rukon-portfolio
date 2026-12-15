// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Spreadsheet-এর ভেতরেই একটি user guide লেখা",
  "description": "একটি stock tracker-এর workbook-এর ভেতরের guide: formula, drop-down ও free-text column-এর রঙের সংকেত, sheet ধরে ধরে উদ্দেশ্যের তালিকা, এবং guide কীভাবে তার বর্ণিত formula থেকে সরে গেল।",
  "tags": [
    "Excel",
    "ডকুমেন্টেশন",
    "অভ্যন্তরীণ টুল",
    "ইউজার গাইড",
    "ডেটার মান",
  ],
  "seoTitle": "অ-প্রযুক্তিগত ব্যবহারকারীদের জন্য Excel tracker-এর নির্দেশিকা",
  "sections": [
    {
      "heading": "সমস্যা: formula-ভরা sheet দেখতে অন্য যেকোনো sheet-এর মতোই",
      "body": [
        "একজন ব্যবহারকারীর কাছে formula-যুক্ত cell আর টাইপ করার cell দেখতে একই রকম। একটি operational workbook-এ এটি বিপজ্জনক। এক row-এ formula-র ওপর টাইপ করলে সেই unit-এর barcode SKU ভেঙে যায়, এবং কিছুই সতর্ক করে না। অভ্যন্তরীণ Stock Tracker যাঁরা ব্যবহার করতেন, তাঁরা ছিলেন receiving কর্মী, technician, e-commerce দল ও ব্যবস্থাপনা, spreadsheet নির্মাতা নন। tracker-কে file-এর ভেতরেই তাঁদের জানাতে হতো কোন cell-গুলো তাঁদের।",
        "আমি tracker-টিতে কাজ করেছি ও রক্ষণাবেক্ষণ করেছি (project পেজ: [/work/itms](/work/itms))। এর change log-এ দেখা যায় একটি \"User Guide\" ও একটি \"How to add drop down\" guide যোগ হয়েছিল 3 September 2025-এ, 1 July-এ tracker চালু হওয়ার দুই মাস পরে। এই লেখা বর্ণনা করে guide-টি কী ভালো করেছিল, এবং একটি জিনিস যা এটি টিকে থাকতে পারেনি: workbook-এর পরের পরিবর্তন।",
      ],
    },
    {
      "heading": "Column-এর ধরনের জন্য রঙের সংকেত",
      "body": [
        "guide-এর সবচেয়ে কাজের অংশ হলো চার row-এর একটি সংকেত-তালিকা। কাজের sheet-গুলোর প্রতিটি column header চারটি রঙের একটিতে ভরা, এবং guide বলে প্রতিটি রঙের অর্থ কী ও ব্যবহারকারীর কী করা উচিত:",
        {
          "head": [
            "Header-এর ধরন",
            "ব্যবহারকারীর যা করা উচিত",
          ],
          "rows": [
            [
              "Formulated",
              "কিছুই overwrite বা পরিবর্তন করবেন না; formula নিজে থেকেই চলে।",
            ],
            [
              "Drop Down",
              "তালিকা থেকে বেছে নিন। কোনো মান না থাকলে \"How to add drop down\" sheet অনুসরণ করুন, এবং তাতে কাজ না হলে রক্ষণাবেক্ষণকারীকে জিজ্ঞাসা করুন।",
            ],
            [
              "Free Text",
              "যা দরকার লিখুন।",
            ],
            [
              "Informational",
              "formula-যুক্ত একটি নির্দেশক cell। এটি লাল হলে barcode SKU barcode হিসেবে print করার জন্য বেশি লম্বা: free-text model-number cell-টি ছোট করুন।",
            ],
          ],
          "caption": "tracker-এর User Guide sheet থেকে নিজের ভাষায়।",
        },
        "এটি কাজ করে, কারণ ব্যবহারকারী প্রতিটি screen-এ যা দেখেন, অর্থাৎ header-এর রং, তা দিয়েই এটি কার্যকর হয়, যা মনে রাখতে হয় তা দিয়ে নয়। এটি একটি নিয়মকে একটি কাজেও পরিণত করে। \"Formula column ছোঁবেন না\" একটি পরামর্শ। \"এই header রঙের যেকোনো column ছেড়ে দিন\" একটি নির্দেশনা। Informational ধরনটি সবচেয়ে চতুর: একটি formula, যার একমাত্র কাজ এমন একটি সমস্যা সম্পর্কে সতর্ক করা, যা আরেকটি formula পরে, label printer-এ গিয়ে, ঘটাবে।",
      ],
    },
    {
      "heading": "প্রতিটি sheet কার জন্য তা বলুন",
      "body": [
        "guide-এর বাকি অংশ sheet ধরে ধরে এগোয়, এবং প্রতিটি অংশ শুরু হয় sheet-টি কার জন্য তা দিয়ে। Receiving হলো যেখানে প্রতিটি নতুন unit শুরু হয়। e-commerce summary \"for E-Comm summary view only\"। sold তালিকা ও দৈনিক update \"meant for management view\"। Sold বাটন \"meant to be used by the Front Office (E-Comm)\"। প্রতি sheet-এ সেই এক লাইন একজন নতুন ব্যবহারকারীর আসল প্রশ্নের উত্তর দেয়, \"আমার কি এখানে থাকার দরকার আছে?\", অন্য কিছু পড়ার আগেই।",
        "যেখানে এটি কোনো ব্যবস্থা ব্যাখ্যা করে, সেখানে ব্যবহারকারীর ভাষায় করে, formula নয়, উদাহরণ দিয়ে। কোনো ধাপে কাটানো সময়ের বর্ণনা এরকম: status hardware থাকলে এবং দশ মিনিট পরে software চিহ্নিত হলে, সেই দশ মিনিট hardware-এর খাতায় রেকর্ড হয়। এই বাক্যটি [VBA দিয়ে Excel-এ প্রতিটি status পরিবর্তন log করা](/blog/logging-status-changes-in-excel-with-vba-to-measure-stage-time) লেখায় বর্ণিত logging macro-কে macro-র চেয়েও ভালোভাবে ব্যাখ্যা করে।",
        "সবচেয়ে গুরুত্বপূর্ণ কিছু নির্দেশিকা guide sheet-এ একেবারেই নেই। update sheet-এ scan box-এর পাশে বড় হাতের অক্ষরে একটি note আছে: scan করার আগে সবসময় নিশ্চিত করুন cursor scan cell-এ আছে। একটি barcode scanner আসলে একটি keyboard, এবং যে cell বাছাই করা আছে তাতেই টাইপ করে। সেই সতর্কবার্তা ঠিক সেখানেই থাকার কথা, যেখানে ভুলটি ঘটে।",
      ],
    },
    {
      "heading": "রক্ষণাবেক্ষণের কাজও শেখানো",
      "body": [
        "দ্বিতীয় guide-টি drop-down তালিকায় মান যোগ করার জন্য screenshot-নির্ভর, ধাপে ধাপে একটি নির্দেশনা, যেখানে উদাহরণ হিসেবে একটি নতুন brand ও একটি placeholder model ব্যবহার করা হয়েছে। এটি আছে কারণ reference তালিকাগুলো শুধু রক্ষণাবেক্ষণকারী নয়, ব্যবহারকারীদেরও বাড়ানোর কথা ছিল, এবং এগুলোর পেছনের ব্যবস্থা, named range থেকে তৈরি নির্ভরশীল তালিকা, ব্যবহারকারীরা নিজে থেকে আবিষ্কার করতেন না। কেন সেই ব্যবস্থায় দুটি আলাদা পদ্ধতি লাগত, তা আছে [INDIRECT ও named range দিয়ে নির্ভরশীল drop-down](/blog/dependent-drop-down-lists-excel-indirect-named-ranges) লেখায়।",
        "স্পষ্টতই নকল একটি মান দিয়ে উদাহরণ দেওয়া একটি ভালো অভ্যাস। ব্যবহারকারীরা আসল data সম্পাদনা না করেই অনুসরণ করতে পারেন, এবং screenshot-এর কোন অংশ উদাহরণ তা পরিষ্কার থাকে।",
      ],
    },
    {
      "heading": "যেখানে guide workbook থেকে সরে গেল",
      "body": [
        "April 2026-এর কপি তার নিজের guide-এর সঙ্গে মিলিয়ে পড়লে তিনটি জায়গা দেখা যায়, যেখানে লেখা আর যুক্তির সঙ্গে মেলে না:",
        {
          "items": [
            "guide বলে barcode SKU model-এর প্রথম তিনটি অক্ষর এবং model number-এর প্রথম চারটি অক্ষর নেয়। formula model-এর প্রথম চারটি অক্ষর এবং পুরো model number নেয়।",
            "guide বলে একটি quality column Pending বা Ready হলে check status তৈরি হয়। formula এটি সেট করে যখন row-এর সাতটি specification cell-ই ভরা থাকে।",
            "guide নির্দিষ্ট scan ও lookup cell-এর নাম দেয়। scan-and-update flow পরে নিজস্ব sheet-এ সরানো হয়েছিল (change log-এর January 2026-এর revamp), এবং formula এখন যে cell-গুলো পড়ে সেগুলো ভিন্ন।",
          ],
        },
        "এর কোনোটিই অবাক করার মতো নয়। guide-টি একবারই লেখা হয়েছিল, সংস্করণ 1.6 হিসেবে, এবং workbook সংস্করণ 1.7 ও 1.8 জুড়ে বদলাতে থাকে। formula বদলানোর সময় কেউ guide sheet পড়েন না, তাই guide কখনো হালনাগাদ হয়নি।",
      ],
    },
    {
      "heading": "আমি ভিন্নভাবে যা করতাম",
      "body": [
        "তিনটি অভ্যাস guide-টিকে সৎ রাখত, এবং এগুলো শুধু spreadsheet নয়, যেকোনো অভ্যন্তরীণ tool-এ প্রযোজ্য:",
        {
          "items": [
            "বাস্তবায়ন নয়, নিয়ম বর্ণনা করুন। \"SKU হলো serial, তারপর একটি ছোট model code, model number, CPU ও generation\" তিন অক্ষর থেকে চার অক্ষরে পরিবর্তনের পরও টিকে থাকে। \"প্রথম তিনটি অক্ষর\" টেকে না।",
            "মানুষ যে header দেখতে পান সেগুলোর উল্লেখ করুন, কখনো cell address নয়। cell address সরে যায়, এবং একই শিক্ষা macro-তেও প্রযোজ্য ([কেন আমার VBA column-কে header নাম দিয়ে map করে](/blog/vba-map-columns-by-header-name-not-column-number))।",
            "guide হালনাগাদ করাকে change log-এ প্রতিটি সংস্করণের অংশ করুন। একটি সংস্করণের entry যদি তার ছোঁয়া guide অংশগুলো তালিকাভুক্ত করে, তাহলে বাদ পড়া entry চোখে পড়ে।",
          ],
        },
        "রঙের সংকেত-তালিকার এসব সংশোধনের কোনোটিই লাগেনি। এটি বর্ণনা করে একটি column কোন ধরনের, কীভাবে তা গণনা হয় তা নয়, এ কারণেই নিচের formula বদলালেও এটি সত্য থেকে গেছে।",
      ],
    },
  ],
};
