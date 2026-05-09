# 部署到 cc.haoliucha.com

参考方案与 douk-web 一致:**Vercel 部署 + Cloudflare DNS**。

## 一次性步骤(估时 5-10 分钟)

### 步骤 1 · git init(本地)

```bash
cd /Users/jliu/Projects/cc-tutorial
git init
git add .
git commit -m "init: cc & codex tutorial site"
```

### 步骤 2 · Vercel 部署(本地)

```bash
cd /Users/jliu/Projects/cc-tutorial

# 首次:link 到 Vercel 账号(选 douk-web 同一个 team 或个人账号)
vercel link

# 部署到生产
vercel --prod
```

Vercel CLI 会问几个问题:
- Set up and deploy? → **Y**
- Which scope? → 选你的 **douk-web team** 或个人账号
- Link to existing project? → **N**(新项目)
- Project name? → **cc-tutorial**
- In which directory is your code? → **./**(当前目录,vercel.json 已配置 outputDirectory: "site")
- Override settings? → **N**

部署完成后 Vercel 会输出类似 `https://cc-tutorial-xxxx.vercel.app` 的 URL,先用它确认网站能跑。

### 步骤 3 · Vercel 加 custom domain

打开 https://vercel.com/dashboard → cc-tutorial 项目 → Settings → Domains → Add → 输入 `cc.haoliucha.com` → Add

Vercel 会显示需要在 DNS 添加的记录,通常是:
```
Type:   CNAME
Name:   cc
Value:  cname.vercel-dns.com
```

### 步骤 4 · Cloudflare DNS 加 CNAME(两条路径选一)

#### 路径 A · 你自己加(2 分钟,最安全)

1. 打开 https://dash.cloudflare.com → 选 **haoliucha.com** zone → **DNS** → **Records** → **Add record**
2. 填:
   - **Type**: `CNAME`
   - **Name**: `cc`
   - **Target**: `cname.vercel-dns.com`(以 Vercel 实际给的为准)
   - **Proxy status**: **DNS only**(灰色云朵 — 不要橙色,因为 Vercel 自己有 SSL,CF 代理会出 SSL 握手问题)
   - **TTL**: Auto
3. Save。等 1-2 分钟 DNS 生效。
4. 回 Vercel domain 页面看到 ✅ Valid Configuration 即成。

#### 路径 B · 给我一个 scoped CF API token,我用 API 帮你加

1. https://dash.cloudflare.com/profile/api-tokens → **Create Token** → **Custom token**
2. 配置:
   - **Token name**: `cc-tutorial-dns-add`
   - **Permissions**: `Zone` · `DNS` · `Edit`
   - **Zone Resources**: `Include` · `Specific zone` · `haoliucha.com`
   - **Client IP Address Filtering**: 留空
   - **TTL**: 设个 2 小时(用完就过期)
3. **Continue to summary** → **Create Token** → 复制 token
4. 把 token 贴给我(单独一条消息),我用 curl 调 CF API 一次性加 DNS 记录,加完你立即去 dashboard revoke

token 形式:`<40 字符随机串>`,只能 DNS:Edit haoliucha.com zone,看不到其它账号资源,且 2 小时后自动失效——风险可控。

### 步骤 5 · 验证

```bash
# DNS 解析(应解到 vercel)
dig cc.haoliucha.com CNAME +short
# 应输出:cname.vercel-dns.com.

# HTTPS 通(Vercel 自动签 SSL)
curl -I https://cc.haoliucha.com
# 应得 200 OK

# 浏览器打开
open https://cc.haoliucha.com
```

## 后续日常更新

```bash
cd /Users/jliu/Projects/cc-tutorial
# 改 site/ 下的 html / js 文件
git add . && git commit -m "update: ..."
vercel --prod   # 一行重新发布
```

或者:在 Vercel 项目设置里连 GitHub repo,push 即自动部署。

## 配置说明

### vercel.json
- `outputDirectory: "site"` → Vercel 把 site/ 当 publish dir(原型在 site/ 下)
- `redirects /` → `/v2-terminal.html` → 访问根域自动跳到 v2-terminal(主站)
- `headers` → 安全头 + JS/CSS/HTML 的 5min 缓存(改完发布马上能看到)
- `cleanUrls: true` → `/v2-terminal` 也能访问(.html 可省)

### .vercelignore
- 排除 RALPH 项目文档 / design 解压源 / .claude / .worktrees 不上传到 Vercel
- 让 Vercel 部署 footprint 只含 site/(352K)

### .gitignore
- 排除 .DS_Store / node_modules / .vercel(Vercel CLI 生成的本地 link)/ design/(tar 解压源,体积大非源代码)

## 已知 Issues(发布后)

参考 docs/r1-r7-ralph-loop/ISSUES.md 中的 known issues —— 24 条 P1/P2/P3 不阻塞发布,Phase 7 polish 时按优先级修。
