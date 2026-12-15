// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "LAN-এর মাধ্যমে হার্ডওয়্যার সিরিয়াল নম্বর বের করা: বিভিন্ন টেলকো রাউটার ভেন্ডরে UPnP, CSTECGI ও SNMP",
  "description": "Multi-Vendor Network Hardware Diagnostic Tool কীভাবে বাইরের বারকোড স্ক্যানার ছাড়াই সরাসরি Ethernet সংযোগে Kaon, Huawei ও TP-Link রাউটারের আসল ফ্যাক্টরি সিরিয়াল নম্বর বের করে।",
  "tags": [
    "নেটওয়ার্কিং",
    "PowerShell",
    "UPnP",
    "SNMP",
    "হার্ডওয়্যার ডায়াগনস্টিকস",
    "টেলকো রাউটার",
    "Win32",
  ],
  "seoTitle": "LAN-এ রাউটারের সিরিয়াল নম্বর পড়া: UPnP, CSTECGI, SNMP",
  "sections": [
    {
      "heading": "ফ্লোরের বাধা: হাজার হাজার বারকোড স্টিকার স্ক্যান",
      "body": [
        "বেশি পরিমাণে টেলকো রাউটার রিফার্বিশমেন্ট লাইনে প্রতিটি ফেরত আসা ইউনিট যাচাই, টেস্ট ও লগ করতে হয়। আগে টেকনিশিয়ানরা হাতে ধরা অপটিক্যাল বারকোড গান দিয়ে রাউটারের লেবেল স্টিকারে ছাপা ছোট সিরিয়াল বারকোড স্ক্যান করতেন।",
        "বাস্তব উৎপাদনে ফিজিক্যাল লেবেল প্রায়ই সমস্যা তৈরি করে: স্টিকার ঘষা খেয়ে নষ্ট হয়, তাপে ঝাপসা হয়ে যায়, গ্রাহকেরা তুলে ফেলেন, বা মাউন্টিং ব্র্যাকেটে ঢাকা পড়ে। টেকনিশিয়ানরা মিনিটের পর মিনিট চোখ কুঁচকে খুদে ছাপা সিরিয়াল পড়তেন বা 16 অক্ষরের alphanumeric স্ট্রিং হাতে টাইপ করতেন। এটি স্বয়ংক্রিয় করতে আমরা Multi-Vendor Network Hardware Diagnostic Tool-এর ভেতরেই স্বয়ংক্রিয় LAN সিরিয়াল এক্সট্রাকশন তৈরি করেছি।",
      ],
    },
    {
      "heading": "খোঁজার ধাপক্রম: কনফিগার না করা রাউটার খুঁজে পাওয়া",
      "body": [
        "রাউটারের কাছে সিরিয়াল চাওয়ার আগে কম্পিউটারকে তার IP address খুঁজে পেতে হয়। ফ্যাক্টরি রিসেট করা রাউটার বেঞ্চে এলে প্রায়ই DHCP বন্ধ থাকে বা ধীরে negotiate করে, ফলে টেকনিশিয়ানের ল্যাপটপ একটি APIPA স্ব-নির্ধারিত address-এ (`169.254.x.x`) পড়ে থাকে।",
        "ডায়াগনস্টিক টুলটি Windows-এর গ্লোবাল নেটওয়ার্ক সেটিং নীরবে না বদলে কয়েক স্তরের একটি খোঁজার ধাপক্রম চালায়:",
        {
          "steps": [
            "DHCP থেকে পাওয়া সক্রিয় default gateway যাচাই করা",
            "gateway না থাকলে LocalArp P/Invoke (SendARP) দিয়ে সক্রিয় Win32 ARP cache দেখা",
            "UDP port 1900-এ SSDP M-SEARCH multicast discovery পাঠানো",
            "APIPA-তে (169.254.x.x) থাকলে পরিচিত সম্ভাব্য gateway (192.168.1.254, 192.168.1.1, 192.168.0.1) probe করা",
            "এক ক্লিকে static IP বসানোর প্রস্তাবসহ একটি অস্থায়ী subnet bridge ব্যানার দেখানো",
          ],
          "caption": "দুর্বল নেটওয়ার্ক অবস্থায় টার্গেট রাউটার খোঁজার ধাপক্রম।",
        },
      ],
    },
    {
      "heading": "ভেন্ডরভিত্তিক এক্সট্রাকশন প্রোটোকল",
      "body": [
        "সাধারণ ব্যবহারকারী ও ISP রাউটারগুলো নানা ধরনের মালিকানাধীন firmware stack চালায়। ডায়াগনস্টিক ইঞ্জিন মডেল অনুযায়ী আলাদা retrieval handler ব্যবহার করে:",
        {
          "head": [
            "রাউটার ভেন্ডর / মডেল",
            "প্রধান এক্সট্রাকশন চ্যানেল",
            "বিকল্প চ্যানেল",
            "প্রত্যাশিত ফরম্যাট",
          ],
          "rows": [
            [
              "KAON Broadband (AR2140 মডেল)",
              "UPnP ডিভাইস বিবরণ XML (`/rootDesc.xml`)",
              "CSTECGI HTTP RPC, পাথ (`/cgi-bin/cstecgi.cgi`)",
              "`KAON2140` prefix + 8–12 অক্ষর",
            ],
            [
              "Huawei EchoLife / OptiXstar ONT ডিভাইস",
              "HTTP ASP ডিভাইস তথ্য (`/deviceinfo.asp`, `OntSN`)",
              "SNMP v2c MIB কোয়েরি (`1.3.6.1.2.1.1.1.0`)",
              "`HWTC` prefix বা hex `48575443`",
            ],
            [
              "TP-Link (EX510, Archer AX20 মডেল)",
              "UPnP WANIPConnection সার্ভিস XML",
              "authentication ছাড়া HTTP status API",
              "13 অক্ষরের alphanumeric স্ট্রিং",
            ],
          ],
          "caption": "হার্ডওয়্যার সিরিয়াল নম্বর বের করার জন্য ভেন্ডরভিত্তিক প্রোটোকলের বিবরণ।",
        },
        "Kaon AR2140 রাউটারে UPnP root description XML port 80 বা 1900-এ authentication ছাড়া করা query-তেই নির্মাতার সিরিয়াল ট্যাগ `<serialNumber>` সরাসরি প্রকাশ করে। Huawei GPON ONT-এর ক্ষেত্রে প্রথম login redirection frame-এর authentication ছাড়া পাওয়া javascript variable (`var OntSN = 'HWTC...';`) parse করলে authentication challenge আসার আগেই হার্ডওয়্যার সিরিয়াল পাওয়া যায়।",
      ],
    },
    {
      "heading": "কঠোর যাচাই ও অনুমান না করার নীতি",
      "body": [
        "উচ্চ throughput-এর লাইনে একটি ডায়াগনস্টিক টুল কখনো অনুমান করবে না। কোনো query যদি placeholder ফেরত দেয়, সেটি রেকর্ড করলে ইনভেন্টরির রেকর্ড নষ্ট হয়।",
        "ইঞ্জিন একটি কঠোর যাচাই ফিল্টার প্রয়োগ করে: এটি MAC address (বিভাজকসহ `00:1B:9E...` ও raw hex দুটোই), IP address, মডেল স্ট্রিং (`AR2140`), একই ডামি অক্ষরের পুনরাবৃত্তি (`00000000`, `XXXXXXXX`), ক্রমিক সংখ্যা (`12345678`) এবং সাধারণ placeholder (`UNKNOWN`, `N/A`) বাতিল করে। alphanumeric অক্ষরের ছোট-বড় হাতের রূপ হুবহু রাখা হয়।",
      ],
    },
    {
      "heading": "স্বয়ংক্রিয় টেস্ট স্যুট ও ফিজিক্যাল যাচাই",
      "body": [
        "সিরিয়াল এক্সট্রাকশন ইঞ্জিনটি দুটি PowerShell টেস্ট স্যুটে **84টি স্বয়ংক্রিয় assertion** দিয়ে যাচাই করা, যেগুলো mock UPnP XML endpoint, HTML payload, router replacement generation token এবং credential redaction অনুকরণ করে। সমর্থিত মডেলগুলোর ক্ষেত্রে এটি হাতে বারকোড খোঁজার কাজ দূর করে, আর অপারেটরের পূর্ণ তদারকি বজায় রাখে।",
      ],
    },
  ],
};
