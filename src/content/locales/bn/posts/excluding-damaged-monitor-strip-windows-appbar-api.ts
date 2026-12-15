// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Windows AppBar API (SHAppBarMessage) দিয়ে display-এর ক্ষতিগ্রস্ত অংশ বাদ দেওয়া",
  "description": "ভাঙা, ঝিকমিক করা pixel-এর লাইনসহ একটি laptop বা monitor কীভাবে কাজে লাগানো যায়: একটি লুকানো Windows Application Desktop Toolbar register করে runtime-এ system work area ছোট করা।",
  "tags": [
    "Windows",
    "Win32 API",
    "C#",
    "WPF",
    "হার্ডওয়্যার হ্যাক",
    "ডেস্কটপ ইউটিলিটি",
  ],
  "seoTitle": "SHAppBarMessage দিয়ে Windows desktop work area ছোট করা: WorkAreaGuard",
  "sections": [
    {
      "heading": "Hardware-এর ত্রুটি: LCD panel-এর একটি ক্ষতিগ্রস্ত অংশ",
      "body": [
        "refurbishment workshop-এ technician-রা প্রায়ই এমন laptop পান, যার LCD panel কাঠামোগতভাবে ঠিক আছে, শুধু dead pixel, backlight bleeding বা তীব্র high-frequency ঝিকমিকের একটি সরু খাড়া বা আড়াআড়ি পট্টি ছাড়া। display panel বদলানোয় hardware-এর উল্লেখযোগ্য খরচ হয়, অথচ screen-এর ওপরে বা নিচে ঝিকমিক করা 100-pixel-এর একটি পট্টি নিয়ে কাজ করলে চোখে তীব্র চাপ পড়ে।",
        "third-party window management utility সাধারণত window hook বা polling loop দিয়ে window-এর অবস্থান বদলানোর চেষ্টা করে। কিন্তু ব্যবহারকারী একটি window maximize করতে `Win + Up` চাপার সঙ্গে সঙ্গে Windows shell application-টিকে পুরো physical screen resolution-এ maximize করে, এবং ক্ষতিগ্রস্ত pixel-গুলো আবার ঢেকে যায়।",
      ],
    },
    {
      "heading": "Windows work area বোঝা",
      "body": [
        "Windows OS architecture-এ screen দুটি ধারণায় বিভক্ত:",
        {
          "items": [
            "**Screen Bounds (`SM_CXSCREEN`, `SM_CYSCREEN`):** display adapter-এর মোট physical resolution (যেমন 1920 × 1080)।",
            "**Work Area (`SPI_GETWORKAREA`):** display-এর যে আয়তাকার অংশ application window-এর জন্য পাওয়া যায়, taskbar-এর মতো system-সংরক্ষিত অংশ বাদে।",
          ],
        },
        "একটি application maximize হলে Win32 window manager তার window rect সরাসরি Work Area-য় সীমাবদ্ধ করে। Windows Taskbar shell API-র মাধ্যমে নিজেকে একটি **Application Desktop Toolbar (AppBar)** হিসেবে register করে screen-এর নিজের অংশটি সংরক্ষণ করে।",
      ],
    },
    {
      "heading": "SHAppBarMessage দিয়ে একটি AppBar register করা",
      "body": [
        "ক্ষতিগ্রস্ত screen অংশটি স্থায়ীভাবে সংরক্ষণ করতে আমরা C# WPF-এ Win32 shell API `SHAppBarMessage` ব্যবহার করে একটি utility তৈরি করেছি।",
        "application-টি একটি borderless window তৈরি করে, ক্ষতিগ্রস্ত physical pixel-গুলোর ওপর বসায়, এবং `ABM_NEW` দিয়ে Windows shell-এ register করে:",
        {},
        "`ABM_QUERYPOS` এবং তারপর `ABM_SETPOS` পাঠিয়ে utility-টি Windows shell-কে জানায় যে একটি custom toolbar একটি নির্দিষ্ট পট্টি দখল করে আছে (যেমন নিচের 120 pixel)। Windows সঙ্গে সঙ্গে `SystemParametersInfo(SPI_SETWORKAREA)` নতুন করে হিসাব করে, পুরো machine জুড়ে desktop work area ছোট করে।",
      ],
    },
    {
      "heading": "ClipCursor দিয়ে cursor-এর স্থানাঙ্ক আটকে রাখা",
      "body": [
        "work area ছোট করলে maximize করা window ক্ষতিগ্রস্ত pixel-এর ওপর ছড়িয়ে পড়ে না। তবে ব্যবহারকারীর mouse cursor তখনো ভুলবশত ঝিকমিক করা অংশে চলে গিয়ে মনোযোগ নষ্ট করতে পারত।",
        "একটি সম্পূর্ণ সীমানা দিতে utility-টি native `ClipCursor` Win32 API যুক্ত করে। বিভাজন সক্রিয় থাকলে cursor চলাচলের আয়তক্ষেত্র ঠিক বৈধ work area-র স্থানাঙ্কে সীমাবদ্ধ থাকে। একটি global toggle hotkey (`Ctrl + Shift + F12`) পূর্ণ-screen video দেখার দরকার হলেই সঙ্গে সঙ্গে চালু-বন্ধ করার সুযোগ দেয়।",
      ],
    },
    {
      "heading": "প্রভাব ও deployment",
      "body": [
        "ধারাবাহিক polling hook-এর বদলে native Windows shell চুক্তি ব্যবহার করায়, background utility-টি system notification tray-তে নিঃশব্দে চলার সময় **0.0% CPU** এবং 8 MB-এর কম memory ব্যবহার করে। এটি ব্যয়বহুল panel প্রতিস্থাপন ছাড়াই refurbishment-এর testing rig-গুলোর কার্যকাল সফলভাবে বাড়িয়েছে।",
      ],
    },
  ],
};
