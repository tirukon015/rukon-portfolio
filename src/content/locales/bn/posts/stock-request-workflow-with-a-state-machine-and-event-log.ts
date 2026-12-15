// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "State machine আর event log সহ একটি stock request portal",
  "description": "RPOMS Ecommerce portal-এর lifecycle: একটি transition table, terminal state, উল্টে দেওয়া void, version যাচাই করা edit আর প্রতিটি ধাপের একটি event।",
  "tags": [
    "Workflow",
    "State machine",
    "Audit trail",
    "Inventory",
    "TypeScript",
  ],
  "seoTitle": "Stock request workflow: state machine, event আর void",
  "sections": [
    {
      "heading": "সমস্যা: যে request হাত বদলায়",
      "body": [
        "যে refurbishment লাইনের জন্য RPOMS তৈরি, তার পাশাপাশি এর আরেকজন ব্যবহারকারী আছে: একটি Ecommerce দল, যাদের বিক্রির জন্য router, বা দশটির sealed box দরকার। September 2026-এ আমি তাদের জন্য একটি request portal তৈরি করি, আর তখন থেকে তারা সত্যিকারের request-এর জন্য এটি ব্যবহার করছেন।",
        "একটি request হলো একটি ছোট workflow, যাতে কয়েকজনের হাত পড়ে: Ecommerce দল এটি তোলে, একজন admin সিদ্ধান্ত নেন, একজন admin নির্দিষ্ট router-গুলো stage করেন, আর stock সরে যায়। ভুল পরে সংশোধন করা হয়। এই লেখাটি নিচের lifecycle design নিয়ে: state আর transition কোথায় সংজ্ঞায়িত, ইতিহাস নতুন করে না লিখে সংশোধন কীভাবে কাজ করে, আর প্রতিটি ধাপ কীভাবে রেকর্ড হয়। এটি তাদের জন্য, যারা physical stock সরানো একটি approval workflow তৈরি করছেন।",
      ],
    },
    {
      "heading": "ধাপে ধাপে flow",
      "body": [
        {
          "steps": [
            "Request তোলা (Ecommerce)",
            "Approve বা reject (admin, মন্তব্যসহ)",
            "Serial বা box ধরে নির্দিষ্ট router stage করা",
            "বেছে নেওয়া উৎস থেকে transfer",
            "কারণসহ void বা edit",
          ],
        },
        "Request তুলতে লাগে একটি type (ROUTER বা BOX), একটি model, একটি পরিমাণ, একটি প্রয়োজনীয় তারিখ আর একটি নোট, আর এটি একটি নম্বরযুক্ত document reference ফেরত দেয়। নম্বর দেওয়ার বিষয়টি আছে [যে মাসিক request নম্বর কখনো বাদ পড়ে না](/blog/gapless-monthly-request-numbers-in-postgres) লেখায়। Requester-এর portal একই code-এর আলাদা, সীমাবদ্ধ একটি build, আর এটি তাদের শুধু তাদের নিজেদের request দেখায়, আর কিছু নয়: কোনো stock level নেই, কোনো admin screen নেই। কোনো request approve, reject বা transfer হলে তাদের জানানো হয়।",
        "Staging-এই request সত্যিকারের router-এর মুখোমুখি হয়। Admin serial scan করেন, অথবা একটি box scan করেন এবং তার serial-গুলো registry থেকে বের করা হয়। Stage করার আগে প্রতিটি router যাচাই হয়: সেটিকে registry-তে থাকতে হবে বা detection rule দিয়ে চেনা যেতে হবে, অনুরোধ করা model হতে হবে, delivered হওয়া চলবে না, আগেই transfer হওয়া চলবে না, এবং বেছে নেওয়া উৎসের সঙ্গে মানাতে হবে। যেমন, storeroom transfer box-এ না থাকা router প্রত্যাখ্যান করে। Staging শুধু staged row-টি লেখে। Transfer-এর আগে কিছুই বাদ যায় না, আর transfer নিজে পরিকল্পিত ও সম্পন্ন হয় যেভাবে [একই plan থেকে preview আর commit](/blog/one-pure-function-for-preview-and-commit) লেখায় বর্ণিত।",
      ],
    },
    {
      "heading": "ছড়ানো if নয়, table হিসেবে transition",
      "body": [
        "প্রতিটি অনুমোদিত পদক্ষেপ একটি table-এ লেখা। তালিকায় না থাকা যেকোনো কিছু প্রত্যাখ্যাত হয়:",
        {
          "caption": "src/lib/ecommerce.ts থেকে।",
        },
        "প্রত্যাখ্যাত পদক্ষেপ এমন একটি কারণ পায় যার ভিত্তিতে admin কাজ করতে পারেন, কোনো সাধারণ error নয়। একই request-এর দ্বিতীয় transfer জানায় যে stock একবার বাদ গেছে এবং আর বাদ যাবে না। Pending request-এর transfer জানায় যে আগে এটি approve করতে হবে। Function-টি throw না করে কারণটি ফেরত দেয়, তাই প্রতিটি route নিজে HTTP status ঠিক করে।",
        "REJECTED আর TRANSFERRED ইচ্ছে করেই terminal। ভুল করে দেওয়া transfer request-টিকে APPROVED-এ ফিরিয়ে ঠিক করা হয় না, কারণ তাতে stock ইতিহাসে এমন একটি বাদ পড়া থেকে যেত যার কোনো ব্যাখ্যা নেই। এটি সংশোধন হয় যেভাবে RPOMS যেকোনো stock ভুল সংশোধন করে, একটি compensating entry দিয়ে, যাতে দুটি রেকর্ডই দেখা যায়।",
      ],
    },
    {
      "heading": "Void হলো উল্টে দেওয়া একটি soft delete",
      "body": [
        "যে request আগে void হয়নি তা void করা যায়, আর দুবার void করলে কিছুই বদলায় না। VOIDED একটি soft delete: row আর তার ইতিহাস রেকর্ডে থেকে যায়, আর request-টি আর active হিসেবে গোনা হয় না। Void হওয়া transfer আর Ecommerce-কে দেওয়া কিছুর মধ্যে গোনা হয় না, আর যে stock এটি নিয়েছিল তা ফেরত আসে আসলে সম্পন্ন হওয়া plan-টি উল্টে দিয়ে, reversal হিসেবে চিহ্নিত ledger row লিখে। Void হওয়া request তার document নম্বর রেখে দেয়, কারণ document-টি ছিল, কিন্তু ওই মাসের বিপরীতে আর সেটি ধরে রাখে না।",
        "Request খোলা থাকা অবস্থায় edit করা যায়, আর transfer-এর পরে সেই একই reversal-এর মধ্য দিয়ে। Void আর edit দুটিরই কারণ লাগে। দুটিই admin যে request version দেখছিলেন সেটি সঙ্গে নিয়ে যায়; এর মধ্যে request বদলে গেলে পদক্ষেপটি প্রত্যাখ্যাত হয় এই বার্তায়: \"This request was changed by someone else while you were working on it. Reload the page and try again. Nothing was changed.\"",
      ],
    },
    {
      "heading": "প্রতিটি ধাপ একটি event",
      "body": [
        "প্রতিটি ধাপ `ecommerce_request_events`-এ একটি row লেখে: CREATED, APPROVED, REJECTED, TRANSFERRED, EDITED, VOIDED এবং TRANSFER_REVERSED, সঙ্গে আগের ও পরের status, মন্তব্য, আর কাজটি যিনি করেছেন তার role ও session। Transfer-এর event-এ থাকে স্থির করা deduction plan আর যে serial-গুলো সরেছে, তাই ইতিহাস বলে কোন router গেছে, শুধু কতগুলো নয়। Edit রেকর্ড করে কোন field বদলেছে। Event-গুলোতে unique index সহ একটি operation key থাকে, তাই আগেই commit হয়ে যাওয়া কোনো পদক্ষেপ আবার চেষ্টা করা হলে তা চেনা যায়, দুবার রেকর্ড হয় না।",
        "Request page এই event-গুলো একটি timeline হিসেবে দেখায়। \"কে এটা approve করেছে, আর কবে গেছে?\" প্রশ্নের উত্তর মেলে রেকর্ড পড়ে, লোকজনকে জিজ্ঞেস করে নয়।",
        {
          "head": [
            "বিষয়",
            "কোথায় থাকে",
          ],
          "rows": [
            [
              "কোন পদক্ষেপ বৈধ",
              "একটি transition table",
            ],
            [
              "কোনো পদক্ষেপ কেন প্রত্যাখ্যাত",
              "transitionProblem(), কথায় ফেরত দেওয়া",
            ],
            [
              "কী ঘটেছে, কে করেছে",
              "প্রতি ধাপে একটি event row",
            ],
            [
              "Transfer আসলে কী করেছে",
              "তার event-এ স্থির করা plan",
            ],
            [
              "Transfer বাতিল করা",
              "ওই স্থির plan থেকে তৈরি একটি reversal",
            ],
            [
              "একসঙ্গে চলা edit",
              "প্রতিটি edit বা void-এর সঙ্গে যাওয়া একটি version",
            ],
          ],
        },
      ],
    },
    {
      "heading": "যে router registry কখনো দেখেনি",
      "body": [
        "একটি ক্ষেত্রে আলাদা নিয়ম লাগল। খোলা হয়নি এমন inventory থেকে সরাসরি নেওয়া router-গুলো প্রায়ই কখনো accept-scan হয়নি, তাই registry-তে ছিল না, আর staging সেগুলো প্রত্যাখ্যান করে admin-কে অন্য একটি screen-এ পাঠিয়ে দিত। এখন এমন router stage হয় Not registered হিসেবে, model নেওয়া হয় detection rule থেকে, আর transfer নিজেই সেটিকে register করে।",
        "এর ভিত্তি যে নিয়ম, তা হলো একটি router প্রতি serial-এ একবারই registry-তে ঢোকে, হয় accept scan দিয়ে নয়তো এই পথে, আর অন্য কিছু ওই serial-এর জন্য raw stock থেকে তা বাদ দেয় না। প্রতিটি অনিবন্ধিত router-এর জন্য একজন Handled By ব্যক্তি লাগে, যিনি একজন সক্রিয় কর্মী। ওই নাম accepting worker থেকে আলাদা করে রাখা হয়, তাই দৈনিক report কখনো এটিকে accepted output হিসেবে গুনতে পারে না। Registration হলো insert-if-absent, আর শুধু যে row-গুলো এটি সত্যিই তৈরি করে সেগুলোই stock থেকে বাদ যায়। এক মুহূর্ত আগে registry-তে accept হওয়া serial-এর কোনো খরচ নেই।",
      ],
    },
    {
      "heading": "যা সাধারণভাবে প্রযোজ্য",
      "body": [
        {
          "items": [
            "অনুমোদিত transition-গুলো ডেটা হিসেবে লিখুন, আর বাকি সব এমন কারণ দিয়ে প্রত্যাখ্যান করুন যার ভিত্তিতে একজন মানুষ কাজ করতে পারেন।",
            "যেখানে পেছনে ফেরা ঘটনাটি লুকিয়ে ফেলবে, সেখানে state-কে terminal করুন। বরং compensating entry দিয়ে সংশোধন করুন।",
            "এমন soft delete ব্যবহার করুন যা তার প্রভাব উল্টে দেয়, আর রেকর্ডটি রেখে দিন।",
            "প্রতিটি edit-এর সঙ্গে একটি version পাঠান, আর পুরনোগুলো প্রত্যাখ্যান করুন।",
            "প্রতিটি ধাপ event হিসেবে রেকর্ড করুন, কে করেছে আর কোন ডেটা সরেছে তা সহ।",
          ],
        },
        "Ecommerce module-টি [RPOMS](/work/rpoms)-এর অংশ এবং 28 September 2026 থেকে production release-এ আছে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
