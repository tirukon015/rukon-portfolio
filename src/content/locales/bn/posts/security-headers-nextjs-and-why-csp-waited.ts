// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Next.js-এ মৌলিক security header, এবং CSP কেন অপেক্ষা করেছিল",
  "description": "কোনো header না পাঠানো একটি Next.js সাইটে পাঁচটি response header যোগ করা, Content-Security-Policy কেন ইচ্ছাকৃতভাবে পিছিয়ে রাখা হলো, আর অন্য একটি app-এ nonce ছাড়া CSP।",
  "tags": [
    "Next.js",
    "Security header",
    "কনটেন্ট সিকিউরিটি পলিসি (CSP)",
    "HSTS",
    "ওয়েব নিরাপত্তা",
  ],
  "seoTitle": "Next.js-এর security header, এবং CSP কেন অপেক্ষা করেছিল",
  "sections": [
    {
      "heading": "যা পাওয়া গেল: একটি সাইট, যা কোনো security header পাঠাত না",
      "body": [
        "September 2026-এ এই portfolio-র একটি content ও SEO audit-এর সময় একটি বিষয় ধরা পড়ে, যার সাথে content-এর কোনো সম্পর্ক ছিল না: সাইটটি কোনো security response header-ই পাঠাত না। কোনো `nosniff` নেই, referrer policy নেই, framing policy নেই, HSTS নেই।",
        "এই নিবন্ধটি সেই developer-দের জন্য, যাঁরা পরে একটি Next.js App Router সাইটে header যোগ করছেন। এখানে আছে কোন header যোগ হয়েছে এবং কেন একটি content update-এ সেগুলো যোগ করা নিরাপদ ছিল, কেন Content-Security-Policy যোগ হয়নি, আর আমার আরেকটি app ভিন্ন আপস নিয়ে CSP কীভাবে সামলায়।",
      ],
    },
    {
      "heading": "পাঁচটি header, যা সাইটের চেহারা বদলাতে পারে না",
      "body": [
        "header-গুলো `next.config.ts`-এ একবার ঘোষণা করা হয় এবং প্রতিটি path-এ প্রয়োগ হয়:",
        {
          "caption": "next.config.ts থেকে।",
        },
        "এগুলো কেন একটি content update-এ যেতে পারত, তার কারণ লেখা আছে এগুলোর ওপরের comment-এ: এগুলো এমন response header, যার সাথে পেজগুলোকে কোনো সহযোগিতা করতে হয় না। `nosniff` browser-কে একটি ফাইলের ধরন অনুমান করতে দেয় না। referrer policy অন্য সাইটে শুধু origin পাঠায়। `SAMEORIGIN` সাইটটিকে অন্য কোথাও frame হতে দেয় না। permissions policy camera, microphone ও geolocation বন্ধ করে, যা সাইটটি কখনো ব্যবহার করে না। HSTS browser-কে subdomain সহ দুই বছর HTTPS ব্যবহার করতে বলে।",
        "কপি করার আগে ভাবার মতো header হলো HSTS। `includeSubDomains` যে host এটি পাঠায়, তার প্রতিটি subdomain-এ নিয়মটি প্রয়োগ করে, আর `preload` browser-এর built-in HTTPS তালিকায় যুক্ত হওয়ার ইচ্ছা জানায়, যা ফেরানো ধীর প্রক্রিয়া। যে domain-এর সবকিছু HTTPS, সেখানে দুটোই সঠিক; পুরোনো কোনো শুধু-HTTP subdomain থাকা domain-এ পাঠানোর আগে যাচাই করে নিন।",
      ],
    },
    {
      "heading": "Content-Security-Policy কেন বাদ রাখা হয়েছিল",
      "body": [
        "cross-site scripting-এর বিরুদ্ধে সবচেয়ে বেশি কাজ করে CSP, আর এটি ইচ্ছাকৃতভাবে যোগ করা হয়নি। `next.config.ts`-এর comment কারণটি বলে: Next.js hydration-এর জন্য inline script inject করে, আর theme provider paint-এর আগে inline কোড লেখে, যাতে পেজ ঝলক ছাড়াই সঠিক theme-এ render হয়। inline script block করা একটি CSP দুটোই ভেঙে দেয়। `'unsafe-inline'` দিয়ে সেগুলো অনুমোদন করা একটি CSP সেই সুবিধার অনেকটাই ছেড়ে দেয়, যার জন্য এটি যোগ করা সার্থক হতো।",
        "সঠিক সমাধান হলো প্রতি-request একটি nonce: প্রতিটি response-এর জন্য একটি random মান তৈরি করা, সেটি CSP header-এ রাখা, আর theme provider-এরটি সহ প্রতিটি inline script-এ যুক্ত করা। এর মানে nonce তৈরির জন্য dynamic render করা এবং তা পুরো document-এ পৌঁছে দেওয়া। comment এটিকে যা, তা-ই বলে: একটি আসল পরিবর্তন, যাতে ঝলক প্রতিরোধ ভেঙে যাওয়ার আসল সম্ভাবনা আছে, এবং যা একটি content update-এর অংশ হওয়ার মতো নয়। তাই সিদ্ধান্তটি ভুলে না গিয়ে কোডেই লিখে রাখা হয়েছে। paint-এর আগের এই একই ব্যবস্থাই theme-নির্দিষ্ট ছবিকে সঠিক রাখে, যার বিবরণ আছে [Theme-Specific Logos Without a Flash](/blog/theme-specific-logos-without-a-flash) লেখায়।",
        {
          "label": "কারণটি কেন লিখে রাখা",
          "text": "একটি অনুপস্থিত header দেখতে ভুলের মতো লাগে। একটি comment, যা বলে এটি বিবেচনা করা হয়েছিল, কেন পিছিয়ে রাখা হলো এবং সঠিকভাবে করতে কী লাগে, তা এটিকে একটি জানা, নির্দিষ্ট পরিসরের কাজে পরিণত করে।",
        },
      ],
    },
    {
      "heading": "আপসের অন্য দিক: nonce ছাড়া একটি CSP",
      "body": [
        "RPOMS AI, Next.js-এ তৈরি একটি ছবি-পরিদর্শন app, একটি CSP ship করে, এবং আপসটি সততার সাথে দেখায়। এর policy হলো `default-src 'self'`, কোনো third-party source একেবারেই নেই, কিন্তু `script-src`-এ `'unsafe-inline'` আছে, সাথে একটি comment যে Next.js inline bootstrap script inject করে এবং কোনো third-party script লোড হয় না।",
        {
          "caption": "RPOMS AI-এর next.config.ts থেকে সংক্ষেপিত।",
        },
        "inject করা inline script-এর বিরুদ্ধে এই policy একটি nonce-ভিত্তিক policy-র চেয়ে দুর্বল, কিন্তু মোটেই অকেজো নয়। এটি অন্য যেকোনো origin থেকে script, style, font ও connection block করে, framing পুরোপুরি নিষিদ্ধ করে, base URL স্থির রাখে, form কোথায় post করতে পারবে তা app নিজে ও Google sign-in-এ সীমাবদ্ধ করে, এবং plugin বন্ধ করে। একটি admin area ও ছবি আপলোড থাকা app-এর জন্য nonce-এর আগেও এই বিধিনিষেধগুলো থাকা সার্থক। এর অন্য header-গুলোও এই portfolio-র চেয়ে এগিয়ে: `X-Frame-Options: DENY`, এবং একটি permissions policy যা শুধু নিজের origin-এর জন্য camera অনুমোদন করে, কারণ ছবি তোলাই app-টির উদ্দেশ্য। এর photo route যে ছবিগুলো serve করে, সেগুলোতে একটি আলাদা `default-src 'none'` CSP যোগ করে। app-টি সম্পর্কে আরও আছে [RPOMS AI কেস স্টাডিতে](/work/rpoms-ai/case-study)।",
      ],
    },
    {
      "heading": "একটি static সাইটে header, এবং একটি form-এর পেছনে input সীমা",
      "body": [
        "Vercel-এ থাকা static e-waste platform-এর homepage `vercel.json`-এর মাধ্যমে HSTS ছাড়া একই চারটি header সেট করে, সাথে hashed asset ও font-এর জন্য দীর্ঘমেয়াদি immutable caching। এটি নিজস্ব 3.7 kB JavaScript ship করে এবং কোনো framework runtime নেই, তাই hydrate হওয়া একটি React app-এর চেয়ে কঠোর CSP-র জন্য এটি অনেক সহজ প্রার্থী। দেখুন [National E-Waste Circularity Platform প্রজেক্ট পেজ](/work/e-waste-circularity-platform)।",
        "একই audit এই সাইটের input গ্রহণ করা একমাত্র endpoint-টিকেও কঠোর করেছে। contact form-এর message আগেই 5,000 অক্ষরে সীমিত ছিল, কিন্তু name, email ও subject-এর কোনো সীমা ছিল না। এখন সেগুলো 200, 320 ও 200 অক্ষরে সীমিত, আর তিনটিতেই line break প্রত্যাখ্যান করা হয়; subject একটি email header-এ বসানো হয়। route-এর comment উল্লেখ করে যে email service raw SMTP নয়, JSON নেয়, তাই header injection কাজে লাগানো সম্ভব ছিল না, এবং পরে কে parse করুক না কেন, মানগুলো তবুও একটি header-এ line break বহন করা উচিত নয়।",
        "আমি যে ক্রম সুপারিশ করব: আজই প্রথমে সেই header-গুলো যোগ করুন, যা কিছুই ভাঙতে পারে না; লিখে রাখুন CSP কেন এখনও নেই; তারপর nonce-এর কাজটি অন্য কিছুর মধ্যে না গুঁজে নিজস্ব পরিবর্তন হিসেবে করুন, theme script-এর বিপরীতে পরীক্ষা করে।",
      ],
    },
  ],
};
