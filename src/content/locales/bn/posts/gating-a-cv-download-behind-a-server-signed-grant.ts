// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Next.js-এ server-signed grant-এর পেছনে CV download আটকে রাখা",
  "description": "একটি public portfolio, ফোন নম্বরসহ একটি CV, আর একটি public repository। এই সাইট কীভাবে database ছাড়া এবং ব্রাউজারকে বিশ্বাস না করে, একটি ফর্মের পরেই তিনটি যোগাযোগ field ও একটি PDF দেয়।",
  "tags": [
    "Next.js",
    "নিরাপত্তা",
    "Route Handlers",
    "HMAC",
    "গোপনীয়তা",
  ],
  "sections": [
    {
      "heading": "সমস্যাটি দেখতে যতটা বড় তার চেয়ে ছোট, আর সেটাই গুরুত্বপূর্ণ",
      "body": [
        "এই সাইটের CV পেজ পুরো CV-টি HTML হিসেবে render করে: সারসংক্ষেপ, অভিজ্ঞতা, শিক্ষা, প্রশিক্ষণ। এর সবই public এবং index করা যায়। তিনটি field তা নয়: email ঠিকানা, ফোন নম্বর আর ডাক ঠিকানা। এগুলো, এবং এগুলো থাকা PDF-টি, দেওয়া হয় শুধু তখনই যখন একজন দর্শক একটি নাম ও একটি email দেন।",
        "এতে কী অর্জিত হয়, তা নির্ভুলভাবে বলা দরকার। email ঠিকানা ইচ্ছা করেই footer ও যোগাযোগ section-এ আগে থেকেই প্রকাশিত। তাই CV পেজে এটি আটকে রাখলে এটি গোপন হয়ে যায় না; শুধু সেই একটি পেজে তিনটি field একই রকম আচরণ করে। ফোন নম্বর আর ঠিকানা আর কোথাও নেই, তাই সেই দুটি সত্যিই সুরক্ষিত। আর একটি নাম ও একটি email পরিচয় নয়। ফর্মটি একটি access log, আর সিস্টেমের কোনো কিছুই এটিকে যাচাই বলে ভান করে না।",
        "সেই পরিসর নিয়ে সৎ থাকার কারণেই ডিজাইনটি ছোট থেকেছে। কোনো অ্যাকাউন্ট সিস্টেম নেই, কোনো database নেই, আর এমন কিছুর চেষ্টাও নেই যা এই পদ্ধতি দিতে পারে না।",
      ],
    },
    {
      "heading": "ডকুমেন্টটি কোনো static ফাইল নয়",
      "body": [
        "প্রথম যে ভুলটি এড়াতে হবে তা হলো PDF-টিকে `public/`-এর নিচে রাখা, যেখানে কিছু link করুক বা না করুক এর একটি URL থাকে। দ্বিতীয়টি, যা আমি করেছিলাম এবং পরে সংশোধন করেছি, হলো এটিকে একটি public repository-র কোথাও রাখা: commit করা PDF মানেই প্রকাশিত PDF, তা যে ডিরেক্টরিতেই থাকুক।",
        "তাই PDF-টি থাকে private storage-এ, server-side-এ এমন একটি URL দিয়ে fetch করা হয় যা একটি environment variable থেকে পড়া এবং কখনো ব্রাউজারে পাঠানো হয় না। local development-এর একটি কপি থাকে git-ignore করা একটি ফোল্ডারে। যে route এটি serve করে, সেটি যাচাই করে byte-গুলো `%PDF-` দিয়ে শুরু হয়েছে কি না, কারণ ভুলভাবে কনফিগার করা storage URL প্রায়ই 200-সহ একটি HTML error পেজ ফেরত দেয়, যা অন্যথায় নষ্ট ডকুমেন্ট হিসেবে ব্রাউজারকে দেওয়া হতো।",
        {
          "steps": [
            "ফর্ম: নাম + email",
            "POST /api/cv/request-access-এ পাঠানো",
            "Signed cookie দেওয়া হলো",
            "GET /api/cv/contact",
            "GET /api/cv/document",
          ],
          "caption": "একবার জমা দিলেই তিনটি field পাওয়া যায় এবং download খুলে যায়। দুটি GET route-ই একই cookie যাচাই করে; access দেওয়া হয়েছে কি না সে বিষয়ে পেজের নিজের ধারণা কোনোটিই দেখে না।",
        },
      ],
    },
    {
      "heading": "এমন grant, যা server যাচাই করতে পারে আর ব্রাউজার জাল করতে পারে না",
      "body": [
        "Grant হলো `<expiry-epoch-seconds>.<signature>` আকারের একটি cookie, যেখানে signature হলো একটি server secret দিয়ে মেয়াদের HMAC-SHA256। যাচাই মানে: শেষ dot-এ ভাগ করা, signature আবার হিসাব করা, `timingSafeEqual` দিয়ে তুলনা করা, তারপর মেয়াদ ভবিষ্যতে কি না দেখা। বারো ঘণ্টা, `httpOnly`, `sameSite=lax`, production-এ `secure`।",
        {
          "caption": "দৈর্ঘ্য না মিললে timingSafeEqual exception দেয়, তাই আগে দৈর্ঘ্য তুলনা করা হয়।",
        },
        "পেজ কখনো এই cookie পড়ে না; পড়তে পারেও না, এটি `httpOnly`। ফিরে আসা দর্শক CV পেজ load করলে client contact route-কে জিজ্ঞেস করে access এখনো আছে কি না, আর তা করে শুধু তখনই যখন একটি `sessionStorage` ইঙ্গিত বলে এই tab-কে আগে access দেওয়া হয়েছিল। এতে প্রতিটি প্রথম ভিজিটে নিশ্চিত 401-এর খরচ এড়ানো যায়।",
      ],
    },
    {
      "heading": "সব দিকেই fail closed",
      "body": [
        {
          "items": [
            "Production-এ signing secret বাধ্যতামূলক। এটি না থাকলে request route এমন grant না দিয়ে, যা কখনো যাচাই করা যাবে না, 503 উত্তর দেয়। development-এ প্রতিটি process-এর জন্য একটি random secret তৈরি হয়, তাই local কাজে কোনো setup লাগে না এবং process-এর সঙ্গেই secret শেষ হয়ে যায়।",
            "ফোন নম্বর একটি environment variable থেকে পড়া হয় এবং source-এ এর কোনো fallback নেই: এই repository public, তাই কোডে লেখা default মানে প্রকাশিত নম্বর। variable না থাকলে পেজ ফোনের সারিটি বাদ দেয়। email ও শহর ফিরে যায় সেই মানগুলোতে যা সাইট আগে থেকেই অন্যত্র প্রকাশ করে।",
            "আটকানো route-গুলোর প্রতিটি উত্তরে থাকে `Cache-Control: no-store, private` ও `X-Robots-Tag: noindex, nofollow`। শুধু একজন দর্শককে দেওয়া একটি ডকুমেন্ট কোনো shared cache-এ থাকা চলবে না, আর document route কোনো index-এ ওঠা চলবে না।",
            "পেজের locked অবস্থা ঝাপসা করা মান নয়, placeholder জ্যামিতি render করে। markup-এ ঝাপসা সরানোর মতো কিছুই নেই, কারণ মানগুলো আদৌ ব্রাউজারে পাঠানো হয়নি।",
          ],
        },
      ],
    },
    {
      "heading": "একটি interface, শুরুতে পেছনে একটি mock",
      "body": [
        "কে চেয়েছে তা রেকর্ড করাই এই feature-এর উদ্দেশ্য, তাই request route একটি `CVAccessService` কল করে, যার একটিই method, `requestCVAccess`। প্রথম implementation ছিল একটি in-memory mock, যা রেকর্ডটি server console-এ log করত এবং process যতক্ষণ চলে ততক্ষণ রাখত। serverless platform-এ এটি টেকসই নয়: instance আসে-যায়, রেকর্ডও তাই। এটি ছিল যাতে flow শুরু থেকে শেষ পর্যন্ত বাস্তব হয় এবং interface ব্যবহৃত হয়, log-এর ওপর নির্ভর করার জন্য নয়।",
        "December 2026-এ mock-টি একই interface-এর পেছনে একটি PostgreSQL implementation দিয়ে প্রতিস্থাপিত হয়, আর কোনো caller বদলায়নি। একই সময়ে PDF-ও সরানো হয়: এটি repository-তে একটি ফাইল ছিল, যা public repository-তে ডিরেক্টরির নাম যা-ই হোক একটি প্রকাশিত ফাইল, আর এখন এটি একটি private টেবিলের সারি যা শুধু document route পড়ে। record type ইচ্ছা করেই IP ঠিকানা, user agent ও যেকোনো fingerprint বাদ রাখে। access log-এর যা দরকার নেই, এমন কিছুই সংগ্রহ করা হয় না।",
      ],
    },
    {
      "heading": "এটি যা নয়",
      "body": [
        "এটি authentication নয়, আর email ঠিকানার গোপনীয়তাও নয়। এটি একটি উপায়, যাতে একটি ফোন নম্বর ও বাড়ির ঠিকানা public পেজ ও public repository-র বাইরে থাকে, অথচ যে-কেউ চাইলে এবং একটি নাম রেখে গেলে সম্পূর্ণ CV পান। এটি সামান্য একটি নিশ্চয়তা, এবং সৎ একটি, আর আমার মনে হয়েছে ব্যক্তিগত সাইটের জন্য এই ধরনের নিশ্চয়তাই সঠিক।",
        "পূর্ণ CV পেজ আছে [/cv](/cv)-এ। grant module-টি Node-এর `crypto` ছাড়া আর কোনো dependency-বিহীন একশো লাইনের কম TypeScript।",
      ],
    },
  ],
  "related": [
    {
      "label": "CV পেজ",
    },
  ],
};
