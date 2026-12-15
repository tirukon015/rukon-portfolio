// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "পরিকল্পনায় ছিল RAG। Paper বলল, পুরোটাই পাঠাও।",
  "description": "ResearchForge-এর পরিকল্পনা ছিল একটি retrieval pipeline। মাপা paper-গুলো পুরোটাই context window-এ আঁটে, তাই এটি পূর্ণ text পাঠায়, কেবল সত্যিই বিশাল document-কে chunk করে।",
  "tags": [
    "LLM",
    "RAG",
    "Chunking",
    "Long Context",
    "Python",
    "AI ইঞ্জিনিয়ারিং",
  ],
  "seoTitle": "কখন chunk করবেন না: পুরো paper-এর LLM context",
  "sections": [
    {
      "heading": "Model-কে প্রশ্ন করার আগে কি একটি paper chunk করা উচিত?",
      "body": [
        "আপনি যদি document-এর ওপর একটি LLM feature তৈরি করেন, প্রচলিত পরামর্শ হলো সেগুলোকে chunk-এ ভাগ করা, chunk-গুলো embed করা এবং প্রাসঙ্গিকগুলো retrieve করা। এটি retrieval-augmented generation, এবং বড় একটি corpus-এর জন্য এটিই সঠিক উত্তর। একবারে একটি document বিশ্লেষণের জন্য এটি ভুল উত্তর হতে পারে, এবং ব্যয়বহুলও। [ResearchForge](/work/researchforge)-এ আমি কীভাবে এই সিদ্ধান্তে পৌঁছেছি, এটি তারই বিবরণ; এটি একটি বিশ্ববিদ্যালয় প্রকল্প, যা একটি academic paper পড়ে এবং একটি summary, একটি research-gap analysis ও একটি literature review লেখে।",
        "প্রকল্পের পরিকল্পনা, যা August 2026-এ কোনো feature তৈরির আগে লেখা, ছিল একটি RAG পরিকল্পনা। এতে chunking ও embedding, retrieval ও Q&A-এর milestone ছিল, এবং vector chunk-এর জন্য একটি database table ছিল। যে সিস্টেমটি ship হয়েছে, সেটি analysis-এর জন্য এর কিছুই করে না। এটি পুরো paper পাঠায়। পরিকল্পনায় এখন একটি নোট আছে যে production path হলো full-document grounded generation এবং একে RAG বলে বর্ণনা করা যাবে না, কারণ এটি আসলে তা-ই।",
      ],
    },
    {
      "heading": "Gap analysis-এর আসলে কী দরকার",
      "body": [
        "একটি research gap প্রায়ই একটি paper-এর দুটি দূরবর্তী অংশের মধ্যে সম্পর্ক: ষষ্ঠ section-এ স্বীকার করা একটি সীমাবদ্ধতা, যা তৃতীয় section-এর একটি দাবিকে দুর্বল করে। যে retriever একটি প্রশ্নের সাথে সবচেয়ে মিল থাকা পাঁচটি chunk return করে, সেটি নির্ভরযোগ্যভাবে দুটিকেই model-এর সামনে রাখবে না, কারণ কোনো chunk-ই আলাদাভাবে প্রশ্নটির মতো নয়। Section-জোড়া যুক্তিই ঠিক সেই জিনিস যা chunking নষ্ট করে, আর gap analysis ঠিক এর ওপরই নির্ভর করে।",
        "Fallback হিসেবে configure করা model, Anthropic-এর claude-opus-5, এর context window 1,000,000 token-এর। একটি সাধারণ paper এর একটি ছোট ভগ্নাংশ মাত্র। তাই কাজের ধারণা দাঁড়াল: paper আঁটলে পুরোটাই পাঠাও।",
      ],
    },
    {
      "heading": "যে পরিমাপ বিষয়টির নিষ্পত্তি করল",
      "body": [
        "Deploy করা সিস্টেমে ব্যবহৃত পাঁচ-paper-এর evaluation corpus সংখ্যাগুলো দিয়েছে। প্রতিটি paper একটি অখণ্ড অংশ হিসেবে বিশ্লেষণ করা হয়েছে, কিছুই কাটা পড়েনি:",
        {
          "head": [
            "Paper (arXiv id)",
            "পৃষ্ঠা",
            "Extract করা character",
            "Chunk",
          ],
          "rows": [
            [
              "1903.10676",
              "6",
              "23,767",
              "1",
            ],
            [
              "1706.03762",
              "15",
              "39,489",
              "1",
            ],
            [
              "2004.04228",
              "13",
              "46,601",
              "1",
            ],
            [
              "1810.04805",
              "16",
              "63,578",
              "1",
            ],
            [
              "2005.11401",
              "19",
              "69,097",
              "1",
            ],
          ],
          "caption": "ResearchForge evaluation corpus থেকে extraction-এর ফলাফল: পাঁচটি উন্মুক্তভাবে প্রাপ্য paper।",
        },
        "সবচেয়ে বড়টি ছিল 70,000 character-এর কম। Chunking-এ যাওয়ার সীমা 400,000 character-এ নির্ধারিত, প্রতি token-এ সাধারণত চার character ধরলে মোটামুটি 100,000 token, যা ইচ্ছাকৃতভাবে window-এর একটি রক্ষণশীল ভগ্নাংশ। Token নয়, character, কারণ character গুনতে কোনো tokenizer dependency লাগে না।",
        "পুরো-paper context-এর নিজস্ব একটি বাস্তব খরচ আছে, এবং সেটি একই evaluation-এ ধরা পড়েছে: প্রতিটি call পুরো paper বহন করে, আর সে কারণেই প্রতিটি request একটি provider-এর per-minute token সীমা ছাড়িয়ে গিয়েছিল। এটি একটি capacity সমস্যা, section-জোড়া যুক্তি হারানোর কোনো কারণ নয়, এবং chunking দিয়ে সমাধান না করে একে একটি সীমাবদ্ধতা হিসেবে record করা হয়েছে।",
      ],
    },
    {
      "heading": "যে document সত্যিই আঁটে না, তার জন্য শর্তসাপেক্ষ chunking",
      "body": [
        "Chunking এখনো আছে, একটি map ধাপ হিসেবে, যা কেবল সীমার ওপরে চলে। প্রতিটি chunk আলাদাভাবে digest করা হয় এবং digest-গুলো paper-এর জায়গায় জুড়ে দেওয়া হয়, তারপর সেই একই তিনটি analysis call এর ওপর চলে। সাধারণ path অপরিবর্তিত থাকে: text আঁটলে `chunk_text` সেটি অপরিবর্তিত return করে, তাই caller-কে কখনো একে বিশেষভাবে সামলাতে হয় না।",
        {
          "steps": [
            "Text extract ও পরিষ্কার করুন",
            "400,000 character-এর বেশি?",
            "না: পুরো paper বিশ্লেষণ করুন",
            "হ্যাঁ: 2,000 overlap-সহ 40,000-character chunk-এ ভাগ করুন",
            "প্রতিটি chunk digest করুন",
            "জোড়া লাগানো digest-গুলো বিশ্লেষণ করুন",
          ],
          "caption": "src/services/analysis.py-এর দীর্ঘ-paper path।",
        },
        "একটি chunk-এর আকারের চেয়ে সেটি কোথায় শেষ হয় তা বেশি গুরুত্বপূর্ণ। নির্দিষ্ট offset-এ একটি বাক্যকে মাঝখানে কেটে ফেলাই সেই উপায়, যেভাবে chunking অর্থ নষ্ট করে, তাই boundary খোঁজা হয় আদর্শ শেষ বিন্দু থেকে পেছনের দিকে, chunk-এর শেষ 20 শতাংশের মধ্যে: প্রথমে একটি paragraph break, তারপর একটি বাক্যের শেষ, এবং কেবল তারপরই নির্দিষ্ট offset মেনে নেওয়া হয়:",
        {
          "caption": "src/ingestion/chunking.py থেকে।",
        },
        "পরের chunk শুরু হয় পরিকল্পিত cut থেকে নয়, আসল cut থেকে overlap বাদ দিয়ে, তাই boundary পেছনে সরে গেলেও overlap বাস্তবই থাকে। Chunk size-এর সমান বা তার চেয়ে বড় overlap সরাসরি প্রত্যাখ্যান করা হয়, কারণ তখন প্রতিটি অগ্রসর ধাপ শূন্য বা ঋণাত্মক হতো এবং loop কখনো শেষ হতো না।",
      ],
    },
    {
      "heading": "নামকরণের একটি খুঁটিনাটি যা শত শত call ঠেকিয়েছে",
      "body": [
        "পরিকল্পনার retrieval ডিজাইনের নিজস্ব chunking setting ছিল, `CHUNK_SIZE` ও `CHUNK_OVERLAP`, embedding-এর জন্য প্রায় এক হাজার character আকারের। Analysis setting-গুলোর নাম ইচ্ছাকৃতভাবে রাখা হয়েছে `long_paper_chunk_size` ও `long_paper_chunk_overlap`। যদি একটি setting দুটি chunker-কেই চালাত, তাহলে এক হাজার character-এর analysis chunk একটি upload-এর জন্য শত শত model call চালু করত। দুটি ভিন্ন কাজ, দুটি ভিন্ন নাম।",
      ],
    },
    {
      "heading": "যা তৈরি করা হয়নি, সোজাসুজি বলা",
      "body": [
        "পরিকল্পনার retrieval কাঠামো এখনো repository-তে আছে: একটি embedding provider interface, একটি Jina implementation যা request তৈরি করে কিন্তু ইচ্ছাকৃতভাবে কোনো HTTP call করে না, এবং একটি vector chunk table। এর কোনোটিকেই কিছু call করে না, এবং কেস স্টাডি ও interface দুটোই সে কথা বলে। একাধিক paper জুড়ে grounded question answering, যেখানে retrieval সত্যিই তার জায়গা অর্জন করত, পরিকল্পিত কিন্তু শুরু হয়নি।",
        "সাধারণ কথাটি এই নয় যে RAG ভুল। কথাটি হলো, সিদ্ধান্ত আসা উচিত আপনার হাতে আসলে থাকা document-এর আকার এবং কাজটির প্রয়োজনীয় যুক্তির ধরন মেপে, সবাই প্রথমে যে architecture diagram আঁকে তা থেকে নয়। Model পুরো paper পাওয়ার পর তিনটি call কীভাবে grounded থাকে তা আছে [Making an LLM Admit the Paper Doesn't Say That](/blog/making-an-llm-admit-the-paper-does-not-say) লেখায়, এবং সেগুলো যে deployment-এর ভেতরে চলে তা আছে [Running FastAPI and Next.js as Two Services Behind One Vercel Origin](/blog/fastapi-and-nextjs-as-two-services-on-one-vercel-origin) লেখায়।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
