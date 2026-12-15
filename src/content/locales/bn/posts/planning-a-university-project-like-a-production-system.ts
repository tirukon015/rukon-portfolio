// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "বিশ্ববিদ্যালয়ের project-কে আসল project-এর মতো পরিকল্পনা: milestone, ঝুঁকি ও decision log",
  "description": "ResearchForge-এর প্রথম commit-এ কোনো code ছিল না: milestone, risk register, definition of done আর নম্বরযুক্ত সিদ্ধান্তসহ একটি পরিকল্পনা। এই কাঠামো কী ধরল, আর পরিকল্পনা কোথায় ভুল ছিল।",
  "tags": [
    "প্রকল্প পরিকল্পনা",
    "বিশ্ববিদ্যালয় প্রকল্প",
    "Decision Log",
    "ঝুঁকি ব্যবস্থাপনা",
    "ডকুমেন্টেশন",
  ],
  "seoTitle": "বিশ্ববিদ্যালয়ের software project-কে production-এর মতো পরিকল্পনা",
  "sections": [
    {
      "heading": "এটি কাদের জন্য",
      "body": [
        "আপনি যদি final-year বা coursework software project শুরু করছেন এবং চান সেটি এমন একটি demo-তে শেষ না হোক যা আপনার laptop-এ একবার চলেছিল, বরং একটি কার্যকর, deploy করা সিস্টেমে শেষ হোক, তাহলে framework-এর চেয়ে পরিকল্পনার অভ্যাস বেশি গুরুত্বপূর্ণ। [ResearchForge](/work/researchforge) ছিল University of Cyberjaya-তে BIT4543 Artificial Intelligence-এর জন্য আমার project: research paper বিশ্লেষণ করা একটি AI assistant, যা আমি একটি খালি repository থেকে account ও সংরক্ষিত user data-সহ একটি deploy করা application পর্যন্ত নিয়ে গিয়েছিলাম। পরিকল্পনাটি কেমন ছিল তা এখানে, যেসব অংশে পরিকল্পনা ভুল করেছিল সেগুলোসহ।",
      ],
    },
    {
      "heading": "প্রথম commit-এ কোনো code ছিল না",
      "body": [
        "11 August 2026-এর প্রথম commit তৈরি করেছিল course-এর চাওয়া folder কাঠামো, একটি কাজের নিয়মের file, একটি README, শুধু placeholder-সহ একটি environment-variable template, secret ও PDF বাদ দেওয়ার জন্য যাচাই করা একটি `.gitignore`, তখনো কিছু pin না করা একটি পরিকল্পিত dependency list, একটি MIT licence, এবং `PROJECT_PLAN.md`। এর message শেষ হয় এভাবে: কোনো application code নেই, কোনো AI provider নেই, কোনো database নেই, এবং কোনো নকল data নেই।",
        "পরিকল্পনাটি চারটি অংশে সাজানো, যে কাঠামো আমি আবার ব্যবহার করব:",
        {
          "head": [
            "অংশ",
            "যে প্রশ্নের উত্তর দেয়",
          ],
          "rows": [
            [
              "A থেকে D",
              "কী তৈরি হচ্ছে: সংক্ষিপ্ত বিবরণ, বিশ্ববিদ্যালয়ের প্রয়োজনীয়তা, মূল feature, ঐচ্ছিক feature",
            ],
            [
              "E থেকে K",
              "কীভাবে: architecture, stack, data কৌশল, pipeline, database, API ও frontend প্রস্তাব",
            ],
            [
              "L থেকে P",
              "কীভাবে প্রমাণ ও ship করা হবে: testing, AI evaluation, নিরাপত্তা, deployment, GitHub কৌশল",
            ],
            [
              "Q থেকে S",
              "কাজের ক্রম আর কী ভুল হতে পারে: roadmap, ঝুঁকি, definition of done",
            ],
          ],
        },
        "\"decision needed\" চিহ্নিত যেকোনো কিছু স্পষ্টভাবে খোলা ছিল, আর সিদ্ধান্ত না হওয়া পর্যন্ত তার জন্য কোনো code লেখা হয়নি।",
      ],
    },
    {
      "heading": "প্রমাণে শেষ হওয়া milestone",
      "body": [
        "Roadmap-এ setup থেকে evaluation পর্যন্ত 0 থেকে 12, মোট তেরোটি milestone ছিল। প্রতিটিকে এমনভাবে সংজ্ঞায়িত করা হয়েছিল যে সেটি শেষ হবে একটি test, একটি commit আর পরেরটি শুরুর আগে review-এর জন্য একটি বিরতি দিয়ে। Milestone 1 পরিকল্পনার দিনেই শেষ হয়েছিল: Python 3.12.10 install ও যাচাই করা, `GET /health`-এর উত্তর দেওয়া একটি FastAPI app, নয়টি pass করা test, lint পরিষ্কার।",
        "কাজের অংশটি ছিল milestone record যা স্বীকার করেছিল। এতে একটি check-এর কথা লেখা ছিল যা করা হয়নি, একটি ফেলে দেওয়ার মতো virtual environment-এ শূন্য থেকে reinstall, তাই দ্বিতীয় machine-এ পুনরুৎপাদনযোগ্যতা ধরে না নিয়ে অপ্রমাণিত হিসেবে লেখা হয়েছিল। যা যাচাই করেননি তা লিখে রাখা একটি ছোট অভ্যাস, যা প্রথমবার অন্য কেউ repository clone করলেই নিজের দাম তুলে নেয়।",
        "প্রতিটি milestone একটি সাধারণ definition of done-ও মানত: পরিষ্কার checkout থেকে চলে, সত্যিই test করা এবং output দেখানো, কোনো secret commit করা নেই, কোনো hard-coded absolute path নেই, কোনো নকল data বা বানানো ফলাফল নেই, docs হালনাগাদ, স্পষ্ট message-সহ commit করা, আর কী কাজ করে ও কী করে না তার সরল বিবৃতি।",
      ],
    },
    {
      "heading": "এমন একটি risk register যা আপনি সত্যিই বন্ধ করেন",
      "body": [
        "পরিকল্পনায় সম্ভাবনা, প্রভাব ও প্রশমনসহ বারোটি ঝুঁকির তালিকা ছিল। দুটি প্রথম দিনেই বন্ধ হয়েছিল, আর দুটিই সাধারণ, সেটাই আসল কথা: machine-এ install করা Python AI library-গুলোর জন্য খুব পুরোনো ছিল, আর project folder-এর নামে space ও বন্ধনী ছিল। কোনো virtual environment বা tooling তৈরির আগেই folder-এর নাম বদলানো হয়েছিল, তাই পরে কোনো absolute path মেরামত করতে হয়নি।",
        "অন্যগুলো সরাসরি নির্মাণকে প্রভাবিত করেছিল। Academic output-এ hallucination-কে গুরুতর ধরা হয়েছিল, আর তার প্রশমনই হয়ে উঠেছিল grounding নকশা। এলোমেলো PDF, scan আর দুই-কলামের layout-কে সম্ভাব্য ধরা হয়েছিল, আর প্রশমনটি, \"প্রায়-খালি extraction শনাক্ত করে স্পষ্টভাবে ব্যর্থ হও\", প্রায় হুবহু ingestion code যা করে তা-ই। Commit হয়ে যাওয়া secret-কে গুরুতর ধরা হয়েছিল, প্রথম commit থেকেই `.gitignore` জায়গামতো রেখে।",
      ],
    },
    {
      "heading": "নম্বরযুক্ত, ফেরানো যায় এমন record হিসেবে সিদ্ধান্ত",
      "body": [
        "Technical সিদ্ধান্তগুলো code-এ নিঃশব্দে নেওয়া হয়নি, বরং যুক্তি, বিকল্প আর কী সেগুলোকে ফেরানো যায় তা-সহ নম্বরযুক্ত সিদ্ধান্ত হিসেবে লেখা হয়েছিল। Record-এ সিদ্ধান্ত বদলানোও দেখা যায়, আর decision log-এর কাজই সেটা:",
        {
          "items": [
            "Embedding model (D6) একই দিনে তিনবার ঠিক করা হয়েছিল, খরচ ও সীমাবদ্ধতা আবার যাচাই করার সঙ্গে সঙ্গে, শেষে 1,024 dimension-এ Jina-তে স্থির হয়। এটি document করা আছে, আর কোনো embedding কখনো তৈরি হয়নি, কারণ retrieval কখনো বানানোই হয়নি।",
            "Language model provider (D5) 2 September পর্যন্ত একটি interface-এর পেছনে খোলা ছিল, Google Gemini-তে স্থির হয়, আর দুই দিন পর Gemini-এর free-tier সীমা অকার্যকর প্রমাণিত হলে Anthropic ও Groq দিয়ে প্রতিস্থাপিত হয়। বিশ্লেষণের code শুধু interface-এর ওপর নির্ভর করত বলে pipeline, API ও frontend বদলায়নি।",
            "PDF library একটি benchmark-এর অপেক্ষায় আনুষ্ঠানিকভাবে অনির্ধারিত রাখা হয়েছিল, কাজের default হিসেবে pypdf, যা আংশিকভাবে licensing-এর কারণে বাছা।",
          ],
        },
      ],
    },
    {
      "heading": "পরিকল্পনা কোথায় ভুল ছিল, আর তা স্বীকার করা",
      "body": [
        "পরিকল্পনাটি ছিল একটি retrieval-augmented generation নকশা, chunking, embedding, retrieval আর Q&A-এর milestone-সহ। যে সিস্টেম ship হয়েছে তা পুরো paper model-কে পাঠায় এবং এতে কোনো retrieval ধাপ নেই, কারণ মাপা paper-গুলো context window-এ এঁটে যায় আর gap analysis-এর জন্য বিভিন্ন অংশ জুড়ে যুক্তি দরকার; যুক্তিটি আছে [পরিকল্পনা বলেছিল RAG। Paper-গুলো বলল পুরোটাই পাঠাও।](/blog/whole-document-context-instead-of-rag-for-paper-analysis)-এ। মিল রাখতে পরিকল্পনাটি চুপিচুপি নতুন করে লেখা হয়নি। এর অগ্রগতির table retrieval, Q&A ও export-কে বানানো হয়নি হিসেবে চিহ্নিত করে, আর একটি note বলে যে production পথকে RAG হিসেবে বর্ণনা করা যাবে না।",
        "একই নিয়ম সাধারণভাবে documentation-এও খাটত। Docs পরিকল্পনা থেকে নয়, code থেকে নতুন করে লেখা হয়েছিল, আর পরের সংশোধনী ধাপেও এমন বিবৃতি পাওয়া গেছে যা স্রেফ ভুল: live endpoint-কে implement হয়নি বলে তালিকাভুক্ত করা, আর আসলে live একটি database-কে অসংযুক্ত বলে বর্ণনা করা। যে documentation উদ্দেশ্যকে feature হিসেবে বর্ণনা করে, তা কোনো documentation না থাকার চেয়েও খারাপ।",
        "পরিকল্পনার কাজ সঠিক হওয়া নয়। এর কাজ হলো তা থেকে প্রতিটি বিচ্যুতিকে দৃশ্যমান ও ইচ্ছাকৃত করা। Deploy করা ফলাফল, আর এটি এখনো কী করতে পারে না, তা আছে [ResearchForge কেস স্টাডি](/work/researchforge/case-study)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
