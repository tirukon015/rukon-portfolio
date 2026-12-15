// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "Seek করা যায় এমন on-demand ভিডিও transcoding: স্থির segment grid ও পুনরায় চালু করা যায় এমন FFmpeg",
  "description": "Neks Cloud-এর video player কীভাবে browser-কে আগে ফাইল রূপান্তর না করেই decode করতে না পারা ফিল্মের যেকোনো জায়গায় seek করতে দেয়: আগে লেখা playlist, স্থির grid-এ ছয় সেকেন্ডের segment।",
  "tags": [
    "FFmpeg",
    "HLS",
    "ভিডিও",
    "Node.js",
    "TypeScript",
    "সেলফ-হোস্টিং",
  ],
  "seoTitle": "FFmpeg দিয়ে seek করা যায় এমন on-demand HLS transcoding",
  "sections": [
    {
      "heading": "সমস্যা: browser চালাতে পারে না এমন ফাইল, আর অপেক্ষা করবেন না এমন দর্শক",
      "body": [
        "[Neks Cloud](/work/neks-cloud) আমি যা আপলোড করি তা-ই রাখে, আর তার অনেকটাই এমন format-এর ভিডিও, যা browser decode করবে না: MKV container-এ HEVC, 10-bit H.264, পুরোনো MPEG-2 রেকর্ডিং। server-কে browser-এর জন্য এগুলো H.264-এ রূপান্তর করতে হয়।",
        "এটি করার স্পষ্ট দুটি উপায়ই একই পরীক্ষায় ব্যর্থ হয়। প্লেব্যাকের আগে পুরো ফাইল রূপান্তর করা মানে প্রথম সেকেন্ড দেখতে কয়েক মিনিট অপেক্ষা। encoder-এর আউটপুট তৈরি হতে হতেই stream করলে দ্রুত শুরু হয়, কিন্তু playlist বাড়ে কেবল encoder যত দ্রুত চলে তত দ্রুত, তাই encoder সেখানে না পৌঁছানো পর্যন্ত দর্শক দুই ঘণ্টার একটি ফিল্মের মাঝখানে যেতে পারেন না।",
        "আমি চেয়েছিলাম আগে থেকেই বিদ্যমান একটি ফাইলের মতো আচরণ: খুলুন, timeline যেকোনো জায়গায় টেনে নিন, আর কয়েক সেকেন্ডের মধ্যে সেখান থেকে চলতে শুরু করুক।",
      ],
    },
    {
      "heading": "আগে ঠিক করুন আদৌ transcode করবেন কি না",
      "body": [
        "Transcoding ব্যয়বহুল পথ, তাই এটি শেষ উপায়। একটি pure function নেয় FFprobe ফাইলে কী পেয়েছে আর browser কী চালাতে পারে বলে জানায়, এবং তিনটি উত্তরের একটি বেছে নেয়:",
        {
          "head": [
            "সিদ্ধান্ত",
            "কখন",
            "খরচ",
          ],
          "rows": [
            [
              "Direct play",
              "Container, video ও audio সবই যেমন আছে তেমনই চালানো যায়",
              "নেই: মূল ফাইলটি HTTP Range দিয়ে serve করা হয়",
            ],
            [
              "Remux",
              "Video codec চালানো যায়, কিন্তু container বা audio নয়",
              "কম: video fragmented-MP4 HLS-এ কপি করা হয়, মানের কোনো ক্ষতি নেই",
            ],
            [
              "Transcode",
              "Codec চালানো যায় না, অথবা কম মান, burned-in subtitle বা deinterlacing চাওয়া হয়েছে",
              "বেশি: video H.264-এ আবার encode করা হয়",
            ],
          ],
        },
        "browser `canPlayType` ও `MediaSource.isTypeSupported` দিয়ে নিজের সক্ষমতা মাপে এবং একটি সংক্ষিপ্ত তালিকা হিসেবে পাঠায়; server শুধু চেনা id গ্রহণ করে। সিদ্ধান্তটি কোনো I/O ছাড়া একটি pure function হওয়ায় সাধারণ unit test দিয়েই এটি কভার করা যায়, লেখার সময় যার সংখ্যা ষোলো।",
      ],
    },
    {
      "heading": "কিছু encode করার আগেই পুরো playlist প্রকাশ করা",
      "body": [
        "মূল কৌশল হলো playlist FFmpeg থেকে আসে না। server FFprobe থেকে দৈর্ঘ্য জানে, তাই সে নিজেই সঙ্গে সঙ্গে একটি সম্পূর্ণ VOD playlist লেখে: প্রতিটি segment ঠিক ছয় সেকেন্ড, শূন্য থেকে নম্বর দেওয়া, আর শেষটিতে বাকি অংশ। player-এর কাছে এটি একটি সমাপ্ত ভিডিওর মতো দেখায়। প্রথম মুহূর্ত থেকেই timeline পূর্ণ দৈর্ঘ্যের, আর প্রতিটি অবস্থান একটি বৈধ request।",
        "এর কোনো segment তখনও তৈরি হয়নি। কেউ চাইলে তখনই প্রতিটি তৈরি হয়।",
      ],
    },
    {
      "heading": "player যখন segment n চায়, তখন কী হয়?",
      "body": [
        "প্রতিটি segment request একটি method-এর মধ্য দিয়ে যায়, আর এর তিনটি ফল হতে পারে:",
        {
          "caption": "transcode session-এর মূল অংশ, সামান্য ছাঁটা।",
        },
        "স্বাভাবিক প্লেব্যাকের সময় player ক্রম অনুযায়ী segment চায় এবং encoder সবসময় একটু এগিয়ে থাকে, তাই request-এর উত্তর disk থেকে দেওয়া হয়। seek-এর পর অনুরোধ করা segment চলমান encoder শিগগির যেখানে পৌঁছাবে তার অনেক বাইরে থাকে, তাই encoder বন্ধ করে ওই segment থেকে আবার চালু করা হয়। আগে encode হওয়া segment বৈধ থাকে এবং দর্শক পেছনে seek করলে আবার ব্যবহার হয়।",
      ],
    },
    {
      "heading": "প্রতিটি রানকে একই grid-এ নামানো",
      "body": [
        "ফাইলের মাঝখানে encoder আবার চালু করা নিরাপদ কেবল তখনই, যখন সে যে segment লেখে তা byte-for-byte playlist-এ প্রতিশ্রুত segment: একই শুরুর সময়, একই দৈর্ঘ্য, একই timestamp। নইলে প্রতিটি seek-এ ছবি আটকে যায় বা audio সরে যায়। তিনটি FFmpeg argument এই কাজটি করে:",
        {
          "caption": "যে argument-গুলো আবার চালু হওয়া encode-কে playlist-এর grid-এ স্থির রাখে।",
        },
        "জোর করে দেওয়া keyframe-ই একটি segment-কে ঠিক ছয় সেকেন্ড করে: HLS শুধু keyframe-এ কাটতে পারে, আর এগুলো ছাড়া encoder নিজের মতো বেছে নিত। timestamp offset-এর অর্থ segment 400-এর timestamp 2,400 সেকেন্ড থেকে শুরু হয়, তা শূন্য থেকে শুরু হওয়া encoder তৈরি করুক বা 400 থেকে শুরু হওয়া। এই পথে audio সবসময় AAC-তে আবার encode হয়, তাই restart-এ কখনো কপি করা audio frame জোড়া লাগাতে হয় না।",
        "request পথের শুরুর চেকের জন্য `temp_file` flag গুরুত্বপূর্ণ। একটি segment তার আসল নামে দেখা দেয় কেবল সম্পূর্ণ হওয়ার পর, তাই \"ফাইলটি আছে\" মানে \"ফাইলটি শেষ\"। restart-এর আগে session পুরোনো প্রসেস বন্ধ হওয়ার জন্য অপেক্ষা করে, যাতে সেটি কিছু overwrite করতে না পারে, তারপর অবশিষ্ট `.tmp` ফাইল মুছে দেয়।",
      ],
    },
    {
      "heading": "কেউ দেখছে না এমন ফিল্ম encode না করা",
      "body": [
        "একা ছেড়ে দিলে একটি encoder hardware যত দ্রুত দেয় তত দ্রুত পুরো ফাইল রূপান্তর করবে, যা দর্শক দশ মিনিট পর থেমে গেলে অপচয়। দুটি নিয়ম একে পরিমিত রাখে:",
        {
          "items": [
            "দর্শক সর্বশেষ যে segment চেয়েছেন, encoder তার থেকে 40-এর বেশি segment (চার মিনিট) এগিয়ে গেলে প্রসেসটি SIGSTOP দিয়ে থামানো হয়। এগিয়ে থাকার ব্যবধান 20 segment-এর নিচে নামলে SIGCONT দিয়ে আবার চালু করা হয়। থামানো প্রসেসের কোনো CPU খরচ নেই এবং তা সঙ্গে সঙ্গে আবার চলে, যা kill করে restart করলে হতো না।",
            "90 সেকেন্ড কেউ কোনো segment না চাইলে session encoder পুরোপুরি বন্ধ করে দেয়।",
          ],
        },
        "Transcode চলে একটি ছোট job queue-এর মাধ্যমে, ডিফল্টভাবে একসাথে সর্বোচ্চ দুটি, আর তৈরি segment থাকে byte budget-ওয়ালা একটি cache-এ, যা সবচেয়ে কম সম্প্রতি ব্যবহৃত media আগে সরায়। মূল ফাইলগুলো শুধু পড়া হয়।",
      ],
    },
    {
      "heading": "GPU ব্যবহার করুন কেবল কাজ করে প্রমাণ হওয়ার পর",
      "body": [
        "server-এ একটি Intel GPU আছে, আর একটি 4K source-এর জন্য hardware encoding আরামদায়ক আর কোনোমতে চলার মধ্যে পার্থক্য গড়ে দেয়। কিন্তু FFmpeg-এর encoder তালিকায় `h264_vaapi` থাকা থেকে বোঝা যায় না এই মেশিনের device, driver ও container permission আসলে এটি চালাতে পারে কি না।",
        "তাই start-up-এর সময় server প্রতিটি প্রার্থীর (আগে VAAPI, তারপর Quick Sync) মাধ্যমে একটি তৈরি করা test pattern-এর এক সেকেন্ডের test encode চালায় এবং কোনগুলো সফল হয় তা লিখে রাখে। শুধু যাচাই করা encoder-ই ব্যবহার হয়। VAAPI অগ্রাধিকার পায়, কারণ decode, scaling ও encode সবই GPU-তে থাকতে পারে। পরে একটি আসল ফাইলে hardware encode ব্যর্থ হলে, সেই session তার বাকি জীবনকাল software-এ ফিরে যায় এবং কারণ log করে।",
      ],
    },
    {
      "heading": "যে সীমাবদ্ধতাগুলো আমি জানি",
      "body": [
        {
          "items": [
            "player-টির সংস্করণ 0.1.0 এবং এর একমাত্র ব্যবহারকারী Neks Cloud। এটি তিনটি library হিসেবে package করা এবং build করা tarball হিসেবে ব্যবহৃত হয়; কোনো registry-তে প্রকাশ করা হয়নি।",
            "SIGSTOP ও SIGCONT হলো POSIX signal। server অংশ একটি container-এ Linux-এ চলে, আর অন্য কোথাও আমি চেষ্টা করিনি।",
            "pipeline test ছোট synthetic clip-এর বিপরীতে আসল FFmpeg চালায়। প্রজেক্টের নোটে একটি 3.7 GB HEVC ফিল্মকে reference হিসেবে ব্যবহার করা হয়েছে, কিন্তু উদ্ধৃত করার মতো seek latency-র কোনো রেকর্ড করা সময় নেই।",
            "interface-এ pipeline-এর তুলনায় অনেক কম test আছে: React player-এর জন্য ছয়টি, যেখানে decision engine, queue, subtitle ও pipeline-এর জন্য উনপঞ্চাশটি।",
            "বিভিন্ন browser ও ফোনে আচরণ player-এর নোটে বর্ণনা করা আছে, কোনো automated রানে যাচাই করা হয়নি।",
          ],
        },
      ],
    },
    {
      "heading": "এ থেকে আমি যা শিখেছি",
      "body": [
        "ভিডিওর বাইরেও যে শিক্ষা প্রযোজ্য, তা হলো প্রতিশ্রুতি আর কাজকে আলাদা করা। playlist হলো প্রতিটি অংশ কোথায় থাকবে তার একটি প্রতিশ্রুতি; সেই প্রতিশ্রুতি স্থির ও নির্ধারিত হয়ে গেলে কাজ যেকোনো ক্রমে হতে পারে, পরিত্যক্ত হতে পারে, আবার শুরু হতে পারে, আর client-কে কখনো জানতে হয় না। প্রজেক্টের upload অংশের পেছনেও একই ধারণা, যেখানে server একটি offset-এর মালিক আর client শুধু জিজ্ঞেস করে সে কোথায় আছে: [offset চেক সহ resumable upload](/blog/resumable-chunked-uploads-offset-check-compare-and-set)।",
      ],
    },
  ],
  "related": [
    {
      "label": "Neks Cloud",
    },
  ],
};
