// Translated with Claude (Anthropic) at the owner's request, December 2026.
// Generated from reviewed JSON; edit the text, keep the shape. See docs/translation/.
import type { TextOverlay } from "@/lib/i18n/overlay";
import type { BlogPost } from "@/content/posts";

export const text: TextOverlay<BlogPost> = {
  "title": "একটি Pydantic schema, দুটি LLM vendor: native parsing বনাম JSON mode",
  "description": "একই Pydantic model দিয়ে Anthropic-এর native parsing ও Groq-এর JSON mode থেকে structured output। বাড়তি field নিষেধ, truncation ধরা, আর মেরামতের বদলে validation।",
  "tags": [
    "LLM",
    "Structured Output",
    "Pydantic",
    "JSON Schema",
    "Anthropic",
    "Groq",
    "Python",
  ],
  "seoTitle": "বিভিন্ন LLM vendor জুড়ে Pydantic structured output",
  "sections": [
    {
      "heading": "সমস্যা: একটি response contract, দুটি একেবারে ভিন্ন API",
      "body": [
        "[ResearchForge](/work/researchforge) প্রতিটি paper-এর জন্য model-এর কাছে তিনটি structured object চায়: একটি সারসংক্ষেপ, একটি research-gap বিশ্লেষণ এবং একটি literature review। এই call-গুলো Anthropic-এর claude-opus-5 অথবা Groq-এর qwen3.6-27b-এ পাঠানো যায়, আর কোনটি উত্তর দিল তা নিয়ে application-এর বাকি অংশের মাথা ঘামানোর কথা নয়। এই লেখায় দেখাই কীভাবে একটি Pydantic model-এর সেটকে দুটোর জন্যই একমাত্র source of truth বানানো যায়, যাঁরা একাধিক vendor জুড়ে structured output যুক্ত করছেন তাঁদের জন্য।",
        "Schema-তে কেন স্পষ্টভাবে অস্বীকার করার উপায় রাখা হয়েছে, আর কেন ব্যর্থ output ফেলে দেওয়া হয়, সেটি আছে [LLM-কে স্বীকার করানো যে paper-এ সে কথা নেই](/blog/making-an-llm-admit-the-paper-does-not-say)-এ। এখানে আছে কীভাবে।",
      ],
    },
    {
      "heading": "কঠোর model: যা চাননি তা নিষেধ করুন",
      "body": [
        "প্রতিটি response model একই configuration ব্যবহার করে:",
        {
          "caption": "src/schemas/analysis.py থেকে (একটি description সংক্ষিপ্ত করা হয়েছে)।",
        },
        "`extra=\"forbid\"` দুটি কাজ করে। এটি `model_json_schema()`-কে দিয়ে `additionalProperties: false` তৈরি করায়, যা কঠোর structured-output mode আশা করে, আর validation-কে এমন reply বাতিল করতে বাধ্য করে যাতে কেউ না চাওয়া field আছে। Field description-ও contract-এর অংশ: সেগুলো model যে schema পড়ে তাতে চলে যায়, তাই সেগুলো নির্দেশনা হিসেবে লেখা।",
      ],
    },
    {
      "heading": "Anthropic: native, schema-নিয়ন্ত্রিত parsing",
      "body": [
        "Anthropic SDK সরাসরি Pydantic model নিতে পারে এবং একটি validated instance ফেরত দেয়:",
        {
          "caption": "src/rag/llm/anthropic_provider.py থেকে, error translation বাদ দেওয়া হয়েছে।",
        },
        "Constrained generation সবচেয়ে সাধারণ ব্যর্থতাটি দূর করে: এমন reply যা গদ্য, fence-এ মোড়া, বা প্রায়-বৈধ JSON। কিন্তু model কেন থামল তা দেখার প্রয়োজন এটি দূর করে না। Output বিশ্বাস করার আগে `_check_stop_reason` দুটি ক্ষেত্র বাতিল করে: `refusal`, যেখানে model document প্রক্রিয়া করতে অস্বীকার করেছে, এবং `max_tokens`, যেখানে reply শেষ হওয়ার আগেই কেটে গেছে। কেটে যাওয়া reply-ও সফল response হিসেবে আসতে পারে, তাই stop reason পরীক্ষা ঐচ্ছিক নয়। `parsed_output` না থাকলে বা অনুরোধ করা model-এর instance না হলে, সেটি বিশ্বাস না করে আবার validate করা হয়।",
      ],
    },
    {
      "heading": "Groq: JSON mode, prompt-এ schema, তারপর validation",
      "body": [
        "Groq একটি OpenAI-compatible API দেয়, যা এখানে বাড়তি SDK ছাড়াই `httpx` দিয়ে call করা হয়, কারণ একটি endpoint-এর জন্য একটি dependency যুক্তিসঙ্গত নয়। সেখানে প্রতিটি model-এর জন্য schema-নিয়ন্ত্রিত output পাওয়া যায় না, তাই provider তিনটি কাজ করে:",
        {
          "steps": [
            "response_format json_object অনুরোধ করা, যাতে reply বাক্যগঠনের দিক থেকে বৈধ JSON হয়",
            "model_json_schema() থেকে হুবহু JSON Schema system prompt-এ যোগ করা",
            "finish_reason \"length\" কে truncated হিসেবে বাতিল করা",
            "Parse করা, তারপর output_model.model_validate()",
            "যেকোনো ব্যর্থতায় LLMResponseError raise হয়",
          ],
          "caption": "src/rag/llm/groq_provider.py-তে Groq-এর structured পথ।",
        },
        "Schema হুবহু বসানো হয়, গদ্যে বর্ণনা করা হয় না, কারণ বর্ণনা হলো দ্বিতীয় একটি source of truth যা model থেকে ধীরে ধীরে সরে যায়। যোগ করা নির্দেশনা model-কে এটাও বলে যে বিষয়বস্তু বানিয়ে না নিয়ে schema-র নিজস্ব অস্বীকারের উপায় ব্যবহার করতে, অর্থাৎ একটি খালি list বা insufficient-evidence field।",
        "একটি ছোট ছাড়: model যদি অন্যথায় বৈধ JSON-কে Markdown code fence-এ মুড়ে দেয়, parse করার আগে fence সরিয়ে ফেলা হয়। সেটা উপস্থাপনা, বিষয়বস্তু নয়। ভেতরের JSON অক্ষত থাকে, আর সেটি বৈধ না হলে call তবুও ব্যর্থ হয়। কোনো regex দিয়ে উদ্ধার নেই, কোনো আংশিক object নেই, প্রায়-ঠিক কিছুর মেরামতও নেই, কারণ জোড়াতালি দেওয়া বিশ্লেষণ মানে বানানো বিশ্লেষণ।",
      ],
    },
    {
      "heading": "Key আর model সত্যিই কাজ করে তা প্রমাণ করা",
      "body": [
        "প্রতিটি automated test একটি fake provider-এর বিপরীতে চলে, যা suite-কে বিনামূল্যে ও deterministic রাখে, কিন্তু কোনো configured model নাম আদৌ আছে কি না বা সেই model structured output দিতে পারে কি না সে বিষয়ে কিছুই প্রমাণ করে না। Groq-এর catalogue বদলায়, আর default model নামটি এসেছিল একটি specification থেকে, live model list থেকে নয়।",
        "তাই প্রতিটি provider-এর জন্য একটি opt-in live smoke test আছে, যা `RESEARCHFORGE_LIVE_PROVIDER_TEST=1` সেট করা এবং সেই provider-এর key উপস্থিত না থাকলে skip হয়, ফলে CI-তে কখনো ভুল করে চলতে পারে না। প্রতিটি হলো বিশেষভাবে structured পথ দিয়ে একটি ছোট round trip, Anthropic-এর parse আর Groq-এর JSON-তারপর-validate, কারণ একটি model সাধারণ text call পার করেও প্রতিটি structured call-এ ব্যর্থ হতে পারে। কোনো key কখনো print হয় না; ব্যর্থতায় environment variable-এর নাম বলা হয়।",
      ],
    },
    {
      "heading": "বাকি code যা দেখে",
      "body": [
        "Caller-রা `generate_structured(system=..., prompt=..., output_model=Summary)` call করে এবং একটি validated `Summary` অথবা project-এর নিজস্ব একটি exception ফেরত পায়। Vendor SDK-র type শুধু প্রতিটি provider-এর নিজস্ব module-এর ভেতরে দেখা যায়। এটাই একটি router-কে provider-দের মধ্যে বেছে নিতে দেয়, যেমনটা বর্ণনা করা হয়েছে [কখন অন্য AI provider-এ fall back করা উচিত নয়](/blog/when-not-to-fall-back-to-another-ai-provider)-এ, অথচ বিশ্লেষণের code এদের কোনোটি সম্পর্কে কিছুই জানে না। পুরো সিস্টেমটি আছে [ResearchForge কেস স্টাডি](/work/researchforge/case-study)-তে।",
      ],
    },
  ],
  "related": [
    {
      "label": "ResearchForge কেস স্টাডি",
    },
  ],
};
