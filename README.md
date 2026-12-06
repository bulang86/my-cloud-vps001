# AI Wings

WorkBuddy.ai 简介站 —— 基于 **Cloudflare Workers + Workers KV** 的静态托管项目，附带 GitHub Actions 自动部署。

线上内容：WorkBuddy.ai 产品简介 + 好友邀请链接（邀请码 `3CR3W2EX`）。

## 线上地址

| 地址 | 说明 |
| --- | --- |
| **https://ym86abb.ccwu.cc** | 自定义域（主入口） |
| https://ai-wings.ym86accwucc.workers.dev | Workers 默认子域 |

## 项目结构

```
.
├── worker/
│   ├── index.js          # Worker 入口：路由 /、/api/health、/api/visits
│   └── page.js           # 简介页 HTML（内联样式，深浅色自适应）
├── wrangler.toml         # Workers 配置（含 KV 绑定）
├── package.json
└── .github/workflows/
    └── deploy.yml        # push 到 main 自动部署
```

## 路由

| 路径 | 说明 |
| --- | --- |
| `/` | AI Wings 简介页 |
| `/api/health` | 健康检查，含 KV 连通性：`{"ok":true,"service":"ai-wings","kv":"ok"}` |
| `/api/visits` | 访问计数，读写 KV，返回 `{"ok":true,"total":N}` |

## 资源绑定

| 类型 | 名称 | 说明 |
| --- | --- | --- |
| Workers KV | `kv-demo` / id `9f85022a46144beeb0500ab87a43cf95` | 绑定为 `env.KV_DEMO` |
| Custom Domain | `ym86abb.ccwu.cc` | zone `0b73e3783a62cd6c8a5a78ddd6717202` |

> KV 为最终一致存储，`/api/visits` 采用读-改-写，高并发下计数会有偏差，仅作演示用途。生产环境计数建议改用 Durable Objects。

## 部署

### GitHub Actions（推荐，已配置）

仓库 Secrets 中已配置 `CLOUDFLARE_API_TOKEN` 与 `CLOUDFLARE_ACCOUNT_ID`。
推送到 `main` 即自动部署，也可在 **Actions → Deploy to Cloudflare Workers → Run workflow** 手动触发。

### 本地部署

```bash
npm install
export CLOUDFLARE_API_TOKEN=<你的token>
export CLOUDFLARE_ACCOUNT_ID=<你的account id>
npx wrangler deploy
```

本地预览：`npx wrangler dev`

> 国内网络可先设代理：`export HTTPS_PROXY=http://127.0.0.1:10808`
> Windows 下 git 若报 `CRYPT_E_REVOCATION_OFFLINE`，加 `-c http.sslBackend=openssl -c http.schannelCheckRevoke=false`；
> curl 加 `--ssl-no-revoke`。

## 历史

- `my-cloud-vps001` → 已改名为 `ai-wings`（2026-12-06）。旧 Worker 若不再需要可在 Dashboard 删除。
