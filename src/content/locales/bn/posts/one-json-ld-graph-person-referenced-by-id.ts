// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একজন মানুষ, সব জায়গায় রেফারেন্স: ব্যক্তিগত সাইটের জন্য JSON-LD @graph",
  "description": "এই সাইট কীভাবে Person ও WebSite node একবার ঘোষণা করে এবং প্রতিটি নিবন্ধ, প্রজেক্ট পেজ ও হোমপেজকে @id দিয়ে সেগুলোর দিকে নির্দেশ করে, আর তাতে কী বাদ দিতে হয়েছে।",
  "tags": [
    "JSON-LD",
    "Schema.org",
    "স্ট্রাকচার্ড ডেটা",
    "Next.js",
    "টেকনিক্যাল SEO",
  ],
  "seoTitle": "Next.js-এ @id রেফারেন্স সহ JSON-LD @graph",
  "sections": [
    {
      "heading": "সমস্যা: একই মানুষের তিনটি কপি",
      "body": [
        "একটি ব্যক্তিগত সাইটের লেখক একজনই, আর সেই লেখক structured data-তে বারবার আসেন: প্রতিটি নিবন্ধের লেখক হিসেবে, সাইটের প্রকাশক হিসেবে, হোমপেজের বিষয় হিসেবে, প্রতিটি প্রজেক্ট পেজের নির্মাতা হিসেবে। এটি লেখার সহজ উপায় হলো প্রতিটি পেজের JSON-LD-তে একটি পূর্ণ Person object paste করা। ফল হয় এক ডজন দেখতে-একই Person node, যেগুলোকে একই সত্তা ভাবার কোনো কারণ parser-এর নেই, আর প্রতিটিই এমন একটি জায়গা যেখানে job title বা profile link পুরোনো হয়ে যেতে পারে।",
        "এই নোটটি তাঁদের জন্য যাঁরা একাধিক ধরনের পেজ থাকা Next.js সাইটে Schema.org markup যোগ করছেন। এতে বর্ণনা করেছি এই পোর্টফোলিও কীভাবে এটি করে: একটি Person ও একটি WebSite node, একবার ঘোষিত, আর অন্য প্রতিটি node `@id` দিয়ে সেগুলোর দিকে নির্দেশ করে।",
      ],
    },
    {
      "heading": "সত্তাগুলো একবার ঘোষণা করুন, স্থির id দিন",
      "body": [
        "`src/lib/seo.ts`-এ দুটি id সংজ্ঞায়িত, দুটিই তৈরি canonical host থেকে, request যে host দিয়েই আসুক না কেন:",
        {
          "caption": "src/lib/seo.ts থেকে। BASE_URL হলো https:// আর canonical host।",
        },
        "root layout প্রতিটি পেজে দুটি node-ই দেয়, একটি ছোট `graph()` helper দিয়ে একটিমাত্র `@graph` ডকুমেন্টে মুড়ে। Person node-এ থাকে নাম, job title, নিয়োগকর্তা, Cyberjaya-র postal locality, একটি `knowsAbout` তালিকা আর GitHub, LinkedIn ও X profile-এর `sameAs` link। WebSite node-এ থাকে সাইটের নাম, `inLanguage: \"en-MY\"` আর `publisher: { \"@id\": PERSON_ID }`।",
        "fragment id-গুলো (`#person`, `#website`) পেজের anchor নয়। এগুলো identifier। গুরুত্বপূর্ণ হলো এগুলো absolute, সব জায়গায় অভিন্ন, আর যে host আসলে 200 উত্তর দেয় তা থেকে তৈরি, যা এই সাইটে www host। শেষ অংশটির কারণ আছে canonical URL নিয়ে আলাদা একটি লেখায়।",
      ],
    },
    {
      "heading": "প্রতিটি ধরনের পেজ একই node-এর দিকে নির্দেশ করে",
      "body": [
        "এরপর প্রতিটি route নিজের একটি node যোগ করে এবং শেয়ার করা সত্তাগুলো পুনরাবৃত্তি না করে সেগুলোর রেফারেন্স দেয়:",
        {
          "head": [
            "Route",
            "Node-এর ধরন",
            "রেফারেন্স",
          ],
          "rows": [
            [
              "/",
              "ProfilePage",
              "mainEntity → #person এবং isPartOf → #website",
            ],
            [
              "/blog/[slug]",
              "BlogPosting ও BreadcrumbList",
              "author ও publisher → #person, isPartOf → #website",
            ],
            [
              "/work/[slug]",
              "CreativeWork ও BreadcrumbList",
              "author ও creator → #person",
            ],
            [
              "/work/[slug]/case-study",
              "TechArticle ও BreadcrumbList",
              "author ও creator → #person",
            ],
          ],
          "caption": "Person ও WebSite ঘোষিত হয় layout-এ; route-গুলো কেবল সেগুলোর রেফারেন্স দেয়।",
        },
        "BlogPosting node সবচেয়ে সমৃদ্ধ। এর `@id` হলো নিবন্ধের নিজস্ব canonical URL, আর এতে থাকে headline, বিবরণ, তৈরি করা share image, মালয়েশিয়ার সময়ে `datePublished` ও `dateModified`, `articleSection` হিসেবে বিভাগ, `keywords` হিসেবে tag, body block থেকে হিসাব করা শব্দসংখ্যা, আর একটি `about` তালিকা যাতে নিবন্ধটি যে প্রজেক্টগুলো থেকে নেওয়া সেগুলোর নাম, প্রতিটির প্রজেক্ট URL সহ। শেষ field-টি দিয়েই একটি লেবেল প্রিন্টার নিয়ে লেখা নিবন্ধ machine-readable রূপে বলে যে এটি কোন সিস্টেম নিয়ে।",
        {
          "caption": "যে তিনটি লাইন প্রতিটি নিবন্ধে paste করা Person object-এর জায়গা নেয়।",
        },
      ],
    },
    {
      "heading": "শেয়ার করা node-এর জন্য কী বাদ দিতে হয়েছে",
      "body": [
        "Person একবার ঘোষণা করার একটি পরিণতি সহজেই চোখ এড়িয়ে যায়: এতে যা যায়, তা প্রতিটি পেজে প্রকাশিত হয়। এর মধ্যে CV পেজও আছে, যা যোগাযোগের তথ্য দেয় কেবল একটি request form-এর পরে। Person node-এ একটি email ঠিকানা থাকলে সেটি ঠিক সেই পেজের source-এ চলে যেত, যে পেজ ঠিকানাটি আড়াল করার জন্যই তৈরি।",
        "তাই `email` ইচ্ছাকৃতভাবে অনুপস্থিত। Schema.org এটি বাধ্যতামূলক করে না, আর সাইট এখনো form ও footer link দিয়ে যোগাযোগের সুযোগ দেয়। `personSchema()`-এর comment কারণটি রেকর্ড করে রাখে, যাতে কোনো validator-কে খুশি করতে কেউ এটি আবার যোগ না করেন। আড়াল করার ব্যবস্থাটি নিজে বর্ণনা করেছি [Server-Signed Grant-এর পেছনে CV download আটকে রাখা](/blog/gating-a-cv-download-behind-a-server-signed-grant) লেখায়।",
        "সাধারণ নিয়ম হলো, layout থেকে দেওয়া একটি node সেই layout-এর অধীন সবচেয়ে সংবেদনশীল পেজের গোপনীয়তার শর্তগুলো উত্তরাধিকারসূত্রে পায়।",
      ],
    },
    {
      "heading": "structured data-কে দৃশ্যমান পেজের প্রতিফলন হতে হবে",
      "body": [
        "হোমপেজে আগে ProfilePage-এর পাশাপাশি একটি FAQPage node ছিল। হোমপেজ থেকে FAQ অংশ সরানোর সময় node-টিও সরানো হয়েছে। `src/app/page.tsx`-এর একটি comment কারণটি বলে: structured data-কে বর্ণনা করতে হবে পাঠক যা দেখতে পান, আর প্রশ্নগুলো আর পেজে ছিল না।",
        "node-টি রেখে দেওয়া সহজ হতো। কিছুই ভাঙে না, কোনো build ব্যর্থ হয় না, আর validator তখনো একটি সুগঠিত FAQPage জানায়। ঠিক এই কারণেই এটি সচেতনভাবে ঠিক করা দরকার ছিল: পেজে নেই এমন বিষয়বস্তু বর্ণনা করা markup এমন এক ধরনের বিচ্যুতি যা কিছুই ধরে না। একই নীতি থেকেই e-waste প্ল্যাটফর্মের হোমপেজে ষোলো প্রশ্নের FAQPage, যেখানে markup-এর প্রতিটি প্রশ্ন পেজেও একটি প্রশ্ন; এটি নিয়ে আছে [National E-Waste Circularity Platform কেস স্টাডি](/work/e-waste-circularity-platform/case-study)-তে।",
      ],
    },
    {
      "heading": "এমনভাবে render করা যাতে crawler এটি পায়",
      "body": [
        "JSON-LD component একটি server component, যা HTML-এ একটি `<script type=\"application/ld+json\">` tag লেখে, ফলে markup hydration-এর পরে আসার বদলে crawler যে ডকুমেন্ট download করে তাতেই থাকে। একটি খুঁটিনাটি নকল করার মতো: serialise করা JSON-এর প্রতিটি `<` `\\u003c` দিয়ে প্রতিস্থাপিত হয়। নইলে ডেটার কোনো string-এ ঘটনাচক্রে `</script>` থাকলে সেটি tag আগেই বন্ধ করে দিত এবং payload-এর বাকি অংশ পেজের বিষয়বস্তু হয়ে যেত।",
        {
          "caption": "src/components/seo/json-ld.tsx থেকে।",
        },
        "আপনি যদি বহু-পেজের সাইটে structured data যোগ করেন, আমার প্রস্তাবিত ক্রম হলো: canonical host বেছে নিন, absolute id সহ শেয়ার করা সত্তাগুলো সংজ্ঞায়িত করুন, প্রতিটি পেজের node-কে সেগুলোর রেফারেন্স দিতে বলুন, তারপর নিজেকে সাইটের সবচেয়ে গোপনীয়তা-সংবেদনশীল পেজ ভেবে Person node-টি পড়ুন। static পেজের জন্য একটি build ধাপ যোগ করুন যা প্রতিটি JSON-LD block parse করে, যেমন বর্ণনা করেছি [হাতে তৈরি একটি static সাইট যাচাই করা](/blog/verifying-a-static-site-you-built-by-hand) লেখায়।",
      ],
    },
  ],
};
