// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "লোকাল Ollama-কে Vercel অ্যাপে খোলা: 90 লাইনের token gateway ও Cloudflare quick tunnel",
  "description": "Ollama-র কোনো authentication নেই, তাই এর port কখনো ইন্টারনেটে খোলা রাখা চলে না। RPOMS AI এর সামনে যে ছোট Node gateway বসায়, tunnel, আর প্রতিটি ধাপের সমস্যা নির্ণয়।",
  "tags": [
    "Ollama",
    "Cloudflare Tunnel",
    "Vercel",
    "Node.js",
    "নিরাপত্তা",
    "সেলফ-হোস্টেড AI",
  ],
  "seoTitle": "লোকাল Ollama নিরাপদে Vercel-এ খোলার উপায়",
  "sections": [
    {
      "heading": "সমস্যা: ওয়েবসাইট Vercel-এ, মডেল একটি ল্যাপটপে",
      "body": [
        "এই লেখা তাঁদের জন্য, যাঁরা চান একটি hosted ওয়েব অ্যাপ নিজের হার্ডওয়্যারে চলা একটি মডেলকে কল করুক। [RPOMS AI](/work/rpoms-ai) হলো Vercel-এ চলা একটি Next.js অ্যাপ। এর vision মডেল, Ollama-র অধীনে Qwen2.5-VL 7B, সেখানে চলতে পারে না: Vercel function কয়েক গিগাবাইটের মডেল ধরে রাখতে পারে না, আর প্রজেক্টের নিয়ম হলো AI-এর জন্য বাধ্যতামূলক খরচ শূন্য। তাই মডেলটি আমাদের নিয়ন্ত্রণে থাকা একটি মেশিনে চলে, আর সাইট HTTPS দিয়ে সেটিকে কল করে।",
        "সহজ পথ মনে হয় Ollama-র port 11434-কে tunnel করে ইন্টারনেটে খুলে দেওয়া। সেটা হবে ভুল। Ollama-র কোনো authentication নেই, তাই খোলা port মানে যে-কেউ ঠিকানাটা খুঁজে পেলে বিনা পয়সায় GPU সময় এবং মেশিনের প্রতিটি মডেল পেয়ে যাবে। এই ডিজাইনে সামনে একটি ছোট gateway বসানো হয়েছে, আর tunnel শুধু gateway-এর দিকেই নির্দেশ করে।",
        {
          "steps": [
            "ব্রাউজার",
            "Vercel function",
            "Cloudflare-এর quick tunnel (HTTPS)",
            "127.0.0.1:8787-এ gateway (token)",
            "127.0.0.1:11434-এ Ollama",
            "qwen2.5vl:7b",
          ],
        },
      ],
    },
    {
      "heading": "Gateway কী কী অনুমতি দেয়, এর বাইরে কিছুই না",
      "body": [
        "Gateway হলো নব্বই লাইনের কম একটি Node ফাইল, Node ছাড়া আর কোনো dependency নেই। এটি 127.0.0.1-এ bind করে, তাই বাইরে থেকে ঢোকার একমাত্র পথ tunnel। প্রতিটি request-এর জন্য এটি ক্রমানুসারে নিচের কাজগুলো করে:",
        {
          "items": [
            "constant-time তুলনা দিয়ে `Authorization: Bearer <token>` যাচাই করে, না মিললে 401 ফেরত দেয়। token 32 অক্ষরের চেয়ে ছোট হলে এটি চালুই হতে অস্বীকার করে।",
            "ঠিক দুটি route forward করে: `GET /api/tags` এবং `POST /api/chat`। বাকি সবকিছু 404 পায়। মডেল pull, delete বা create করার পথে পৌঁছানোই যায় না।",
            "শুধু `ALLOWED_MODELS`-এ নাম থাকা মডেলগুলোকেই অনুমতি দেয়। অন্য কোনো মডেলের chat request 403 পায়, আর tags তালিকাও filter করা হয়, তাই কলকারী জানতে পারে না আর কী কী ইনস্টল করা আছে।",
            "request body সর্বোচ্চ 8 MB-তে সীমিত রাখে এবং জোর করে `stream: false` করে।",
            "chat request একবারে একটি করে চালায়।",
          ],
        },
        {
          "caption": "Token যাচাই ও একবারে-একটি queue, scripts/inference-gateway.mjs থেকে (string জোড়া লাগানোর অংশ সরল করা হয়েছে)।",
        },
        "ক্রমিক queue ইচ্ছাকৃত। host হলো integrated GPU-সহ একটি ল্যাপটপ, যা একটি বিশ্লেষণেই পুরো ব্যস্ত হয়ে যায়। একসঙ্গে দুটি চালালে দুটোই ধীর হবে এবং দুটোই timeout পার করে ফেলবে। queue করলে অন্তত প্রথমটি শেষ হতে পারে। এর মূল্য লিখে রাখা আছে: দুজন একসঙ্গে জমা দিলে দ্বিতীয়জনকে প্রথমটির জন্য প্রায় 40 সেকেন্ড অপেক্ষা করতে হয়, আর সাধারণত সেটি timeout হয়ে যায়।",
      ],
    },
    {
      "heading": "Tunnel ও token",
      "body": [
        "Tunnel হলো `cloudflared`-এর একটি Cloudflare quick tunnel, যা বিনামূল্যে এবং কোনো অ্যাকাউন্ট লাগে না: `cloudflared tunnel --url http://127.0.0.1:8787`। এটি একটি এলোমেলো HTTPS ঠিকানা দেখায়, যা প্রতিবার restart-এ বদলে যায়। named tunnel একটি স্থির ঠিকানা দিত, কিন্তু তার জন্য Cloudflare-এ একটি ডোমেইন লাগে, তাই সেটি পরিকল্পিত আপগ্রেড, বর্তমান ব্যবস্থা নয়।",
        "একটি কমান্ড, `npm run inference`, যা যা আগে থেকে চলছে না সেগুলো চালু করে: প্রথমে Ollama, তারপর gateway, তারপর tunnel। এরপর এটি Vercel-এ পেস্ট করার দুটি মান দেখায়, endpoint URL ও token। token একবারই 32টি random byte দিয়ে তৈরি হয় এবং mode 0600 দিয়ে লেখা একটি gitignore করা ফাইলে সংরক্ষিত হয়। তাই restart-এর পর শুধু ঠিকানা বদলায়, Vercel-এ রাখা token বৈধ থাকে।",
        "অ্যাপ্লিকেশন নিজের দিক থেকেও একই নিয়ম মানে। localhost নয় এমন vision endpoint উপেক্ষা করা হয়, যদি না সেটি HTTPS হয় এবং একটি token কনফিগার করা থাকে:",
        {
          "caption": "src/lib/env.ts থেকে। কোনো endpoint না থাকলেও সাইট কাজ করে: ছবির quality যাচাই হয়, সংরক্ষিত হয়, আর উত্তরে মানুষের দিয়ে যাচাইয়ের একটি বার্তা যায়।",
        },
      ],
    },
    {
      "heading": "কোন ধাপটি বন্ধ তা নির্ণয় করা",
      "body": [
        "তিনটি ধাপ ব্যর্থ হতে পারে, আর প্রতিটির সমাধান আলাদা। একটিমাত্র লাল বিন্দু হিসেবে \"AI offline\" আপনাকে ভুল জায়গায় পাঠায়। provider-এর নির্ণয় gateway দিয়ে একটি `GET /api/tags`-এর উত্তর পড়ে:",
        {
          "head": [
            "কী ফেরত আসে",
            "এর অর্থ",
            "করণীয়",
          ],
          "rows": [
            [
              "কোনো উত্তর নেই বা timeout",
              "Tunnel বা মেশিন বন্ধ",
              "মেশিন জাগান, tunnel restart করুন, URL হালনাগাদ করুন",
            ],
            [
              "401 বা 403",
              "Gateway চালু, token মিলছে না",
              "token ফাইলটি Vercel-এ কপি করে আবার deploy করুন",
            ],
            [
              "502",
              "Gateway চালু, Ollama চলছে না",
              "Ollama চালু করুন",
            ],
            [
              "মডেল ছাড়া 200",
              "Ollama চালু, মডেল pull করা হয়নি",
              "ollama pull চালান",
            ],
            [
              "মডেলসহ 200",
              "তিনটি ধাপই সুস্থ",
              "কিছুই না",
            ],
          ],
        },
        "Gateway নিজেই উত্তরে এই অবস্থাগুলো আলাদা করে দেয়, Ollama-তে পৌঁছাতে না পারলে 502 ফেরত দেয়। admin পেজ কেবল সেগুলো পড়ে নেয়, আর বিস্তারিত লাইনটি দেখায়, কখনো token অন্তর্ভুক্ত না করে।",
      ],
    },
    {
      "heading": "কীভাবে যাচাই করা হয়েছে",
      "body": [
        "20 September 2026-এ চালু tunnel-এর বিরুদ্ধে probe চালিয়ে এই ফল পাওয়া গেছে। token ছাড়া: 401। ভুল token: 401। সঠিক token: 200, শুধু অনুমোদিত মডেলটির তালিকাসহ। gateway যে path forward করে না: 401, কারণ token যাচাই আগে হয়। port 11434 ইন্টারনেট থেকে পৌঁছানো যায়নি। এরপর একটি আসল পরিদর্শন শুরু থেকে শেষ পর্যন্ত ব্রাউজার, Vercel function, tunnel, gateway ও Ollama হয়ে গেছে।",
        "সীমাবদ্ধতাগুলোই সৎ অংশ। inference শুধু ততক্ষণই থাকে, যতক্ষণ ল্যাপটপ জেগে আছে এবং কমান্ড চলছে। restart-এ ঠিকানা বদলে যায়। একবারে একটি বিশ্লেষণ চলে। RPOMS AI-তে production-এ কোনো মডেল সক্রিয় নেই এবং আসল লাইনের ছবিতে এটি ব্যবহৃত হয়নি, তাই এই পথ দিয়ে শুধু পরীক্ষামূলক traffic গেছে। gateway-এর পেছনের host-এর গতির জন্য দেখুন [Intel Iris Xe-তে Qwen2.5-VL 7B চালানো](/blog/running-qwen2-5-vl-7b-on-intel-iris-xe-with-ollama-vulkan)। সময়সীমার মধ্যে রাখতে পূর্ণ আকারের ছবি কেন সীমিত করতে হয়েছিল, তা জানতে দেখুন [896 px নিবন্ধটি](/blog/capping-image-size-for-a-vision-model-inside-a-60-second-limit)।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS AI প্রজেক্ট",
    },
    {
      "label": "শুধু পর্যবেক্ষণ করে এমন একটি vision মডেল",
    },
  ],
};
