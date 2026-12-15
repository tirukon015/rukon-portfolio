// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "pgvector-এর 2,000-dimension index সীমার মধ্যে embedding model বাছাই",
  "description": "একটি সিদ্ধান্তের রেকর্ড: pgvector-এর index সীমা, খরচ ও ফেরানোর সুযোগ মাথায় রেখে ResearchForge কীভাবে model ও dimension বেছেছিল। কোনো embedding কখনো তৈরি হয়নি।",
  "tags": [
    "pgvector",
    "Embedding",
    "PostgreSQL",
    "Supabase",
    "সিদ্ধান্তের লগ",
    "AI ইঞ্জিনিয়ারিং",
  ],
  "seoTitle": "pgvector-এর 2,000-dimension সীমা ও embedding বাছাই",
  "sections": [
    {
      "heading": "এটি কী, এবং কী নয়",
      "body": [
        "এটি [ResearchForge](/work/researchforge)-এর একটি সিদ্ধান্তের রেকর্ড, যা গবেষণাপত্র বিশ্লেষণ করার একটি বিশ্ববিদ্যালয় প্রজেক্ট। এর মূল পরিকল্পনায় সংরক্ষিত গবেষণাপত্রের লাইব্রেরি থেকে retrieval ছিল, যার জন্য embedding লাগে, তাই database schema লেখার আগেই embedding model বাছাই করতে হয়েছিল। সিদ্ধান্ত নেওয়া হয়েছিল, schema ও একটি provider interface সেটিকে ঘিরে তৈরি হয়েছিল, তারপর production-এর পথ অন্যদিকে গেল: গবেষণাপত্র পুরোটা একসাথে বিশ্লেষণ করা হয়, কোনো retrieval ধাপ নেই।",
        {
          "label": "অবস্থা",
          "text": "কোনো embedding কখনো তৈরি হয়নি। embedding provider request তৈরি করে এবং offline-এ unit-test করা, কিন্তু HTTP call ইচ্ছাকৃতভাবে implement করা হয়নি, এবং vector table-এ কিছুই লেখে বা পড়ে না। নিচে যা আছে তা যুক্তি, মাপা ফলাফল নয়।",
        },
        "তবু এটি লিখে রাখা দরকার, কারণ যে সীমাবদ্ধতা এটিকে রূপ দিয়েছে, PostgreSQL-এ vector রাখা যে কেউ সেটির মুখোমুখি হবেন।",
      ],
    },
    {
      "heading": "সীমাবদ্ধতা: index করা যায় সর্বোচ্চ 2,000 dimension পর্যন্ত",
      "body": [
        "pgvector-এর `vector` type যত dimension index করতে পারে, তার চেয়ে বেশি সংরক্ষণ করতে পারে। এর HNSW ও IVFFlat index সর্বোচ্চ 2,000 dimension-এর vector সমর্থন করে। বেশ কিছু জনপ্রিয় embedding model-এর default 3,072। এগুলোর কোনোটি default আকারে নিলে column কাজ করবে, কিন্তু table-এ approximate-nearest-neighbour index রাখা যাবে না, এবং similarity search প্রতিটি row scan করায় নেমে আসবে।",
        "তাই dimension পরে টিউন করার মতো খুঁটিনাটি নয়। table তৈরির সময় column type দিয়েই এটি স্থির হয়ে যায়, এবং শুরু থেকেই একে index-এর সীমার নিচে থাকতে হবে।",
      ],
    },
    {
      "heading": "এক দিনে তিনটি সিদ্ধান্ত",
      "body": [
        "পরিকল্পনায় D6 নম্বরের embedding সিদ্ধান্তটি 11 August 2026-এ তিনবার নেওয়া হয়েছিল, প্রতিবার যুক্তিসহ লিখে রাখা হয়েছিল এবং পরে বাতিল করা হয়েছিল:",
        {
          "head": [
            "বাছাই",
            "Dimension",
            "কেন বেছে নেওয়া হয়েছিল",
            "কেন বদলানো হয়েছিল",
          ],
          "rows": [
            [
              "Google-এর gemini-embedding-2",
              "768",
              "Free tier; কাটা dimension স্বয়ংক্রিয়ভাবে normalise করে; 768 index হয় এবং storage অর্ধেক করে",
              "Free tier-এর সীমা একটি পুরো semester-এর পরিকল্পনার জন্য খুব অনিশ্চিত মনে হয়েছিল",
            ],
            [
              "OpenAI-এর text-embedding-3-small",
              "1,536",
              "সবচেয়ে ভালোভাবে নথিভুক্ত; 1,536 সরাসরি index হয়",
              "Free tier নেই; মালিকের প্রথম অগ্রাধিকার ছিল খরচ",
            ],
            [
              "Jina-র jina-embeddings-v3",
              "1,024",
              "কার্ড ছাড়াই বিনামূল্যের বরাদ্দ; asymmetric retrieval-এর জন্য আলাদা passage ও query mode; 8,192-token input",
              "চূড়ান্ত, নির্ধারিত",
            ],
          ],
          "caption": "Commit history এবং PROJECT_PLAN.md-এর section F থেকে।",
        },
        "প্রথম বাছাইটি একটি নীরব ফাঁদও লিখে রাখে: পুরোনো Gemini embedding model-এর output পূর্ণ আকারের নিচে কাটা হলে হাতে normalise করতে হতো, এবং সেই ধাপ বাদ দিলে কোনো error ছাড়াই নীরবে ভুল similarity score আসে। প্রতিটি বাতিলের পেছনে বারবার ফিরে আসা বিষয় ছিল নীরব ভুল।",
        "যেসব model-এর default 3,072 dimension, সেগুলো শুধু index সীমার কারণেই বাতিল হয়েছিল। একটি local model বাতিল হয়েছিল কারণ পরিকল্পনায় লেখা ছিল যে এটি একটি free hosting tier-এর memory-তে আঁটবে না, এবং এর ছোট input সীমা chunk-গুলোকে নীরবে কেটে ফেলত।",
      ],
    },
    {
      "heading": "সিদ্ধান্ত বদলানোর কথা মাথায় রেখে নকশা",
      "body": [
        "বাছাই যত দ্রুত বদলেছিল, তা দেখে schema ও কোড এমনভাবে তৈরি করা হয়েছিল যাতে data নষ্ট না করেই এটি আবার বদলানো যায়:",
        {
          "items": [
            "প্রতিটি chunk row vector-এর পাশে `embedding_model` ও `embedding_dimensions` সংরক্ষণ করে, যাতে আংশিক migration কখনো দুটি model-এর vector নীরবে মিশিয়ে ফেলতে না পারে।",
            "Provider-নিরপেক্ষ একটি `EmbeddingProvider` interface, যেখানে Jina-র task নাম একটি মাত্র file-এ সীমাবদ্ধ, তাই provider বদলানো মানে একটি configuration পরিবর্তন আর একবার re-index।",
            "`vector(1024)`-এর ওপর cosine distance সহ একটি HNSW index, যা প্রথম migration-এ idempotent-ভাবে তৈরি হয়।",
            "একটি test, যা migration-এর column dimension আর configure করা dimension কখনো না মিললে fail করে।",
            "29টি offline test, যা interface, passage ও query mode, dimension যাচাই, batching এবং API-key redaction কভার করে, কোনো network call ছাড়াই।",
          ],
        },
      ],
    },
    {
      "heading": "কেন এটি কখনো ব্যবহার হয়নি",
      "body": [
        "বিশ্লেষণ feature তৈরির সময় দেখা গেল, মাপা গবেষণাপত্রগুলো model-এর context window-এ পুরোটাই এঁটে যায়, এবং gap analysis নির্ভর করে বিভিন্ন section জুড়ে যুক্তির ওপর, যা retrieval আলাদা করে ফেলত। তাই বিশ্লেষণের পথ পুরো নথিটি পাঠায় এবং retrieval-এর milestone-গুলো তৈরি হয়নি। পরিকল্পনা ও প্রজেক্ট পেজ দুটোতেই তা বলা আছে, এবং কোডটিকে feature নয়, scaffolding হিসেবে বর্ণনা করা হয়েছে। যুক্তিটি আছে [The Plan Said RAG. The Papers Said Send the Whole Thing.](/blog/whole-document-context-instead-of-rag-for-paper-analysis)-এ, আর সিদ্ধান্তগুলো কীভাবে লিখে রাখা হয়েছিল তা আছে [বিশ্ববিদ্যালয়ের প্রজেক্টকে আসল প্রজেক্টের মতো পরিকল্পনা](/blog/planning-a-university-project-like-a-production-system) লেখায়।",
        "যদি retrieval তৈরি হয়, গবেষণাপত্র জুড়ে পরিকল্পিত grounded প্রশ্নোত্তরের জন্য, তাহলে প্রথম কাজ হবে আসল API call করা এবং retrieval-এর মান মাপা, কারণ ওপরের কিছুই কোনো আসল query দিয়ে পরীক্ষা করা হয়নি।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
