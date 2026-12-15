// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "CAPTCHA ছাড়া contact form-এ spam সুরক্ষা, এবং এর সৎ সীমা",
  "description": "Next.js contact form-এ honeypot, ন্যূনতম পূরণ-সময়, same-site check, কঠোর যাচাই ও database-ভিত্তিক rate limit। কোন স্তর কী আটকায়, আর কোনগুলো একটি script পেরিয়ে যেতে পারে।",
  "tags": [
    "Spam সুরক্ষা",
    "Form",
    "Rate Limiting",
    "Next.js",
    "Supabase",
    "নিরাপত্তা",
  ],
  "seoTitle": "CAPTCHA ছাড়া contact form-এ anti-spam",
  "sections": [
    {
      "heading": "সমস্যা: এমন পেজে public form, যা যে কেউ scan করতে পারে",
      "body": [
        "[rukon-link](/work/rukon-link) একটি ছোট form-এর মাধ্যমে অনুরোধ করা দর্শনার্থীকে আমার যোগাযোগের তথ্য দেয়, যা বর্ণনা করা হয়েছে [Public link পেজ থেকে আপনার email ও ফোন নম্বর দূরে রাখা](/blog/keeping-contact-details-off-a-public-link-page) লেখায়। এই form-ই একমাত্র জায়গা যেখানে পেজটি অচেনা মানুষের কাছ থেকে input নেয়, তাই এর spam সুরক্ষা দরকার। CAPTCHA একটি third-party script যোগ করত এবং এমন একটি পেজে বাধা তৈরি করত যা মানুষ ফোনে QR code থেকে খোলেন। এই নিবন্ধ এর বদলে আমি যে সস্তা স্তরগুলো ব্যবহার করেছি সেগুলো ধাপে ধাপে দেখায়, server যে ক্রমে প্রয়োগ করে সেই ক্রমে, এবং স্পষ্টভাবে বলে কোনগুলো একটি ইচ্ছাকৃত script এড়িয়ে যেতে পারে। এসব কৌশল নিয়ে বেশিরভাগ লেখা ওই অংশটি বাদ দেয়।",
      ],
    },
    {
      "heading": "স্তরগুলো, ক্রমানুসারে",
      "body": [
        {
          "head": [
            "Check",
            "কী আটকায়",
            "কে পেরিয়ে যেতে পারে",
          ],
          "rows": [
            [
              "Same-site request (Sec-Fetch-Site, না থাকলে Origin)",
              "অন্য পেজ থেকে cross-site form post",
              "যে client কোনো header-ই পাঠায় না, যেমন curl",
            ],
            [
              "\"company\" নামের honeypot field",
              "যে bot প্রতিটি input পূরণ করে",
              "যা কিছু এটি খালি রাখে",
            ],
            [
              "খোলা ও পাঠানোর মাঝে কমপক্ষে 2.5 s",
              "তাৎক্ষণিক স্বয়ংক্রিয় জমা",
              "যা কিছু পুরোনো timestamp পাঠায়, কারণ client-ই এটি দেয়",
            ],
            [
              "প্রতিটি field-এর যাচাই",
              "ত্রুটিপূর্ণ ও অতিরিক্ত বড় input, নামে link বা HTML",
              "কেউ না: এটি server-এ এবং আবার database-এ প্রয়োগ হয়",
            ],
            [
              "প্রতিটি hashed network-এর জন্য rate limit: 10 মিনিটে 3টি, দিনে 10টি",
              "পরিমাণ",
              "অনেক network, অথবা parallel request-এর মধ্যে একটি সরু race",
            ],
          ],
          "caption": "app/api/contact-request/route.ts এবং lib/server/validate.ts থেকে।",
        },
      ],
    },
    {
      "heading": "Same-site, honeypot এবং পূরণ-সময়",
      "body": [
        "Same-site check প্রথমে `Sec-Fetch-Site` header দেখে, যা আধুনিক browser নিজেই বসায় এবং পেজের script বদলাতে পারে না; এর মান হতে হবে `same-origin` বা `same-site`। এটি না থাকলে `Origin` host-কে request host-এর সাথে মিলতে হবে। কোনো header-ই না থাকলে request অনুমোদিত হয়, যাতে সাধারণ ও পুরোনো browser কাজ করতে থাকে। শেষ নিয়মটিই একটি script-কে ঢুকতে দেয়, এবং এটি একটি ইচ্ছাকৃত আপস, ভুলবশত বাদ পড়া নয়।",
        "Honeypot হলো \"Company\" label-যুক্ত একটি text input, যা `tabIndex={-1}` ও `autoComplete=\"off\"` সহ স্ক্রিনের বাইরে রাখা, যাতে মানুষ ও password manager এটি এড়িয়ে যায়। form-পূরণকারী একটি bot একটি input দেখে পূরণ করে, এবং সেখানে কোনো মান থাকলেই 403 পায়।",
        "পূরণ-সময় check sheet খোলার মুহূর্তটি লিখে রাখে এবং form-এর সাথে পাঠায়। 2,500 ms-এর কম সময়ে জমা দিলে বন্ধুসুলভ \"That was quick!\" বার্তা ও 429 দিয়ে প্রত্যাখ্যান করা হয়। timestamp client থেকে আসে বলে একটি script সহজেই পুরোনো একটি পাঠাতে পারে। এটি সরল automation আটকায়, এর বেশি কিছু নয়।",
      ],
    },
    {
      "heading": "যে যাচাই এড়ানো যায় না",
      "body": [
        "প্রতিটি field server-এ পরিষ্কার করা হয়: trim করা হয়, control character সরানো হয় (newline শুধু message-এ রাখা হয়), এবং সর্বোচ্চ দৈর্ঘ্যে কাটা হয়। তারপর যাচাই করা হয়: কমপক্ষে দুই অক্ষরের নাম, যাতে কোনো URL বা HTML tag নেই; বিশ্বাসযোগ্য একটি email ঠিকানা; ঐচ্ছিক ফোন নম্বর, কমপক্ষে ছয় অঙ্কের; সর্বোচ্চ 1,000 অক্ষরের message; অন্তত একটি অনুরোধ করা মাধ্যম; এবং একটি স্পষ্ট সম্মতির flag, যা অবশ্যই `true` হতে হবে।",
        "Database গুরুত্বপূর্ণ সীমাগুলো CHECK constraint হিসেবে আবার প্রয়োগ করে, যার মধ্যে আছে অন্তত একটি যোগাযোগ মাধ্যম চাওয়া হয়েছে কি না, তাই route-এ কোনো bug থাকলেও খালি বা অতিরিক্ত বড় অনুরোধ সংরক্ষিত হতে পারত না। এটিই একমাত্র স্তর যা একটি script পেরোতে পারে না, কারণ এটি request-এর নয়, data-র বৈশিষ্ট্য।",
      ],
    },
    {
      "heading": "Database-এ সংরক্ষিত একটি rate limit",
      "body": [
        "পরিমাণের আসল সীমা হলো PostgreSQL-এ সংরক্ষিত একটি rate limit, যার key client-এর network ঠিকানা নয়, বরং সেই ঠিকানার প্রতিদিন বদলানো salted hash। insert করার আগে route ওই hash-এর গত দশ মিনিট ও গত 24 ঘণ্টার request গোনে, parallel-এ চলা দুটি head-only count query দিয়ে:",
        {
          "caption": "app/api/contact-request/route.ts থেকে (line break যোগ করা হয়েছে)। (ip_hash, created_at)-এর ওপর একটি index দুটি গণনাই সামলায়।",
        },
        "In-memory counter-এর বিপরীতে, এটি প্রতিটি serverless instance জুড়ে বজায় থাকে, কারণ গণনাটিই সংরক্ষিত data। এর দুটি সৎ ফাঁক আছে। এটি check-then-insert, তাই parallel-এ পাঠানো কয়েকটি request-এর কোনোটি লেখার আগেই সবগুলো গণনা পেরিয়ে যেতে পারে। আর hash প্রতিদিন বদলায় বলে 24 ঘণ্টার window কার্যত মধ্যরাত UTC-তে reset হয়। ব্যক্তিগত পেজের contact form-এর জন্য দুটির কোনোটিই খুব গুরুত্বপূর্ণ নয়; প্রতি request-এ টাকা খরচ হয় এমন কিছুর জন্য দুটিই গুরুত্বপূর্ণ হতো। hash-টি নিজে ব্যাখ্যা করা হয়েছে [Cookie ছাড়া first-party analytics](/blog/cookieless-first-party-analytics-with-a-daily-salted-ip-hash) লেখায়।",
      ],
    },
    {
      "heading": "এটি কি যথেষ্ট?",
      "body": [
        "এই পেজের জন্য, হ্যাঁ। আসল দর্শনার্থীর জন্য স্তরগুলোর কোনো খরচ নেই, এগুলো ব্যাপক সংগ্রহকে ধীর ও দৃশ্যমান করে, এবং প্রতিটি গৃহীত অনুরোধ admin inbox-এ একটি row, যেখানে অপব্যবহার স্পষ্ট হয়ে যেত। ক্রমটি গুরুত্বপূর্ণ: সস্তা প্রত্যাখ্যান আগে, database সবশেষে। পেজটি কখনো লক্ষ্যবস্তু হলে পরের ধাপ হতো rate limit-কে একটি database function-এর ভেতরে atomic করা এবং একটি যথাযথ challenge যোগ করা, এবং বর্তমান নকশা বদলানো ছাড়াই দুটির যেকোনোটি গ্রহণ করা যেত। প্রজেক্টের ঘোষিত সীমাবদ্ধতাগুলো আছে [rukon-link প্রজেক্ট পেজে](/work/rukon-link)।",
      ],
    },
  ],
  "related": [
    {
      "label": "rukon-link",
    },
  ],
};
