// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Supabase Google Sign-In কেন URL-এ token নিয়ে localhost-এ পৌঁছাল",
  "description": "Custom domain-এ Google sign-in ব্যবহারকারীকে address bar-এ access token সহ localhost:3000-এ ফেরত পাঠাত। দুটি আলাদা কারণ, Site URL fallback আর implicit flow, এবং সমাধান।",
  "tags": [
    "Supabase Auth",
    "OAuth",
    "PKCE",
    "Google Sign-In",
    "Next.js",
    "নিরাপত্তা",
  ],
  "seoTitle": "Supabase OAuth localhost-এ redirect করে: সমাধান",
  "sections": [
    {
      "heading": "লক্ষণ",
      "body": [
        "[ResearchForge](/work/researchforge)-এ \"Continue with Google\" যোগ করার পরে custom domain-এ একটি production sign-in শেষ হচ্ছিল `http://localhost:3000/?access_token=...`-এ। আপনি যদি custom domain বা preview deployment সহ Supabase Auth ব্যবহার করেন এবং একই জিনিস দেখেন, তাহলে দুটি স্বাধীন কারণ আছে, আর তার মধ্যে শুধু একটি আপনার code-এ। এখানে দেখানো হয়েছে browser-এ `@supabase/supabase-js` ব্যবহার করা একটি Next.js frontend-এর জন্য প্রতিটি কারণ কীভাবে নির্ণয় ও সমাধান করা হয়েছে।",
        "প্রথম প্রবৃত্তি ছিল কোথাও hard-coded localhost খোঁজা। তেমন কিছু ছিল না: redirect আগে থেকেই `window.location.origin` থেকে তৈরি হচ্ছিল, যা সঠিক ছিল। Bug-টি ছিল তার ওপরে।",
      ],
    },
    {
      "heading": "প্রথম কারণ: ফেরার পথে Supabase Site URL বসিয়ে দেয়",
      "body": [
        "Flow শুরু হওয়ার সময় Supabase Auth যেকোনো `redirectTo` গ্রহণ করে। আমি এটি হাতে-কলমে যাচাই করেছি: স্পষ্টতই অবৈধ একটি redirect-ও Google-এ 302 ফেরত দিয়েছে। Redirect যাচাই হয় ফেরার পথে, আর সেটি project-এর redirect allow-list-এ না থাকলে Supabase নীরবে project-এর Site URL বসিয়ে দেয়।",
        "Project-এর Site URL তখনও ছিল `http://localhost:3000`, আর production callback allow-list-এ ছিল না। এতেই লক্ষণের দুটি অংশ হুবহু ব্যাখ্যা হয়: `/auth/callback`-এর বদলে `/`-এ পৌঁছানো হলো ওই বদলে দেওয়া, আর `localhost:3000` হলো Site URL। একই ভুল configuration email confirmation আর password-reset link-ও ভেঙে দেয়, যা আগে একইভাবে ব্যর্থ হয়েছিল।",
        "তাই allow-list-এ entry না থাকা permission error-এর মতো দেখায় না। এটি দেখায় একটি localhost URL-এর মতো। সমাধান Supabase dashboard-এ, code-এ নয়: Site URL-কে production origin করুন, আর production ও local development-এর জন্য নির্দিষ্ট callback আর reset URL allow-list করুন। শেষের slash-এর দিকে নজর রাখুন, কারণ allow-list মেলানো হুবহু হয়, আর `https://example.com//auth/callback` হিসেবে বা বাড়তি slash সহ তৈরি redirect নীরবে মিলতে ব্যর্থ হবে।",
        {
          "caption": "app/src/lib/supabase.ts থেকে। Redirect তৈরি হয় চলমান origin থেকে, proxy করা deployment-এর জন্য একটি ঐচ্ছিক override সহ।",
        },
      ],
    },
    {
      "heading": "দ্বিতীয় কারণ: implicit flow URL-এ token রাখে",
      "body": [
        "Address bar-এর `access_token` ছিল দ্বিতীয়, আলাদা একটি ত্রুটি। `flowType` কখনো set করা হয়নি, আর সাধারণ `@supabase/supabase-js` ডিফল্টে implicit flow ব্যবহার করে, যা যে page-এ redirect করে তার URL-এ access token আর refresh token রেখে session ফেরত দেয়। URL-এ থাকা token browser history-তে পৌঁছায়, landing page যে third-party asset load করে তার কাছে `Referer` header দিয়ে ফাঁস হতে পারে, আর screen-এর দিকে তাকানো যে কেউ দেখতে পারে। (`@supabase/ssr` ডিফল্টে PKCE ব্যবহার করে; `supabase-js` করে না, তাই ডিফল্টের ওপর নির্ভর করা এমনিতেই নড়বড়ে ছিল।)",
        "Client এখন `flowType: \"pkce\"` দিয়ে তৈরি হয়। Provider এর বদলে একটি এককালীন `?code=` ফেরত দেয়, যা এই browser-এর নিজস্ব storage-এ রাখা verifier ছাড়া মূল্যহীন। কোনো গোপন কিছু কখনো URL-এ থাকে না।",
      ],
    },
    {
      "heading": "Callback page code বিনিময় না করে অপেক্ষা করে",
      "body": [
        "স্বাভাবিক callback implementation `exchangeCodeForSession(code)` call করে। এই configuration-এ সেটি একটি bug। `detectSessionInUrl: true` থাকলে client initialise হওয়ার সময়ই code-টি দেখে ফেলে এবং callback component mount হওয়ার আগেই তা ভাঙিয়ে নেয়, আর একটি এককালীন code দুবার ভাঙানো যায় না। স্পষ্ট call-টি fail করত এবং page একটি সফল sign-in-কে ব্যর্থ বলে জানাত।",
        "তাই `/auth/callback` 20 সেকেন্ডের timeout সহ `onAuthStateChange`-এর মাধ্যমে session আসার জন্য অপেক্ষা করে, তারপর এগিয়ে দেয়। এই পদ্ধতি flow-নিরপেক্ষও, যা গুরুত্বপূর্ণ কারণ PKCE-তে যাওয়ার আগে পাঠানো confirmation link-ও কাজ করতে হতো। Signup confirmation বদলে dashboard-এর বদলে একই callback-এ ফেরানো হয়েছে, যার মানে confirmation আর Google sign-in একটি allow-listed URL ভাগ করে নেয়।",
      ],
    },
    {
      "heading": "ফেরার পথ যেন open redirect না হয়ে যায়",
      "body": [
        "Sign-in-এর আগে ব্যবহারকারী কোথায় যাচ্ছিলেন তা রাখা হয় `sessionStorage`-এ, `redirectTo`-তে নয়, তাই শুধু একটি সাধারণ URL allow-list করতে হয় এবং query string-এ গন্তব্য নিয়ে কারসাজি করা যায় না। লেখা আর পড়া দুটিই একটি check-এর মধ্য দিয়ে যায়:",
        {
          "caption": "app/src/lib/supabase.ts থেকে (comment যোগ করা)।",
        },
        "OAuth ব্যর্থতা exception হিসেবে নয়, URL parameter হিসেবে আসে, query string-এ বা hash-এ, তাই দুটিই দেখা হয় এবং মানুষ পড়তে পারে এমন বাক্যে রূপান্তর করা হয়। Redirect তৈরি আর open-redirect check pure function হিসেবে আলাদা করা হয়েছে, আর 16টি Vitest test production ও local redirect তৈরি, শেষের slash-এর ক্ষেত্র, এবং protocol-relative ও backslash দিয়ে এড়িয়ে যাওয়ার চেষ্টা প্রত্যাখ্যান ঢেকে রাখে।",
      ],
    },
    {
      "heading": "Checklist",
      "body": [
        {
          "items": [
            "Site URL হলো production origin, localhost নয়।",
            "প্রতিটি callback আর reset URL, production ও local, redirect allow-list-এ আছে, code যেভাবে তৈরি করে হুবহু সেভাবে।",
            "Browser client-এ `flowType: \"pkce\"` স্পষ্টভাবে set করা আছে।",
            "Client আগেই যে code ভাঙিয়েছে, callback সেটি আবার ভাঙায় না।",
            "ফেরার গন্তব্য same-site path, লেখা ও পড়া দুই সময়েই যাচাই করা।",
          ],
        },
        "Same-origin routing deployment-এর বাকি অংশকে প্রতিটি domain-এ কাজ করিয়েছে, যেমনটা [এক Vercel origin-এর পেছনে দুটি service হিসেবে FastAPI আর Next.js চালানো](/blog/fastapi-and-nextjs-as-two-services-on-one-vercel-origin) লেখায় বর্ণিত। System-এর account দিকটি আছে [ResearchForge কেস স্টাডি](/work/researchforge/case-study)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
