---
title: SMTP, Resend & Password Reset
description: Configure Resend HTTP API or standard SMTP for 6-digit email verification password resets, plus CLI password recovery without email.
---

Once email delivery is configured in **GamePanel Lite**, users can click **Forgot password?** on the sign-in screen to reset their password via a **6-digit verification code**. Settings persist in PostgreSQL and take effect immediately without restarting containers.

> [!TIP]
> Running Lite solo and don't want to set up email? Jump straight to [4. Reset Password Without Email](#4-reset-password-without-email) to reset via a single host command.

## 1. Choosing a Mail Provider

| Provider | Best For | Free Tier | Network Requirements |
|---|---|---|---|
| **Resend (HTTP API)** *(Recommended)* | Custom domains | 3,000 emails/month (100/day) | Outbound **HTTPS 443** only—unaffected by cloud blocks on ports 25/465/587 |
| **Standard SMTP** | Gmail / Outlook / Fastmail / QQ / 163 / corporate mail | Provider-dependent | Outbound **465** (SSL/TLS) or **587** (STARTTLS) |

## 2. Option 1: Resend HTTP API (Recommended)

1. Sign in at [resend.com](https://resend.com) and add your sending domain under **Domains → Add Domain** (e.g. `mail.yourdomain.com`). Complete DKIM / SPF DNS verification (Cloudflare users can click **Auto-configure DNS** for one-click setup).
2. Create an API key under **API Keys → Create API Key** with **Sending access** scoped to your verified domain, and copy the `re_...` key.
3. In GamePanel Lite, open **Platform → Settings → Mail** (`/console/admin/settings?tab=mail`), pick **Resend (HTTP API)**, enter your API key and verified sender address (e.g. `noreply@yourdomain.com`), click **Send Test Email**, and **Save**.

![GamePanel Lite Mail settings configured with Resend HTTP API](/docs/screenshots/mail-lite-resend.png)

## 3. Option 2: Standard SMTP

Switch provider to **Standard SMTP** and fill in your mail server host, encryption (`SSL/TLS` on `465` or `STARTTLS` on `587`), username, and **app-specific password / authorization code** (not your main login password). Make sure the **From Email** matches the SMTP account.

![GamePanel Lite Mail settings configured with standard SMTP](/docs/screenshots/mail-lite-smtp.png)

## 4. Reset Password Without Email

When no mail provider is configured, clicking **Forgot password?** shows recovery instructions:

- **Workspace members**: Ask a platform administrator to reset your password under **Platform → Users**.
- **Host administrator**: Run directly on the Linux / NAS host running GamePanel Lite:

```bash
# Generate a random 14-character password for admin
docker exec gamepanel-lite gamepanel-lite reset-password --user admin

# Or set a specific password (8+ characters)
docker exec gamepanel-lite gamepanel-lite reset-password --user admin --password 'YourNewPassword123'
```

![CLI password reset guidance modal shown when mail is not configured](/docs/screenshots/mail-lite-reset-cli.png)

## 5. Security & Environment Variables

API keys and SMTP passwords are encrypted at rest with AES-256-GCM and never displayed in plaintext after saving. You can also pre-seed settings via `docker-compose.yml` environment variables:

```yaml
environment:
  GP_MAIL_PROVIDER: resend
  GP_MAIL_RESEND_API_KEY: "re_xxxxxxxxxxxxxxxxxxxxxxxxx"
  GP_MAIL_FROM_EMAIL: "noreply@yourdomain.com"
  GP_MAIL_FROM_NAME: "GamePanel"
```
