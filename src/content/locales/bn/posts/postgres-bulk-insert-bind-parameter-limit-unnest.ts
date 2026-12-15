// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "PostgreSQL-এর 65,535 bind-parameter সীমা পেরিয়ে bulk insert: unnest ও chunk",
  "description": "প্রতি row-এ ছয়টি parameter-সহ একটি multi-row VALUES insert 10,922 row-এর ওপরে পুরোপুরি ব্যর্থ হতো। Array parameter-এর ওপর unnest আর chunk দিয়ে সমাধান, আর import কেন একটি transaction নয়।",
  "tags": [
    "PostgreSQL",
    "postgres.js",
    "Bulk Insert",
    "CSV Import",
    "পারফরম্যান্স",
  ],
  "seoTitle": "Postgres bulk insert: parameter সীমা পেরোনো",
  "sections": [
    {
      "heading": "সীমাহীন বলে লেখা একটি import, যার একটি কঠিন সীমা ছিল",
      "body": [
        "RPOMS, একটি router-refurbishment line-এর জন্য আমার তৈরি operations system, অফিসের router registry একটি CSV হিসেবে save করা spreadsheet থেকে import করে। কিছু লেখার আগে row-গুলো কীভাবে validate ও stage করা হয় তা আছে [ধাপে ধাপে CSV import](/blog/staged-csv-import-for-operational-data)-এ। এই note database-এর দিক নিয়ে: যে statement row-গুলো লেখে।",
        "এটি প্রতি row-এ ছয়টি placeholder-সহ একটি multi-row `VALUES` list বানাত: serial key, serial, model, ব্যক্তি, তারিখ ও status। PostgreSQL-এর wire protocol একটি statement-এ সর্বোচ্চ 65,535টি bind parameter অনুমোদন করে। ছয় দিয়ে ভাগ করলে import-এর একটি কঠিন সীমা দাঁড়ায় 10,922 row-এ। তার ওপরে একটি বড় import ধীরে import হতো না; এটি পুরোপুরি ব্যর্থ হতো এমন একটি protocol error দিয়ে যা নিয়ে একজন operator কিছুই করতে পারতেন না। Registry-তে কয়েক হাজার serial থাকে আর import-কে সীমাহীন বলে document করা ছিল, তাই সীমায় পৌঁছানো সম্ভব ছিল। সেপ্টেম্বর 2026-এর একটি code audit এটিকে DB-04 হিসেবে তালিকাভুক্ত করে।",
      ],
    },
    {
      "heading": "প্রতি row-এ ছয়টির বদলে ছয়টি array parameter",
      "body": [
        "সমাধান হলো প্রতিটি column একটি করে array হিসেবে পাঠানো এবং PostgreSQL-কে `unnest` দিয়ে array-গুলোকে আবার row-এ পরিণত করতে দেওয়া। ছয়টি parameter যেকোনো সংখ্যক row বহন করে:",
        {
          "caption": "RPOMS registry store থেকে সরলীকৃত (postgres.js tagged template)। প্রতিটি ${...} একটি bound array।",
        },
        "একাধিক array-সহ `unnest` সেগুলোকে অবস্থান অনুযায়ী জোড়া লাগায়, তাই array-গুলোর দৈর্ঘ্য একই আর ক্রম একই হতে হবে, যা সবগুলো একটি row list থেকে map করা হলে হয়। স্পষ্ট `::text[]` cast server-কে বলে দেয় সে কী পাচ্ছে।",
        "`ON CONFLICT (serial_key) DO NOTHING` অপরিবর্তিত। একই sheet আবার import করা idempotent থাকে, আর registry-তে আগে থেকে থাকা একটি serial error নয়, বরং `RETURNING` থেকে গোনা একটি জানানো ফলাফল। Insert-এর আগে serial key দিয়ে row-গুলোর duplicate সরানো হয়, তাই একটি sheet-এ একই serial দুবার থাকলে নিজের সঙ্গে সংঘাত হয় না।",
      ],
    },
    {
      "heading": "তবুও chunk করা, ভিন্ন কারণে",
      "body": [
        "`unnest`-এ কোনো parameter সীমা নেই, তাহলে chunk করা কেন? কারণ বিশাল একটি sheet-এর জন্য একটি statement মানে একটি বিশাল request: একটি payload, একটি দীর্ঘ round trip, আর শেষ না হওয়া পর্যন্ত দেখানোর কিছু নেই। Insert 2,000 row-এর chunk-এ loop করে (একটি environment variable দিয়ে পরিবর্তনযোগ্য), তাই খুব বড় একটি sheet সীমিত ধাপে স্থিরভাবে এগোয়। যে 20,000-row import আগে ব্যর্থ হতো, তা এখন দশটি statement।",
        {
          "steps": [
            "Sheet parse ও validate করা",
            "Serial key দিয়ে duplicate সরানো",
            "2,000-এর chunk-এ ভাগ করা",
            "প্রতি chunk-এ একটি unnest INSERT",
            "RETURNING row-গুলো যোগ করা",
          ],
        },
        "একই কৌশল update পথও ঠিক করেছে। বিদ্যমান row সংশোধনের জন্য একটি sheet আবার import করলে প্রতি row-এ একটি statement-এর বদলে পুরো batch একটি `UPDATE ... FROM`-এ unnest হয়।",
      ],
    },
    {
      "heading": "পুরো import কেন একটি transaction নয়",
      "body": [
        "Audit এমন একটি import-ও চেয়েছিল যা roll back করা যায় (IMP-02)। পুরো file একটি transaction-এ মোড়ার কথা বিবেচনা করা হয়েছিল এবং নেওয়া হয়নি। Production দশটির client pool-সহ একটি transaction-mode pooler দিয়ে connect করে, আর একটি দীর্ঘ transaction file-এর পুরো সময় জুড়ে এর একটি connection আটকে রাখে। এতে একটি বিরল আংশিক import-এর বদলে একটি সাধারণ stall আসে।",
        "তার বদলে কাজের একক ছোট, আর operator-কে সত্যটা জানানো হয়। Import যখন router-গুলোকে box-এ বরাদ্দ করে, প্রতিটি box হয় সম্পূর্ণ হয়, নয়তো একেবারেই হয় না। Sheet আবার চালানো নিরাপদ, কারণ আগে import হওয়া serial বাদ যায় আর শুধু গৃহীত, box-বিহীন router সরানো হয়। যা অনুপস্থিত ছিল তা হলো এটি বলা: একটি খালি 500 মানুষকে কী ঢুকেছে তা না জেনেই একটি file বারবার চালাতে বাধ্য করত। এখন ব্যর্থতার response বলে কতগুলো box সম্পূর্ণ হয়েছে এবং আবার চালানো নিরাপদ।",
        {
          "items": [
            "প্রতি row-এ আপনার parameter গুনুন এবং 65,535-কে তা দিয়ে ভাগ করুন। সেটাই আপনার নীরব সীমা।",
            "Bulk insert-এর জন্য প্রতি column-এ একটি array bind করুন এবং সেগুলো `unnest` করুন।",
            "তবুও chunk করুন, payload ও round trip সীমিত রাখতে, সীমা এড়াতে নয়।",
            "`ON CONFLICT` দিয়ে আবার চালানো নিরাপদ করুন, আর একটি ব্যর্থ run ঠিক কতদূর গেছে তা operator-কে জানান।",
          ],
        },
        "সিস্টেমটির বর্ণনা আছে [RPOMS কেস স্টাডি](/work/rpoms)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "RPOMS কেস স্টাডি",
    },
  ],
};
