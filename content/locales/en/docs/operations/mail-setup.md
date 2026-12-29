---
title: Email (SMTP)
description: Configure Resend HTTP API or standard SMTP for email-verified password resets in GamePanel Lite, or reset passwords from the CLI.
---

When email delivery is configured in **GamePanel Lite**, users can click **Forgot password?** on the sign-in page to reset their password with a **6-digit verification code**. Settings are persisted in PostgreSQL and take effect immediately without restarting containers.

> [!TIP]
> Hosting Lite for yourself without email? Jump to [Reset password without email](#reset-password-without-email) to reset credentials from the host CLI.

## Choosing a provider

| Provider | Best for | Free tier | Network requirements |
|---|---|---|---|
| **Resend (HTTP API)** *(Recommended)* | Custom domains | 3,000 emails/month (100/day) | Outbound **HTTPS 443** only—unaffected by cloud blocks on ports 25, 465, or 587 |
| **Standard SMTP** | Gmail, Outlook, Fastmail, QQ, 163, or corporate mail | Provider-dependent | Outbound **465** (SSL/TLS) or **587** (STARTTLS) |

## Resend HTTP API (recommended)

1. Sign in at [resend.com](https://resend.com) and add your sending domain under **Domains → Add Domain** (for example `mail.yourdomain.com`). Complete DKIM and SPF verification (Cloudflare users can use **Auto-configure DNS**).
2. Create an API key under **API Keys → Create API Key** with **Sending access** scoped to your verified domain, and copy the `re_...` key.
3. In GamePanel Lite, open **Platform → Settings → Mail** (`/console/admin/settings?tab=mail`), choose **Resend (HTTP API)**, enter your API key and verified sender address (for example `noreply@yourdomain.com`), click **Send Test Email**, and **Save**.

![GamePanel Lite Mail settings configured with Resend HTTP API](/docs/screenshots/mail-lite-resend.png)

## Standard SMTP

Select **Standard SMTP** and enter your mail server host, encryption mode (`SSL/TLS` on `465` or `STARTTLS` on `587`), username, and an **app-specific password or authorization token** rather than your main account password. Ensure **From Email** matches the authenticated SMTP account.

![GamePanel Lite Mail settings configured with standard SMTP](/docs/screenshots/mail-lite-smtp.png)

## Reset password without email

When no mail provider is configured, clicking **Forgot password?** displays recovery options:

- **Workspace members**: Ask a platform administrator to reset your password under **Platform → Users**.
- **Host administrator**: Run the CLI recovery command on the Linux or NAS host running GamePanel Lite:

```bash
# Generate a random 14-character password for admin
docker exec gamepanel-lite gamepanel-lite reset-password --user admin

# Or set a specific password (8+ characters)
docker exec gamepanel-lite gamepanel-lite reset-password --user admin --password 'YourNewPassword123'
```

![CLI password reset guidance modal shown when mail is not configured](/docs/screenshots/mail-lite-reset-cli.png)

## Security and environment variables

API keys and SMTP passwords are encrypted at rest using AES-256-GCM and are never shown in plaintext after saving. You can also seed mail settings through `docker-compose.yml` environment variables:

```yaml
environment:
  GP_MAIL_PROVIDER: resend
  GP_MAIL_RESEND_API_KEY: "re_xxxxxxxxxxxxxxxxxxxxxxxxx"
  GP_MAIL_FROM_EMAIL: "noreply@yourdomain.com"
  GP_MAIL_FROM_NAME: "GamePanel"
```
