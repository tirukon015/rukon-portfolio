// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Node launcher-এ Windows-এর দুটি বাগ: \"C:\\Program\" আর আপডেট না হওয়া PATH",
  "description": "Ollama, একটি gateway ও cloudflared চালানোর এক-কমান্ডের launcher Windows-এ দুবার ভেঙেছে: shell: true node path-কে space-এ ভাগ করেছে, আর নতুন install খোলা terminal-এর PATH-এ ছিল না।",
  "tags": [
    "Node.js",
    "Windows",
    "child_process",
    "cloudflared",
    "Ollama",
    "ডিবাগিং",
  ],
  "seoTitle": "Windows-এ Node spawn: shell:true ও পুরোনো PATH",
  "sections": [
    {
      "heading": "launcher, আর কোথায় এটি ভেঙেছিল",
      "body": [
        "এই নোটটি তাঁদের জন্য যাঁরা Windows-এ অন্য প্রোগ্রাম চালু করতে Node-এর `child_process.spawn` ব্যবহার করেন। [RPOMS AI](/work/rpoms-ai)-এর একটি কমান্ড আছে, `npm run inference`, যা ক্রমানুসারে তিনটি জিনিস চালু করে: Ollama, এর সামনে একটি ছোট token gateway, আর gateway-তে একটি Cloudflare quick tunnel। এরপর এটি Vercel-এ paste করার মানগুলো print করে। setup-টি বর্ণনা করেছি [লোকাল Ollama-কে একটি Vercel অ্যাপের কাছে উন্মুক্ত করা](/blog/exposing-local-ollama-to-vercel-through-a-token-gateway) লেখায়।",
        "20 সেপ্টেম্বর 2026-এ যখন Windows inference host-এ এটি প্রথম চালানো হলো, দুটি ত্রুটি দেখা দিল, আর দুটিই ধরা পড়েছে কমান্ডটি পড়ে নয়, চালিয়ে।",
      ],
    },
    {
      "heading": "প্রথম বাগ: shell: true আর space-যুক্ত path",
      "body": [
        "মূল helper প্রতিটি child spawn করত `shell: process.platform === \"win32\"` দিয়ে। Windows-এ `cloudflared`-এর মতো খালি কমান্ড নাম PATH-এ খুঁজতে shell লাগে, তাই shell চালু করা যুক্তিসংগত মনে হয়েছিল।",
        "কিন্তু gateway চালু হয় Node-এর নিজস্ব executable, `process.execPath` দিয়ে। সাধারণ Windows install-এ সেটি `C:\\Program Files\\nodejs\\node.exe`। Node যখন shell-এর মাধ্যমে কমান্ড চালায়, কমান্ড আর argument-গুলো জুড়ে একটি command line বানায়, আর quote ছাড়া path তার space-গুলোতে ভাগ হয়ে যায়। cmd gateway কমান্ডটিকে পড়ল `C:\\Program` নামের একটি প্রোগ্রাম আর কিছু argument হিসেবে, আর gateway কখনো চালু হলো না।",
        "সমাধান ছিল `shell` platform অনুযায়ী নয়, প্রতিটি কমান্ড অনুযায়ী ঠিক করা। shell ব্যবহার করুন কেবল এমন খালি নামের জন্য যার PATH lookup দরকার। হাতে থাকা absolute path-এর জন্য কখনো নয়।",
        {
          "caption": "scripts/start-inference.mjs থেকে সরলীকৃত।",
        },
      ],
    },
    {
      "heading": "দ্বিতীয় বাগ: install হয়েছে, কিন্তু এই terminal-এর PATH-এ নেই",
      "body": [
        "gateway ঠিক হওয়ার পর gateway চালু হলো, আর tunnel নীরবে চালু হলো না। cloudflared সবেমাত্র winget দিয়ে install করা হয়েছিল, কিন্তু installer আপডেট করে ভবিষ্যতের shell-গুলো যে PATH পড়বে সেটি, আগে থেকে খোলা terminal-এর environment নয়। সেই terminal থেকে খালি নামে ডাকলে `cloudflared` পাওয়া যায়নি।",
        "\"terminal বন্ধ করে আবার খুলুন\" হলো সাধারণ পরামর্শ। কিন্তু এমন হাতে-করা ধাপ সরিয়ে দেওয়াই তো এক-কমান্ডের launcher-এর কাজ। তাই launcher এখন cloudflared খুঁজে বের করে ঠিক যেভাবে আগে থেকেই Ollama খুঁজত: প্রথমে PATH, তারপর পরিচিত install অবস্থান, তারপর install কমান্ডের নামসহ একটি বার্তা দিয়ে ব্যর্থ হওয়া।",
        {
          "caption": "scripts/start-inference.mjs থেকে। পাওয়া absolute path তারপর shell ছাড়া spawn হয়, তাই প্রথম বাগ ফিরে আসতে পারে না।",
        },
        "দুটি সমাধান একে অপরকে শক্তিশালী করে। খালি নাম lookup-এর জন্য shell-এর মধ্য দিয়ে যায়। খুঁজে পাওয়া পূর্ণ path, যাতে Windows-এ সাধারণত space থাকে, তা যায় না।",
      ],
    },
    {
      "heading": "নীরব ব্যর্থতাকে সরব করা",
      "body": [
        "দুটি বাগেরই আকার এক: stack-এর একটি অংশ চালু হলো আর পরেরটি চুপচাপ হলো না। launcher এখন পরের ধাপ শুরুর আগে প্রতিটি ধাপ যাচাই করে। এটি Ollama-র port-এ উত্তরের জন্য অপেক্ষা করে, মডেলটি সত্যিই pull করা আছে কি না যাচাই করে, আর gateway-র উত্তরের জন্য অপেক্ষা করে। সেখানে 401 সুস্থ হিসেবে গণ্য, কারণ এর মানে gateway চালু এবং unauthenticated probe প্রত্যাখ্যান করছে। cloudflared-এর output থেকে, যা আসে stderr-এ, tunnel-এর public address পড়ার পরেই কেবল এটি Vercel-এর মানগুলো print করে। প্রতিটি ব্যর্থতা ধাপ আর সমাধানের নাম বলে।",
        "cross-platform Node script-এর জন্য বৃহত্তর শিক্ষাটি ছোট। `shell: true` Windows compatibility-র নিরীহ কোনো সুইচ নয়। এটি argument parse হওয়ার ধরন বদলে দেয়। আর \"install করা আছে\" মানে \"এই process-এর PATH-এ আছে\" নয়। যে Windows host-এর জন্য এটি লেখা, তার বর্ণনা আছে [Intel Iris Xe-তে Qwen2.5-VL 7B চালানো](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan) লেখায়। RPOMS AI-এর production-এ কোনো মডেল সক্রিয় নেই এবং আসল লাইনের ছবিতে এটি ব্যবহার করা হয়নি। launcher-টি testing host-এর কাজে লাগে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রজেক্ট",
    },
  ],
};
