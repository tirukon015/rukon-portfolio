// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "এক web app থেকে আরেক ট্যাবে label পাঠানো: BroadcastChannel, COOP ও window.opener",
  "description": "RPOMS কীভাবে Bluetooth প্রিন্টার ধরে রাখা Print Engine ট্যাবে router label পাঠায়: hidden iframe কেন cross-site কাজ করবে না, একটি path থেকে কেন একটি header সরাতে হলো, আর হারানো উত্তর কী বলবে।",
  "tags": [
    "BroadcastChannel",
    "Cross-Origin-Opener-Policy হেডার",
    "window.opener",
    "Web Bluetooth",
    "postMessage",
    "Browser নিরাপত্তা",
  ],
  "seoTitle": "Cross-tab বার্তা: BroadcastChannel, COOP ও window.opener",
  "sections": [
    {
      "heading": "দুটি app, একটি প্রিন্টার, আর একটি ট্যাব যা তার মালিক",
      "body": [
        "[RPOMS Print Engine](/work/rpoms-print-engine) Web Bluetooth দিয়ে একটি NIIMBOT B1 Pro চালায়। একটি Bluetooth session ঠিক একটি browser ট্যাবের, তাই যে ট্যাব প্রিন্টার সংযুক্ত করেছে, শুধু সেটিই প্রিন্ট করতে পারে। [RPOMS](/work/rpoms) চলে অন্য একটি সাইটে, rpoms.internal-domain.com, আর এর নতুন Printing পেজের প্রতিটি সংরক্ষিত scan-এর পর একটি label প্রিন্ট করা দরকার। তাই RPOMS-কে প্রতিটি label প্রিন্টার ধরে রাখা Print Engine ট্যাবে হস্তান্তর করতে হয় এবং একটি সত্য উত্তর ফেরত পেতে হয়।",
        "Print Engine-এ প্রযুক্তি কোম্পানিটির inventory system-এর জন্য আগে থেকেই একটি relay ছিল: engine-এর origin-এ একটি ছোট পেজ, যা request-টি একটি BroadcastChannel-এ post করে, আর খোলা engine ট্যাব উত্তর দেয়। RPOMS link একই আকার অনুসরণ করে, তবে আরও কঠোর protocol নিয়ে, আর এটি তৈরি করতে গিয়ে browser কীভাবে পেজকে partition ও বিচ্ছিন্ন করে, সে বিষয়ে তিনটি জিনিস শেখা গেছে।",
      ],
    },
    {
      "heading": "কেন একটি hidden iframe কখনো ট্যাবে পৌঁছাতে পারে না",
      "body": [
        "স্পষ্ট design ছিল RPOMS পেজের ভেতরে Print Engine-এর একটি hidden iframe, যাতে RPOMS তাতে post করতে পারে আর frame-টি engine ট্যাবে broadcast করতে পারে। cross-site এটি কাজ করতে পারে না। Chrome, Firefox ও Safari BroadcastChannel-কে top-level site অনুযায়ী partition করে: rpoms.internal-domain.com-এ embed করা print.rukon.dev-এর একটি frame নিজস্ব একটি ফাঁকা channel পায় এবং কখনো print.rukon.dev-এর কোনো ট্যাবে পৌঁছায় না। Storage Access API তা বদলায় না; Chrome cookie-র জন্য storage access দেওয়া হয়েছে বলে জানাতে পারে, অথচ channel partitioned-ই থাকে।",
        "frame কাজ করে কেবল তখনই, যখন দুটি app একই site-এ থাকে, আর com.my একটি public suffix, তাই rpoms.internal-domain.com-এর অধীনে print.rpoms.internal-domain.com যোগ্য হতো, কিন্তু print.rukon.dev কখনো হবে না। এর hosting লেখা আছে (একটি frame-ancestors তালিকা সহ এবং X-Frame-Options ছাড়া একটি nginx snippet), কিন্তু deploy করা হয়নি, তাই frame বন্ধ। তবুও যখন কোনো frame cross-site লোড হয়, link পেজ origin তুলনা করে, কোনো channel খোলে না, এবং প্রতিটি প্রিন্টের উত্তর দেয় ok false ও reason embedded দিয়ে। কিছুই নিঃশব্দে প্রিন্ট হয় না।",
      ],
    },
    {
      "heading": "Window পদ্ধতি, এবং যে header একে ভেঙে দেয়",
      "body": [
        "সমর্থিত পদ্ধতি হলো একটি window। RPOMS window.open দিয়ে engine-এর link পেজ খোলে এবং খোলা রাখে। সেই পেজটি Print Engine-এর নিজস্ব origin-এ একটি top-level document, তাই এটি first-party: RPOMS যে সাইটেই থাকুক, এটি engine ট্যাবের storage partition ও BroadcastChannel ভাগ করে নেয়। বার্তা যায় RPOMS থেকে link-এ postMessage দিয়ে, link থেকে engine ট্যাবে channel দিয়ে, এবং ফিরে আসে।",
        "19 October-এর প্রথম live test কিছুই প্রিন্ট করেনি এবং দেখিয়েছিল \"Open this from RPOMS\"। কারণ ছিল Cross-Origin-Opener-Policy same-origin, একটি hardening header যা engine প্রতিটি পেজে পাঠায়। এই policy-ওয়ালা কোনো document অন্য origin খুললে তাকে একটি নতুন browsing-context group-এ রাখা হয়, আর তার window.opener হয়ে যায় null, তাই link কখনো RPOMS-কে উত্তর দিতে পারে না। সমাধান ছিল link পেজ, এবং পরে ট্যাবের entry path, COOP বাদে app-এর বাকি header দিয়ে serve করা, যেখানে অন্য প্রতিটি path তা রেখে দেয়। ওই পেজে framing নিষিদ্ধই থাকে এবং content security policy অপরিবর্তিত; একমাত্র যা ছাড়া হয়েছে তা হলো এমন একটি পেজে opener isolation, যা কোনো session data রাখে না এবং নিজে কিছু প্রিন্ট করে না।",
        {
          "label": "অনুমান নয়, যাচাই করা",
          "text": "RPOMS-কে noopener দিয়ে window খোলা যাবে না, এবং RPOMS-এর নিজের পেজও COOP same-origin পাঠাতে পারবে না (same-origin-allow-popups চলবে)। service worker কখনো link path-এর উত্তর দেয় না, তাই ট্যাব সবসময় nginx থেকে header পায়, কখনো COOP সহ একটি cached shell নয়।",
        },
      ],
    },
    {
      "heading": "Link window থেকে সরাসরি engine ট্যাবে",
      "body": [
        "Window পদ্ধতি কাজ করত, কিন্তু প্রতিটি session-এর জন্য একটি স্বল্পস্থায়ী পেজ খুলত। পরের ধাপে RPOMS যে Print Engine ট্যাব খুলেছে, সেটিকেই সরাসরি RPOMS-কে উত্তর দিতে দেওয়া হলো: Print Engine বোতাম একটি নির্দিষ্ট entry path-এ engine-কে সাধারণ ট্যাব হিসেবে খোলে, অথবা আগে খোলা ট্যাবটি reload না করেই খুঁজে নেয়। সেই ট্যাব window.opener দিয়ে link protocol-এ কথা বলে এবং প্রতিটি label router relay channel-এ, যে ট্যাব প্রিন্টার ধরে রেখেছে তার কাছে পাঠায়। শুরুতে এবং operator যখনই এটি ছেড়ে যান, তখন এটি ready জানায়, তাই reload হওয়া একটি RPOMS পেজ একে আবার খুঁজে পায়।",
        "প্রথম সংস্করণের review-তে লিখে রাখার মতো চারটি ত্রুটি পাওয়া গেছে। Vercel preview hostname-কে origin হিসেবে গ্রহণ করা হচ্ছিল, আর Vercel hostname যে আগে আসে সে পায়, তাই এমন একটি pattern যে কারো পেজের সাথে মিলে যেতে পারত; production এখন শুধু rpoms.internal-domain.com ও তার subdomain গ্রহণ করে, আর loopback origin কেবল তখনই, যখন engine নিজেই loopback থেকে serve হয়। COOP সব জায়গা থেকে বাদ পড়েছিল; ট্যাব entry ছাড়া প্রতিটি path-এ এটি ফিরে এসেছে। lifecycle handling একাধিক ping-কে একসাথে চলতে দিত; এখন একবারে একটি ping চলে, close-এ প্রতিটি timer মুছে ফেলা হয়, আর pagehide-এ অপেক্ষমাণ প্রতিটি label-এর উত্তর হয় not confirmed এবং RPOMS-কে জানানো হয় কোনো engine link করা নেই। আর ট্যাব link নিজস্ব একটি chunk হয়েছে, যা লোড হয় কেবল তখনই, যখন entry path-এ ট্যাবটির একটি opener থাকে: প্রাথমিক লোডে 3,334-এর বদলে 201 bytes raw যোগ হয়।",
      ],
    },
    {
      "heading": "একটি হারানো উত্তর কী বলতে পারে",
      "body": [
        "protocol-এর সবচেয়ে কঠিন নিয়মটি নীরবতা নিয়ে। RPOMS নিজের save-এর উত্তর আসা মাত্র label পাঠায়, আর engine-এর উত্তর হয়তো কখনো আসবে না: ট্যাবটি বন্ধ হচ্ছে হতে পারে, প্রিন্টার একটি কাজের মাঝখানে থাকতে পারে, link অন্য ট্যাবে সরে যেতে পারে। RPOMS-এর আগের আচরণ এমন scan-কে not saved চিহ্নিত করত, যা মিথ্যা ছিল, কারণ save আগেই commit হয়ে গিয়েছিল। একটি হারানো উত্তর এখন status unknown, আর পেজটি আগে যে engine ট্যাবের সাথে link করেছিল, তার দেরিতে আসা উত্তরও অন্য ট্যাব link হয়ে যাওয়ার পরেও তার label-এ পৌঁছায়।",
        "Reprint-ও একই সততা মানে। RPOMS-এর Print again একটি reprint flag পাঠায়, যা একই scan দুবার পাঠাতে দেয়, কিন্তু এটি কখনো engine-এর নিজস্ব duplicate policy-কে অগ্রাহ্য করে না, কারণ link যাচাই করতে পারে না কে চাইছে। block policy থাকলে label engine-এর Router পেজে অপেক্ষা করে, সাথে একটি নোট যে RPOMS চেয়েছে, আর RPOMS-কে জানানো হয় reprint-টি Print Engine-এ অপেক্ষা করছে। operator সেখানে Print চাপলে তবেই এটি প্রিন্ট হয়।",
        {
          "items": [
            "BroadcastChannel top-level site অনুযায়ী partitioned; একটি cross-site frame-এর channel ফাঁকা।",
            "COOP same-origin window.opener বিচ্ছিন্ন করে দেয়; এটি সরান কেবল সেই একটি path থেকে, যাকে একটি opener-কে উত্তর দিতে হয়।",
            "নির্দিষ্ট origin গ্রহণ করুন, কখনো একটি shared hosting domain-এর ওপর pattern নয়।",
            "একটি হারানো উত্তর unknown, কখনো not saved নয় এবং কখনো printed নয়।",
          ],
        },
      ],
    },
  ],
};
