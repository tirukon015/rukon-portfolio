# Translation workflow

For any external AI agent (Google Antigravity or another approved tool) that
translates this site. Claude Code develops the English version and records what
changed; you translate. Its rules are in
[CLAUDE_LANGUAGE_POLICY.md](../../CLAUDE_LANGUAGE_POLICY.md).

The one working document is [TRANSLATION_HANDOVER.md](TRANSLATION_HANDOVER.md).
You should not need to analyse the whole site. Also read `AGENTS.md`: its
content, security and checking rules apply to every agent.

## Steps
1. Read handover §1 (current state) and §5 (technical instructions).
2. Take the rows in §2 that are `PENDING` for your language. Work only on the
   languages and scope the owner gave you.
3. Set the row to `IN PROGRESS` with your name and the date.
4. Read the English source at the row's path. To see exactly what changed, run
   `git log -p --since=<row date> -- <path>`.
5. Translate, then validate with handover §5.6.
6. Set the row to `COMPLETED` and fill in the evidence, or to
   `REVIEW REQUIRED` and say what needs checking.

## Statuses

| Status | Meaning | Who sets it |
| --- | --- | --- |
| `PENDING` | English changed; translation required | Claude Code |
| `IN PROGRESS` | An external agent is working on it | That agent |
| `COMPLETED` | The translation was updated **and** validated | The agent that did it |
| `REVIEW REQUIRED` | A translation exists but needs verification | Any agent, or the owner |
| `NOT REQUIRED` | Nothing to translate | Claude Code or the owner |

- `COMPLETED` needs evidence: the translated file paths, the commit or pull
  request, and the checks that passed.
- One row can cover several languages. When they progress differently, split it
  into one row per language (`T-0007-bn`, `T-0007-ms`).
- Change only the status, agent and evidence of rows you work on. Do not edit
  another agent's rows, and do not delete any.
- If the English looks wrong, do not change it. Tell the owner.
- If English changes after a translation was completed, a new row appears. The
  old one stays as history.

## Row format

| Field | Content |
| --- | --- |
| ID | `T-0001`, counting up, never reused |
| Date | Date of the English change |
| Page | Affected route |
| Content ID | From handover §3, for example `post:<slug>` |
| Type | `New` or `Changed` |
| English change | One short sentence; never the full text |
| Source | File path, plus the export or field |
| Languages | Language codes, or `none yet` |
| Priority | `High` (navigation, homepage, contact, anything now wrong or misleading), `Medium` (projects, CV, SEO text), `Low` (blog posts, minor wording) |
| Status | One of the five above |
| Agent / evidence | Who, when, files, commit, checks |
