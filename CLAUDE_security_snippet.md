# Starter Security Snippet for CLAUDE.md / .cursorrules

Paste this block into the top of your `CLAUDE.md` or `.cursorrules` file to prevent common AI-generated security bugs:

```markdown
## Mandatory Security Rules
- Never hardcode API keys, tokens, passwords, or private keys; load from env vars only.
- Validate all external HTTP/webhook inputs with strict schemas (Zod / Pydantic).
- Use parameterized SQL/ORM queries exclusively; never use `eval` or `shell=True`.
- Validate dynamic user URLs against SSRF (public HTTPS domains only, no internal/metadata IPs).
- Authenticate every webhook with HMAC or constant-time header secret comparison.
- Wrap untrusted scraped/user text in `<untrusted_data>` tags with explicit `max_tokens`.
- Neutralize spreadsheet/CSV formula prefixes (`=`, `+`, `-`, `@`) on exports.
```

Want the full production kit with stack-specific Cursor `.mdc` rules (Next.js/TS, Python/FastAPI, n8n), `AGENTS.md`, `copilot-instructions.md`, a zero-dependency Python pre-commit secret scanner, and the 2027 MCP Security Checklist?
Visit https://hamzanasri2027.gumroad.com/ (use code **LAUNCH20** for 20% off!).
