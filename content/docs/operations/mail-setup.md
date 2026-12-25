---
title: 邮箱发信与找回密码
description: 配置 Resend HTTP API 或 QQ/163/企业邮箱 SMTP 发信通道，开启邮箱验证码找回密码，以及无邮箱时的宿主机命令重置密码方案。
---

在 **GamePanel Lite** 中配置邮件发信服务后，登录页点击 **「忘记密码？」** 即可通过 **6 位邮箱验证码** 自助重置密码；配置保存在数据库中并实时热生效，无需重启容器。

> [!TIP]
> 如果你只是自用或少数好友开黑、暂不打算配置邮箱，可以直接跳到 [四、不配置邮箱，如何重置密码](#四不配置邮箱如何重置密码)，在宿主机执行一条命令即可重置。

## 一、两种发信方式怎么选

| 发信方式 | 适用场景 | 免费额度 | 端口与网络要求 |
| --- | --- | --- | --- |
| **Resend (HTTP API)**（推荐） | 拥有独立域名（或已在自建邮箱如 Cloud Mail 中接入过 Resend） | 3,000 封/月（100 封/天） | 仅需 **HTTPS 443 出网**，不受云厂商封禁 25/465/587 端口影响 |
| **标准 SMTP** | 没有独立域名，直接用 QQ / 163 / 企业邮箱 | 跟随邮箱自身限额 | 需确保主机可出网访问 **465** 或 **587** 端口 |

---

## 二、方式一：使用 Resend 配置（推荐）

### 1. 获取 Resend API Key

1. 访问 [resend.com](https://resend.com) 登录控制台（支持 GitHub / Google 登录）。
2. 进入左侧 **Domains → Add Domain**，添加你的发信域名（推荐使用二级域名如 `mail.yourdomain.com`，区域选 `Tokyo (ap-northeast-1)`），然后完成 DNS 验证：
   - **Cloudflare 托管用户（最省事）**：添加域名后，Resend 会自动识别出 Cloudflare 解析并显示 **一键自动配置（Sign in to Cloudflare / Auto-configure DNS）** 按钮，点一下授权即可自动写入全部 DKIM / SPF 记录，无需手动逐条复制，约 1 分钟自动变为绿色 **Verified**。
   - **阿里云 / 腾讯云 DNSPod 等其他解析商**：将页面给出的 3 条 DNS 记录（DKIM `TXT`、SPF `MX`、SPF `TXT`）手动添加到域名解析控制台，再回到 Resend 点击 **Verify DNS Records** 等待变为绿色 **Verified**（若在 Cloudflare 手动添加，务必关闭橙色代理小云朵）。
3. 进入左侧 **API Keys → Create API Key**：
   - **Name**：填写便于识别的名称（如 `gamepanel`）。
   - **Permission**：务必选择 **Sending access**（仅允许发信，遵循最小权限原则）。
   - **Domain**：限定为上一步验证通过的域名。
4. 点击 **Add** 后立即复制以 `re_` 开头的密钥（关闭弹窗后无法再次查看明文）。

> [!NOTE]
> **如果你同时在使用 Cloud Mail 等基于 Cloudflare Email Routing 的域名邮箱**：Cloudflare 免费路由仅负责收信，发信同样依赖 Resend。按上述步骤拿到 Resend API Key 后，既可以填进 GamePanel 发验证码，也可以同时填进 Cloud Mail 的「系统设置 → Resend Token」解锁对外发信（一鱼两吃）。

### 2. 在 GamePanel 后台填入并测试

1. 使用管理员账号登录 **GamePanel Lite**，进入 **「平台管理 → 系统设置 → 邮件服务」**（`/console/admin/settings?tab=mail`）。
2. 将发信通道切换为 **Resend (HTTP API)**，填入：
   - **Resend API Key**：粘贴上一步获取的 `re_...` 密钥。
   - **发件人邮箱**：填写已验证域名下的任意邮箱地址（如 `noreply@yourdomain.com`）。
   - **发件人名称**：收件箱显示的发件人名称（如 `GamePanel`）。
   - **Resend 接口地址**：保持默认 `https://api.resend.com/emails`。
3. 在右下角填写自己的测试收件邮箱，点击 **「发送测试邮件」**；确认收件箱收到测试邮件后点击 **「保存配置」** 即可生效。

![GamePanel Lite 系统设置邮件服务页面，选择 Resend HTTP API 并填写发件人与测试收件邮箱](/docs/screenshots/mail-lite-resend.png)

---

## 三、方式二：使用 QQ / 163 / 企业邮箱 SMTP（无域名备选）

如果没有独立域名，可将发信通道切换为 **标准 SMTP**，直接使用国内常见邮箱发信：

| 邮箱服务商 | SMTP 主机 | 加密方式 | 端口 | 密码 / 授权码获取方式 |
| --- | --- | --- | --- | --- |
| **QQ 邮箱** | `smtp.qq.com` | SSL / TLS | `465` | 网页版「设置 → 账户 → 开启 POP3/SMTP 服务」生成 16 位授权码 |
| **网易 163 邮箱** | `smtp.163.com` | SSL / TLS | `465` | 网页版「设置 → POP3/SMTP/IMAP → 开启 SMTP 服务」生成授权码 |
| **腾讯企业邮** | `smtp.exmail.qq.com` | SSL / TLS | `465` | 网页版「设置 → 微信绑定 / 客户端专用密码」生成专用密码 |
| **阿里云企业邮** | `smtp.qiye.aliyun.com` | SSL / TLS | `465` | 邮箱后台开启三方客户端安全密码后生成专用密码 |

填写注意：
- **SMTP 密码 / 授权码** 填邮箱后台生成的 **专用授权码**，不要填邮箱登录密码。
- **发件人邮箱** 必须与 **SMTP 账号** 一致，否则 QQ / 163 等邮箱会拒绝发信。

![GamePanel Lite 系统设置邮件服务页面，选择标准 SMTP 并填写 QQ 邮箱 SSL 465 参数](/docs/screenshots/mail-lite-smtp.png)

---

## 四、不配置邮箱，如何重置密码？

未配置邮件服务时，点击登录页密码框右上角的 **「忘记密码？」** 会直接弹出恢复指引弹窗：

- **普通成员**：请联系管理员在控制台「平台管理 → 用户」中直接重置密码。
- **宿主机管理员**：在运行 GamePanel Lite 的 Linux 服务器或 NAS 终端执行以下命令即可立即重置：

```bash
# 为 admin 生成新的 14 位随机密码并在终端输出
docker exec gamepanel-lite gamepanel-lite reset-password --user admin

# 或者直接指定新密码（至少 8 位）
docker exec gamepanel-lite gamepanel-lite reset-password --user admin --password 'YourNewPassword123'
```

![未配置邮件服务时，登录页点击忘记密码弹出的宿主机命令一键复制指引弹窗](/docs/screenshots/mail-lite-reset-cli.png)

---

## 五、安全注意事项与常见问题

### 敏感信息保护
- **最小权限**：在 Resend 创建 API Key 时选择 **Sending access** 并限定域名，不要使用 `Full access`。
- **切勿外泄**：API Key 与邮箱授权码切勿截屏外发或提交至 Git 仓库；GamePanel 保存配置时会自动用 AES-256-GCM 加密密钥落库，界面仅展示脱敏提示（如 `****abcd`），留空保存不会覆盖原密钥。

### 环境变量预配置（可选）

适合自动化部署场景在 `docker-compose.yml` 中预先注入（后台界面保存后会以数据库为准，点击「恢复默认」可切回环境变量）：

```yaml
environment:
  GP_MAIL_PROVIDER: resend
  GP_MAIL_RESEND_API_KEY: "re_xxxxxxxxxxxxxxxxxxxxxxxxx"
  GP_MAIL_FROM_EMAIL: "noreply@yourdomain.com"
  GP_MAIL_FROM_NAME: "GamePanel"
```

### 常见报错排查

| 提示信息 | 原因说明 | 解决方法 |
| --- | --- | --- |
| `domain not verified` / `HTTP 403` | 发件人邮箱后缀未在 Resend 完成域名验证 | 确认 Resend `Domains` 已变为绿色 `Verified`，且发件人后缀与验证域名完全一致 |
| SMTP 连接超时 | 云服务器安全组或运营商封禁 `25/465/587` 出网端口 | 优先改用 **Resend (HTTP API)**（走 443 HTTPS），或在云厂商控制台放行对应出网端口 |
| SMTP 认证失败（`535`） | 填成了邮箱登录密码，或未开启 SMTP 服务 | 前往邮箱网页版开启 POP3/SMTP 服务并改填生成的 **16 位授权码** |
| 测试邮件进垃圾箱 | DNS 中 DKIM / SPF 未完全生效或缺少 DMARC | 确认 Resend 的 DKIM 与 SPF 记录均已 `Verified`，可补充 `_dmarc` TXT 记录 `v=DMARC1; p=none;` |
