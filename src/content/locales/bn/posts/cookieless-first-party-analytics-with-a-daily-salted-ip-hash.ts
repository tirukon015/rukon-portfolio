// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Cookie ছাড়া first-party analytics: প্রতিদিন বদলানো salted IP hash",
  "description": "সাইট নিজেই page view ও link click রেকর্ড করে, কোনো third-party tracker বা cookie ছাড়া। প্রতিদিন বদলানো salted IP hash, navigation পেরিয়ে টিকে থাকা beacon, আর এখনো যা সংরক্ষিত হয়।",
  "tags": [
    "Analytics",
    "গোপনীয়তা",
    "Next.js",
    "Supabase",
    "sendBeacon",
    "Vercel",
  ],
  "seoTitle": "দৈনিক IP hash দিয়ে cookie-বিহীন analytics",
  "sections": [
    {
      "heading": "সমস্যা: tracker ছাড়াই জানা মানুষ কী চাপেন",
      "body": [
        "[rukon-link](/work/rukon-link) হলো আমার ব্যক্তিগত QR code-এর পেছনের পেজ, যা link.rukon.dev-এ লাইভ: social link, আমার portfolio-র link, এবং শুধু অনুরোধে দেওয়া যোগাযোগের তথ্য। আমি জানতে চেয়েছিলাম কতজন এটি খোলেন, তাঁরা কোথা থেকে আসেন এবং কোন link চাপেন। আমি কোনো third-party analytics script, cookie banner বা IP ঠিকানার table চাইনি। এই নিবন্ধ তাঁদের জন্য, যাঁরা Next.js-এ ছোট first-party analytics তৈরি করছেন এবং এটি কী সংরক্ষণ করে আর কী করে না তা নিয়ে নির্ভুল থাকতে চান।",
        "অংশগুলো হলো: event পাঠানোর একটি ক্ষুদ্র client component, সেগুলো যাচাই ও সংরক্ষণ করার একটি API route, এবং একটি Supabase PostgreSQL table, যা browser সরাসরি পড়তে বা লিখতে পারে না।",
      ],
    },
    {
      "heading": "কী সংরক্ষিত হয়, আর কী হয় না",
      "body": [
        "এখানে সৎ থাকা implementation-এর চেয়ে বেশি গুরুত্বপূর্ণ, তাই এটি আগে।",
        {
          "head": [
            "প্রতিটি event-এ সংরক্ষিত",
            "সংরক্ষিত নয়",
          ],
          "rows": [
            [
              "Event-এর ধরন (page view, link click, contact request) এবং link key",
              "কাঁচা IP ঠিকানা",
            ],
            [
              "Path, referrer, এবং তা থেকে নির্ণীত উৎস, যেমন UTM tag বা referring সাইট",
              "কোনো cookie",
            ],
            [
              "User agent, এবং তা থেকে বের করা device-এর ধরন, browser ও OS",
              "নির্দিষ্ট অবস্থান বা কোনো browser অনুমতি",
            ],
            [
              "Hosting edge-এর header থেকে দেশ ও শহর",
              "Third party-কে পাঠানো কোনো কিছু",
            ],
            [
              "IP-এর প্রতিদিন বদলানো একটি salted hash",
              "",
            ],
            [
              "Browser storage থেকে একটি random visitor id ও session id, যখন পাওয়া যায়",
              "",
            ],
          ],
        },
        "শেষ row-টি নিয়ে স্পষ্ট থাকা দরকার। \"কোনো cookie নেই\" কথাটি সত্য, কিন্তু পেজটি browser-এ identifier রাখে: `localStorage`-এ `rl_vid` নামে একটি random UUID, যা বিভিন্ন দিন জুড়ে অনন্য দর্শনার্থী গুনতে ব্যবহৃত হয়, এবং `sessionStorage`-এ `rl_sid` নামে আরেকটি, যা visit গুনতে ব্যবহৃত হয়। এগুলো random, ব্যক্তি সম্পর্কে কিছুই ধারণ করে না, এবং শুধু এই সাইটই পড়ে, কিন্তু এগুলো দর্শনার্থীর device-এ স্থায়ী identifier, এবং সাইটের privacy পেজ তা বলে: \"আপনার browser-এ সংরক্ষিত একটি random বেনামি ID, cookie নয়\"। private mode-এ বা storage blocked থাকলে কোড error ধরে ফেলে এবং কোনো id পাঠায় না, আর event তখনো গোনা হয়, শুধু de-duplicate হয় না।",
      ],
    },
    {
      "heading": "প্রতিদিন বদলানো salted IP hash",
      "body": [
        "দুটি কাজের জন্য server-এর তবু \"একই network\"-এর একটি ধারণা দরকার: rate limiting, এবং যাঁদের কোনো সংরক্ষিত id নেই সেই দর্শনার্থীদের গোনা। এটি একটি hash তৈরি করে এবং ঠিকানাটি কখনো রাখে না:",
        {
          "caption": "lib/server/request-info.ts থেকে। client IP হলো x-forwarded-for-এর প্রথম entry, যা শুধু এটি হিসাব করতে ব্যবহৃত হয়।",
        },
        "UTC তারিখ যোগ করার মানে একই ঠিকানা প্রতিদিন ভিন্ন hash তৈরি করে, তাই বিভিন্ন দিনের hash মেলানো যায় না। গোপন salt, যা শুধু একটি server environment variable-এ রাখা, শুধু database হাতে থাকা কাউকে অনুমান করা ঠিকানার hash আবার হিসাব করতে দেয় না। এর সীমা নিয়ে নির্ভুল থাকা দরকার: salt যাঁর হাতে আছে তিনি একটি নির্দিষ্ট দিনের জন্য সম্ভাব্য ঠিকানাগুলো একটি সংরক্ষিত hash-এর সাথে মিলিয়ে দেখতে পারেন, কারণ ঠিকানার পরিসর ছোট। সুরক্ষাটি হলো salt ও data আলাদা রাখা, hash গাণিতিকভাবে অপরিবর্তনীয় হওয়া নয়।",
      ],
    },
    {
      "heading": "Navigation পেরিয়ে টিকে থাকে এমন event পাঠানো",
      "body": [
        "একটি link click রেকর্ড হয় যে মুহূর্তে দর্শনার্থী পেজ ছেড়ে যান, আর ঠিক তখনই একটি সাধারণ `fetch` বাতিল হয়ে যেতে পারে। tracker `navigator.sendBeacon` ব্যবহার করে, যা browser unload-এর পরে সম্পন্ন করে, এবং beacon না থাকলে বা প্রত্যাখ্যাত হলে `keepalive: true` সহ `fetch`-এ ফিরে যায়:",
        {
          "caption": "components/Tracker.tsx থেকে।",
        },
        "Click ধরা হয় document-এর ওপর capture phase-এ একটি listener দিয়ে, `data-track=\"<link key>\"` চিহ্নিত যেকোনো element-এর জন্য। এটি `auxclick`-ও শোনে এবং middle-button click রাখে, কারণ নতুন tab-এ link খোলাও ওই link-এ চাপ দেওয়া। প্রতি load-এ একটি page view পাঠানো হয়।",
      ],
    },
    {
      "heading": "Server-এর দিক: চুপচাপ প্রত্যাখ্যান, সামান্য সংরক্ষণ",
      "body": [
        {
          "items": [
            "যে request-এর `Sec-Fetch-Site` বা `Origin` header অন্য সাইট দেখায়, সেটি একটি খালি 204 পায়, তাই খোঁজ নেওয়া কেউ কিছুই জানতে পারে না। যে client কোনো header-ই পাঠায় না, যেমন একটি script, এই check তাকে থামায় না, আর সেজন্যই পরেরগুলো আছে।",
            "শুধু দুই ধরনের event গৃহীত হয়, এবং একটি link click-কে সাইটের নিজস্ব trackable link তালিকার একটি key উল্লেখ করতে হয়।",
            "User-agent pattern দিয়ে bot traffic বাদ দেওয়া হয়: crawler, WhatsApp ও Telegram-এর মতো link previewer, headless browser এবং command-line client।",
            "প্রতিটি IP hash-এর জন্য প্রতি মিনিটে 60টি event-এর rate limit।",
            "Text field trim করা হয়, control character সরানো হয় ও দৈর্ঘ্য সীমিত করা হয়, এবং table-এর CHECK constraint আবার সেগুলো সীমিত করে।",
          ],
        },
        "দেশ ও শহর আসে hosting edge-এর `x-vercel-ip-country` ও `x-vercel-ip-city` header থেকে, তাই কোনো geolocation lookup বা অনুমতির prompt নেই; দেশের code `Intl.DisplayNames` দিয়ে নামে রূপান্তরিত হয়। এই header-গুলো শুধু deploy করার পরেই থাকে, তাই local development-এ কোনো অবস্থান দেখায় না।",
        "প্রজেক্ট পেজে দুটি সীমাবদ্ধতা বলা আছে। analytics rate limit প্রতিটি server instance-এ একটি in-memory counter, তাই এটি global সীমা প্রয়োগ না করে বন্যার ধার কমায়। আর user-agent দিয়ে bot ছাঁকা শুধু সেসব client ধরে যারা নিজের পরিচয় দেয়।",
      ],
    },
    {
      "heading": "এরপর data কোথায় যায়",
      "body": [
        "Dashboard একটি SQL function দিয়ে এই row-গুলোকে সাইট মালিকের time zone-এ বেছে নেওয়া তারিখের পরিসরের মোটে রূপান্তর করে, এবং পুরোনো event-গুলো দৈনিক মোটে গুটিয়ে একটি retention সময়ের পরে মুছে ফেলা হয়, default হিসেবে 90 দিন। এখানে time zone ঠিক ততটাই গুরুত্বপূর্ণ যতটা ছিল [The Business Day Is Not the Server Day](/blog/the-business-day-is-not-the-server-day) লেখায়। পুরো প্রজেক্টের বর্ণনা আছে [rukon-link প্রজেক্ট পেজে](/work/rukon-link)।",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
