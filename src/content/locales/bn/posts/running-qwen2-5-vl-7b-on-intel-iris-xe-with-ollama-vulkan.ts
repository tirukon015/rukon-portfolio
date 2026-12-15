// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Ollama ও Vulkan দিয়ে Intel Iris Xe-তে Qwen2.5-VL 7B: 119 s থেকে 41 s",
  "description": "আলাদা GPU ছাড়া একটি Windows ল্যাপটপে 7B vision মডেল চালানো: Ollama-তে Iris Xe চালু করা, সময় আসলে কোথায় যায়, আর GPU প্রোফাইলে কী দেখা গেল।",
  "tags": [
    "Ollama",
    "Qwen2.5-VL",
    "Intel Iris Xe",
    "Vulkan",
    "Windows",
    "সেলফ-হোস্টেড AI",
  ],
  "seoTitle": "Ollama Vulkan দিয়ে Intel Iris Xe-তে Qwen2.5-VL",
  "sections": [
    {
      "heading": "সীমাবদ্ধতা: একটি 7B vision মডেল, কিন্তু কোনো আলাদা GPU নেই",
      "body": [
        "এই লেখাটি তাঁদের জন্য, যাঁরা একটি সাধারণ ল্যাপটপে, বিশেষ করে NVIDIA কার্ড ছাড়া শুধু Intel integrated graphics আছে এমন ল্যাপটপে, একটি open vision-language মডেল চালাতে চান। প্রজেক্টটি ছিল [RPOMS AI](/work/rpoms-ai), একটি রাউটার-কেসিং পরিদর্শনের টুল, যার নিয়ম হলো বাধ্যতামূলক AI খরচ শূন্য: কোনো paid API নয়, কোনো ভাড়া করা GPU নয়। মডেলটি Qwen2.5-VL 7B, যার লাইসেন্স Apache-2.0, আর এটি serve করে Ollama। এটি আমাদের নিয়ন্ত্রণে থাকা একটি মেশিনে চলে, আর ওয়েবসাইট থেকে একটি tunnel দিয়ে একে call করা হয়।",
        "অস্থায়ী inference host ছিল একটি Windows ল্যাপটপ: Intel Core i5-1145G7, Intel Iris Xe graphics আর 32 GB RAM। প্রথম পরিমাপে, 20 September 2026 তারিখে, একটি ছবিতে লেগেছিল 119 সেকেন্ড। কারণ মডেলটি পুরোপুরি CPU-তে চলছিল।",
      ],
    },
    {
      "heading": "Admin অধিকার ছাড়া Windows-এ সেটআপ",
      "body": [
        "Ollama আর cloudflared দুটোই winget দিয়ে প্রতি-ব্যবহারকারী ভিত্তিতে install হয়। মডেলটির আকার প্রায় 6 GB।",
        {},
        "এরপর আসে এই হার্ডওয়্যারে সবচেয়ে গুরুত্বপূর্ণ সেটিংটি। এই মেশিনে Ollama ডিফল্টভাবে integrated GPU ব্যবহার করেনি, ফলে পুরো 7B মডেলটি i5 CPU-তেই থেকে গিয়েছিল। একটি environment variable এটি বদলে দেয়:",
        {
          "caption": "মেশিনে user scope-এ সেট করা, এবং প্রজেক্টের launcher যে Ollama প্রসেস চালু করে, তাকেও স্পষ্টভাবে পাঠানো হয়।",
        },
        "এটি সেট থাকলে Ollama তার Vulkan backend দিয়ে মডেলটি Iris Xe-তে চালায়। প্রজেক্টের `npm run inference` কমান্ড, Ollama আগে থেকে না চললে, এই variable সহ Ollama চালু করে, তারপর token gateway আর tunnel চালু করে। তাই restart করার সময় এটি মনে রাখার ওপর নির্ভর করতে হয় না।",
      ],
    },
    {
      "heading": "41 সেকেন্ড কী দিয়ে তৈরি",
      "body": [
        "এই সংখ্যাগুলো 22 September 2026 তারিখে production prompt দিয়ে, একটি আলাদা benchmark-এ, অন্য কিছু না চালিয়ে মাপা হয়েছে। প্রতিটি সংখ্যা এমন ছবির, যা মডেল আগে দেখেনি, কারণ প্রতিটি আসল পরিদর্শনই একটি নতুন ছবি।",
        {
          "head": [
            "ধাপ",
            "সময়",
          ],
          "rows": [
            [
              "unload হওয়ার পর মডেল লোড করা",
              "6.2 s",
            ],
            [
              "ছবি encode করা",
              "26.5 থেকে 29.5 s (গড় 27.7 s)",
            ],
            [
              "উত্তর তৈরি করা",
              "প্রতি সেকেন্ডে 4.9 থেকে 5.7 token",
            ],
            [
              "একটি নতুন ছবি, শুরু থেকে শেষ",
              "median 41 s, পরিসর 38 থেকে 82 s",
            ],
            [
              "শুধু CPU, iGPU বন্ধ (20 September)",
              "119 s",
            ],
          ],
        },
        "অবাক করার মতো ছিল ভাগটা। ছবি encode করা, অর্থাৎ vision encoder যখন পিক্সেলকে এমন token-এ রূপান্তর করে যেগুলোর দিকে language model মনোযোগ দিতে পারে, তাতে লাগে প্রায় 28 সেকেন্ড, এবং নির্দিষ্ট ছবির আকারের জন্য এটি স্থির। JSON উত্তর তৈরি করা তুলনামূলকভাবে সস্তা, কিন্তু স্থির নয়: উত্তরের দৈর্ঘ্যের সাথে এটি বাড়ে। মডেল কখনো কখনো একই ধরনের ত্রুটি একবার সংখ্যা দিয়ে না লিখে কয়েকবার আলাদা করে তালিকাভুক্ত করে। একটি ছবির উত্তরে \"scratch\" আটবার আলাদাভাবে লেখা ছিল, আর তাতে লেগেছিল 82 সেকেন্ড। রাউটার যত বেশি ক্ষতিগ্রস্ত, উত্তর তত লম্বা, আর timeout পার হয়ে যাওয়ার সম্ভাবনাও তত বেশি।",
      ],
    },
    {
      "heading": "GPU প্রোফাইল: বাধা হলো iGPU",
      "body": [
        "দশটি ছবির একটি রানে আমি প্রতি সেকেন্ডে utilisation মেপেছি। 200 সেকেন্ডের মধ্যে 198 সেকেন্ডে integrated GPU 50%-এর বেশি ব্যস্ত ছিল, গড় 96%, যেখানে CPU-র গড় ছিল 48%। llama-server প্রসেসটি প্রায় 7.1 GB RAM ধরে রেখেছিল, সর্বোচ্চ 7.4 GB।",
        "এই প্রোফাইলই বলে দেয় কী আপগ্রেড করতে হবে। দ্রুততর RAM বা ভালো CPU সংখ্যাটা প্রায় বদলাবে না, কারণ কাজটা GPU-তে, আর GPU পুরোপুরি ব্যস্ত। এর অর্থ এটাও যে, এই মেশিন দেখে অন্য কোনো মেশিনের গতি অনুমান করা যায় না। সেটির graphics আদৌ ব্যবহার করা যায় কি না, তার ওপরই উত্তরের বেশিরভাগ নির্ভর করে, আর সেটা ওই মেশিনেই মেপে দেখতে হয়।",
      ],
    },
    {
      "heading": "Request-এর দিকের সেটিং",
      "body": [
        "Provider প্রতিটি analysis একই option দিয়ে পাঠায়। Temperature 0 আর একটি নির্দিষ্ট seed আউটপুটকে পুনরুৎপাদনযোগ্য করে: 22 September-এর একটি evaluation-এর তেরোটি reference verdict 20 September-এর রানের সাথে হুবহু মিলেছে। `format` হিসেবে পাঠানো একটি JSON Schema আউটপুটকে সীমাবদ্ধ করে, আর application তা সত্ত্বেও Zod দিয়ে আবার যাচাই করে।",
        {
          "caption": "প্রতিটি /api/chat call-এর body, src/lib/vision/provider.ts থেকে (image variable-এর নাম বদলানো)।",
        },
        "`keep_alive: \"30m\"` Ollama-কে প্রতিটি call-এর পর ত্রিশ মিনিট মডেলটি মেমোরিতে রাখতে বলে, যাতে ব্যস্ত সময়ে বারবার 6.2 সেকেন্ডের লোড দিতে না হয়। মেয়াদ ছাড়া স্থায়ীভাবে রাখতে চাইলে চালান `OLLAMA_KEEP_ALIVE=-1 ollama serve`। `num_predict` উত্তরের দৈর্ঘ্যের সীমা ঠিক করে, আর খরচের এই একটি অংশেই prompt প্রভাব ফেলতে পারে।",
        {
          "label": "হার্ডওয়্যার শুধু গতি নয়, উত্তরও বদলায়",
          "text": "একই মডেল আর একই prompt তেরোটি reference-এ Apple M4 এবং এই Vulkan সেটআপে ভিন্ন ফল দিয়েছে। পার্থক্যগুলো ছোট, কিন্তু বাস্তব। তাই এক মেশিনে যাচাই করা মডেলকে অন্য মেশিনে ভরসা করার আগে সেখানে আবার evaluate করতে হয়।",
        },
      ],
    },
    {
      "heading": "এই host কী পারে আর কী পারে না",
      "body": [
        "iGPU চালু করায় অবস্থা অব্যবহারযোগ্য থেকে কোনোমতে চলার মতো হয়েছে। যে web request-কে 60 সেকেন্ডের একটি serverless function-এর মধ্যে শেষ হতে হয়, তার জন্য 41 সেকেন্ডের median খুব সামান্য বাড়তি জায়গা রাখে। এটি কাজ করেছে কেবল তখনই, যখন pipeline মডেলে পূর্ণ আকারের ছবি পাঠানো বন্ধ করেছে। তার আগে একটি 1600 px ফোনের ছবিতে লাগত 114 সেকেন্ড, আর সেই সমাধান নিজেই আলাদা একটি গল্প। ল্যাপটপটি একবারে একটিই analysis serve করে, একে জাগ্রত থাকতে হয়, আর প্রতিবার restart-এ এর quick-tunnel ঠিকানা বদলে যায়।",
        "শূন্য খরচের একটি testing host হিসেবে এটি সঠিক সিদ্ধান্ত ছিল। আগের লেখা, [A Vision Model That Only Observes](/blog/a-vision-model-that-only-observes), মডেলটি আসলে কত স্কোর করেছে তা নিয়ে, আর [development environment নিয়ে লেখাটি](/blog/building-software-in-cyberjaya-the-development-environment) ল্যাপটপটির অন্যান্য কাজ নিয়ে। এটি কোনো production inference server নয়। RPOMS AI-তে production-এ কোনো মডেল সক্রিয় নেই, এবং আসল লাইনের ছবিতে এটি ব্যবহার করা হয়নি। inference একটি আলাদা মেশিনে সরানোর পরিকল্পনা আছে, কিন্তু কাজ শুরু হয়নি।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রজেক্ট",
    },
    {
      "label": "Vision মডেলের আগে একটি ছবির মান যাচাইয়ের ধাপ",
    },
  ],
};
