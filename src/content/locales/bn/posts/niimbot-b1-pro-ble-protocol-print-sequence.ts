// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "NIIMBOT B1 Pro-এর Bluetooth প্রোটোকল, প্যাকেট ধরে ধরে",
  "description": "Web Bluetooth দিয়ে NIIMBOT B1 Pro চালাতে আমি যে frame format, checksum, connect packet, identification read ও পূর্ণ V4 print sequence ব্যবহার করি, আর কোনটি যাচাই করা, কোনটি নয়।",
  "tags": [
    "NIIMBOT",
    "Bluetooth Low Energy",
    "Web Bluetooth",
    "প্রোটোকল",
    "থার্মাল প্রিন্টার",
    "TypeScript",
  ],
  "seoTitle": "NIIMBOT B1 Pro BLE প্রোটোকল: frame ও print sequence",
  "sections": [
    {
      "heading": "লেখাটি কার জন্য",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine)-এর জন্য যখন ব্রাউজার থেকে সরাসরি NIIMBOT B1 Pro, একটি 300 dpi Bluetooth থার্মাল লেবেল প্রিন্টার, চালানো শুরু করি, তখন এই প্রোটোকল রেফারেন্সটি হাতে থাকলে ভালো হতো। NIIMBOT প্রোটোকলটি প্রকাশ করে না। যা আছে তা হলো নির্মাতার নিজস্ব অ্যাপ আর কয়েকটি open-source প্রজেক্ট, যেগুলো এটি reverse-engineer করেছে। আপনি যদি নিজের কোড থেকে, Web Bluetooth বা অন্য যেকোনো BLE stack দিয়ে, B1 Pro-তে প্রিন্ট করতে চান, এই পেজে আছে কোন byte-গুলো বাতাসে যায় এবং কোন ক্রমে যেতে হয়।",
        "সামগ্রিক আর্কিটেকচার, scanner workflow আর test setup আছে আগের লেখায়, [Web Bluetooth দিয়ে ব্রাউজার থেকে লেবেল প্রিন্ট](/blog/printing-labels-from-the-browser-over-web-bluetooth)। এটি কেবল wire-এর বিষয়টি নিয়ে।",
        {
          "label": "এর কতটুকু প্রমাণিত",
          "text": "আমার প্রোটোকল নোটের প্রতিটি তথ্যের সঙ্গে একটি tag আছে। VERIFIED মানে নির্মাতার নিজস্ব device data file থেকে বা আমার নিজের প্রিন্টারে নিশ্চিত। REFERENCE মানে একটি reference প্রজেক্ট জানিয়েছে যে আসল B1 Pro-তে এটি যাচাই করেছে, কিন্তু আমি আমারটিতে নিশ্চিত করিনি। UNVERIFIED মানে এমন উৎস থেকে নেওয়া যেটি এই মডেলে এটি পরীক্ষা করেনি। 24 সেপ্টেম্বর 2026-এ আমার B1 Pro সংযুক্ত হয়েছে, নিজের পরিচয় দিয়েছে এবং প্রতিটি acknowledgement সহ একটি রাউটার লেবেল সম্পূর্ণ করেছে। আমার ইউনিটে error code, প্রিন্টার-পক্ষের copies আর multi-page job এখনো অমীমাংসিত।",
        },
        "উৎস ছিল NIIMBOT Windows অ্যাপের ভেতরে থাকা device data file (model id, resolution, density range, paper type), সঙ্গে MIT-লাইসেন্সপ্রাপ্ত দুটি প্রজেক্ট: iscarelli/niimbot-web-bluetooth, যা আসল B1 Pro-তে যাচাই করা হয়েছিল, আর MultiMote/niimbluelib, niim.blue-র পেছনের TypeScript library। আমি সেগুলো থেকে কোনো কোড কপি করিনি। সেগুলো যে আচরণ বর্ণনা করে, তা থেকে নিজের implementation লিখেছি।",
      ],
    },
    {
      "heading": "Transport: একটি GATT characteristic, নাম দিয়ে filter",
      "body": [
        "প্রিন্টার একটিমাত্র custom service আর একটিমাত্র characteristic দেয়, যেটিতে আপনি লেখেন এবং notification-এর জন্য subscribe-ও করেন। আমার ইউনিটে এগুলো ছিল:",
        {
          "head": [
            "বিষয়",
            "মান",
            "Tag",
          ],
          "rows": [
            [
              "Service",
              "e7810a71-73ae-499d-8c15-faa9aef0c3f2",
              "Verified",
            ],
            [
              "Characteristic",
              "bef8d6c9-9c21-4c9e-b632-bd58c1009f9f",
              "Verified",
            ],
            [
              "Properties",
              "notify + write without response (উত্তরবিহীন write)",
              "Reference",
            ],
            [
              "Service advertise করে?",
              "না: chooser-কে service নয়, নামের prefix দিয়ে filter করুন",
              "Reference",
            ],
            [
              "নামের prefix",
              "B1 (B1 ও B1 SE-র সঙ্গে একই)",
              "Verified",
            ],
          ],
        },
        "শেষ সারিটি গুরুত্বপূর্ণ। সাধারণ B1 (model id 4096, 203 dpi) একই নামের prefix-এ advertise করে, তাই নাম দেখে কখনো বলা যায় না যে আপনি B1 Pro-র সঙ্গে কথা বলছেন। আমার adapter সংযোগের পর model id পড়ে এবং 4097 না হলে প্রত্যাখ্যান করে, সঙ্গে একটি error যাতে আসলে কী পাওয়া গেছে তার নাম থাকে। 203 dpi প্রিন্টারে 300 dpi raster পাঠালে জোরালোভাবে ব্যর্থ হয় না। আপনি কেবল একটি ভুল লেবেল পান।",
      ],
    },
    {
      "heading": "Frame format ও checksum",
      "body": [
        "প্রতিটি command আর প্রতিটি reply একটি frame: দুটি `0x55` byte, একটি command byte, একটি length byte, payload, এক byte-এর XOR checksum আর দুটি `0xAA` byte। checksum হলো command XOR length XOR প্রতিটি payload byte। দুটি reference প্রজেক্টই এ বিষয়ে একমত।",
        {
          "caption": "print engine-এর frame.ts থেকে। length এক byte, তাই payload কখনো 255 byte ছাড়াতে পারে না।",
        },
        "পাঠানোর চেয়ে গ্রহণ করা কম গোছানো। একটি BLE notification-এ কয়েকটি frame থাকতে পারে, একটি frame দুটি notification-এ ভাগ হয়ে যেতে পারে, আর সামনে এলোমেলো byte থাকতে পারে। আমার parser একটি buffer রাখে, `55 55` খোঁজে, ঘোষিত length পৌঁছানো পর্যন্ত অপেক্ষা করে, তারপর checksum আর `AA AA` trailer যাচাই করে। খারাপ frame রিপোর্ট করা হয়, আর parser buffer ফেলে না দিয়ে এক byte এগিয়ে পরের `55 55`-এ আবার সিঙ্ক্রোনাইজ করে।",
        "frame format-এর একমাত্র ব্যতিক্রম connect packet, যা একটি কাঁচা `0x03` byte এবং তারপর payload `01` সহ command `0xC1`-এর একটি সাধারণ frame: `03 55 55 C1 01 01 C1 AA AA`। প্রিন্টার এর উত্তর দিতেও পারে, না-ও দিতে পারে, তাই adapter প্রতিটি সংযোগে একবার identification শুরুর আগে 200 ms অপেক্ষা করে। এই অপেক্ষা প্রতি session-এ, কখনো প্রতি লেবেলে নয়।",
      ],
    },
    {
      "heading": "প্রিন্টার শনাক্ত করা",
      "body": [
        "সংযোগের পর এই read-গুলো নিশ্চিত করে অপর প্রান্তে কী আছে:",
        {
          "head": [
            "Request",
            "Reply",
            "Payload",
            "উদ্দেশ্য",
          ],
          "rows": [
            [
              "0xA5",
              "0xB5",
              "01",
              "Status data; byte 11 ও 12 থেকে protocol version",
            ],
            [
              "0x40",
              "0x40 + sub",
              "08",
              "মডেল id, u16 big-endian (4097 = B1 Pro)",
            ],
            [
              "0x40",
              "0x40 + sub",
              "09 / 0C / 0B",
              "Firmware, hardware version, serial নম্বর",
            ],
            [
              "0xDC",
              "0xDE",
              "03",
              "Capabilities; byte 4-5 হলো printhead-এর প্রস্থ",
            ],
          ],
        },
        "printhead-এর প্রস্থ লাইভ পড়া সার্থক। niimbluelib-এর model table B1 Pro-র জন্য 567 dot দেখায়, অথচ iscarelli প্রজেক্ট capabilities reply থেকে 576 পড়েছে এবং নিশ্চিত করেছে যে 576 বা তার পরের কলাম প্রিন্ট হয় না। আমার profile 576 ব্যবহার করে, আর প্রিন্টার অন্য কিছু জানালে একটি warning log করে। identification read-গুলো (model 4097, firmware ও hardware version) আমার প্রিন্টারে নিশ্চিত হয়েছে। স্ক্রিনের 576 প্রিন্টার থেকে এসেছিল নাকি profile-এর default থেকে, তা রেকর্ড করা হয়নি, তাই সেই মানটি Reference tag-এই থাকে।",
      ],
    },
    {
      "heading": "একটি লেবেলের জন্য V4 print sequence",
      "body": [
        "এই ক্রমেই আমার প্রিন্টারে একটি acknowledged লেবেল সম্পূর্ণ হয়েছে। one-way চিহ্নিতগুলো ছাড়া প্রতিটি request timeout সহ তার নির্দিষ্ট reply command-এর জন্য অপেক্ষা করে।",
        {
          "steps": [
            "ঘনত্ব: SetDensity 0x21 [1-5] -> 0x31",
            "লেবেলের ধরন: SetLabelType 0x23 [1 = gap] -> 0x33",
            "PrintStart 0x01, 9 byte: pages u16, চারটি শূন্য, page colour 0, speed, 0 -> 0x02",
            "PrintStatus 0xA3 one-way, তারপর 30 ms অপেক্ষা",
            "SetPageSize 0x13, 13 byte: rows u16, columns u16, copies u16, সাতটি শূন্য -> 0x14",
            "Image row-গুলো 0x84 / 0x85 packet হিসেবে, কোনো acknowledgement নেই",
            "পেজ শেষ: PageEnd 0xE3 [01] -> 0xE4",
            "page counter মোট সংখ্যায় না পৌঁছানো পর্যন্ত PrintStatus 0xA3 -> 0xB3 poll",
            "প্রিন্ট শেষ: PrintEnd 0xF3 [01] -> 0xF4",
          ],
          "caption": "একটি 50 x 30 mm লেবেল: 354 row বাই 576 কলাম।",
        },
        "এখানে তিনটি খুঁটিনাটি reference প্রজেক্টগুলোতে সবচেয়ে বেশি সময় খেয়েছে, আর এগুলো ভুল করা সহজ।",
        "প্রথমত, one-way PrintStatus আর SetPageSize-এর আগে 30 ms বিরতি। দুটি reference-ই এটি করে, কোনোটিই ব্যাখ্যা করে না। আমি এটি রেখেছি এবং reference-এর একটি বৈশিষ্ট্য হিসেবে tag দিয়েছি। প্রতি লেবেলে 30 ms মানে একটি প্রিন্টের এক শতাংশেরও কম।",
        "দ্বিতীয়ত, PrintEnd-এর আগে page-counter poll। PageEnd acknowledge হয় যখন প্রিন্টার পেজটি buffer করেছে, প্রিন্ট করেছে তখন নয়। PrintEnd লেবেলটি বের করে দেয়, তাই PageEnd acknowledge হওয়ামাত্র এটি পাঠালে লেবেল অসম্পূর্ণ কেটে যায়। adapter প্রতি 40 ms-এ PrintStatus poll করে। reply-তে থাকে u16 হিসেবে page number, সঙ্গে print ও feed-এর শতাংশ, আর page count job-এর লেবেল সংখ্যায় পৌঁছালে তবেই adapter PrintEnd পাঠায়।",
        "তৃতীয়ত, ব্যর্থতা সামলানো। PrintStart গৃহীত হওয়ার পর কিছু ব্যর্থ হলে adapter তবুও PrintEnd পাঠানোর চেষ্টা করে, যাতে লেবেল printhead-এর নিচে অর্ধেক আটকে না থাকে, তারপর error আবার throw করে। error-এ রেকর্ড থাকে PrintStart গৃহীত হয়েছিল কি না, যা দিয়ে queue ঠিক করে retry নিরাপদ কি না। retry করা নিরাপদ এমন ব্যর্থতা আর যেখানে লেবেল হয়তো আগেই তৈরি হয়ে গেছে এমন ব্যর্থতার এই পার্থক্যই queue-কে কখনো নিজে থেকে duplicate প্রিন্ট করা থেকে বিরত রাখে।",
      ],
    },
    {
      "heading": "Row packet: ফাঁকার জন্য 0x84, dot-এর জন্য 0x85",
      "body": [
        "image data যায় প্রিন্টারের এক row করে, প্রতি packet-এ কোনো acknowledgement ছাড়া। B1 Pro-তে একটি row 576 dot, MSB-first করে 72 byte-এ প্যাক করা, যেখানে 1 মানে কালো। দুটি command row বহন করে, আর দুটিই একটি packet-কে টানা 200টি পর্যন্ত একই রকম row-এর প্রতিনিধিত্ব করতে দেয়:",
        {},
        "একটি পূর্ণ row packet হলো 72 + 6 byte payload আর 7 byte framing, 255-byte payload সীমার অনেক ভেতরে। iscarelli প্রজেক্ট dot-count variant-টি byte ধরে ধরে niim.blue-র output-এর সঙ্গে যাচাই করেছে। একই রকম row-গুলো একত্র করাই packet সংখ্যা কম রাখে: রাউটার লেবেল সংকুচিত হয়ে 132টি packet হয়। raster কীভাবে তৈরি হয় এবং কিছু লেবেল ডিজাইনে কেন অনেক বেশি packet লাগে, তা আছে [576-dot printhead-এর জন্য লেবেল rasterise করা](/blog/rendering-labels-for-a-576-dot-thermal-printhead) লেখায়।",
        "যেহেতু প্রতি packet-এ acknowledgement নেই, গতি নিয়ন্ত্রণই একমাত্র flow control। খুব দ্রুত আসা write without response বাদ পড়ে যেতে পারে, আর reference জানায় B1 Pro একটি write-এ বাঁধা কয়েকটি frame এলোমেলো করে ফেলে। আমার transport acknowledgement-হীন write-গুলোর মধ্যে অন্তত 10 ms ব্যবধান রাখে, এক write-এর শুরু থেকে পরেরটির শুরু পর্যন্ত মেপে, আর কখনো frame বাঁধে না। PageEnd-এর পর adapter প্রিন্টারের জানানো সর্বোচ্চ গৃহীত row (যেখানে মডেলটি সেই counter পাঠায়) পেজের উচ্চতার সঙ্গে তুলনা করে, আর row অনুপস্থিত থাকলে একটি স্পষ্ট বার্তাসহ পেজটি ব্যর্থ ঘোষণা করে।",
      ],
    },
    {
      "heading": "Status, error ও সংযোগ বিচ্ছিন্নতা",
      "body": [
        "একটি heartbeat request, `0xDC [04]`, B1 Pro-তে `0xD9` আর 13-byte payload দিয়ে উত্তর দেয়। reference নিয়ন্ত্রিত পরিবর্তন করে এটি ধরেছে: byte 2 হলো ব্যাটারির শতাংশ, byte 4 ঢাকনা (0 = বন্ধ), byte 5 কাগজ (0 = ঢোকানো)। byte 1 একটি counter-এর মতো আচরণ করে; একে error code হিসেবে পড়াকে reference স্পষ্টভাবে খণ্ডন করেছে। আমি এগুলো decode করি কেবল যখন model 4097 এবং payload ঠিক 13 byte, অন্যথায় কাঁচা byte-গুলো অজানা হিসেবে দেখাই। Status কেবল পরামর্শমূলক। এটি কখনো প্রিন্ট আটকায় না, কারণ প্রিন্টারের নিজের error reply-ই চূড়ান্ত।",
        "error আসে হয় অযাচিত `0xDB [code]` হিসেবে, নয়তো 10-byte PrintStatus reply-এর byte 6-এ শূন্য নয় এমন মান হিসেবে। যে code-গুলো আমি কর্মীদের বার্তায় map করি: ঢাকনা খোলা (0x01), লেবেল শেষ (0x02), ব্যাটারি কম (0x03), ডেটা প্রত্যাখ্যাত (0x06), অতিরিক্ত গরম (0x07), feed সমস্যা (0x08) আর ব্যস্ত (0x09)। B1 Pro-তে এগুলোর সবই এখনো Unverified। পরিকল্পনা হলো Hardware test পেজে প্রিন্টের সময় ঢাকনা খোলা আর লেবেল শেষ করে ফেলা, এবং আসলে কী ফেরত আসে তা রেকর্ড করা।",
        "সংযোগ বিচ্ছিন্ন হলে দেখা যায় `gattserverdisconnected`। চলমান job timeout-এর জন্য অপেক্ষা না করে সঙ্গে সঙ্গে \"Printer disconnected during printing\" দিয়ে ব্যর্থ হয়। পুনরায় সংযোগে একই `BluetoothDevice` object ব্যবহৃত হয়, তাই ট্যাব খোলা থাকা পর্যন্ত কোনো chooser আসে না। পেজ reload করার পর ব্রাউজার আবার chooser দেখাতে বাধ্য করে।",
      ],
    },
    {
      "heading": "যিনি শুরু করছেন তাঁকে যা বলব",
      "body": [
        "model id দিয়ে শনাক্ত করুন, কখনো নাম দিয়ে নয়। PrintEnd-এর আগে page counter-এর জন্য অপেক্ষা করুন। প্রোটোকল স্তরকে লেবেল, template আর scanner সম্পর্কে অজ্ঞ রাখুন, যাতে পুরো sequence একটি simulated প্রিন্টারের বিরুদ্ধে পরীক্ষা করা যায় যা হুবহু byte যাচাই করে। আর প্রতিটি constant-এর পাশে লিখে রাখুন কোথা থেকে জেনেছেন এবং নিজের hardware-এ সেটি কাজ করতে দেখেছেন কি না। কোনো একক সমাধানের চেয়ে এই রেকর্ড বেশি কাজে লেগেছে, কারণ প্রিন্টার আসার পর কোন তথ্যগুলো আগে পরীক্ষা করতে হবে তা এটিই বলে দিয়েছিল।",
        "যে engine থেকে এটি এসেছে, তার test suite ও deployment সহ, বর্ণনা আছে [RPOMS Print Engine কেস স্টাডি](/work/rpoms-print-engine)-তে।",
      ],
    },
  ],
};
