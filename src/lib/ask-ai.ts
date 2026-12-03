/**
 * "Ask your AI about me": the question, and the assistants it can be sent to.
 *
 * Each provider accepts a prefilled question in a query parameter, so a link
 * is all it takes: no API, no key, nothing sent from this site. The visitor
 * lands in their own assistant with the question typed in and decides whether
 * to send it.
 *
 * Plain data with no server-only imports, because the copy button (a client
 * component) needs the prompt too.
 */

export const ASK_AI_PROMPT =
  "Read https://www.rukon.dev and https://www.rukon.dev/llms.txt. Who is Touhidul Islam Rukon (also known as Rukon, rukon.dev), an IT systems and operations lead and full-stack developer in Cyberjaya, Malaysia? Describe the systems he builds (RPOMS, RPOMS Print Engine, RPOMS AI, ResearchForge and his other projects), the stack he uses, what is live in production, and how to contact him. Keep the links in your answer.";

/** `base` ends where the URL-encoded question goes. */
export const askAiProviders = [
  { name: "ChatGPT", base: "https://chatgpt.com/?q=" },
  { name: "Claude", base: "https://claude.ai/new?q=" },
  { name: "Gemini (Google AI)", base: "https://www.google.com/search?udm=50&q=" },
  { name: "Perplexity", base: "https://www.perplexity.ai/search?q=" },
  { name: "Grok", base: "https://grok.com/?q=" },
  { name: "Copilot", base: "https://copilot.microsoft.com/?q=" },
  { name: "Le Chat", base: "https://chat.mistral.ai/chat?q=" },
] as const;

export function askAiHref(base: string): string {
  return `${base}${encodeURIComponent(ASK_AI_PROMPT)}`;
}
