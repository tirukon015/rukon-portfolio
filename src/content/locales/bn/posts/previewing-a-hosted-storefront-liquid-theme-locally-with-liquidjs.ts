// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "LiquidJS দিয়ে hosted storefront-এর Liquid theme local-এ preview করা",
  "description": "Hosted shop platform দিয়েছিল শুধু theme export আর upload button। 330 লাইনের Express ও LiquidJS server কীভাবে platform-এর বিকল্প হলো, কী নকল করতে হলো, আর preview-এর নিজের একটি bug।",
  "tags": [
    "Liquid",
    "LiquidJS",
    "ই-কমার্স",
    "Theme ডেভেলপমেন্ট",
    "Express",
    "Frontend",
  ],
  "seoTitle": "LiquidJS দিয়ে hosted shop-এর Liquid theme local-এ preview",
  "sections": [
    {
      "heading": "সমস্যা: এমন theme যা শুধু upload করার পরেই দেখা যায়",
      "body": [
        "আমার নিয়োগকর্তার online shop একটি hosted commerce platform-এ চলে। এর theme লেখা হয় Liquid-এ, Shopify যে template ভাষা ব্যবহার করে সেটিই, তবে platform-এর নিজস্ব tag, filter ও object-সহ। আমাকে storefront-এর একটি অংশ নতুন করে নকশা করতে বলা হয়েছিল: footer, যাতে একটি trust bar, পাঁচ কলাম link, payment চিহ্ন, sales channel আর একটি legal সারি থাকতে হবে, এবং তবুও ফোনে ঠিকঠাক গুটিয়ে যেতে হবে।",
        "Theme পরিবর্তনের জন্য platform-এর workflow হলো: theme-কে zip হিসেবে export করা, সম্পাদনা করা, আবার zip করা, upload করা, তারপর দেখা। কোনো local development server নেই, কোনো command-line tool নেই। চারটি breakpoint-এ কয়েক ডজন ছোট সমন্বয় দরকার এমন একটি footer-এর জন্য প্রতি পরিবর্তনে কয়েক মিনিটের loop চলে না, আর প্রতিটি upload ছিল এমন একটি shop-এর live theme library-তে পরিবর্তন যা আসল order নেয়।",
        "তাই নকশায় হাত দেওয়ার আগে আমি অনুপস্থিত অংশটি বানালাম: একটি local server যা export করা theme-কে এতটা ভালোভাবে render করে যে একটি section নিয়ে আত্মবিশ্বাসের সঙ্গে কাজ করা যায়।",
      ],
    },
    {
      "heading": "LiquidJS দিয়ে platform-এর জায়গা নেওয়া",
      "body": [
        "[LiquidJS](https://liquidjs.com) হলো Liquid-এর একটি JavaScript implementation। এটি standard ভাষাটি সামলায় এবং custom tag ও filter গ্রহণ করে, যা একটি platform-এর উপভাষার জন্য দরকার। Server হলো Express আর export করা theme-এর folder-গুলোর দিকে নির্দেশিত একটি LiquidJS engine:",
        {
          "caption": "ইচ্ছাকৃতভাবে non-strict: preview যে object দেয় না, তা page থামিয়ে না দিয়ে খালি হিসেবে render হয়।",
        },
        "Strictness বন্ধ করার সিদ্ধান্তটিই project-টিকে ছোট রেখেছিল। একটি আসল theme শত শত platform object-এর উল্লেখ করে। Strict mode চালু থাকলে প্রথম page render হওয়ার আগেই তাদের প্রত্যেকটির অস্তিত্ব থাকতে হয়। বন্ধ থাকলে page সঙ্গে সঙ্গে ফাঁকফোকরসহ render হয়, আর আমাকে শুধু সেই ফাঁকগুলো পূরণ করতে হয়েছিল যেগুলো footer-এর জন্য গুরুত্বপূর্ণ।",
      ],
    },
    {
      "heading": "Platform এমন কী করত যা theme file-গুলো বলে না?",
      "body": [
        "Theme export একটি storefront-এর মাত্র অর্ধেক। বাকি অর্ধেক হলো render-এর সময় platform যে আচরণ জোগায়, আর প্রথম preview-তে এর প্রতিটি অংশ কোনো না কোনো ভাঙা জিনিস হিসেবে দেখা দিয়েছিল। শেষ পর্যন্ত বিকল্পগুলো চারটি দলে পড়ল:",
        {
          "head": [
            "Platform-এর feature",
            "Preview যা করে",
          ],
          "rows": [
            [
              "App ও security tag যা platform-এর markup ঢুকিয়ে দেয়",
              "Custom tag হিসেবে register করা, যা কিছুই print করে না, অথবা একটি placeholder token",
            ],
            [
              "প্রতিটি section file-এর শেষে `schema` block",
              "Render-এর আগে সরিয়ে ফেলা হয়: এটি editor configuration, markup নয়",
            ],
            [
              "`section` tag",
              "Section-এর file পড়ে এবং theme-এর settings file থেকে ওই section-এর সংরক্ষিত settings ও block দিয়ে render করে",
            ],
            [
              "Asset, stylesheet, script ও রঙের filter",
              "ছোট function: asset URL একটি static folder-এ map হয়, রঙের filter সেই hex হিসাব করে যার ওপর theme-এর CSS variable নির্ভর করে",
            ],
            [
              "অনুবাদ",
              "Filter key-টি অপরিবর্তিত ফেরত দেয়",
            ],
            [
              "Shop, menu ও payment type",
              "একই আকারের একটি ছোট, হাতে লেখা context object",
            ],
          ],
          "caption": "Local server যা কিছু নকল করে। তালিকাটি ছোট, কারণ শুধু footer-কেই সঠিক হতে হতো।",
        },
        "Settings file নিয়ে একটু বলা দরকার। Platform-এর theme editor একজন merchant-এর প্রতিটি পছন্দ (রং, কোন link দেখানো হবে, block-এর ক্রম) theme-এর ভেতরের একটি JSON file-এ save করে। Preview প্রতিটি section render-এ ওই file আবার পড়ে, তাই হাতে একটি setting বদলে browser refresh করলে তা editor-এ বদলানোর মতোই আচরণ করে।",
      ],
    },
    {
      "heading": "যে সাদা ফাঁক theme-এর bug ছিল না",
      "body": [
        "প্রথম পূর্ণ-page preview-তে নতুন footer screen-এর নিচে একটি বড় খালি সাদা জায়গার তলায় ভাসছিল। দেখে মনে হচ্ছিল footer-এর CSS-এ একটি layout bug।",
        "দোষ ছিল preview-এর। Theme-এর homepage template-এ একটি output tag ছাড়া প্রায় কিছুই নেই, যা platform পূরণ করে merchant editor-এ যেসব section সাজিয়েছেন সেগুলো দিয়ে। আমার server তা জানত না, তাই `<main>` খালি ছিল। Theme-এর body একটি grid যার মাঝের সারি সব খালি জায়গা নেয়, আর footer তার সারির শেষে সাজানো, তাই একটি খালি page footer-কে নিচে আটকে দিয়েছিল, ওপরে কিছুই নেই।",
        "সমাধান ছিল platform যা করে তা implement করা: settings file থেকে section id-গুলোর ক্রমানুসারী তালিকা পড়া, প্রত্যেকটির type খুঁজে বের করা, মিলে যাওয়া section file-কে তার নিজস্ব settings দিয়ে render করা, আর ফলাফলগুলো জুড়ে দেওয়া।",
        {
          "caption": "Platform যেভাবে করে সেভাবে homepage-এর section render করা, ছাঁটা ও সামান্য সরলীকৃত। একটি section ব্যর্থ হলে একটি comment থেকে যায় আর page-এর বাকি অংশ তবুও render হয়।",
        },
        "ওপরে ছয়টি আসল section নিয়ে footer সেখানেই বসল যেখানে live shop-এ থাকে। শিক্ষাটি নির্দিষ্ট এবং মনে রাখার মতো: preview যখন একটি অনুকরণ, তখন একটি visual bug-এর দুজন সম্ভাব্য মালিক থাকে, আর আমার উচিত আগে অনুকরণটিকে বাদ দেওয়া।",
      ],
    },
    {
      "heading": "অনুমোদনের জন্য শুধু-footer একটি file",
      "body": [
        "যাঁরা footer অনুমোদন করবেন তাঁদের local server দরকার ছিল না। তাঁদের দরকার ছিল এমন কিছু যা ফোনে খোলা যায়। দ্বিতীয় একটি ছোট module যেকোনো render করা page নেয়, footer-এর markup আর তার style block কেটে বের করে, stylesheet inline করে, আর চাইলে প্রতিটি remote ছবি এনে data URI হিসেবে embed করে। ফলাফল হলো শুধু footer-সহ একটি স্বয়ংসম্পূর্ণ HTML file, যা attachment হিসেবে পাঠানো যায় এবং offline-এও একই দেখায়।",
        "Live route আর export করা file ওই একটি function-ই ভাগ করে, তাই যা review করা হয়েছে তা-ই theme render করে।",
      ],
    },
    {
      "heading": "Platform-এর সীমার ভেতরে কাজ করা",
      "body": [
        "দুটি সীমাবদ্ধতা এসেছিল platform থেকে, আর সেগুলো নকশার চেয়েও বেশি footer-কে আকার দিয়েছে।",
        "Platform-এর Liquid-এ কোনো page আছে কি না জিজ্ঞেস করার উপায় নেই। এখনো publish না হওয়া একটি help page-এর footer link live shop-এ একটি মৃত link। Footer-এর প্রথম version এটি সামলেছিল এমন প্রতিটি link-কে theme editor-এ একটি checkbox-এর পেছনে রেখে, default হিসেবে বন্ধ, যাতে কেউ page publish হয়েছে বলে নিশ্চিত করলে তবেই link দেখা যায়। কয়েক দিন পরে footer-কে তার বর্তমান layout-এ নতুন করে সাজানো হয়, আর সেই toggle-গুলো পুরোনোটির সঙ্গেই চলে যায়।",
        "Shop-এর logo এমন একটি host থেকে serve হয় যা hot-link করা ছবি প্রত্যাখ্যান করতে পারে। Image tag-এ একটি fallback আছে: load ব্যর্থ হলে এটি theme-এ embed করা একটি কপিতে বদলে যায়।",
        "Footer shop-এর জন্য structured data-ও output করে। এতে শুধু সেই তথ্য আছে যা আমি নিশ্চিত করতে পেরেছি (নাম, ঠিকানা, যোগাযোগ, channel)। Rating, খোলার সময় আর price range বাদ রাখা হয়েছে, template-এ তা জানিয়ে একটি comment-সহ, কারণ যে structured data-য় search engine ভুল ধরতে পারে, তা কোনো structured data না থাকার চেয়েও খারাপ।",
      ],
    },
    {
      "heading": "এটি কী এবং কী নয়",
      "body": [
        {
          "items": [
            "এটি একটি vendor theme-এর ভেতরে নতুন করে নকশা করা একটি section আর তার stylesheet। Theme-এর বাকি সবকিছু vendor-এর code, অপরিবর্তিত।",
            "Preview একটি আনুমানিক রূপ। Product, collection ও cart page placeholder বিষয়বস্তু দিয়ে render হয়; শুধু layout আর footer বিশ্বাসযোগ্য।",
            "কোনো automated test নেই। যাচাই হয়েছে প্রতিটি breakpoint-এ চোখে দেখে আর platform-এ একটি চূড়ান্ত check দিয়ে, যা এখনো একমাত্র আসল test।",
            "Platform-এর নিজস্ব script local-এ নেই, তাই সেগুলো যা চালায় (cart, currency picker) তা preview-তে নিষ্ক্রিয়।",
            "Theme আর shop আমার নিয়োগকর্তার, তাই repository private এবং এখানে কোথাও shop-এর নাম নেই।",
          ],
        },
        "একই shop একটি বড় design-পর্যায়ের কাজের বিষয়, operations দিকের একটি prototype যা এমন একটি storefront-এর পেছনে থাকবে: [Commerce Operations Hub](/work/commerce-operations-hub)।",
      ],
    },
  ],
  "related": [
    {
      "label": "Commerce Operations Hub (প্রোটোটাইপ)",
    },
  ],
};
