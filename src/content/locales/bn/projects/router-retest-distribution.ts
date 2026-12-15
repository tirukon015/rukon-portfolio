// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { Project } from "@/content/projects";

export const text: TextOverlay<Project> = {
  "seoTitle": "Router Retest ও Distribution অপারেশনস সিস্টেম",
  "fullName": "Router Retest ও Distribution অপারেশনস ম্যানেজমেন্ট সিস্টেম",
  "tagline": "Router বণ্টন, cleaner-দের productivity পয়েন্ট ও দৈনিক লক্ষ্য ট্র্যাক করার জন্য floor অপারেশনস প্ল্যাটফর্ম।",
  "summary": "মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানির router retest ও cleaning সুবিধার জন্য তৈরি একটি স্বতন্ত্র floor অপারেশনস web অ্যাপ্লিকেশন। এটি floor কর্মীদের মধ্যে বহুস্তরের router cleaning পরিচালনার সমস্যা সমাধান করে, ওজনভিত্তিক productivity লক্ষ্যসহ (L1 = 2 pts, L2 = 4 pts, L3 = 6 pts, L4 = 10 pts, দৈনিক লক্ষ্য 350 পয়েন্ট)। এতে আছে serial scan ছাড়াই supervisor-এর bulk বণ্টন, hardware barcode scanner ও camera সমর্থনসহ একটি নির্দিষ্ট Return & Sort station, এবং দৈনিক অর্জনের live analytics। নিজস্ব PostgreSQL database ও Google OIDC PKCE authentication-সহ একটি স্বতন্ত্র Next.js 15 অ্যাপ্লিকেশন হিসেবে তৈরি, যাতে অপারেশনাল ডেটা RPOMS থেকে পরিষ্কারভাবে আলাদা থাকে।",
  "hrOverview": {
    "valueProposition": "Production floor ম্যানেজমেন্ট web অ্যাপ, যা router cleaning-এর কোটা, স্তরভিত্তিক productivity পয়েন্ট ও দৈনিক অর্জনের রিপোর্ট ট্র্যাক করে।",
    "role": "একক ডেভেলপার",
    "roleScope": "সম্পূর্ণ full-stack বাস্তবায়ন: Next.js 15 App Router, PostgreSQL schema ডিজাইন, Google OIDC PKCE authentication এবং floor workstation UI।",
    "context": "মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানির router refurbishment অপারেশনস।",
    "highlights": [
      "হাতে করা router বণ্টন ডিজিটাল করা, cleaning-এর 4টি কাঠিন্য-স্তর জুড়ে ওজনভিত্তিক পয়েন্ট হিসাবসহ",
      "দ্রুতগতির Return & Sort workstation বাস্তবায়ন, যা physical USB 2D scanner ও webcam দুটোই সমর্থন করে",
      "নিজস্ব PostgreSQL instance-সহ সম্পূর্ণ স্বতন্ত্র architecture ডিজাইন, RPOMS-এর সঙ্গে কোনো coupling ছাড়াই",
    ],
    "technologies": [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Google OIDC PKCE",
      "Tailwind CSS",
    ],
  },
  "role": "একক ডেভেলপার",
  "period": "2025 - 2026",
  "affiliation": "মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানি / একটি প্রতিষ্ঠিত মালয়েশীয় প্রযুক্তি কোম্পানি",
  "confidentialNotice": "মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানির অপারেশনসের জন্য তৈরি। অপারেশনাল মেট্রিক ও architecture-এর ধরন নথিভুক্ত করা হয়েছে; ভেতরের কর্মীদের নাম ও গ্রাহকের পরিচয় সুরক্ষিত।",
  "image": {
    "alt": "Router Retest ও Distribution অপারেশনস সিস্টেমের লোগো",
  },
  "facts": [
    {
      "label": "ওজনভিত্তিক cleaning স্তর (L1–L4)",
      "value": "4",
    },
    {
      "label": "প্রতি cleaner-এর দৈনিক পয়েন্ট মানদণ্ড",
      "value": "350",
    },
    {
      "label": "RPOMS database থেকে বিচ্ছিন্ন",
      "value": "100%",
    },
  ],
  "ecosystem": {
    "label": "RPOMS ecosystem",
    "systems": [
      {
        "relation": "প্রধান সিস্টেম, একই প্রোগ্রাম",
        "summary": "Router refurbishment অপারেশনস প্ল্যাটফর্ম: গ্রহণ, প্যাকিং, ডেলিভারি ও দৈনিক রিপোর্টিং। এই অ্যাপটি এর পাশাপাশি নিজস্ব database-এ চলে এবং কখনো এর সঙ্গে সংযুক্ত হয় না।",
      },
    ],
  },
  "tech": [
    "Next.js 15",
    "React 19",
    "TypeScript",
    "PostgreSQL",
    "Google OIDC",
    "Tailwind CSS",
  ],
  "techGroups": [
    {
      "label": "Frontend ও UI",
      "items": [
        "Next.js 15-এর App Router",
        "React 19",
        "Tailwind CSS",
        "Lucide React",
        "HTML5-এর Barcode Detection API",
      ],
    },
    {
      "label": "Backend ও database",
      "items": [
        "Node.js",
        "PostgreSQL",
        "Prisma / pg client",
        "Transactional পয়েন্ট ledger",
      ],
    },
    {
      "label": "Auth ও নিরাপত্তা",
      "items": [
        "PKCE-সহ Google OIDC",
        "Session cookie",
        "ভূমিকাভিত্তিক access (Supervisor বনাম Cleaner)",
      ],
    },
  ],
  "highlights": [
    "Router মডেলের কাঠিন্যের ভিত্তিতে productivity পয়েন্ট হিসাব স্বয়ংক্রিয় করে (L1 সহজ cleaning থেকে L4 ভারী আঠা সরানো refurb পর্যন্ত)",
    "Supervisor-রা আলাদা আলাদা serial scan-এ আটকে না থেকে কয়েক সেকেন্ডে 50+ unit bulk-assign করতে পারেন",
    "দ্রুতগতির Return & Sort station পরিষ্কার করা unit যাচাই করে, দৈনিক অগ্রগতির bar real-time-এ আপডেট করে এবং reject চিহ্নিত করে",
    "দৈনিক অর্জন বোর্ড 350 পয়েন্ট লক্ষ্যের বিপরীতে প্রত্যেকের output দেখায়, যা floor-এ অনুপ্রেরণা জোগায়",
  ],
  "workflow": [
    "Supervisor Google OIDC দিয়ে log in করে আসা router-এর একটি batch assign করার জন্য একজন কর্মী বেছে নেন",
    "সিস্টেম cleaner-এর খোলা বরাদ্দের সংখ্যা বাড়ায় এবং সময়সহ বণ্টনের ঘটনাটি রেকর্ড করে",
    "Cleaner তাঁর workstation-এ physical cleaning, আঠা সরানো ও জীবাণুমুক্তকরণ সম্পন্ন করেন",
    "Cleaner batch-টি Return & Sort station-এ ফেরত দেন; supervisor বা lead USB barcode scanner বা camera দিয়ে serial scan করেন",
    "সিস্টেম router মডেলকে পয়েন্ট স্তরের সঙ্গে মেলায় (L1=2 থেকে L4=10), cleaner-এর দৈনিক হিসাবে পয়েন্ট যোগ করে এবং production scoreboard আপডেট করে",
  ],
  "sections": [
    {
      "heading": "অপারেশনাল চ্যালেঞ্জ",
      "body": [
        "Router retest ও cleaning সুবিধায় router আসে একেবারে ভিন্ন ভিন্ন শারীরিক অবস্থায়: কিছুতে কেবল ধুলো সরানো ও মোছা লাগে (Level 1: 2 পয়েন্ট), আবার কিছু আসে শক্ত আঠা, নষ্ট sticker বা ময়লায় ঢাকা অবস্থায়, যার জন্য solvent-এ ভেজানো ও ঘষে তোলা প্রয়োজন (Level 4: 10 পয়েন্ট)।",
        "স্তরভিত্তিক পয়েন্ট ব্যবস্থা না থাকায় কর্মীরা সহজ router বেছে নিতে এবং কঠিন unit এড়িয়ে যেতে উৎসাহিত হতেন। কাগজের কাজের লগে এটি ট্র্যাক করায় বিরোধ, হারিয়ে যাওয়া হিসাব এবং shift শেষের রিপোর্টিংয়ে দেরি হতো।",
      ],
    },
    {
      "heading": "Architecture ও স্বতন্ত্রতা",
      "body": [
        "RPOMS-এর ওপর cleaning-এর খুঁটিনাটি sub-task চাপানোর বদলে মালয়েশিয়ার No. 1 E-Waste রিসাইক্লিং কোম্পানির Router Distribution একটি সম্পূর্ণ স্বতন্ত্র Next.js 15 অ্যাপ্লিকেশন হিসেবে তৈরি করা হয়েছে। এটি নিজস্ব PostgreSQL database ও Google OIDC PKCE authentication নিয়ে চলে।",
        "এই architectural বিচ্ছিন্নতা নিশ্চিত করে যে floor workstation-এর উচ্চ পরিমাণের polling ও real-time scanning RPOMS-এর মূল inventory lock বা Supabase connection pool-কে প্রভাবিত করে না।",
      ],
    },
    {
      "heading": "Workstation-এর সুবিধা: দ্বৈত-মোড scanning",
      "body": [
        "Return & Sort station টেকনিশিয়ানদের সর্বোচ্চ throughput-এর জন্য তৈরি। এটি সাধারণ USB keyboard-wedge 2D barcode scanner এবং HTML5 Barcode Detection API-এর মাধ্যমে browser-ভিত্তিক webcam optical scanning দুটোই সমর্থন করে।",
        "Unit scan হওয়ার সঙ্গে সঙ্গে শব্দ-সংকেত সফল নিবন্ধন নিশ্চিত করে এবং mouse বা keyboard ছাড়াই cleaner-এর 350 পয়েন্ট লক্ষ্যের বিপরীতে live পয়েন্ট progress bar আপডেট করে।",
      ],
    },
  ],
  "status": [
    {
      "label": "Supervisor বণ্টন module",
      "detail": "Serial-এ আটকে না থেকে দ্রুত bulk assignment।",
    },
    {
      "label": "Return & Sort পরিদর্শন station",
      "detail": "Hardware scanner ও camera দুই উপায়ে barcode শনাক্তকরণ, সঙ্গে সঙ্গে পয়েন্ট বরাদ্দ।",
    },
    {
      "label": "ওজনভিত্তিক productivity পয়েন্ট engine (L1–L4)",
      "detail": "Transactional পয়েন্ট ledger, যা 350 পয়েন্ট কোটার বিপরীতে দৈনিক মানদণ্ড ট্র্যাক করে।",
    },
    {
      "label": "Google OIDC PKCE দিয়ে authentication",
      "detail": "ভূমিকাভিত্তিক authentication, যা supervisor-এর কাজ cleaner-এর view থেকে আলাদা রাখে।",
    },
    {
      "label": "Production deployment হস্তান্তর",
      "detail": "Production container configuration ও নির্দিষ্ট PostgreSQL migration প্রস্তুত।",
    },
  ],
  "limitations": [
    "Floor-এর local PostgreSQL server-এর সঙ্গে স্থিতিশীল network সংযোগ প্রয়োজন।",
    "Camera-ভিত্তিক barcode scanning-এর জন্য workstation-এ পর্যাপ্ত আলো প্রয়োজন; বেশি পরিমাণের জন্য USB hardware scanner সুপারিশ করা হয়।",
    "Local working tree-তে বর্তমানে পরিবর্তিত 6টি ফাইল commit করা হয়নি।",
  ],
  "roadmap": [
    "দৈনিক সারসংক্ষেপ রিপোর্ট স্বয়ংক্রিয়ভাবে Excel/PDF-এ export",
    "Live productivity র‍্যাংকিংয়ের জন্য floor-এর ওপরের display monitor-এর সঙ্গে integration",
  ],
  "links": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
