// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Android-এ অফলাইন রসিদ OCR: Jetpack Compose সহ ডিভাইসেই Google ML Kit টেক্সট শনাক্তকরণ",
  "description": "SpenDrop-এর native Android engine কীভাবে Google ML Kit, Jetpack Compose ও Room SQLite দিয়ে, তৃতীয় পক্ষের cloud API ছাড়া, ডিভাইসেই অফলাইনে পেমেন্ট রসিদ ও মার্চেন্ট সারাংশ parse করে।",
  "tags": [
    "Android",
    "Kotlin",
    "Jetpack Compose",
    "ML Kit",
    "OCR",
    "অফলাইন ফার্স্ট",
    "Room SQLite",
  ],
  "seoTitle": "Google ML Kit ও Jetpack Compose দিয়ে Android-এ অফলাইন রসিদ OCR",
  "sections": [
    {
      "heading": "মোবাইলে খরচ ট্র্যাকিংয়ে গোপনীয়তা ও latency-র চ্যালেঞ্জ",
      "body": [
        "বেশিরভাগ বাণিজ্যিক মোবাইল ফিন্যান্স অ্যাপ্লিকেশন রসিদ স্ক্যান করে ব্যবহারকারীর ছবি একটি cloud computer vision API-তে upload করে। developer-এর জন্য সুবিধাজনক হলেও এই পদ্ধতির গুরুতর মূল্য আছে: কাঁচা লেনদেনের নথি ইন্টারনেটে পাঠিয়ে এটি ব্যবহারকারীর আর্থিক গোপনীয়তা ক্ষুণ্ণ করে, বেসমেন্টের কোনো দোকানে দুর্বল মোবাইল সংযোগে সঙ্গে সঙ্গে ব্যর্থ হয়, আর প্রতি স্ক্যানে বারবার API খরচ যোগ করে।",
        "[SpenDrop](/work/spendrop)-এর native Android implementation তৈরির সময় আমরা একটি offline-first আর্কিটেকচারে প্রতিশ্রুতিবদ্ধ ছিলাম: রসিদ সরাসরি ব্যবহারকারীর হ্যান্ডসেটেই পড়তে হবে, কোনো cloud নির্ভরতা ছাড়া।",
      ],
    },
    {
      "heading": "Google ML Kit দিয়ে ডিভাইসেই টেক্সট শনাক্তকরণ",
      "body": [
        "Android-এ ডিভাইসেই OCR implement করা হয়েছে Google-এর standalone ML Kit Text Recognition library (`com.google.android.gms:play-services-mlkit-text-recognition:19.0.0`) দিয়ে। recognition model পুরোপুরি লোকাল অ্যাপ্লিকেশন runtime-এর ভেতরে চলে, যেখানে সম্ভব ডিভাইসের Neural Networks API (NNAPI) বা GPU দিয়ে ত্বরান্বিত।",
        "`ReceiptOcrEngine.kt`-এ image bitmap একটি `InputImage`-এ মোড়ানো হয় এবং একটি asynchronous coroutine pipeline-এর মধ্য দিয়ে প্রক্রিয়া করা হয়:",
        {},
      ],
    },
    {
      "heading": "নিয়মভিত্তিক আর্থিক তথ্য নিষ্কাশনের pipeline",
      "body": [
        "কাঁচা OCR ফেরত দেয় bounding box আর অগোছালো text block। কাঁচা লেখাকে নির্ভরযোগ্য খরচের রেকর্ডে পরিণত করতে কাঠামোবদ্ধ, deterministic parsing দরকার:",
        {
          "steps": [
            "ইনপুট রসিদের ছবি ডিভাইসের ML Kit model দিয়ে প্রক্রিয়া করা",
            "text block-গুলোকে লাইনের উচ্চতা অনুযায়ী normalize করা text row-তে সাজানো",
            "Regex filter লেনদেনের তারিখ, reference নম্বর ও payment provider শনাক্ত করে",
            "পরিমাণের candidate-গুলো মুদ্রার token ('RM', 'MYR')-এর দৃশ্যগত নৈকট্য অনুযায়ী স্কোর করা",
            "বিজ্ঞাপনের দাম, করের শতাংশ ও অ্যাকাউন্ট ব্যালান্স বাদ দেওয়া",
            "সর্বোচ্চ confidence-এর candidate দিয়ে Jetpack Compose review স্ক্রিন পূরণ",
          ],
          "caption": "Android-এ deterministic আর্থিক parsing pipeline।",
        },
        "SpenDrop-এর iOS engine থেকে সরাসরি আনা একটি গুরুত্বপূর্ণ নিয়ম হলো **পরিমাণের candidate-এর দ্ব্যর্থতা দূর করা**। রসিদে প্রায়ই একাধিক টাকার অঙ্ক থাকে: subtotal, service tax, rounding adjustment আর ফেরত টাকা। parser প্রতিটি candidate-কে তার উল্লম্ব অবস্থান ও token নৈকট্যের ভিত্তিতে স্কোর করে, যাতে আসল লেনদেনের মোট বেছে নেওয়া হয় আর বিজ্ঞাপনের দাম বা ব্যালান্স বাদ পড়ে।",
      ],
    },
    {
      "heading": "ক্যামেরার orientation ও EXIF rotation metadata সামলানো",
      "body": [
        "মোবাইলে ডকুমেন্ট স্ক্যানিংয়ের একটি কুখ্যাত ফাঁদ হলো ছবির rotation। ব্যবহারকারী যখন ডিভাইসের ক্যামেরা দিয়ে রসিদের ছবি তোলেন বা গ্যালারি থেকে একটি screenshot বেছে নেন, Android hardware sensor প্রায়ই pixel buffer সংরক্ষণ করে sensor-এর নিজস্ব landscape orientation-এ, সঙ্গে একটি EXIF rotation tag (0, 90, 180 বা 270 ডিগ্রি)।",
        "একটি OCR engine যদি sensor orientation বিবেচনা না করে কাঁচা bitmap-এর মাপ সরাসরি ML Kit-কে দেয়, তবে টেক্সট শনাক্তকরণ পুরোপুরি ব্যর্থ হয় বা এলোমেলো অক্ষরের ধারা তৈরি করে, কারণ neural model উল্লম্ব লেখা পাশ থেকে পড়ার চেষ্টা করে। SpenDrop `InputImage` তৈরির আগে ছবির metadata থেকে orientation-এর ডিগ্রি বের করে নেয়:",
        {},
      ],
    },
    {
      "heading": "Room SQLite ও পূর্ণসংখ্যার গণিত দিয়ে local-first সংরক্ষণ",
      "body": [
        "parse করা লেনদেনের মানগুলো Jetpack Compose review স্ক্রিনে দেখা দেওয়ার পর ব্যবহারকারী এন্ট্রি অনুমোদন করলে SpenDrop রেকর্ডটি সঙ্গে সঙ্গে লোকাল storage-এ commit করে। কোনো অবস্থাতেই অ্যাপ্লিকেশন cloud HTTP response-এর অপেক্ষায় ব্যবহারকারীর কাজ আটকে রাখে না।",
        "ভাগের বিল বা বিক্রয় কর হিসাবের সময় IEEE 754 floating-point rounding ত্রুটি এড়াতে সব টাকার পরিমাণ পূর্ণসংখ্যার সেনে রূপান্তর করা হয় (যেমন, RM 45.80 কঠোরভাবে `4580` সেন্ট হিসেবে সংরক্ষিত)। লোকাল লেনদেনটি একটি outbox queue event-এর সঙ্গে একটিমাত্র database transaction-এর মধ্যে Room SQLite-এ insert করা হয়:",
        {},
        "Android-এর `ConnectivityManager` পর্যবেক্ষণকারী একটি background coroutine worker ইন্টারনেট থাকলে outbox queue খালি করে, ফলে মূল ব্যবহারকারী অভিজ্ঞতা নেটওয়ার্কের গতিতে একেবারেই প্রভাবিত হয় না।",
      ],
    },
    {
      "heading": "আর্কিটেকচার ও test harness",
      "body": [
        "Android implementation পরিচ্ছন্ন modular স্তরে সাজানো:",
        {
          "items": [
            "**Presentation (`:app`):** Jetpack Compose BOM দিয়ে তৈরি declarative UI, ViewModel state machine আর camera capture flow।",
            "**Domain (`:core`):** platform-নিরপেক্ষ business logic, পূর্ণসংখ্যার সেনে মুদ্রার হিসাব আর ভাগের নিয়ম।",
            "**Data (`:core-database`):** এনক্রিপ্টেড সংরক্ষণ সহ Room SQLite আর background WorkManager synchronization।",
          ],
        },
        "engine-টির পেছনে আছে আর্থিক হিসাবের vector কভার করা **298টি JVM unit test** এবং Robolectric দিয়ে চালানো **52টি Android unit test**, যা iOS ও Web implementation-এর সঙ্গে সম্পূর্ণ গাণিতিক সমতা নিশ্চিত করে।",
      ],
    },
  ],
};
