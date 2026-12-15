// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "PWA অফলাইনে চালু হয় তা প্রমাণ করা: DevTools Protocol দিয়ে Headless Chrome টেস্ট",
  "description": "একটি স্বয়ংক্রিয় টেস্ট যা production header-এ একটি PWA ইনস্টল করে, protocol স্তরে নেটওয়ার্ক কেটে দেয়, reload করে এবং দেখে অ্যাপ তবুও চলে কি না; WebSocket ছাড়া কোনো test framework নেই।",
  "tags": [
    "PWA",
    "Chrome DevTools Protocol",
    "অফলাইন",
    "টেস্টিং",
    "Service worker",
    "CI",
  ],
  "seoTitle": "Chrome DevTools Protocol দিয়ে স্বয়ংক্রিয় PWA অফলাইন টেস্ট",
  "sections": [
    {
      "heading": "অফলাইনের জন্য কেন আলাদা টেস্ট দরকার",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) একটি production লাইনের জন্য লেবেল প্রিন্টিং workstation, আর ইন্টারনেট বন্ধ হলে লাইন থামানো যায় না। শর্ত ছিল, একবার অনলাইনে খোলা একটি workstation নেটওয়ার্ক বিচ্ছিন্ন অবস্থায় cache ও local ডেটা থেকে চালু হবে এবং প্রিন্ট করবে। unit টেস্ট প্রমাণ করতে পারে যে print path কোনো network request করে না। কিন্তু একটি আসল ব্রাউজার নেটওয়ার্ক ছাড়া অ্যাপটি লোড করবে, তা প্রমাণ করতে পারে না, কারণ সেটি নির্ভর করে service worker, cache, build ও response header সবগুলো একসঙ্গে কাজ করার ওপর।",
        "প্রথম অফলাইন রানেই দেখা গেল কেন এটি স্বয়ংক্রিয় করা দরকার। service worker register হয়েছিল এবং অ্যাপটি ইনস্টল করা মনে হচ্ছিল, কিন্তু cache খালি ছিল এবং অফলাইন reload-এ ব্রাউজারের error পেজ দেখাচ্ছিল। কারণটি আছে [Workbox duplicate-entry লেখায়](/blog/workbox-conflicting-precache-entries-empty-cache)। এরপর আমি এমন একটি টেস্ট চেয়েছিলাম যা পরের বার জোরালোভাবে fail করবে। এই লেখা সেটিরই বর্ণনা: একটিমাত্র Node script, কোনো Playwright নেই, যা DevTools protocol দিয়ে একটি headless Chromium ব্রাউজারের সঙ্গে কথা বলে।",
      ],
    },
    {
      "heading": "build-টি production যেভাবে পরিবেশন করে সেভাবে পরিবেশন করুন",
      "body": [
        "`vite preview`-এর ওপর টেস্ট করলে ভুল জিনিস টেস্ট হতো। production অ্যাপটি nginx দিয়ে পরিবেশন করে, সঙ্গে থাকে একটি কঠোর Content Security Policy, এমন একটি Permissions-Policy যা শুধু অ্যাপের নিজস্ব origin-এর জন্য Bluetooth অনুমতি দেয়, এবং cache header যা ঠিক করে একটি পুরোনো service worker টিকে থাকবে কি না। তাই টেস্টটি একটি ছোট Node static server চালু করে, যা built `dist/` হুবহু production header-সহ পরিবেশন করে।",
        "এই header-গুলো একবারই সংজ্ঞায়িত, একটি module-এ, যা static server ও একটি unit টেস্ট দুটোই import করে। unit টেস্টটি nginx site ফাইল ও এর header snippet পড়ে, এবং প্রতিটি header দুই জায়গাতেই হুবহু module-এর মান নিয়ে না থাকলে fail করে। ফলে অফলাইন টেস্ট nginx যে policy পাঠায় ঠিক সেটির ওপরেই চলে, এবং একটি header পরিবর্তন এক জায়গায় ঢুকে অন্য জায়গায় বাদ পড়তে পারে না।",
        {
          "steps": [
            "অ্যাপ build করুন",
            "production header-সহ static server চালু করুন",
            "remote-debugging port ও নতুন profile দিয়ে headless Chromium চালু করুন",
            "page target-এর সঙ্গে একটি WebSocket সংযুক্ত করুন",
            "ধাপগুলো চালান; পুরো সময় console, exception ও CSP log entry সংগ্রহ করুন",
          ],
        },
        "Brave ইনস্টল থাকলে script সেটিকেই অগ্রাধিকার দেয়, কারণ workstation-গুলো Brave ব্যবহার করে, আর না থাকলে Chrome, Chromium বা Edge-এ ফিরে যায়। CI-তে এটি headless Chromium-এ \"Production headers and offline boot\" নামের ধাপ হিসেবে চলে।",
      ],
    },
    {
      "heading": "framework ছাড়া ব্রাউজারের সঙ্গে কথা বলা",
      "body": [
        "DevTools protocol হলো WebSocket-এর ওপর JSON। প্রতিটি command-এর একটি id থাকে, এবং reply-তে একই id থাকে। event-গুলো একই socket-এ id ছাড়া আসে। id অনুযায়ী একটি promise map-ই প্রয়োজনীয় সব সংযোগ-ব্যবস্থা:",
        {
          "caption": "tools/offline-check.mjs থেকে।",
        },
        "message handler অপেক্ষমাণ command-গুলো resolve করে এবং পুরো রান জুড়ে তিনটি event stream-ও নজরে রাখে: Content Security Policy উল্লেখ করা log entry, uncaught exception, এবং `console.error` call। শেষে এগুলোর যেকোনোটি থাকলে টেস্ট fail করে, প্রতিটি কার্যকরী ধাপ পাস করলেও।",
      ],
    },
    {
      "heading": "ধাপগুলো, ক্রমানুসারে",
      "body": [
        {
          "items": [
            "app shell আনুন এবং যাচাই করুন প্রতিটি production header আছে, আর `sw.js` `Cache-Control: no-cache`-সহ পরিবেশিত হয়।",
            "অ্যাপটি অনলাইনে লোড করুন। যাচাই করুন এটি service worker API-সহ একটি secure context।",
            "একটি সক্রিয় service worker registration-এর জন্য অপেক্ষা করুন, দশ সেকেন্ড পর্যন্ত poll করে।",
            "প্রতিটি cache খুলে entry গুনুন; `index.html` ও লেবেলের logo cache-এ থাকা বাধ্যতামূলক।",
            "যাচাই করুন local IndexedDB database আছে, লোডের সময় কোনো Bluetooth chooser খোলেনি, এবং scan field দেখা যাচ্ছে।",
            "`Network.emulateNetworkConditions` offline-এ সেট করে নেটওয়ার্ক কেটে দিন, তারপর reload করুন।",
            "যাচাই করুন Router পেজ তার scan field-সহ চালু হয় এবং offline indicator দেখা যায়।",
            "template পেজ খুলে preview canvas-এর পিক্সেল পড়ুন: স্থির router লেবেলটি cache করা asset থেকে আসল কালিসহ render হতে হবে।",
            "যাচাই করুন অফলাইন থাকাকালীন কোনো network fetch ব্যর্থ হয়নি, এবং System প্যানেল \"Offline Ready: YES\" দেখায়।",
            "আবার অনলাইনে গিয়ে অন্য একটি পেজ খুলুন, এবং পুরো রানে শূন্য CSP লঙ্ঘন ও শূন্য uncaught error নিশ্চিত করুন।",
          ],
        },
        "এগুলোর দুটি ব্যাখ্যা করা দরকার। static server বন্ধ না করে protocol দিয়ে নেটওয়ার্ক কাটার মানে, ব্রাউজার সত্যিই বিশ্বাস করে যে এটি অফলাইন: `navigator.onLine` false হয়ে যায় এবং কেবল খুলে ফেললে যেমন হতো, প্রতিটি request তেমনই ব্যর্থ হয়। আর ধাপ 8-এর পিক্সেল চেকই প্রমাণ করে যে font ও logo cache থেকে এসেছে। একটি পেজ অফলাইনে চালু হয়েও অনুপস্থিত ছবিসহ লেবেল আঁকতে পারে। canvas-এ গাঢ় পিক্সেল গুনলে সেটি ধরা পড়ে। Brave রানে 31,289টি কালো বিন্দু রেকর্ড হয়েছিল।",
      ],
    },
    {
      "heading": "এটি কী কী ধরেছে",
      "body": [
        "টেস্টের প্রথম সংস্করণ খালি precache খুঁজে পেয়েছিল। production header-এ চলা সংস্করণ তার প্রথম রানেই অন্য কিছু পেয়েছিল: আটটি font bundle-এর ভেতরে `data:` URL হিসেবে inline করা হয়েছিল, আর production policy, `font-src 'self'`, প্রতিটিকে আটকে দিয়েছিল। কোনো policy ছাড়া একটি development server এটি কখনো দেখাত না। লেবেল প্রিন্টারে এটি গুরুত্বপূর্ণ, কারণ renderer bundle করা font দিয়ে লেবেলের লেখা আঁকে যাতে প্রতিটি workstation একই raster তৈরি করে। font এখন সবসময় ফাইল হিসেবে emit করা হয়।",
        {
          "head": [
            "রান",
            "ব্রাউজার",
            "Precache করা entry",
            "ফলাফল",
          ],
          "rows": [
            [
              "25 Sep 2026",
              "headless Chrome",
              "95",
              "সব ধাপ পাস",
            ],
            [
              "27 Sep 2026",
              "headless Brave, production header-সহ",
              "103",
              "সব ধাপ পাস; font ঠিক করার পর কোনো CSP লঙ্ঘন নেই",
            ],
          ],
        },
      ],
    },
    {
      "heading": "এটি কী প্রমাণ করে না",
      "body": [
        "টেস্টটি প্রমাণ করে অ্যাপ অফলাইনে চালু হয় ও render করে। এটি প্রিন্ট করে না, কারণ CI-তে বা যে মেশিনে এটি চলেছিল সেখানে কোনো প্রিন্টার নেই। একটি আলাদা unit টেস্ট `fetch`-কে এমন একটি function দিয়ে বদলে দেয় যা call রেকর্ড করে ও reject করে, তারপর একটি simulated প্রিন্টারের মধ্য দিয়ে পুরো scan চালায় এবং call তালিকা খালি থাকা বাধ্যতামূলক করে। এটি প্রমাণ করে print path কোনো network request করে না। একটি বাস্তব অফলাইন রান, অর্থাৎ কেবল খোলা অবস্থায় ও একটি B1 Pro সংযুক্ত রেখে একটি workstation-এ আসল router scan করা, hardware validation-এর অংশ যা এখনো রেকর্ড করা হয়নি।",
        "পুরো পদ্ধতির খরচ প্রায় একশো লাইনের একটি Node script, ব্রাউজার ছাড়া আর কোনো dependency নেই। লাভ হলো, \"অফলাইনে কাজ করে\" এমন একটি চেক যা CI-তে fail করে, এমন কোনো বৈশিষ্ট্য নয় যা কেউ লাইনে গিয়ে আবিষ্কার করে।",
      ],
    },
  ],
};
