// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একটি পেজের ছবির payload 12 MB থেকে 3 MB-এর নিচে নামানো",
  "description": "একটি production homepage-এ performance ও accessibility-র কাজ: আসলে কী ধীর ছিল, কী তা ঠিক করল, এবং কেন এর বেশিরভাগই চতুর কিছু ছিল না।",
  "tags": [
    "পারফরম্যান্স",
    "Accessibility",
    "ছবি",
    "Font",
    "Core Web Vitals",
  ],
  "sections": [
    {
      "heading": "ভার কোথায় ছিল",
      "body": [
        "E-waste platform-এর homepage একটি লম্বা একক পেজ, যাতে প্রচুর ছবি: device, সংগ্রহের দৃশ্য, একটি পুরস্কারের ফলক, সংবাদমাধ্যমের logo। design tool থেকে যেমন এসেছিল, তাতে ছবির payload ছিল 12.0 MB।",
        "এই সংখ্যা অস্বাভাবিক নয় এবং কারো দোষও নয়। design tool সেই মানেই export করে যে মানে designer কাজ করছিলেন, কারণ design-এর জন্য সেটিই সঠিক default। শুধু মালয়েশিয়ায় mobile data-য় থাকা একটি ফোনের জন্য এটি সঠিক default নয়।",
        "কাজের পরে এটি 2.7 MB। design-এ কিছুই বদলায়নি। কোনো ছবি বাদ, crop বা প্রতিস্থাপন করা হয়নি।",
      ],
    },
    {
      "heading": "আসলে কী কাজ করেছে",
      "body": [
        "WebP-তে re-encode করাই বেশিরভাগ কাজ করেছে। ফটোগ্রাফিক ও illustration asset যুক্তিসঙ্গত মানে রূপান্তরিত হয়েছে, যা এই পেজে design-এর ব্যবহৃত প্রতিটি আকারে চোখে আলাদা করা যায় না।",
        "সবচেয়ে বড় ছবিগুলোতে srcset বাকিটা করেছে। hero backdrop ও collection-centre-এর ছবি হলো সেই দুটি asset যা বড় স্ক্রিনে প্রাধান্য পায় এবং ছোট স্ক্রিনে অনেক বেশি বড়, তাই সেগুলো width variant পেয়েছে, আর browser বেছে নেয়।",
        "এটুকুই পুরো ছবির কৌশল। দুটি পদ্ধতি, দুটোই মানুষ সাধারণত যে framework-এর দিকে হাত বাড়ান তার বেশিরভাগের চেয়ে পুরোনো, সবকিছুতে সমানভাবে নয়, যে asset-গুলো আসলে গুরুত্বপূর্ণ সেগুলোতে প্রয়োগ করা।",
      ],
    },
    {
      "heading": "পেজকে নড়াচড়া থেকে থামানো",
      "body": [
        "Payload মাত্র অর্ধেক। বাকি অর্ধেক হলো load হওয়ার সময় পেজ স্থির থাকে কি না, এবং সেটি আলাদা পদ্ধতির আলাদা একটি সমাধান।",
        "প্রতিটি ছবি intrinsic width ও height attribute বহন করে। তাতে byte আসার আগেই browser সঠিক জায়গা সংরক্ষণ করতে পারে, তাই ছবি দেখা দেওয়ার সময় text পেজের নিচে লাফিয়ে যায় না। এতে প্রতি ছবিতে দুটি attribute লাগে, এবং এটিই পুরো কাজের সবচেয়ে মূল্যবান accessibility ও usability সমাধান, কারণ পড়ার সময় আঙুলের নিচে সরে যাওয়া পেজ সত্যিই বিরূপ।",
        "Fold-এর নিচের ছবিগুলো lazy, এবং hero backdrop স্পষ্টভাবে high priority চিহ্নিত, যাতে lazy default সেই একটি ছবির অগ্রাধিকার না কমায় যা সঙ্গে সঙ্গেই স্ক্রিনে থাকে।",
      ],
    },
    {
      "heading": "Font: self-hosted ও subset",
      "body": [
        "Font কোনো font service থেকে না এনে WOFF2 subset হিসেবে self-hosted। ছবি self-host করার সাথে মিলে এতে পেজের third-party request শূন্যে নামে।",
        "দুটি কারণ আছে, এবং মাত্র একটি গতি। প্রথমত, third-party font request মানে অন্য কারো availability ও TLS handshake-এর ওপর নির্ভরতা, যা সরাসরি আপনার first paint-এর পথে বসে থাকে। দ্বিতীয়ত, এটি অন্য পক্ষের server-এ আপনার দর্শনার্থীর IP ঠিকানা বহন করা একটি request, যা মানুষের পুরোনো device ও ব্যক্তিগত data সামলানো একটি মালয়েশীয় consumer service-এর জন্য এমন আলোচনা, যা একেবারেই না তোলাই ভালো।",
        "পেজ আসলে যে দুটি Latin subset-এ render হয় সেগুলো preload করা। বাকিগুলো declare করা এবং কোনো দর্শনার্থীর content-এর দরকার হলেই কেবল fetch হয়।",
      ],
    },
    {
      "heading": "একই কাজে accessibility",
      "body": [
        "Performance ও accessibility একসাথে করা হয়েছে, কারণ static rebuild-এ দুটি একই markup স্পর্শ করে এবং আলাদা করলে সবকিছু দুবার সম্পাদনা করতে হয়।",
        "যা যোগ হয়েছে: একটি skip link; main, nav, footer ও aside landmark; heading নেই এমন section-এ accessible name; প্রতিটি interactive element-এ দৃশ্যমান focus ring; সব disclosure ও dropdown-এ aria-expanded ও aria-controls; দুটি dialog-এই Escape ও focus trapping, এবং যা খুলেছিল সেখানে focus ফেরত; keyboard দিয়ে চালানো যায় এমন navigation dropdown; যেসব inline link শুধু রঙে আলাদা হচ্ছিল না সেগুলোতে underline; এবং prefers-reduced-motion মেনে চলা।",
        "axe-core পাঁচটি অবস্থায় শূন্য violation জানায়: default, mobile, menu খোলা, dialog খোলা, disclosure খোলা। পেজ test করার চেয়ে অবস্থাগুলো test করা বেশি গুরুত্বপূর্ণ। interactive component-এ আমি যত accessibility bug পেয়েছি তার প্রায় প্রতিটিই এমন অবস্থায় থাকে, যা স্বয়ংক্রিয় পরীক্ষা কখনো খোলেনি।",
      ],
    },
    {
      "heading": "নিরাড়ম্বর উপসংহার",
      "body": [
        "এর কিছুই চতুর ছিল না। WebP, srcset, width ও height attribute, lazy loading, self-hosted subset font, landmark এবং focus ব্যবস্থাপনা। সবই এক দশক বা তার বেশি পুরোনো, এবং সবই প্রতিটি guide-এ আছে।",
        "তবু এটি লিখে রাখার কারণ হলো, একটি 12 MB পেজ সাধারণত কেউ WebP সম্পর্কে না জানার ফল নয়। এটি এমন একটি handoff-এর ফল, যেখানে performance-এর কাজ স্পষ্টভাবে কারো দায়িত্ব ছিল না। এই build-এ এটি definition of done-এ লেখা ছিল, সাথে একটি build check, যা কোনো ছবি তার alt text বা মাপ হারালে fail করে, আর এই অংশটিই পরের সম্পাদনার পরেও এটিকে সত্য রাখে। সেই check বর্ণনা করা হয়েছে [নিজের হাতে তৈরি static সাইট যাচাই](/blog/verifying-a-static-site-you-built-by-hand) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "National E-Waste Circularity Platform কেস স্টাডি",
    },
  ],
};
