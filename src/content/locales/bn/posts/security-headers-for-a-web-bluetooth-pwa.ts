// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Web Bluetooth PWA-র security header, একটি test দিয়ে স্থির রাখা",
  "description": "Bluetooth প্রিন্টার চালানো একটি PWA-র CSP, Permissions-Policy ও COOP, প্রতিটি source কেন আছে, API-র আলাদা policy, আর nginx ও app-কে মিলিয়ে রাখা একটি test।",
  "tags": [
    "কনটেন্ট সিকিউরিটি পলিসি (CSP)",
    "Permissions-Policy",
    "Web Bluetooth",
    "nginx",
    "PWA",
    "নিরাপত্তা",
  ],
  "seoTitle": "Web Bluetooth PWA-র জন্য CSP ও Permissions-Policy",
  "sections": [
    {
      "heading": "একটি প্রিন্টার app-এর কেন কঠোর header দরকার",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) একটি Progressive Web App, যা একটি Bluetooth label প্রিন্টারের সাথে যোগাযোগ করতে পারে, একটি workstation-এর device token IndexedDB-তে রাখে, এবং administrator-দের আপলোড করা ছবি সহ label template সম্পাদনা করতে দেয়। ওই পেজে inject করা একটি script প্রিন্ট করতে পারত, token পড়তে পারত, বা প্রতিটি workstation কী প্রিন্ট করবে তা বদলে দিতে পারত। তাই পেজের response header তার design-এরই অংশ, পরে ভাবার বিষয় নয়।",
        "এই নিবন্ধে দেখানো হয়েছে app-টি কোন header দিয়ে serve হয়, প্রতিটি CSP source-এর কারণ, API-র আলাদা policy, আর একটি test কীভাবে development tooling ও nginx-এর মধ্যে header-কে বিচ্যুত হতে দেয় না। একটি Next.js সাইটে header যোগ করার সাধারণ ক্ষেত্রের জন্য দেখুন [Next.js-এ security header এবং CSP কেন অপেক্ষা করেছিল](/blog/security-headers-nextjs-and-why-csp-waited)। এটি hardware access-ওয়ালা একটি Vite PWA নিয়ে।",
      ],
    },
    {
      "heading": "Content Security Policy, এক এক করে প্রতিটি source",
      "body": [
        {
          "head": [
            "Directive",
            "মান",
            "কেন",
          ],
          "rows": [
            [
              "default-src",
              "'self'",
              "তালিকায় নেই এমন সবকিছু শুধু app-এর নিজস্ব origin থেকে আসে",
            ],
            [
              "script-src",
              "'self'",
              "Vite শুধু external module script তৈরি করে; কোনো inline script নেই, eval নেই",
            ],
            [
              "style-src",
              "'self' ও 'unsafe-inline'",
              "React canvas-এর আকার ও drawer-এর জন্য style attribute সেট করে",
            ],
            [
              "img-src",
              "'self' data: blob:",
              "Template-এর ছবি data URL; preview আসে canvas থেকে",
            ],
            [
              "font-src",
              "'self'",
              "শুধু bundle করা font",
            ],
            [
              "connect-src",
              "'self'",
              "API nginx-এর পেছনে same-origin; প্রিন্টিং কখনো নেটওয়ার্ক ব্যবহার করে না",
            ],
            [
              "worker-src",
              "'self'",
              "service worker এবং timer worker",
            ],
            [
              "manifest-src",
              "'self'",
              "PWA manifest",
            ],
            [
              "object-src",
              "'none'",
              "কোনো plugin নেই",
            ],
            [
              "base-uri ও form-action",
              "'self'",
              "base-tag বা form-target hijacking নেই",
            ],
            [
              "frame-ancestors",
              "'none'",
              "app-টি কখনো embed করা হয় না",
            ],
          ],
        },
        "একমাত্র ছাড় হলো style-এর জন্য `'unsafe-inline'`, এবং তা ইচ্ছাকৃত: React inline style attribute লেখে, আর inline style অনুমোদন করলে inline script অনুমোদিত হয় না। `script-src` শুধু `'self'`-এই থাকে, আর কিছু নয়।",
        "`connect-src 'self'` কাজ করে অন্য কারণে নেওয়া একটি architecture সিদ্ধান্তের জন্য: API app-এর একই origin থেকে serve হয়। এটি প্রিন্টিং সম্পর্কে একটি তথ্যের বিবৃতিও। scan-to-print পথ কোনো নেটওয়ার্ক request-ই করে না, আর করলে একটি unit test ব্যর্থ হয়। Bluetooth traffic `connect-src` দ্বারা নিয়ন্ত্রিত নয়; তা নিয়ন্ত্রণ করে পরের header।",
      ],
    },
    {
      "heading": "Permissions-Policy: Bluetooth শুধু এই origin-এর জন্য",
      "body": [
        {},
        "app-টির ঠিক একটি শক্তিশালী feature দরকার, Web Bluetooth, এবং শুধু তার নিজস্ব top-level পেজে। `bluetooth=(self)` সেখানে এটি অনুমোদন করে, আর কোথাও নয়, তাই কোনো embedded frame কখনো একটি device চাইতে পারবে না। app যে feature ব্যবহার করে না, সেগুলোর প্রতিটি স্পষ্টভাবে বন্ধ করা। Web Bluetooth-এর জন্য এমনিতেই একটি secure context এবং device chooser-এর জন্য ব্যবহারকারীর একটি gesture লাগে, তাই policy আগে থেকেই সংকীর্ণ একটি জিনিসকে আরও সংকীর্ণ করে। offline browser test যাচাই করে যে পেজ লোড হলে কোনো Bluetooth chooser খোলে না।",
      ],
    },
    {
      "heading": "বাকি header-গুলো, এবং একটি পার্শ্বপ্রতিক্রিয়া",
      "body": [
        "`X-Content-Type-Options: nosniff`, পুরোনো client-দের জন্য `frame-ancestors 'none'`-এর পাশাপাশি `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, আর TLS যেহেতু nginx-এ থাকে, তাই nginx-এর যোগ করা subdomain সহ এক বছরের `Strict-Transport-Security`।",
        "`Cross-Origin-Opener-Policy: same-origin` app-এর browsing context-কে অন্য origin-এর পেজ থেকে আলাদা করে। এর একটি খরচ ছিল, যা আমি আগে ভাবিনি। অন্য একটি web application যখন একটি label প্রিন্ট করতে Print Engine খুলত, তখন সেটি আর window-এর handle রাখতে পারত না, তাই প্রতিটি request প্রিন্টার সংযোগ ছাড়া একটি নতুন ট্যাব খুলত। আমি header-টি রেখে দিয়েছি, এবং app-এর নিজস্ব origin-এর ভেতরে একটি relay পেজ, একটি BroadcastChannel ও একটি Web Lock দিয়ে হস্তান্তরের সমস্যা সমাধান করেছি, যার বিবরণ আছে [খোলা ট্যাবের মাধ্যমে অন্য web app-কে প্রিন্ট করতে দেওয়া](/blog/cross-app-printing-broadcastchannel-web-locks) লেখায়। যে security header একটি feature-কে অসুবিধাজনক করে, সে সাধারণত বলে দেয় trust boundary কোথায়।",
      ],
    },
    {
      "heading": "API-র জন্য আলাদা policy",
      "body": [
        "API JSON ফেরত দেয়, কখনো HTML নয়, তাই এটি এমন একটি policy পায় যা কিছুই অনুমোদন করে না: `Content-Security-Policy: default-src 'none'; frame-ancestors 'none'`। কোনো response যদি কখনো document হিসেবে render হয়ও, তার ভেতরের কিছুই লোড বা চলতে পারবে না। API response-এ আরও থাকে `Cache-Control: no-store`, `nosniff`, HSTS এবং `Referrer-Policy: no-referrer`। backend এগুলো নিজে সেট করে; nginx শুধু forward করে।",
        "API-তে header-ই একমাত্র নিয়ন্ত্রণ নয়। session `SameSite=Strict` cookie ব্যবহার করে, আর অবস্থা বদলায় এমন প্রতিটি request-এ একটি custom header লাগে, যা একটি cross-site পেজ preflight ছাড়া যোগ করতে পারে না, আর সেই preflight শুধু app-এর নিজস্ব origin-ই পাস করে। template আপলোড 2 MB-এর কম PNG, JPEG ও SVG-তে সীমাবদ্ধ, আর template HTML হিসেবে বসানো হয় না, canvas-এ আঁকা হয়, তাই একটি SVG-র script কখনো চলে না।",
      ],
    },
    {
      "heading": "একটি উৎস, তিনটি ব্যবহারকারী, একটি test",
      "body": [
        "প্রয়োজনের কারণেই header দুই জায়গায় থাকে: production serve করে nginx, আর nginx JavaScript import করতে পারে না। তৃতীয় ব্যবহারকারী হলো browser test-এর জন্য ব্যবহৃত local static server। তাই header-এর মানগুলো একটি JavaScript module-এ থাকে। local server এটি import করে এবং build করা app-টি হুবহু ওই header দিয়ে serve করে। একটি unit test nginx site file আর header snippet পড়ে, এবং প্রতিটি header দুটোতেই হুবহু না থাকলে ব্যর্থ হয়:",
        {
          "caption": "tests/prodHeaders.test.ts থেকে।",
        },
        "snippet-টি আছে nginx-এর একটি নিয়মের কারণে: একটি `location` block-এর ভেতরে একটি `add_header` উত্তরাধিকারসূত্রে পাওয়া সবগুলোকে প্রতিস্থাপন করে, তাই যে location নিজের cache header সেট করে, সেখানে security header আবার include করতে হয়। test সেই কপিটিও যাচাই করে, যেটি ভুলে যাওয়ার সম্ভাবনা সবচেয়ে বেশি। অন্য test-গুলো policy-র আকার যাচাই করে, যেমন `script-src` শুধু `'self'` এবং `object-src` হলো `'none'`।",
        "এরপর headless offline test build করা app-টি ওই header-এর অধীনে লোড করে এবং console-এ যেকোনো CSP violation হলে ব্যর্থ হয়। এর প্রথম রানেই আটটি font পাওয়া গিয়েছিল, যেগুলো Vite `data:` URL হিসেবে inline করেছিল, আর সবগুলো `font-src 'self'` দ্বারা blocked ছিল। সমাধান ছিল font inline করা বন্ধ করা, policy শিথিল করা নয়। যে policy কখনো আসল build-এর বিপরীতে চালানো হয়নি, তা একটি অনুমান মাত্র; এটি প্রতিটি push-এ CI-তে পরীক্ষিত হয়।",
      ],
    },
    {
      "heading": "যা মেনে নেওয়া হয়েছে",
      "body": [
        "মেশিনে আগে থেকেই যা আছে, header তা রক্ষা করে না। workstation-এর device token ওই PC-র operating-system account-এ প্রবেশাধিকার থাকা যে কেউ পড়তে পারে। এই ঝুঁকি লিখে রাখা এবং মেনে নেওয়া হয়েছে, যা কমানো হয় OS login, token-এর সংকীর্ণ scope এবং server-side revocation দিয়ে। আর style-এর জন্য `'unsafe-inline'` থেকে যায়, React-এর style attribute-এর বিপরীতে একটি জানা আপস হিসেবে।",
      ],
    },
  ],
};
