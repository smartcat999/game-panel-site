---
title: 邮箱发信与找回密码
description: 配置 Resend HTTP API 或 QQ / 163 / 企业邮箱 SMTP 发信通道，开启 6 位验证码找回密码，以及无邮箱时的宿主机命令重置方案。
---

> [!TIP]
> 如果你只是自用或少数好友开黑、暂不打算配置邮箱，可直接跳到 [不配置邮箱，如何重置密码](#不配置邮箱如何重置密码)，在宿主机执行一条命令即可重置。

## 两种发信方式对比

| 发信方式 | 适用场景 | 免费额度 | 端口与网络要求 |
|---|---|---|---|
| Resend (HTTP API)（推荐） | 拥有独立域名（或已接入 Cloud Mail 等域名邮箱） | 3,000 封/月（100 封/天） | 仅需 HTTPS `443` 出网，不受云厂商封禁 `25/465/587` 影响 |
| 标准 SMTP | 没有独立域名，直接使用 QQ / 163 / 企业邮箱 | 跟随邮箱自身限额 | 需确保主机可出网访问 `465` 或 `587` 端口 |

## 方式一：使用 Resend 配置（推荐）

### 获取 Resend API Key

1. 登录 [resend.com](https://resend.com) 控制台，进入左侧「Domains → Add Domain」添加发信域名（建议二级域名如 `mail.yourdomain.com`，区域选 `Tokyo (ap-northeast-1)`）并完成 DNS 验证：
   - **Cloudflare 托管用户**：点击页面提供的自动配置按钮授权即可自动写入 DKIM / SPF 记录，约 1 分钟变为 Verified。
   - **阿里云 / 腾讯云 DNSPod 等解析商**：将页面给出的 3 条 DNS 记录（DKIM `TXT`、SPF `MX`、SPF `TXT`）手动添加至解析控制台，回到 Resend 点击 Verify DNS Records（在 Cloudflare 手动添加时需关闭橙色代理）。
2. 进入左侧「API Keys → Create API Key」：Name 填 `gamepanel`，Permission 选 `Sending access`（遵循最小权限原则），Domain 限定为已验证域名。
3. 点击 Add 后立即复制以 `re_` 开头的密钥（关闭弹窗后无法再次查看明文）。

> [!NOTE]
> 如果同时使用基于 Cloudflare Email Routing 的域名邮箱（如 Cloud Mail），Cloudflare 仅负责收信，发信同样依赖 Resend；同一个 API Key 可同时用于 GamePanel 验证码与域名邮箱对外发信。

### 在 GamePanel 后台填入并测试

1. 使用管理员账号登录 GamePanel Lite，进入「平台管理 → 系统设置 → 邮件服务」（`/console/admin/settings?tab=mail`）。
2. 将发信通道切换为 Resend (HTTP API)，填入 `re_...` 密钥、已验证域名下的发件人邮箱（如 `noreply@yourdomain.com`）与发件人名称，接口地址保持默认 `https://api.resend.com/emails`。
3. 在右下角填入测试收件邮箱点击「发送测试邮件」，确认收到后点击「保存配置」即热生效。

![GamePanel Lite 系统设置邮件服务页面，选择 Resend HTTP API 并填写发件人与测试收件邮箱](/docs/screenshots/mail-lite-resend.png)

## 方式二：使用 QQ / 163 / 企业邮箱 SMTP

如果没有独立域名，可将发信通道切换为「标准 SMTP」：

| 邮箱服务商 | SMTP 主机 | 加密方式 | 端口 | 授权码获取方式 |
|---|---|---|---|---|
| QQ 邮箱 | `smtp.qq.com` | SSL / TLS | `465` | 网页版「设置 → 账户 → 开启 POP3/SMTP 服务」生成 16 位授权码 |
| 网易 163 邮箱 | `smtp.163.com` | SSL / TLS | `465` | 网页版「设置 → POP3/SMTP/IMAP → 开启 SMTP 服务」生成授权码 |
| 腾讯企业邮 | `smtp.exmail.qq.com` | SSL / TLS | `465` | 网页版「设置 → 微信绑定 / 客户端专用密码」生成专用密码 |
| 阿里云企业邮 | `smtp.qiye.aliyun.com` | SSL / TLS | `465` | 邮箱后台开启三方客户端安全密码后生成专用密码 |

填写注意：SMTP 密码栏需填专用授权码（不要填邮箱登录密码），且发件人邮箱必须与 SMTP 账号一致。

![GamePanel Lite 系统设置邮件服务页面，选择标准 SMTP 并填写 QQ 邮箱 SSL 465 参数](/docs/screenshots/mail-lite-smtp.png)

## 不配置邮箱，如何重置密码？

未配置邮件服务时，登录页点击「忘记密码？」会弹出恢复指引：

- **普通成员**：请联系管理员在「平台管理 → 用户」中直接重置密码。
- **宿主机管理员**：在运行 GamePanel Lite 的 Linux 服务器或 NAS 终端执行：

```bash
# 为 admin 生成新的 14 位随机密码并在终端输出
docker exec gamepanel-lite gamepanel-lite reset-password --user admin

# 或者直接指定新密码（至少 8 位）
docker exec gamepanel-lite gamepanel-lite reset-password --user admin --password 'YourNewPassword123'
```

![未配置邮件服务时，登录页点击忘记密码弹出的宿主机命令一键复制指引弹窗](/docs/screenshots/mail-lite-reset-cli.png)

## 安全注意事项与常见报错

- **最小权限与加密落库**：Resend API Key 务必仅勾选 `Sending access` 并限定域名，切勿外泄或提交至 Git；GamePanel 保存时会自动以 AES-256-GCM 加密存储，留空保存不会覆盖原密钥。
- **环境变量预配置（可选）**：自动化部署可在 `docker-compose.yml` 中注入（界面保存后以数据库为准，点击「恢复默认」可切回）：

```yaml
environment:
  GP_MAIL_PROVIDER: resend
  GP_MAIL_RESEND_API_KEY: "re_xxxxxxxxxxxxxxxxxxxxxxxxx"
  GP_MAIL_FROM_EMAIL: "noreply@yourdomain.com"
  GP_MAIL_FROM_NAME: "GamePanel"
```

| 提示信息 | 原因说明 | 解决方法 |
|---|---|---|
| `domain not verified` / `HTTP 403` | 发件人邮箱后缀未在 Resend 完成域名验证 | 确认 Resend Domains 已变为 Verified 且发件人后缀一致 |
| SMTP 连接超时 | 云服务器安全组或运营商封禁 `25/465/587` 出网端口 | 优先改用 Resend (HTTP API) 走 `443` 端口，或在云控制台放行出网 |
| SMTP 认证失败 (`535`) | 填成了邮箱登录密码或未开启 SMTP 服务 | 开启 POP3/SMTP 服务并改填生成的 16 位授权码 |
| 测试邮件进垃圾箱 | DNS 中 DKIM / SPF 未生效或缺少 DMARC | 确认 DKIM / SPF 均为 Verified，可补充 `_dmarc` TXT 记录 `v=DMARC1; p=none;` |
