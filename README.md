# my-cloud-vps001

WorkBuddy.ai 简介页 —— 基于 **Cloudflare Workers** 的静态托管项目，附带 GitHub Actions 自动部署。

线上内容：WorkBuddy.ai 产品简介 + 好友邀请链接（邀请码 `3CR3W2EX`）。

## 项目结构

```
.
├── worker/
│   ├── index.js          # Worker 入口：路由 / 与 /api/health
│   └── page.js           # 简介页 HTML（内联样式，深浅色自适应）
├── wrangler.toml         # Workers 配置
├── package.json
└── .github/workflows/
    └── deploy.yml        # push 到 main 自动部署
```

## 路由

| 路径 | 说明 |
| --- | --- |
| `/` | WorkBuddy.ai 简介页 |
| `/api/health` | 健康检查，返回 `{"ok":true,...}` |

## 首次部署

### 方式一：GitHub Actions（推荐，已配置）

仓库 Secrets 中已配置：

- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ACCOUNT_ID`

推送到 `main` 分支即自动部署。也可在 **Actions → Deploy to Cloudflare Workers → Run workflow** 手动触发。

> 若 Actions 报鉴权失败，请确认 API Token 具备以下权限：
> `Account → Workers Scripts → Edit`、`Account → Account Settings → Read`、`User → User Details → Read`，
> 且资源范围包含目标账户。

### 方式二：本地部署

```bash
npm install
export CLOUDFLARE_API_TOKEN=<你的token>
export CLOUDFLARE_ACCOUNT_ID=<你的account id>
npx wrangler deploy
```

本地预览：

```bash
npx wrangler dev
```

> 国内网络可先设置代理：`export HTTPS_PROXY=http://127.0.0.1:10808`

## 首次部署后需要做的事

1. 部署成功后 Wrangler 会输出一个 `https://my-cloud-vps001.<subdomain>.workers.dev` 地址，这就是站点访问入口。
2. 若该 `workers.dev` 子域尚未开通，在 Cloudflare Dashboard → Workers & Pages 中设置一次账户子域即可。
3. 想绑定自有域名：Dashboard → Workers & Pages → my-cloud-vps001 → Settings → Domains & Routes → Add custom domain。
