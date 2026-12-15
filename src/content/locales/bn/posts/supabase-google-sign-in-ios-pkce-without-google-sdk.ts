// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Supabase দিয়ে iOS-এ Google Sign-In, PKCE সহ, Google SDK ছাড়া",
  "description": "ASWebAuthenticationSession আর PKCE দিয়ে Supabase-এর মাধ্যমে iOS-এ Google sign-in, Google SDK বা client secret ছাড়া, সঙ্গে RLS প্রত্যাখ্যান করত এমন একটি identity bug।",
  "tags": [
    "Supabase",
    "OAuth",
    "PKCE",
    "iOS",
    "Swift",
    "Keychain",
    "Row Level Security",
  ],
  "seoTitle": "Google SDK ছাড়া iOS-এ Supabase Google Sign-In",
  "sections": [
    {
      "heading": "একটি local-first অ্যাপের জন্য sign-in",
      "body": [
        "[SpenDrop](/work/spendrop), একটি খরচ-হিসাবের অ্যাপ, আর [DriveKeep](/work/drivekeep), একটি fuel ও maintenance log, দুটিই iOS অ্যাপ যা কোনো account ছাড়াই পুরোপুরি ফোনে কাজ করে। দুটিতেই ঐচ্ছিক sign-in আছে, যাতে ডেটা row-level security-র অধীনে Supabase-এ backup বা sync করা যায়। আমি চেয়েছিলাম Google-এর sign-in SDK যোগ না করে, অ্যাপে কোনো secret ship না করে, আর ব্যবহারকারীর password না রেখে Google sign-in।",
        "Supabase Auth এটি সম্ভব করে: এটি Google OAuth exchange নিজের দিকে চালায়, আর অ্যাপের শুধু একটি browser session আর ফেরার একটি redirect দরকার। এই নির্দেশিকায় আছে দুটি অ্যাপ কীভাবে এটি করে, তাদের ব্যবহৃত দুটি flow-এর পার্থক্য, token কোথায় থাকে, আর সেই identity ভুল যা প্রতিটি policy-কে প্রতিটি request প্রত্যাখ্যান করাত। এটি সেই iOS developer-দের জন্য, যারা একটি social provider সহ Supabase Auth যোগ করছেন।",
      ],
    },
    {
      "heading": "ASWebAuthenticationSession-ই পুরো browser",
      "body": [
        "Apple-এর `ASWebAuthenticationSession` হলো iOS অ্যাপ থেকে OAuth চালানোর সমর্থিত উপায়। এটি একটি system browser sheet দেখায় যার ভেতরে অ্যাপ দেখতে পারে না, provider-এর page-গুলো অনুসরণ করে, আর browser অ্যাপের callback scheme সহ একটি URL-এ redirect হলে নিয়ন্ত্রণ ফিরিয়ে দেয়। দুটি অ্যাপই এটি `prefersEphemeralWebBrowserSession = false` দিয়ে ব্যবহার করে, যাতে Safari-তে বিদ্যমান Google session আবার ব্যবহার করা যায়, আর দুটিই ব্যবহারকারীর sheet বাতিল করাকে আলাদা একটি error-এ রূপ দেয় যাতে সেটি ব্যর্থতা হিসেবে জানানো না হয়।",
        "অ্যাপ Google-এর নয়, Supabase-এর authorize endpoint খোলে: `/auth/v1/authorize?provider=google&redirect_to=<app scheme>`। Supabase Google-এ redirect করে, Google আবার Supabase-এ, আর Supabase শেষে অ্যাপের scheme-এ, যেমন `spendrop://auth-callback`। ওই redirect URL-টি Supabase project-এর অনুমোদিত redirect তালিকায় যোগ করতে হয়, আর সেখানে Google provider চালু করতে হয় তার নিজস্ব client credential দিয়ে, যা কখনো Supabase ছেড়ে যায় না। অ্যাপ শুধু project URL আর public anon key ship করে, যা SpenDrop-এ একটি git-ignored configuration file থেকে পড়া হয়।",
      ],
    },
    {
      "heading": "SpenDrop: PKCE সহ authorization code",
      "body": [
        "SpenDrop PKCE (Proof Key for Code Exchange, RFC 7636) সহ authorization code flow ব্যবহার করে। Browser খোলার আগে এটি একটি random verifier তৈরি করে এবং শুধু তার SHA-256 hash, অর্থাৎ challenge, পাঠায়। Redirect একটি এককালীন code ফিরিয়ে আনে, আর অ্যাপ সেই code মূল verifier-এর সঙ্গে বিনিময় করে। যে redirect আটকে ফেলেছে তার কাছে code আছে কিন্তু verifier নেই, তাই code তার কোনো কাজে আসে না।",
        {
          "caption": "SpenDrop-এর AuthService.swift থেকে (comment-গুলো আশপাশের call-এর সারসংক্ষেপ)।",
        },
        "Callback-এ প্রথমে `error` বা `error_description` আছে কিনা দেখা হয়, তারপর একটি খালি নয় এমন `code`। টেস্টে RFC 7636-এ প্রকাশিত উদাহরণ verifier-এর জন্য হিসাব করা challenge আছে, তাই hashing আর base64url encoding আমার নিজের প্রত্যাশার সঙ্গে নয়, standard-এর সঙ্গে বাঁধা।",
      ],
    },
    {
      "heading": "DriveKeep: URL fragment-এ token",
      "body": [
        "আগে লেখা DriveKeep সহজতর implicit-ধাঁচের flow ব্যবহার করে। এটি code challenge ছাড়া একই authorize endpoint খোলে, আর Supabase redirect করে `drivekeep://auth-callback#access_token=…&refresh_token=…&expires_in=3600`-এ। অ্যাপ fragment parse করে, না পেলে query string দেখে, এবং session সংরক্ষণ করে।",
        "এটিও Google SDK আর যেকোনো client secret এড়িয়ে চলে, আর iOS-এ redirect শুধু সেই অ্যাপেই পৌঁছায় যেটি session শুরু করেছে। কিন্তু token নিজেই redirect URL-এ যাতায়াত করে, আর PKCE ঠিক এটিই এড়ানোর জন্য তৈরি। দুটি অ্যাপ এক জায়গায় আনলে DriveKeep SpenDrop-এর PKCE flow-এ চলে যেত।",
      ],
    },
    {
      "heading": "Keychain-এ token, আর মেয়াদ শেষ হলে কী হয়",
      "body": [
        "কোনো অ্যাপই token UserDefaults বা database-এ রাখে না। SpenDrop access token, refresh token আর user profile Keychain-এ রাখে `kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly` দিয়ে, যা এগুলোকে backup আর অন্য device থেকে দূরে রাখে। DriveKeep-এ একটি আলাদা commit Supabase session আর configuration শুধু Keychain-এ সরিয়ে নিয়েছে।",
        "মেয়াদ শেষ হতে 60 সেকেন্ডের মধ্যে থাকলেই SpenDrop access token refresh করে। ব্যর্থতার ক্ষেত্রগুলো স্পষ্ট: device offline থাকলে session রেখে দেওয়া হয়; server 5xx error দিলে error-টি সামনে পাঠানো হয়; অন্য যেকোনো refresh ব্যর্থতা মানে refresh token আর বৈধ নয়, তাই অ্যাপ একটি বার্তাসহ cloud থেকে sign out করে। Sign out করা, বা cloud account মুছে ফেলা, কখনো local ডেটায় হাত দেয় না, কারণ local-first অ্যাপে cloud হলো ঐচ্ছিক অংশ।",
        "DriveKeep শেষ নিয়মটি কঠিনভাবে শিখেছে। আসল sign-in যোগ করার সময় আমি দেখলাম এর পুরনো sign-out handler local ডেটা মুছে তার ওপর demo record লিখে দিত, আর একটি cloud rebuild local array পুরোপুরি বদলে দিত, এখনও upload না হওয়া সবকিছু হারিয়ে। একই commit sign-out-কে local ডেটা রক্ষা করতে বাধ্য করেছে আর rebuild-কে merge করতে।",
      ],
    },
    {
      "heading": "এমন identity যা row-level security সত্যিই যাচাই করতে পারে",
      "body": [
        "সেই commit-এর আগে DriveKeep-এর sign-in ফোনে একটি user id তৈরি করত, email ঠিকানার একটি SHA-256 hash। এটি দেখতে একটি স্থির id-এর মতো ছিল। কিন্তু Supabase-এর row-level security policy একটি row-এর মালিককে তুলনা করে `auth.uid()`-এর সঙ্গে, অর্থাৎ Supabase-এর নিজস্ব `auth.users` table-এ authenticated ব্যবহারকারীর id, যা প্রতিটি request-এর JWT থেকে পড়া হয়। ফোনে হিসাব করা hash কোনো database-এ নেই, তাই প্রতিটি policy প্রতিটি write প্রত্যাখ্যান করত।",
        "সমাধান ছিল নিজে identity বানানো বন্ধ করা। User id এখন আসে Supabase session থেকে, client প্রতিটি request-এ live JWT পাঠায় এবং মেয়াদ শেষ হলে refresh করে, আর শুধু সত্যিই sign out থাকলে anon key-তে ফিরে যায়। কোনো কিছু বর্তমান user id পড়ার আগে launch-এর সময় session আবার যাচাই করা হয়। যে policy সঠিক কিন্তু কখনো আসল request-এর সঙ্গে মিলতে পারে না, তা একটি বারবার ফিরে আসা ফাঁদ; [প্রতিটি policy সঠিক ছিল, আর প্রতিটি policy নিষ্ক্রিয় ছিল](/blog/every-policy-was-correct-and-every-policy-was-inert) লেখায় অন্য একটি project-এ এর ভিন্ন একটি রূপ বর্ণিত আছে।",
      ],
    },
    {
      "heading": "কী যাচাই হয়েছে আর কী হয়নি",
      "body": [
        "SpenDrop-এর sign-in অ্যাপের in-app test runner-এ 14টি authentication check দিয়ে ঢাকা, যার মধ্যে আছে RFC 7636 vector, Google code exchange, বাতিল বা প্রত্যাখ্যাত sheet, session restore, refresh, offline আর মেয়াদ শেষ, আর এগুলো Supabase HTTP API-র একটি in-memory নকলের বিপরীতে iOS 27 simulator-এ pass করে। আসল Google sheet আর একটি live Supabase project এখনও পরীক্ষা করা হয়নি। DriveKeep-এর iOS অ্যাপ তার audit-এর জন্য একেবারেই build করা হয়নি (audit machine Windows চালায় এবং project-এ কোনো XCTest target নেই), তাই এর flow source code থেকে বর্ণনা করা। কোনো অ্যাপই App Store-এ নেই।",
        "Web-এ একই pattern, device provisioning-এ PKCE ব্যবহার করে, দেখতে পড়ুন [Device provisioning-এর জন্য PKCE সহ Google OIDC](/blog/google-oidc-pkce-device-provisioning-revocable-tokens)। Session পাওয়ার পরে SpenDrop তা দিয়ে কী করে, তা আছে এর append-only cloud backup-এর নিবন্ধে।",
      ],
    },
  ],
};
