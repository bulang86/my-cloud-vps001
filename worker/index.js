// AI Wings — WorkBuddy.ai 简介站
// 路由：/            → 简介页
//       /api/health   → JSON 健康检查（含 KV 连通性）
//       /api/visits   → 访问计数（读写 Workers KV）
import { HTML } from "./page.js";

const KV_KEY = "visits:total";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      let kv = "unbound";
      if (env.KV_DEMO) {
        try {
          await env.KV_DEMO.get("__probe__");
          kv = "ok";
        } catch (e) {
          kv = "error: " + e.message;
        }
      }
      return json({ ok: true, service: "ai-wings", kv, ts: Date.now() });
    }

    if (url.pathname === "/api/visits") {
      if (!env.KV_DEMO) {
        return json({ ok: false, error: "KV_DEMO not bound" }, 500);
      }
      // 读-改-写。KV 为最终一致，此处仅作演示，非精确计数。
      const raw = await env.KV_DEMO.get(KV_KEY);
      const total = (parseInt(raw, 10) || 0) + 1;
      ctx.waitUntil(env.KV_DEMO.put(KV_KEY, String(total)));
      return json({ ok: true, total });
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML, {
        headers: {
          "content-type": "text/html; charset=utf-8",
          "cache-control": "public, max-age=60",
        },
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
