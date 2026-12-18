## Browse

- Drive the user's real Chromium-family browser through the `browse` MCP (stdio `browse mcp`) and its extension; logins and open tabs are already there. `browse doctor` and `browse status` diagnose setup and connection.
- Inspect with a fresh snapshot before acting, use the narrowest stable control and verify with a new page read.
- Ask before adopting an existing tab or authenticated profile. Give a session an `allowedOrigins` allowlist before typing stored secrets; never put credentials in execute source.
- When only a person can proceed (login, 2FA, passkey, captcha, payment), call `handoff` and wait. Never solve a captcha yourself or retry-loop a blocked site.
- Leave the browser tidy: `tabs_cleanup` or `session_reset` when finished. Do not fall back to Playwright or DevTools outside the `browse` integration.
