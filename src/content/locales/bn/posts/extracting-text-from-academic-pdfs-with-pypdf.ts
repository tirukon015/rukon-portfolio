// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Academic PDF থেকে ব্যবহারযোগ্য লেখা বের করা: signature, encryption, scan ও ligature",
  "description": "ResearchForge-এর PDF ingestion পথ: ফাইলের আসল signature যাচাই, print-সীমিত ফাইল খোলা, text layer-হীন scan বাতিল, আর বিষয়বস্তু না হারিয়ে লেখা পরিষ্কার করা।",
  "tags": [
    "PDF",
    "Python",
    "pypdf",
    "লেখা নিষ্কাশন",
    "FastAPI",
    "লাইসেন্সিং",
  ],
  "seoTitle": "Python দিয়ে Academic PDF থেকে লেখা বের করা",
  "sections": [
    {
      "heading": "প্রতিটি upload অবিশ্বস্ত, আর বেশিরভাগ PDF যতটা দেখায় তার চেয়ে এলোমেলো",
      "body": [
        "[ResearchForge](/work/researchforge) sign-in করা user-এর কাছ থেকে একটি academic PDF নেয় এবং তার লেখা একটি language model-এ পাঠায়। পরের সবকিছু নির্ভর করে সেই লেখা আসল, সম্পূর্ণ ও পাঠযোগ্য হওয়ার ওপর, তাই বেশিরভাগ প্রতিরক্ষামূলক কাজ ingestion ধাপেই। যাঁরা ডকুমেন্টের জন্য Python-এ upload পথ লিখছেন, তাঁদের জন্য এটি সেই ধাপের বিবরণ: কী যাচাই হয়, কোন ক্রমে, আর প্রতিটি যাচাই কেন আছে।",
        "পুরো ব্যাপারটি একটি function, `extract_document`, যা byte নেয় এবং হয় page সংখ্যাসহ পরিষ্কার লেখা ফেরত দেয়, নয়তো `PdfExtractionError` raise করে। এই exception ইচ্ছা করেই `ValueError`-এর subclass: প্রতিটি কারণ হলো খারাপ input, bug নয়, তাই API স্তর এটিকে ফাইল upload করা মানুষের জন্য লেখা বার্তাসহ একটি 4xx-এ রূপান্তর করে, কখনো 500 নয়।",
      ],
    },
    {
      "heading": "ফাইলের নাম বা content type নয়, byte যাচাই করুন",
      "body": [
        "ব্রাউজার post করার আগে type, খালি কি না আর আকার যাচাই করে, কিন্তু সেটা সৌজন্য, নিয়ন্ত্রণ নয়। backend upload একবার পড়ে এবং client-এর দেওয়া Content-Length নয়, আসল byte সংখ্যা দিয়ে আকার যাচাই করে, 25 MB সীমাসহ, যা পেরোলে 413 ফেরত দেয়। ঘোষিত content type log করা হয়, এর বাইরে উপেক্ষিত। ফাইলটি PDF কি না তা ঠিক করে এর প্রথম পাঁচটি byte:",
        {
          "caption": "src/ingestion/pdf.py থেকে।",
        },
      ],
    },
    {
      "heading": "Encrypted PDF: খালি password চেষ্টা করুন, তারপর থামুন",
      "body": [
        "আশ্চর্যজনক সংখ্যক paper encrypted অবস্থায় আসে, অথচ কোনো password-ই নেই। প্রকাশকেরা \"no printing\"-এর মতো অনুমতি নির্ধারণে encryption ব্যবহার করেন, খালি user password দিয়ে, তাই ডকুমেন্টটি যেকোনো viewer-এ খোলে। pypdf এগুলোকে encrypted হিসেবে দেখায়, আর একটি সরল extractor হয় ব্যর্থ হয়, নয়তো কিছুই ফেরত দেয় না।",
        "তাই একটি encrypted ফাইল ঠিক একটি চেষ্টা পায়, `reader.decrypt(\"\")`। সফল হলে নিষ্কাশন স্বাভাবিকভাবে চলে। এটি শূন্য ফেরত দিলে ফাইলটি সত্যিই password-সুরক্ষিত, এবং user-কে একটি অসুরক্ষিত কপি চাওয়া হয়। আসল password এমন কিছু, যা সিস্টেম অনুমান করতে পারে না এবং করা উচিতও নয়।",
        "এরপর page একটি একটি করে নিষ্কাশন করা হয়, আর যে page exception দেয় তা log করে একটি খালি string দিয়ে বদলে দেওয়া হয়। একটি ত্রুটিপূর্ণ page-এর কারণে বাকি চল্লিশটি হারানো উচিত নয়।",
      ],
    },
    {
      "heading": "Scan করা paper: কিছু ফেরত না দিয়ে অনুপস্থিত text layer শনাক্ত করুন",
      "body": [
        "Scan করা paper হলো ছবির একটি স্তূপ। pypdf কোনো আপত্তি ছাড়াই এটি খোলে এবং প্রায় কোনো লেখাই বের করে না, আর এটি কেউ যাচাই না করলে model একটি খালি ডকুমেন্ট পায়, user পায় শূন্যের একটি বিশ্লেষণ, বা আরও খারাপ, বানানো একটি বিশ্লেষণ।",
        "যাচাইটি সোজাসাপ্টা এবং কার্যকর: পরিষ্কারের পর পুরো ডকুমেন্টে 200-এর কম অক্ষর মানে নিষ্কাশন ব্যর্থ। error বার্তা জানায় কী পাওয়া গেছে, কতগুলো page থেকে কত অক্ষর, আর ফাইলটি সম্ভবত একটি scan, যার OCR দরকার, যা ResearchForge করে না। এটি লুকানো নয়, প্রজেক্ট পেজে একটি সীমাবদ্ধতা হিসেবে তালিকাভুক্ত।",
        {
          "label": "কেন 200",
          "text": "মোটামুটি একটি অনুচ্ছেদ: যেকোনো আসল paper-এর চেয়ে অনেক কম, আর scan করা প্রচ্ছদ page থেকে আসা বিক্ষিপ্ত অক্ষরের চেয়ে অনেক বেশি। পরে একই সীমা আবার ব্যবহার হয় এটা ঠিক করতে যে কোনো নিষ্কাশন cache-এর key বানানোর মতো যথেষ্ট বড় কি না।",
        },
      ],
    },
    {
      "heading": "বিষয়বস্তু না হারিয়ে লেখা পরিষ্কার করা",
      "body": [
        "নিষ্কাশনের ত্রুটিগুলো context নষ্ট করে এবং উদ্ধৃত প্রমাণকে উৎসের সঙ্গে মিলতে দেয় না, তাই লেখা পরিষ্কার করা হয়। প্রতিটি নিয়ম রক্ষণশীল, কারণ বাদ পড়া একটি বাক্যই হতে পারে সেই গুরুত্বপূর্ণ ফলাফল:",
        {
          "caption": "src/ingestion/pdf.py-এর clean_text থেকে সরল করা (উৎসে ligature glyph আক্ষরিকভাবে লেখা আছে)।",
        },
        "Ligature normalise করা হয়, যাতে একটি gap-এর উদ্ধৃত প্রমাণে অদৃশ্য glyph-যুক্ত string নয়, \"significant\" পড়া যায়। hyphen দিয়ে ভাঙা লাইন আবার জোড়া হয়। whitespace সংকুচিত করা হয়, কিন্তু কখনো newline পেরিয়ে নয়, কারণ অনুচ্ছেদের কাঠামো section কোথায় শুরু ও শেষ হয় তার আসল সংকেত, আর দীর্ঘ paper-এর chunker পরে ঠিক সেই অনুচ্ছেদ-বিরতিতেই কাটতে পছন্দ করে।",
        "মূল্যায়ন corpus-এ, 6 থেকে 19 page-এর পাঁচটি উন্মুক্ত paper-এ, নিষ্কাশনে প্রতি page-এ 2,632 থেকে 3,973 অক্ষর পাওয়া গেছে, দুই-কলাম layout জুড়ে সামঞ্জস্যপূর্ণ, কিছুই কাটা পড়েনি।",
      ],
    },
    {
      "heading": "pypdf বেছে নেওয়া, এবং সিদ্ধান্তটি ফেরানোর পথ খোলা রাখা",
      "body": [
        "Python-এ দ্রুততর ও নির্ভুলতর বিকল্প হলো PyMuPDF। এটি বাদ পড়েছে লাইসেন্সের কারণে, সুবিধার কারণে নয়: এটি AGPL, আর ResearchForge একটি MIT-লাইসেন্সপ্রাপ্ত repository, যা প্রকাশ্যে পড়ার জন্য। pypdf বিশুদ্ধ Python এবং BSD-3 লাইসেন্সপ্রাপ্ত, Windows, macOS ও Linux-এ কোনো system dependency ছাড়া একইভাবে চলে, এবং পড়ার ক্রমে লেখা দেয়, যা এই কাজের জন্য যথেষ্ট। প্রয়োজনীয়তায় layout পুনর্গঠন বা table parsing নেই।",
        "পরিকল্পনায় শুরুতে আসল paper-এ একটি benchmark না হওয়া পর্যন্ত PDF library আনুষ্ঠানিকভাবে অনির্ধারিত রাখা হয়েছিল, আর সেই benchmark কখনো আলাদা কাজ হিসেবে চালানো হয়নি, তাই কোডে pypdf-কে সৎভাবে কার্যকর default বলা হয়েছে, পরিমাপে জয়ী বলে নয়। এটি গ্রহণযোগ্য হয় সীমাবদ্ধ রাখার কারণে: শুধু একটি private function, `_read_pages`, pypdf স্পর্শ করে। বাকি সবকিছু, signature যাচাই, scan শনাক্তকরণ ও পরিষ্কার করা, library-নিরপেক্ষ, তাই pdfplumber বা অন্য কিছুতে সরানো মানে একটি function বদলানো।",
        "এরপর লেখার কী হয়, তা আছে [পরিকল্পনা বলেছিল RAG। paper-গুলো বলল পুরোটা পাঠাও।](/blog/whole-document-context-instead-of-rag-for-paper-analysis)-এ, আর বৃহত্তর সিস্টেম আছে [ResearchForge কেস স্টাডি](/work/researchforge/case-study)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
