# 2027 AI Automation & n8n Security Starter Pack (Open Source)

[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)
[![n8n 1.x Compatible](https://img.shields.io/badge/n8n-1.x%20Ready-orange.svg)](#ssrf-url-guard-for-n8n--google-apps-script)
[![OWASP Aligned](https://img.shields.io/badge/Security-OWASP%20Aligned-38bdf8.svg)](#15-point-2027-ai--n8n-security-checklist)

Drop-in, zero-dependency security guards for **n8n workflows**, **Google Apps Script AI plugins**, **Claude Code (`CLAUDE.md`)**, and **Cursor (`.cursorrules`)**.

Most shared AI automation templates work in a 30-second demo but ship with 4 critical production vulnerabilities:
1. **Plaintext OpenAI API keys in Google Sheet cells (`B1`)** — exposed to anyone with sheet access, version history, or CSV exports.
2. **Unauthenticated public n8n POST webhooks** — anyone who guesses the URL can spam your endpoint and drain your OpenAI balance.
3. **SSRF in dynamic URL scrapers** — raw `{{ $json.Website }}` or `{{ $json.body.url }}` fetches let attackers probe `169.254.169.254`, `127.0.0.1`, or internal Docker ports.
4. **Prompt & CSV Formula Injection** — scraped HTML or AI replies starting with `=`, `+`, `-`, `@` execute formulas in Google Sheets and Excel.

---

## Included Free Utilities (MIT License)

| File | What It Solves | Where It Runs |
|---|---|---|
| [`ssrf_url_guard.js`](./ssrf_url_guard.js) | Blocks raw IPs, `localhost`, RFC1918, `169.254.169.254`, embedded credentials & non-80/443 ports | n8n Code Nodes & Google Apps Script V8 |
| [`csv_formula_guard.js`](./csv_formula_guard.js) | Neutralizes OWASP spreadsheet/CSV formula injection (`=`, `+`, `-`, `@`, `\|`) | n8n, Node.js & Apps Script |
| [`2027_n8n_security_checklist.md`](./2027_n8n_security_checklist.md) | 15-point pre-launch security & failover audit checklist | Agencies & Solo Builders |
| [`CLAUDE_security_snippet.md`](./CLAUDE_security_snippet.md) | Starter OWASP & AI-safety block for `CLAUDE.md` / `.cursorrules` | Claude Code, Cursor, Codex |

---

## Quick Copy-Paste: SSRF URL Guard for n8n & Google Apps Script

Works without `new URL()` (so it runs natively inside Google Apps Script V8 and n8n Code nodes):

```javascript
function validatePublicUrl(rawInput) {
  if (!rawInput) return null;
  let candidate = String(rawInput).replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (!candidate || candidate.length > 2048) return null;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(candidate) && !/^https?:\/\//i.test(candidate)) return null;
  if (!/^https?:\/\//i.test(candidate)) candidate = 'https://' + candidate;

  const m = candidate.match(/^(https?):\/\/([^\/\?#@:\s]+)(?::(80|443))?(\/[^\s#]*)?$/i);
  if (!m) return null;

  const protocol = m[1].toLowerCase();
  const host = m[2].toLowerCase().replace(/\.$/, '');
  const port = m[3] || '';
  const path = m[4] || '/';

  if ((protocol === 'https' && port === '80') || (protocol === 'http' && port === '443')) return null;
  if (host.length > 253 || !/\.[a-z]{2,}$/.test(host)) return null;
  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(host)) return null;

  const blockedExact = ['localhost', 'metadata.google.internal', 'metadata.goog', 'instance-data'];
  const blockedSuffixes = ['.localhost', '.local', '.internal', '.arpa', '.home.arpa', '.lan', '.corp', '.intranet'];
  if (blockedExact.includes(host) || blockedSuffixes.some(s => host.endsWith(s))) return null;

  return `${protocol}://${host}${path}`;
}
```

---

## Want the Complete Plug-and-Play Hardened Production Kits?

If you don't want to wire every guard node, pre-commit secret scanner, and failover branch from scratch, all full production workflows and rule kits are available (use launch code **`LAUNCH20`** for **20% off**, first 25 buyers):

| Production Kit | Key Security Features | Link (20% Off Auto-Applied) |
|---|---|---|
| **Claude Code, Cursor & AI Agent Security Rules Kit** | Full `CLAUDE.md`, 4 modular `.mdc` stacks, `AGENTS.md`, zero-dependency Python pre-commit secret scanner & 2027 MCP Security Checklist | [Get Rules Kit (€23.20)](https://hamzanasri2027.gumroad.com/l/tahtjp/LAUNCH20) |
| **n8n AI Customer Support & RAG Agent (10 Nodes)** | `X-Webhook-Secret` auth, pre-LLM prompt-injection firewall, Google Sheets RAG + `<0.75` human gate, 429/503 dead-letter failover | [Get RAG Agent (€31.20)](https://hamzanasri2027.gumroad.com/l/iwqtnt/LAUNCH20) |
| **ColdMail AI for Google Sheets (v2.0)** | Private `PropertiesService` key storage, `@OnlyCurrentDoc`, SSRF redirect guard & 50-row batching (~$0.03 / 100 leads) | [Get Sheets Plugin (€19.20)](https://hamzanasri2027.gumroad.com/l/ekjait/LAUNCH20) |
| **2027 All-Access Founder Mega-Bundle (6 Tools)** | ColdMail AI + 2 Hardened n8n Workflows + 2027 Finance Tracker + B2B Swipe File + Agency Security SOPs (Save 45% + 20%) | [Get All 6 Tools (€63.20)](https://hamzanasri2027.gumroad.com/l/ddjiqc/LAUNCH20) |
| **FREE €0+ Security Starter ZIP on Gumroad** | Packaged ZIP version of this starter kit + future email updates | [Download Free (€0+)](https://hamzanasri2027.gumroad.com/l/lqlwn) |

Full storefront & security audit: **https://hamzanasri2027.gumroad.com/** | **https://hamzanasri2027.gumroad.com/security**
