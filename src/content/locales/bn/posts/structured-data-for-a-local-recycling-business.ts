// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "স্থানীয় recycling ব্যবসার structured data: RecyclingCenter আর FAQPage",
  "description": "একটি মালয়েশীয় e-waste সেবার জন্য client-এর schema চাহিদাকে JSON-LD-তে রূপ দেওয়া: Organization সঙ্গে RecyclingCenter, আর দৃশ্যমান FAQ-এর হুবহু FAQPage।",
  "tags": [
    "JSON-LD",
    "Schema.org",
    "Local SEO",
    "FAQPage",
    "RecyclingCenter",
    "মালয়েশিয়া",
  ],
  "seoTitle": "স্থানীয় ব্যবসার JSON-LD: RecyclingCenter + FAQPage",
  "location": "Cyberjaya, মালয়েশিয়া",
  "sections": [
    {
      "heading": "শুরুর অবস্থা: কোনো structured data ছাড়া একটি page",
      "body": [
        "Malaysia's No. 1 E-Waste Recycling Company মালয়েশিয়ার একটি e-waste সংগ্রহ ও recycling সেবা, যার Cyberjaya-তে একটি drop-off point আছে এবং কয়েকটি এলাকায় বাড়ি থেকে সংগ্রহ করে। Client চূড়ান্ত হিসেবে অনুমোদন দিয়েছিলেন এমন একটি design থেকে আমি এর production homepage তৈরি করি। Build শুরুর সময় page-টিতে কোনো canonical URL, কোনো social metadata আর কোনো structured data-ই ছিল না।",
        "Client-এর requirements document ঠিক করে দিয়েছিল search layer কী বলবে: title tag, meta description, একটি website name ও alternate name, প্রতিষ্ঠানের description, logo, URL, email, phone আর ঠিকানা, ঠিকানার format, \"Use Multiple Locations: No\", এবং `RecyclingCenter` business type। কৌশলটি ছিল তাদের। আমার কাজ ছিল ওই field-গুলোকে page-এর সঙ্গে মেলে এমন সঠিক Schema.org markup-এ রূপ দেওয়া, আর নিশ্চিত করা যে তা সঠিকই থাকে।",
        "এই লেখাটি সেই developer-দের জন্য, যারা একটি ছোট স্থানীয় ব্যবসার জন্য একই কাজ করছেন: একটি মাত্র location, ঠিকানার চেয়ে বড় সেবা এলাকা, আর এমন একটি FAQ যা গ্রাহকেরা সত্যিই পড়েন।",
      ],
    },
    {
      "heading": "একটি node, দুটি type: Organization আর RecyclingCenter",
      "body": [
        "`RecyclingCenter` হলো `LocalBusiness`-এর অধীনে একটি Schema.org type, যা drop-off point-এর সঙ্গে মানায়। কিন্তু ব্যবসাটি একই সঙ্গে একটি প্রতিষ্ঠান, যার brand name, alternate name আর legal name আছে, আর এর বেশিরভাগ গ্রাহক কখনো সেখানে যান না। একটি বেছে না নিয়ে node দুটি type-ই বহন করে:",
        {
          "caption": "যে node ship হয়েছে তার কাঠামো, contact field বাদ দিয়ে। Live page-এ description, email, telephone, পূর্ণ রাস্তার ঠিকানা আর postal code আছে।",
        },
        "দুটি requirement field markup-কে যতটা দেখায় তার চেয়ে বেশি প্রভাবিত করেছে। \"Use Multiple Locations: No\" মানে Cyberjaya-র জায়গাটির জন্য একটি `PostalAddress`, শাখার কোনো তালিকা নয়। সেবা যেসব এলাকা থেকে সংগ্রহ করে তা ভিন্ন তথ্য, তাই সেগুলো স্থানের নাম হিসেবে `areaServed`-এ যায়। দুটি মিশিয়ে ফেললে, অর্থাৎ সেবা এলাকার জন্য ঠিকানা বানালে, এমন শাখার বর্ণনা হতো যার অস্তিত্ব নেই।",
        "ঠিকানা requirements-এর নিজস্ব format field ধরে ধরে মেনে চলে: রাস্তার ঠিকানা, locality, postal code, region, আর দেশ ISO code `MY` হিসেবে। Page-টি `lang=\"en-MY\"` আর `en_MY`-এর একটি `og:locale`-ও ঘোষণা করে, তাই প্রতিটি স্তরে ভাষার সংকেত পাঠকের সঙ্গে মেলে।",
      ],
    },
    {
      "heading": "দৃশ্যমান FAQ-এর হুবহু একটি FAQPage",
      "body": [
        "দ্বিতীয় block হলো ষোলোটি `Question` node সহ একটি `FAQPage`, প্রতিটির একটি `acceptedAnswer` আছে। নিয়ম হলো markup-এর প্রতিটি প্রশ্নকে এমন প্রশ্ন হতে হবে যা পাঠক page-এ দেখতে পান, একই উত্তরসহ; search engine-এর structured-data guideline-ও একই কথা বলে। যে FAQ markup page-এর চেয়ে বেশি বা ভিন্ন কিছু বলে, তা এমন একটি page-এর বর্ণনা দেয় যার অস্তিত্ব নেই।",
        "ধরে না নিয়ে যাচাই করতে আমি ship হওয়া HTML markup-এর সঙ্গে মিলিয়েছি: JSON-LD-এর ষোলোটি প্রশ্নের নামই page-এর দৃশ্যমান content-এ আছে। FAQ নিজেই requirements-compliance কাজের সময় মূল document-এর এগারোটি প্রশ্ন থেকে বেড়ে ষোলোটি হয়েছে, গ্রহণযোগ্য electronics, তালিকায় নেই এমন device, booking, ব্যবসা থেকে সংগ্রহ আর সংগ্রহের পরে কী হয়, এসব নিয়ে প্রশ্ন যোগ করে। এগুলো দৃশ্যমান প্রশ্ন ও উত্তর হিসেবে যোগ হয়েছে, আর markup সেগুলোর বর্ণনা দেয়; page-এ নেই এমন কোনো প্রশ্ন এটি কখনো বহন করে না।",
        {
          "label": "Markup-এ বয়ে আসা একটি সীমাবদ্ধতা",
          "text": "যোগ্যতার একটি নিয়ম, অর্থাৎ বিনামূল্যে সংগ্রহের জন্য কী যোগ্য, client-অনুমোদিত লেখায় দুইভাবে বলা আছে। এটি developer নিজে সমাধান না করে client-এর কাছে তোলা হয়েছে, আর বিষয়টি এখনও অমীমাংসিত। FAQPage যেহেতু page-এর হুবহু, markup page-এর উত্তরই ঠিক যেমন দেওয়া হয়েছে তেমন বহন করে; যে লেখার বর্ণনা দেয় তার চেয়ে বেশি সামঞ্জস্যপূর্ণ এটি হতে পারে না।",
        },
      ],
    },
    {
      "heading": "Site name-এর জন্য একটি WebSite node",
      "body": [
        "প্রথম দুটি block অনুমোদিত design file থেকে এসেছে। তৃতীয়টি, একটি `WebSite` node, যোগ করা হয়েছে কারণ requirements-এ একটি website name আর website alternate name ছিল, আর সেগুলোর জায়গা `WebSite`-এ। এটি `name`, `alternateName`, `url` আর `inLanguage: \"en-MY\"` বলে দেয়।",
        "পরে এই portfolio-তে যে পদ্ধতি ব্যবহার করেছি, তার আলোকে ফিরে তাকালে একটি জিনিস আমি বদলাতাম। তিনটি block আলাদা script tag, আর WebSite node-এর `publisher` মূল node-এর `@id` দিয়ে reference না করে একটি ছোট inline Organization। Parser এখনও নাম আর URL দিয়ে এগুলো মেলাতে পারে, কিন্তু [এক ব্যক্তি, সব জায়গায় reference করা](/blog/one-json-ld-graph-person-referenced-by-id) লেখায় বর্ণিত একটি shared `@id` সম্পর্কটি অনুমানের ওপর না ছেড়ে সরাসরি বলে দিত।",
      ],
    },
    {
      "heading": "Canonical, আর JavaScript ছাড়াই crawler পড়তে পারে এমন content",
      "body": [
        "Canonical URL, `og:url`, `robots.txt` আর `sitemap.xml` সবই client-এর নিজস্ব domain-এর নাম বলে, যেমনটা requirements-এ ছিল। এগুলো ইচ্ছে করেই Vercel deployment URL থেকে স্বাধীন, তাই custom domain যুক্ত হওয়ার সময়ই এগুলো ঠিক থাকে। যুক্তি একই যা [যে canonical একটি redirect-এর দিকে নির্দেশ করছিল](/blog/canonical-urls-apex-www-308-sitemap-redirects-nextjs) লেখায় আছে: canonical সেই URL-এর নাম বলে যেটি আপনি index করাতে চান, build যেখানে চলেছে সেটি নয়।",
        "Page-এর সব content, FAQ-এর উত্তর সহ, static HTML-এ আছে। Crawl হওয়ার জন্য কিছুই JavaScript-এর ওপর নির্ভর করে না, যা বিশেষ করে FAQ-এর জন্য গুরুত্বপূর্ণ: প্রতিটি প্রশ্ন একটি `h3`, তার পরে উত্তরটি একটি paragraph হিসেবে, server যে HTML পাঠায় তার মধ্যেই, চাহিদামতো fetch বা render করা লেখা হিসেবে নয়।",
      ],
    },
    {
      "heading": "Launch-এর পরেও সঠিক রাখা",
      "body": [
        "Structured data শুধু machine পড়ে, তাই ভাঙা একটি block প্রত্যেক মানুষ reviewer-এর কাছে অদৃশ্য। Repository-র post-build script প্রতিটি JSON-LD block parse করে এবং কোনোটি parse না হলে build fail করায়; ওই script-এর বাকি অংশের বর্ণনা আছে [নিজের হাতে তৈরি static site যাচাই করা](/blog/verifying-a-static-site-you-built-by-hand) লেখায়। Parse check যা পারে না তা হলো FAQ markup এখনও page-এর FAQ-এর সঙ্গে মেলে কিনা বলা। এই তুলনাটিই আমি এরপর যোগ করতাম, কারণ page-এর মধ্যে FAQ-ই সবচেয়ে বেশি edit হওয়ার সম্ভাবনা রাখে।",
        "একটি স্থানীয় ব্যবসার জন্য checklist ছোটই হয়: একটি location-এর জন্য একটি ঠিকানা, সেবা এলাকা `areaServed` হিসেবে, Organization-এর পাশাপাশি জায়গার সঙ্গে মানানসই একটি type, দৃশ্যমান FAQ থেকে তৈরি বা তার সঙ্গে মিলিয়ে দেখা একটি FAQPage, আর ব্যবসার নিজস্ব domain-এ একটি canonical। Build-এর বাকি অংশ আছে [National E-Waste Circularity Platform কেস স্টাডি](/work/e-waste-circularity-platform/case-study)-তে।",
      ],
    },
  ],
};
