# 2027 AI Automation & n8n Security Checklist (15-Point Production Audit)

Run through these 15 checks before putting any n8n workflow, Google Apps Script plugin, or AI agent into production.

## A. Credentials & Secrets (Checks 1–3)
- [ ] **1. Zero Plaintext API Keys in Spreadsheets:** Never store OpenAI/Anthropic keys in Google Sheet cells (`B1`, etc.). Use Google Apps Script `PropertiesService.getUserProperties()` or n8n's encrypted Credentials store.
- [ ] **2. Least-Privilege OAuth Scopes:** Add `/** @OnlyCurrentDoc */` to line 1 of Google Apps Script plugins so Google restricts access to the active sheet only.
- [ ] **3. Hard Spend Caps & Rotation:** Set monthly hard billing limits on every LLM API key and rotate temporary agency setup keys before client handover.

## B. Webhook & Network Security (Checks 4–7)
- [ ] **4. Authenticate Every Webhook:** Never expose a public POST webhook that calls an LLM or database without `headerAuth` (`X-Webhook-Secret`) or HMAC signature verification.
- [ ] **5. Block SSRF Before Dynamic Fetches:** Validate user-supplied URLs before every `httpRequest` / `UrlFetchApp.fetch` call (enforce `https://`, default ports only, reject raw IPs, `localhost`, `.internal`, `.local`, and cloud metadata `169.254.169.254`). Use the included `ssrf_url_guard_snippet.js`.
- [ ] **6. Cap Timeouts & Redirects:** Enforce `timeout <= 10000ms`, `maxRedirects <= 2`, and `allowUnauthorizedCerts: false` on every HTTP fetch node.
- [ ] **7. Self-Hosted n8n Isolation:** Set `N8N_BLOCK_ENV_ACCESS_IN_NODE=true` and block container egress to RFC1918/link-local CIDRs at the firewall.

## C. LLM & Prompt-Injection Defense (Checks 8–11)
- [ ] **8. Strict Role Separation:** Never concatenate untrusted scraped HTML or customer text into a single prompt. Always use separate `system` and `user` roles.
- [ ] **9. Delimiter Isolation:** Wrap untrusted inputs in XML tags (`<untrusted_data>...</untrusted_data>`) and instruct the system prompt to treat tagged content strictly as passive data.
- [ ] **10. Explicit Token & Batch Caps:** Set `maxTokens` on every LLM node and enforce batch/time limits on loops to prevent wallet-drain spikes.
- [ ] **11. Confidence Gate & Human Escalation:** Auto-escalate low-confidence answers and high-risk intents (`refund`, `chargeback`, `legal`, `delete account`) to a human instead of letting the LLM hallucinate.

## D. Output Integrity & Reliability (Checks 12–15)
- [ ] **12. Neutralize CSV / Sheet Formula Injection:** Strip or escape leading `=`, `+`, `-`, `@`, `|` characters before writing LLM or scraped output to Google Sheets or CSV exports. Use the included `csv_formula_guard_snippet.js`.
- [ ] **13. Dead-Letter LLM Failover:** Enable `onError: continueErrorOutput` on LLM nodes to catch `429`/`503` outages without dropping leads or customer tickets.
- [ ] **14. Sanitize Error Responses:** Return generic `400`/`500` webhook JSON messages — never expose stack traces, internal URLs, or API headers to callers.
- [ ] **15. Secret Scan Before Commit:** Run an automated pre-commit secret scanner before pushing AI-generated code or workflow configs to GitHub.

---

### Want the Complete Security-Hardened Production Kits?
- **Claude Code, Cursor & AI Agent Security Rules Kit** (`CLAUDE.md`, `.cursorrules`, modular `.mdc` stack rules, `AGENTS.md`, Python pre-commit secret scanner & MCP Checklist): https://hamzanasri2027.gumroad.com/
- **2027 All-Access Founder Mega-Bundle** (6 ready-to-import security-hardened plugins, n8n workflows, 2027 Finance Tracker, Swipe File & SOPs — Save 45%): https://hamzanasri2027.gumroad.com/l/ddjiqc
- Use code **`LAUNCH20`** at checkout for **20% off** (limited to first 25 buyers)!
