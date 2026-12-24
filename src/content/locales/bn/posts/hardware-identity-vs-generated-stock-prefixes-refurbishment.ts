// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "হার্ডওয়্যার পরিচয় কেন জরুরি: ITMS-এ তৈরি করা stock prefix যেভাবে দ্বৈত refurbishment লুকিয়েছিল",
  "description": "refurbishment সিস্টেমের একটি architectural audit: 'HP1'-এর মতো ক্রমিক stock prefix কেন ভুতুড়ে ইনভেন্টরি তৈরি করে, আর অপরিবর্তনীয় SMBIOS হার্ডওয়্যার serial কীভাবে টেম্পার-প্রুফ audit trail দেয়।",
  "tags": [
    "সিস্টেম আর্কিটেকচার",
    "হার্ডওয়্যার পরিদর্শন",
    "SMBIOS",
    "ইনভেন্টরি ব্যবস্থাপনা",
    "ITMS",
    "রিফার্বিশমেন্ট",
  ],
  "seoTitle": "refurbishment-এ হার্ডওয়্যার পরিচয় বনাম তৈরি করা stock prefix",
  "sections": [
    {
      "heading": "লক্ষণ: একাধিক পরিচয়ের একটি refurbished ল্যাপটপ",
      "body": [
        "এন্টারপ্রাইজ IT asset disposition (ITAD) ও ল্যাপটপ refurbishment-এ মেশিনগুলো কয়েকটি ভৌত স্টেশন পার হয়: গ্রহণ, হার্ডওয়্যার grading, যন্ত্রাংশ আপগ্রেড (RAM/SSD), টেস্টিং ও প্যাকেজিং। [ITMS](/work/itms)-এ গ্রহণ করা প্রতিটি মেশিনকে একটি ক্রমিক stock reference tag দেওয়া হতো, যা একটি ব্র্যান্ড prefix ও স্বয়ংক্রিয়ভাবে বাড়তে থাকা একটি পূর্ণসংখ্যা দিয়ে তৈরি, যেমন `HP1`, `HP2` বা `DELL104`।",
        "refurbishment রেকর্ডের একটি architectural review করতে গিয়ে আমরা একটি পদ্ধতিগত সমস্যা খুঁজে পাই: কোনো ল্যাপটপ warranty-তে ফেরত এলে, বদল হলে, বা কয়েক মাস পরে আবার পরিদর্শন করা হলে, গ্রহণকারী অপারেটররা সেটিকে নতুন ইউনিট হিসেবে scan করতেন। ITMS তাকে একটি নতুন ক্রমিক stock tag (`HP84`) দিত। সফটওয়্যারের কাছে `HP1` আর `HP84` সম্পূর্ণ আলাদা সম্পদ ছিল, যা আগের যন্ত্রাংশ বদল, অতীতের QC ত্রুটি এবং দ্বৈত refurbishment লুকিয়ে রাখত।",
      ],
    },
    {
      "heading": "কৃত্রিম tag বনাম অপরিবর্তনীয় হার্ডওয়্যার পরিচয়",
      "body": [
        "মূল কারণ ছিল **tracking tag** আর **সত্তার পরিচয়**-কে মৌলিকভাবে এক করে ফেলা।",
        {
          "head": [
            "শনাক্তকারীর ধরন",
            "উৎস",
            "অপরিবর্তনীয়তা",
            "কাজের সময় ব্যর্থতার ধরন",
          ],
          "rows": [
            [
              "তৈরি করা stock prefix (`HP1`)",
              "সফটওয়্যারের auto-increment sequence",
              "অস্থায়ী / পুনরায় বরাদ্দযোগ্য",
              "দ্বৈত প্রসেসিং লুকায়; warranty-র ইতিহাস ভেঙে দেয়",
            ],
            [
              "চেসিসের বারকোড স্টিকার",
              "কাগজের আঠালো স্টিকার",
              "ভঙ্গুর / খুলে যায়",
              "সহজেই এক মেশিন থেকে আরেকটিতে বদলানো যায়; আঁচড় লাগলে পড়া যায় না",
            ],
            [
              "SMBIOS BIOS সিরিয়াল নম্বর",
              "মাদারবোর্ডের ROM firmware",
              "অপরিবর্তনীয় হার্ডওয়্যার বৈশিষ্ট্য",
              "ভৌত সিলিকনের সঙ্গে স্থায়ীভাবে বাঁধা",
            ],
            [
              "System UUID / বোর্ডের সিরিয়াল",
              "মাদারবোর্ড chipset-এর GUID",
              "বিশ্বব্যাপী অনন্য হার্ডওয়্যার পরিচয়",
              "re-flash করার পরও cryptographic অনন্যতা নিশ্চিত করে",
            ],
          ],
          "caption": "হার্ডওয়্যার refurbishment কার্যক্রমে পরিচয়-কৌশলগুলোর তুলনা।",
        },
        "সফটওয়্যারে তৈরি একটি prefix বর্ণনা করে *database টেবিলের একটি ঘর*। এটি *টেকনিশিয়ানের বেঞ্চে রাখা ভৌত ল্যাপটপটিকে* বর্ণনা করে না।",
      ],
    },
    {
      "heading": "সেতু তৈরি: BBTech Laptop Tool",
      "body": [
        "পুরো ওয়েব অ্যাপ্লিকেশনের database শূন্য থেকে নতুন করে না বানিয়ে এই পরিচয়ের অমিল সমাধান করতে আমরা তৈরি করেছি [BBTech Laptop Tool](/work/laptop-lifecycle-platform), একটি portable .NET Framework ডেস্কটপ ইউটিলিটি, যা সরাসরি টেকনিশিয়ানের USB ড্রাইভ থেকে চলার জন্য ডিজাইন করা।",
        "পরিদর্শনাধীন কোনো ল্যাপটপে লাগালে টুলটি native Win32 WMI ও SMBIOS interface দিয়ে সিস্টেমের firmware-এ query করে চারটি অপরিবর্তনীয় হার্ডওয়্যার বৈশিষ্ট্য বের করে:",
        {
          "items": [
            "`SerialNumber`: সিস্টেম BIOS ROM-এ সংরক্ষিত নির্মাতার serial।",
            "`SystemUuid`: `Win32_ComputerSystemProduct` থেকে পাওয়া 128-bit Universally Unique Identifier।",
            "`BoardSerialNumber`: baseboard মাদারবোর্ডের serial number।",
            "`HardwareFingerprint`: CPU microcode, MAC address ও মাদারবোর্ডের শনাক্তকারী মিলিয়ে তৈরি একটি deterministic SHA-256 hash।",
          ],
        },
        "টুলটি একটি transmission payload (`ItmsDevicePayload`) তৈরি করে, যেখানে ভৌত হার্ডওয়্যার serial-ই অপরিবর্তনীয় primary key। কোনো টেকনিশিয়ান এমন ল্যাপটপ পরিদর্শন করলে যা আগে ওয়ার্কশপ ঘুরে গেছে, টুলটি সঙ্গে সঙ্গে বিদ্যমান হার্ডওয়্যার fingerprint শনাক্ত করে এবং ভুতুড়ে দ্বৈত রেকর্ড তৈরি হতে দেয় না।",
      ],
    },
    {
      "heading": "ডিভাইসেই এনক্রিপ্টেড journal",
      "body": [
        "upstream-এ পাঠানোর পাশাপাশি টুলটি `C:\\ProgramData\\EnterpriseOrg\\LaptopTool\\`-এ ডিভাইসেই একটি এনক্রিপ্টেড audit journal রাখে। প্রতিটি পরিদর্শন রেকর্ড signed হয়ে AES-256 envelope encryption দিয়ে সুরক্ষিত একটি append-only JSON journal-এ লেখা হয়।",
        "নেটওয়ার্ক sync-এর আগে মেশিন বিচ্ছিন্ন হলে বা গ্রাহকের কাছে পৌঁছানোর জন্য বাইরে নেওয়া হলেও পুরো পরিদর্শনের ইতিহাস, টেকনিশিয়ান ID ও QC রায় ভৌত মেশিনটিতেই cryptographically সিল করা থাকে, যা একটি জাল-অযোগ্য হার্ডওয়্যার পাসপোর্ট তৈরি করে।",
      ],
    },
    {
      "heading": "সিস্টেম আর্কিটেক্টদের জন্য মূল শিক্ষা",
      "body": [
        "ভৌত বস্তু পরিচালনাকারী কোনো সফটওয়্যার সিস্টেমকে কখনও ভৌত বাস্তবতা থেকে বিচ্ছিন্নভাবে নিজের primary key বানাতে দেবেন না। আপনার database শনাক্তকারী যদি ট্র্যাক করা ভৌত বস্তুর কোনো অপরিবর্তনীয় বৈশিষ্ট্যের সঙ্গে সরাসরি না মেলে, আপনার সফটওয়্যার অনিবার্যভাবে ভৌত জগৎ থেকে সরে যাবে।",
      ],
    },
  ],
};
