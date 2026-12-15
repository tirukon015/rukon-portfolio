// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Self-Hosted Inference একটি Server-এ সরালে কী ঠিক হবে, কী হবে না",
  "description": "একটি migration পরিকল্পনা, ফলাফল নয়: RPOMS AI-এর মডেল ল্যাপটপ থেকে একটি নিবেদিত server-এ সরালে কেন availability বাড়বে কিন্তু নির্ভুলতা নয়, আর আগে কোন gate পার হতে হবে।",
  "tags": [
    "Self-hosted AI",
    "Ollama",
    "Infrastructure",
    "পরিকল্পনা",
    "Inference",
    "Benchmarking",
  ],
  "seoTitle": "Self-Hosted LLM Inference: হার্ডওয়্যার কেনার আগে পরিকল্পনা",
  "sections": [
    {
      "heading": "নতুন হার্ডওয়্যারের টান",
      "body": [
        "এই লেখা তাঁদের জন্য, যাঁরা একটি অস্থায়ী মেশিনে মডেল চালাচ্ছেন এবং \"যথাযথ\" হার্ডওয়্যারের দিকে টান অনুভব করছেন। [RPOMS AI](/work/rpoms-ai) তার vision মডেল, Ollama-র অধীনে Qwen2.5-VL 7B, integrated graphics-সহ একটি Windows ল্যাপটপে চালায়। Vercel-এর সাইটটি একটি [token gateway ও একটি quick tunnel](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway) দিয়ে এর কাছে পৌঁছায়। উদ্দিষ্ট স্থায়ী host একটি নিবেদিত server: 32 GB RAM-সহ একটি 8th-generation Core i5, Ubuntu Server চালিত, শুধু inference-এর জন্য ব্যবহৃত।",
        "স্পষ্ট করে বলি: এই লেখা একটি পরিকল্পনা। migration শুরু হয়নি, এবং প্রজেক্টের নিজস্ব প্রস্তুতির gate অনুযায়ী এটি শুরু করার জন্য প্রস্তুতও নয়। তবুও এটি লিখে রাখা দরকার, কারণ বিষয়টি ভেবে দেখায় এই স্থানান্তর থেকে কী আশা করা হচ্ছে তা বদলে গেছে।",
      ],
    },
    {
      "heading": "স্থানান্তর যা উন্নত করবে: availability",
      "body": [
        "ল্যাপটপটির availability-র আসল সমস্যা আছে। launcher চালু রেখে এটিকে জেগে থাকতে হয়। এটি একটি workstation হিসেবেও ব্যবহৃত হয়। এর quick tunnel প্রতিটি restart-এ একটি নতুন address পায়, যা তখন Vercel-এ paste করতে হয়। একটি মেশিন যা সবসময় চালু, অন্য কিছু করে না, এবং একটি স্থির নামযুক্ত tunnel ধরে রাখে, তা এ সবই ঠিক করে দেয়।",
        {
          "caption": "শুধু মেশিনটি বদলায়। gateway, নিয়ম, qualification ও model registry যেকোনো host-এ একই কোড।",
        },
      ],
    },
    {
      "heading": "যা উন্নত করবে না: নির্ভুলতা",
      "body": [
        "মডেল, prompt ও নিয়ম হুবহু একই থাকবে, তাই মডেল যা দেখে তা-ও হুবহু একই থাকবে। আজকের প্রধান সমস্যা নির্ভুলতা। তেরোটি reference ছবিতে মডেলের কাঁচা পর্যবেক্ষণ 3টি সঠিক রায় ও 6টি ভুল গ্রহণ দেয়, আর শুধু qualification gate-ই তা কারও কাছে পৌঁছাতে দেয় না। host বদলানো \"অনেক বেশি ছবি check manually হয়ে ফিরে আসে\"-এর সমাধান নয়। শুরুতেই এটি বলে দিলে একটি হার্ডওয়্যার কেনাকে প্রতিষ্ঠানের ভেতরে মানোন্নয়ন হিসেবে উপস্থাপন করা আটকানো যায়।",
      ],
    },
    {
      "heading": "গতি অনুমান করা যায় না, শুধু মাপা যায়",
      "body": [
        "ল্যাপটপে একটি নতুন ছবিতে median 41 সেকেন্ড লাগে, এবং integrated GPU-ই bottleneck। নমুনা নেওয়া 200 সেকেন্ডের 198টিতে এটি অর্ধেকের বেশি ব্যস্ত ছিল, যখন CPU গড়ে 48%। GPU নিষ্ক্রিয় করলে একই ছবিতে 119 সেকেন্ড লেগেছিল। বিস্তারিত আছে [Intel Iris Xe-তে Qwen2.5-VL 7B চালানো](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan) লেখায়।",
        "তাই server-এর গতি মূলত নির্ভর করে Ollama আদৌ এর graphics ব্যবহার করতে পারে কি না তার ওপর, আর না পারলে এর CPU কত দ্রুত তার ওপর। কোনোটিই ল্যাপটপ থেকে বোঝা যায় না, এবং পরিকল্পনা ইচ্ছাকৃতভাবে কোনো অনুমান দেয় না। এটি গুরুত্বপূর্ণ একটি কঠোর সীমার কারণে। public চেকটি একটি 60 সেকেন্ডের function-এর ভেতরে একটি synchronous request, যেখানে মডেলের জন্য 50 সেকেন্ড বরাদ্দ। যে host-এর প্রতি নতুন ছবিতে এর চেয়ে বেশি সময় লাগে, তা যত নির্ভুলই হোক, প্রতিটি আসল পরিদর্শনে \"AI unavailable\" উত্তর দেবে। [896 px সীমা](/blog/capping-image-size-for-a-vision-model-inside-a-60-second-limit)-ও একই কারণে আছে।",
      ],
    },
    {
      "heading": "migration-এর আগে চারটি gate",
      "body": [
        {
          "items": [
            "আসল ছবিতে pipeline সঠিক। 896 px সীমা deploy করা হয়েছে এবং production-এ একটি পূর্ণ আকারের ফোনের ছবি timeout-এর মধ্যে বিশ্লেষিত হয়।",
            "মূল্যায়নের জন্য আসল, যাচাইকৃত ছবি আছে। তেরোটি reference একটি spreadsheet থেকে নেওয়া কম রেজোলিউশনের অংশ, হার্ডওয়্যার বা মডেল বিচার করার জন্য যথেষ্ট নয়।",
            "একই ছবিতে একই tool দিয়ে server-এর benchmark করা হয়েছে এবং এটি latency-র শর্ত পূরণ করে: একটি নতুন ছবি শুরু থেকে শেষ পর্যন্ত 50 সেকেন্ডের কমে, লম্বা উত্তরসহ একটিও।",
            "server-এ মডেলটি আবার qualify করা হয়েছে। একই মডেল ও prompt একটি Apple M4-এ ও ল্যাপটপের Vulkan backend-এ ভিন্ন ফল দিয়েছে, তাই একটি qualification এক মেশিন থেকে অন্য মেশিনে স্থানান্তরিত হয় না।",
          ],
        },
        "নথিভুক্ত অবস্থা হলো, gate 1 ও 2 পূরণ হয়নি এবং gate 3-এর চেষ্টাই করা হয়নি। server-এর benchmark না হওয়া পর্যন্ত কোনো GPU কেনা হবে না।",
      ],
    },
    {
      "heading": "server যদি খুব ধীর প্রমাণিত হয়",
      "body": [
        "বিকল্পগুলো খরচ অনুযায়ী সাজানো, আর সিদ্ধান্ত নেওয়া হবে মাপার পরে।",
        {
          "head": [
            "বিকল্প",
            "যা পাওয়া যায়",
            "যা খরচ হয়",
          ],
          "rows": [
            [
              "চেকটিকে asynchronous করা",
              "60 সেকেন্ডের সীমা সরিয়ে দেয়। গতি ব্যর্থতা নয়, অপেক্ষায় পরিণত হয়",
              "একটি queue, একটি status endpoint ও একটি polling পেজ",
            ],
            [
              "একটি ছোট মডেল",
              "দ্রুততর inference",
              "পুরো re-qualification। এটি খারাপও হতে পারে, এবং 3B Qwen2.5-VL একটি non-commercial লাইসেন্সের অধীনে",
            ],
            [
              "একটি GPU যোগ করা",
              "কাঁচা গতি",
              "টাকা, যা শুধু একটি মাপা প্রয়োজন দিয়েই ন্যায্য",
            ],
          ],
        },
        "প্রথম বিকল্পটিই আকর্ষণীয়। এটিই একমাত্র পরিবর্তন যা host-এর গতিকে সঠিকতার জন্য অপ্রাসঙ্গিক করে দেয়। আদৌ self-host করা হবে কি না, তা একটি সম্পর্কিত সিদ্ধান্ত, যা অন্য অ্যাপের জন্য আলোচনা করা হয়েছে [Vercel নাকি নিজের Ubuntu Server](/blog/vercel-or-a-self-hosted-ubuntu-server-choosing-per-app) লেখায়।",
        "server চারটি gate পার না করা পর্যন্ত ল্যাপটপটি fallback হিসেবে থাকবে। আবার ফিরে যাওয়া মানে একটি environment variable পরিবর্তন ও একটি redeploy। আজকের বাজেট শূন্য: Ollama MIT লাইসেন্সপ্রাপ্ত, Qwen2.5-VL 7B ও cloudflared Apache-2.0, আর Cloudflare-এ domain থাকলে একটি নামযুক্ত Cloudflare tunnel বিনামূল্যে। RPOMS AI-এর production-এ কোনো মডেল সক্রিয় নেই এবং এটি কখনো লাইনের আসল ছবিতে ব্যবহৃত হয়নি। ওপরের সবকিছু সেই সময়ের প্রস্তুতি, যখন তা হবে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রজেক্ট",
    },
  ],
};
