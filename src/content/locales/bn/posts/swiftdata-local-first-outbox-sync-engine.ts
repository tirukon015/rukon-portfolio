// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "এক millisecond-এর কম সময়ে save: SwiftData-য় local-first outbox ও sync engine",
  "description": "Persistent outbox pattern দিয়ে remote Supabase PostgreSQL backend-এর সঙ্গে background-এ sync করেও SpenDrop কীভাবে SwiftData-য় device-এ 0.240 ms save latency অর্জন করল।",
  "tags": [
    "SwiftData",
    "iOS",
    "Swift",
    "Local-first",
    "Offline sync",
    "Supabase",
    "পারফরম্যান্স",
  ],
  "seoTitle": "SwiftData local-first sync outbox: 1 ms-এর কম save",
  "sections": [
    {
      "heading": "UX চাহিদা: network latency ছাড়াই তাৎক্ষণিক টাইপিং",
      "body": [
        "[SpenDrop](/work/spendrop)-এর মতো ব্যক্তিগত খরচ-হিসাবের অ্যাপে গতিই প্রধান product চাহিদা। ব্যবহারকারী যখন রেস্তোরাঁর একটি বিল চার বন্ধুর মধ্যে ভাগ করেন বা receipt থেকে বের করা একটি অঙ্ক দেখেন, interface-কে কোনো সূক্ষ্ম আটকে যাওয়া ছাড়াই সাড়া দিতে হবে। প্রচলিত cloud-first architecture প্রতিটি বোতাম চাপে একটি HTTP mutation পাঠায়, ফলে UI-কে হয় loading spinner দেখাতে হয় নয়তো জটিল optimistic state rollback সামলাতে হয়।",
        "সত্যিকারের local-first mobile application প্রথমে সরাসরি device-এর disk-এ লেখে। Network-কে ব্যবহারকারীর কাজের জন্য আটকে রাখা পূর্বশর্ত নয়, বরং একটি asynchronous background synchronization channel হিসেবে দেখা হয়।",
      ],
    },
    {
      "heading": "Architecture: SwiftData save recorder আর persistent outbox",
      "body": [
        "ব্যবহারকারীর কাজকে network I/O থেকে আলাদা করতে SpenDrop সরাসরি SwiftData persistence lifecycle-এর ভেতরে **Persistent Outbox Pattern** প্রয়োগ করে।",
        {
          "steps": [
            "ব্যবহারকারী SwiftUI form-এ খরচের edit নিশ্চিত করেন",
            "Main actor context mutation-টি SwiftData store-এ লেখে",
            "SaveRecorder context save ধরে OutboxRecord তৈরি করে",
            "Background synchronization actor pending outbox queue পড়ে",
            "Mutation-গুলো একত্র হয়ে batch upsert payload হয়",
            "Network transport remote Supabase backend-এ POST চালায়",
            "200 OK পেলে outbox queue record-গুলো synced চিহ্নিত করে",
          ],
          "caption": "Local SwiftData save থেকে background remote synchronization পর্যন্ত data flow।",
        },
        "একটি custom `SaveRecorder` `ModelContext.didSave` notification-এ যুক্ত থাকে। যখনই কোনো `Expense`, `Account` বা `Split` entity insert বা update হয়, recorder entity-র primary key, table name আর পরিবর্তিত field একটি `OutboxRecord`-এ serialize করে, যা একই local SQLite container-এ সংরক্ষিত থাকে। Entity আর তার outbox log একই local transaction-এ লেখা হয় বলে outbox write কখনো local state থেকে বিচ্ছিন্ন হতে পারে না।",
      ],
    },
    {
      "heading": "Benchmark ফলাফল: device-এ 0.240 ms save latency",
      "body": [
        "SpenDrop PR #5-এ আমরা 27টি automated test suite আর live hardware session জুড়ে save pipeline instrument করেছি। `context.save()` call করা থেকে SwiftUI-এর render loop-এ নিয়ন্ত্রণ ফেরত দেওয়া পর্যন্ত main thread-এ মোট কত সময় লাগে তা মেপেছি।",
        {
          "head": [
            "Configuration",
            "গড় save latency",
            "Network blocking",
            "ডেটার নিরাপত্তা",
          ],
          "rows": [
            [
              "শুধু local (sync বন্ধ)",
              "0.233 ms",
              "0.0 ms",
              "Device-এ SQLite ACID",
            ],
            [
              "Local-first outbox (sync চালু)",
              "0.240 ms",
              "0.0 ms (async background actor-এ)",
              "Persistent outbox আর remote backup",
            ],
            [
              "প্রচলিত cloud-first API call",
              "180.00 – 650.00 ms",
              "180 – 650 ms (main/worker thread-এ)",
              "Offline হলে হারানোর ঝুঁকি",
            ],
          ],
          "caption": "Apple hardware-এ benchmark করা device-এর latency তুলনা।",
        },
        "একটি outbox record যোগ করার বাড়তি খরচ ছিল মাত্র **7 microsecond** (0.007 ms)। Main thread কখনো HTTP handshake, SSL negotiation বা remote server lock-এর জন্য অপেক্ষা করে না।",
      ],
    },
    {
      "heading": "Mutation একত্র করা: network-এর ঢল ঠেকানো",
      "body": [
        "Local-first system-এর একটি সাধারণ বিপদ হলো mutation-এর ঢল। ব্যবহারকারী দ্রুত একটি খরচের অঙ্ক চারবার বদলালে সরল sync engine server-এ চারটি আলাদা HTTP PUT request পাঠায়।",
        "SpenDrop-এর background actor mutation coalescing প্রয়োগ করে। Network request পাঠানোর আগে actor pending outbox queue পরীক্ষা করে এবং একই entity ID-কে লক্ষ্য করা duplicate edit-গুলো মিলিয়ে দেয়। আমাদের benchmark মূল্যায়নে ব্যবহারকারীর দ্রুত 25টি edit-এর একটি ঝাঁক একত্র হয়ে মাত্র 5টি HTTP payload-এ পরিণত হয়েছে, যাতে bandwidth খরচ আর remote database-এ row নিয়ে প্রতিযোগিতা কমেছে।",
      ],
    },
    {
      "heading": "Conflict সমাধান: deterministic Last-Writer-Wins",
      "body": [
        "একাধিক device-এ (যেমন iPhone আর Web) synchronize করার সময় conflict সমাধান হয় একটি deterministic **Last-Writer-Wins (LWW)** কৌশলে, যার ভিত্তি UTC `updated_at` ISO timestamp আর cursor-ভিত্তিক pull pagination।",
        "Local outbox-এর পরিবর্তন cloud-এ প্রয়োগ করার আগে sync actor একটি cursor query চালায়, যা শেষ local sync timestamp-এর পরে remote database-এ পরিবর্তিত যেকোনো record নিয়ে আসে। কোনো remote record-এর `updated_at` timestamp local pending edit-এর চেয়ে নতুন হলে local পরিবর্তন সরে দাঁড়ায়, ফলে shared split জুড়ে ডেটার অখণ্ডতা বজায় থাকে।",
      ],
    },
  ],
};
