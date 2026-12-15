// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Service worker সক্রিয়, cache খালি: একটি Workbox duplicate-entry bug",
  "description": "একটি offline PWA service worker register করেছিল, কিছুই cache করেনি, নিঃশব্দে ব্যর্থ হয়েছিল। কারণ: vite-plugin-pwa-এর includeAssets একটি file precache manifest-এ দুবার রেখেছিল।",
  "tags": [
    "Workbox",
    "vite-plugin-pwa",
    "Service worker",
    "PWA",
    "Offline",
    "Debugging",
  ],
  "seoTitle": "Workbox add-to-cache-list-conflicting-entries সমাধান",
  "sections": [
    {
      "heading": "লক্ষণ: register হয়েছে, সক্রিয়, অথচ offline-এ অকেজো",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine)-কে network বিচ্ছিন্ন অবস্থায় boot ও print করতে হয়। এটি একটি Vite ও React app, এবং offline অংশটি আসে `vite-plugin-pwa` থেকে, যা একটি Workbox service worker তৈরি করে যেটি পুরো build precache করে: app code, label renderer-এর প্রয়োজনীয় bundled font, এবং প্রতিটি label-এ আঁকা logo।",
        "প্রথম automated offline test একটি বিভ্রান্তিকর উপায়ে ব্যর্থ হয়েছিল। Service worker register হয়েছিল এবং সক্রিয় ছিল। DevTools-এ সাধারণত যে যাচাইগুলো দেখা হয়, তার প্রতিটি বলছিল PWA install করা আছে। কিন্তু cache-এ শূন্যটি entry ছিল, এবং network কেটে reload করলে app-এর বদলে Chrome-এর নিজস্ব offline error page দেখাচ্ছিল। আপনি যদি ঠিক এই সমন্বয়টি দেখেন, এই নোটটি আপনার জন্য।",
      ],
    },
    {
      "heading": "যে error কেউ print করেনি, তা খুঁজে বের করা",
      "body": [
        "Page console কোনো কাজের কিছু দেখায়নি, কারণ একটি service worker-এর error page-এর context-এ নয়, worker-এর নিজস্ব context-এ log হয়। Test-টি DevTools protocol-এর মাধ্যমে headless Chrome চালাচ্ছিল, তাই পরের ধাপ ছিল page target নয়, সরাসরি service-worker target-এর সাথে যুক্ত হয়ে তার log পড়া। এতে Workbox-এর precache installer থেকে আসল error-টি বেরিয়ে এল:",
        {},
        "যে entry নিয়ে এটি আপত্তি করেছিল তা ছিল template logo। Workbox একই URL-এর জন্য পরস্পরবিরোধী entry থাকা precache তালিকা প্রত্যাখ্যান করে, এবং তা ঘটলে precaching এগোয় না। Page-এ কিছুই আপনাকে তা জানায়নি।",
      ],
    },
    {
      "heading": "কারণ: একই file দুবার তালিকাভুক্ত",
      "body": [
        "`vite-plugin-pwa`-এ দুটি option ঠিক করে precache manifest-এ কী যাবে। `workbox.globPatterns` build output-এর file মেলায়। `includeAssets` স্পষ্টভাবে `public/` থেকে file যোগ করে। `public/`-এর file-গুলো Vite build output-এ কপি করে, তাই `png` ও অন্যান্য extension মেলানো একটি glob সেগুলো আগেই ধরে ফেলে। সেগুলোকে `includeAssets`-এও তালিকাভুক্ত করলে manifest-এ সেগুলো দুবার যায়।",
        {
          "caption": "সংশোধিত configuration, সংক্ষেপিত। Comment-টিই সমাধান: includeAssets আর নেই।",
        },
        "সমাধান ছিল `includeAssets` মুছে ফেলা এবং glob-কে সবকিছু ধরতে দেওয়া। পরের build 95টি file precache করল, এবং offline reload-এ app boot হলো। App-এর বাকি অংশ, অর্থাৎ [Web Bluetooth print path](/blog/printing-labels-from-the-browser-over-web-bluetooth), কোনো পরিবর্তন লাগেনি: এটি কখনো network-এ হাতই দেয়নি। App বড় হওয়ার সাথে সাথে সংখ্যাটি 99-এ এবং পরে একশোর বেশিতে পৌঁছায়, এবং offline test প্রতিবার চলার সময় এটি যাচাই করে।",
        "এর চারপাশের configuration-ও offline-এর জন্য গুরুত্বপূর্ণ। `navigateFallback` offline অবস্থায় যেকোনো navigation-এর জন্য app shell serve করে। Deny list দুটি path-কে সেই fallback-এর বাইরে রাখে: `/api/`, যাকে সবসময় আসল server দেখতে হবে, এবং নিজস্ব path-এর অধীনে একটি static relay page, যাকে app shell দিয়ে প্রতিস্থাপিত না হয়ে নিজের রূপেই serve হতে হবে।",
      ],
    },
    {
      "heading": "\"Worker কি সক্রিয়\" না দেখে কী যাচাই করবেন",
      "body": [
        "আমি যে শিক্ষাটি লিখে রেখেছিলাম তা ছোট: worker register হয়েছে কি না নয়, worker কী cache করেছে তা যাচাই করুন। Registration ও activation আপনাকে জানায় যে worker script চলেছে। Install ধাপটি তার কাজ করেছে কি না, সে বিষয়ে এরা কিছুই বলে না। যে worker-এর precache খালি, সেটিও প্রতিটি registration যাচাইয়ে উত্তীর্ণ হয়।",
        {
          "items": [
            "প্রথম online load-এর পর `caches.keys()` এবং প্রতিটি cache-এর `keys()` দিয়ে cache entry গুনুন, এবং একটি ন্যূনতম সংখ্যা assert করুন।",
            "যে নির্দিষ্ট file-গুলো ছাড়া offline boot চলতে পারে না সেগুলো আছে কি না দেখুন: `index.html`, এবং আপনার প্রথম screen যে asset আঁকে তার প্রতিটি।",
            "কোনো সমস্যা হলে page-এর নয়, service worker-এর নিজস্ব console পড়ুন।",
            "তারপর network কেটে reload করুন। Offline boot প্রমাণ করার এটিই একমাত্র test।",
          ],
        },
        "Print Engine-এর offline test এখন প্রতিবার চলার সময় এর বেশিরভাগই করে: এটি cache করা entry-র সংখ্যা report করে, `index.html` ও template logo cache-এ না থাকলে ব্যর্থ হয়, তারপর protocol স্তরে network কেটে দেয়, reload করে এবং যাচাই করে যে app boot হয় এবং cache থেকে একটি label render করে।",
        "একই build-এ পরে একটি সম্পর্কিত ফাঁদ দেখা দেয়। Production Content Security Policy শুধু app-এর নিজস্ব origin থেকে font অনুমোদন করে, আর Vite default অবস্থায় ছোট asset-গুলোকে `data:` URL হিসেবে inline করে। Production header-এর অধীনে প্রথম offline run এভাবে inline করা আটটি font খুঁজে পায়, যার প্রত্যেকটি policy আটকে দিয়েছিল। Build config এখন কখনো font file inline করে না। এটি একই ধাঁচের bug: এমন একটি default যা development-এ কাজ করে এবং নিঃশব্দে offline, production-header path-টি ভেঙে দেয়।",
      ],
    },
  ],
};
