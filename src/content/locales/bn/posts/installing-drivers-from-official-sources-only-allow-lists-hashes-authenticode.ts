// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "শুধু অফিসিয়াল উৎস থেকে driver ইনস্টল: allow-list, catalogue hash ও Authenticode",
  "description": "Laptop Driver Inspection & Repair Tool কীভাবে unsigned বা অনানুষ্ঠানিক package না চালিয়ে driver খোঁজে, ইনস্টল ও যাচাই করে, আর নিশ্চিত না করা সাফল্যের জন্য এর কোনো শব্দ নেই কেন।",
  "tags": [
    "Windows",
    "ড্রাইভার",
    "Python",
    "PySide6",
    "Authenticode",
    "সাপ্লাই চেইন নিরাপত্তা",
    "রিফার্বিশমেন্ট",
  ],
  "seoTitle": "অফিসিয়াল উৎস থেকে driver: allow-list, hash, Authenticode",
  "sections": [
    {
      "heading": "refurbishment লাইনে driver-এর ধাপ",
      "body": [
        "একটি refurbished ল্যাপটপ লাইন ছাড়ে Windows নতুন করে ইনস্টল করা অবস্থায়, আর যে ধাপটি আগে টেকনিশিয়ানের স্মৃতির ওপর নির্ভর করত তা ছিল driver: কোন ডিভাইসে driver নেই, কোনটি Microsoft-এর generic driver-এ চলছে, সঠিক package কোথায় আছে, এবং ইনস্টল আসলে কাজ করেছে কি না। নাম দিয়ে ওয়েবে driver খুঁজলেই একটি লাইন শেষ পর্যন্ত কোনো download সাইট থেকে একটি wrapper ইনস্টল করে ফেলে। [Laptop Driver Inspection & Repair Tool](/work/driver-inspection-tool) তৈরি করা হয়েছে যাতে এটি স্বয়ংক্রিয়ভাবে যে driver ইনস্টল করে তা শুধু ল্যাপটপ নির্মাতা, হার্ডওয়্যার নির্মাতা বা Microsoft থেকে আসে, এবং যাতে এটি নিজে না দেখা কোনো সাফল্য কখনও না জানায়।",
        "এটি প্রথমত একটি পরিদর্শন টুল। administrator অধিকার ছাড়া প্রায় ছয় থেকে বারো সেকেন্ডের একটি read-only PowerShell ও WMI pass প্রতিটি Plug and Play ডিভাইস সংগ্রহ করে, তার hardware ও compatible ID, problem code এবং যুক্ত driver-সহ। একটি status নিয়ম এগুলোকে একটি শব্দভান্ডারে রূপ দেয়: Code 28 মানে driver নেই, code 22, 29 ও 32 মানে নিষ্ক্রিয়, অন্য যেকোনো problem code হলো driver error, সঙ্গে Microsoft-এর বর্ণনা দেখানো হয়, Microsoft Basic Display Adapter-এ চলা GPU মানে driver নেই, PS/2 mouse driver-এ চলা touchpad মানে generic, আর problem code ও যুক্ত driver দুটোই নেই এমন ডিভাইস অজানা, কখনও মিথ্যা \"নেই\" নয়।",
      ],
    },
    {
      "heading": "নির্ধারণ: অফিসিয়াল catalogue-এর বিপরীতে hardware ID",
      "body": [
        "hardware ID থাকলে খোঁজার সময় কখনও Wi-Fi driver-এর মতো সাধারণ লেখা ব্যবহার হয় না। তিনটি নির্মাতা যন্ত্রে-পাঠযোগ্য catalogue প্রকাশ করে, যা তাদের নিজস্ব update টুল ব্যবহার করে, আর resolver সেগুলো parse করে: Lenovo-র System Update catalogue, যেখানে PnP ID, প্রতিটি hardware ID-র প্রত্যাশিত driver version, একটি SHA-256 এবং silent install command থাকে; Dell-এর Command Update catalogue, প্রতিটি সিস্টেমের PCI vendor ও device ID, MD5 ও আকারসহ; এবং HP-র Image Assistant reference, যা device ID-কে URL, SHA-256 ও silent switch-সহ SoftPaq-এর সঙ্গে মেলায়। Windows Update-এ query করা হয় Windows Update Agent API দিয়ে, যা শুধু এই পিসির জন্য প্রযোজ্য driver ফেরত দেয়।",
        "যেসব নির্মাতার স্থিতিশীল catalogue নেই, যেমন Acer, ASUS, MSI, Intel, AMD ও NVIDIA, তাদের থেকে scrape করা হয় না এবং তাদের জন্য কোনো API বানানোও হয় না; টুলটি বরং তাদের অফিসিয়াল পেজ খোলে। candidate-গুলো সাজানো হয় প্রথমে অফিসিয়াল উৎস অনুযায়ী, firmware সবার শেষে; তারপর মিলের মান অনুযায়ী, হুবহু hardware ID থেকে নিছক মডেল-মিল পর্যন্ত; তারপর ল্যাপটপ নির্মাতা, তারপর Microsoft, তারপর হার্ডওয়্যার নির্মাতা; তারপর সবচেয়ে নতুনের আগে স্বয়ংক্রিয়ভাবে ইনস্টলযোগ্য। একটি ডিভাইসকে update available চিহ্নিত করা হয় তখনই, যখন কোনো অফিসিয়াল candidate-এর সেই নির্দিষ্ট hardware ID-র প্রত্যাশিত ইনস্টল version ইনস্টল করা version-এর চেয়ে নতুন; অজানা লক্ষ্য version কখনও update হিসেবে জানানো হয় না। DTD বা entity ঘোষণা করা catalogue XML parse করার আগেই প্রত্যাখ্যাত হয়।",
      ],
    },
    {
      "heading": "ডাউনলোড: প্রতিটি redirect আবার যাচাই",
      "body": [
        "একটি বাইট নড়ার আগেই ডাউনলোডকে URL পরীক্ষা পার হতে হয়: শুধু HTTPS, অফিসিয়াল allow-list-এ থাকা একটি host, URL-এ কোনো credential নেই, আর প্রতিটি redirect-এ allow-list আবার প্রয়োগ হয়, তাই কোনো অনানুষ্ঠানিক host ঘুরে আসা catalogue link প্রত্যাখ্যাত হয়। ফাইলটি progress ও cancel-সহ stream হয়, তারপর এর SHA-256 বা MD5 এবং আকার catalogue-এর সঙ্গে মেলানো হয়; অমিল হলে ফাইলটি মুছে ফেলা হয় এবং download failed জানানো হয়। ব্যর্থতাগুলো শ্রেণিবদ্ধ করা হয়, ইন্টারনেট নেই, সার্ভার অনুপলব্ধ, URL-এর মেয়াদ শেষ, বাধাপ্রাপ্ত, আর প্রতিটিতে থাকে retry, অফিসিয়াল উৎস খোলা, বা বাদ দেওয়ার বিকল্প।",
        {
          "items": [
            "package-গুলো টেকনিশিয়ানের বাছাই করা download folder-এ নির্মাতা, category, package অনুযায়ী সংরক্ষিত হয়; হুবহু একই ফাইল আবার ব্যবহার হয়, আর ভিন্ন ফাইল কখনও overwrite হয় না।",
            "টুলটি যে USB-তে আসে তা কোনো driver repository নয়: কিছুই সঙ্গে দেওয়া হয় না, আর ডাউনলোড করা package টুল বা তার uninstaller কখনও মোছে না।",
            "ইন্টারনেট ছাড়াও পরিদর্শন ও রিপোর্ট কাজ করে, এবং অফিসিয়াল link-গুলোর তালিকা থাকে।",
          ],
        },
      ],
    },
    {
      "heading": "ইনস্টল ও যাচাই: কোনো মিথ্যা সাফল্য নয়",
      "body": [
        "ইনস্টলের পূর্বশর্ত আছে: administrator অধিকার, একটি অফিসিয়াল উৎস, firmware নয়, এবং একটি বৈধ Authenticode signature। INF package-এর ক্ষেত্রে এর মানে তার catalogue ফাইল; .cat ফাইল নেই এমন package unsigned এবং আটকে দেওয়া হয়। package-এর বাইরের command প্রত্যাখ্যাত হয়, archive-গুলোতে zip-slip path পরীক্ষা করা হয়, এবং ইনস্টলের পদ্ধতি package অনুযায়ী: INF package-এর জন্য pnputil, নির্মাতার নথিভুক্ত silent switch, MSI, বা Windows Update API। exit code যেমন আছে তেমনই মেলানো হয়: 0 মানে ইনস্টল হয়েছে, 3010 মানে restart বাকি, অন্য যেকোনো কিছু ব্যর্থতা, code-সহ দেখানো।",
        "যাচাই হলো ডিভাইসটির একটি নতুন query, installer-এর আউটপুট পড়া নয়। এটি জানায় verified, এখনও ত্রুটিপূর্ণ, ভুল version, ডিভাইস নেই, বা restart বাকি, এবং শুধু verified-ই গণ্য হয়। নিয়মটি পুরো টুলজুড়ে চলে: Installed কেবল তখনই, যখন Windows বা installer তা নিশ্চিত করে; Verified কেবল তখনই, যখন একটি নতুন পরীক্ষা প্রতিটি শর্ত পূরণ করে; আর driver-এর ফল কখনও হার্ডওয়্যার টেস্ট হিসেবে উপস্থাপন করা হয় না, কারণ মালয়েশিয়ার একটি প্রতিষ্ঠিত প্রযুক্তি কোম্পানি একটি আলাদা প্রক্রিয়ায় হার্ডওয়্যার টেস্ট করে।",
        {
          "label": "Windows-এ হাত না দিয়েই টেস্ট করা",
          "text": "98টি স্বয়ংক্রিয় টেস্ট ঢাকে allow-list (জাল domain, HTTP, credential, অনানুষ্ঠানিক redirect), hash ও আকারের অমিল, 404, 503 ও বাধাপ্রাপ্ত ডাউনলোড, unsigned ও firmware প্রত্যাখ্যান, exit-code মেলানো, এবং খোঁজা, ডাউনলোড, ইনস্টল, যাচাইয়ের শুরু থেকে শেষ পর্যন্ত workflow। প্রতিটি টেস্ট একটি বিচ্ছিন্ন data folder ব্যবহার করে, এবং কোনোটিই driver ইনস্টল করে না। ছয়টি scenario-সহ একটি test mode প্রতিটি স্ক্রিনে ও প্রতিটি রিপোর্টে একটি কমলা simulated-data ব্যানার দেখায়।",
        },
      ],
    },
  ],
};
