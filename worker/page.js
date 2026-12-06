export const HTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>WorkBuddy.ai 简介 — 你的 AI 工作伙伴</title>
<meta name="description" content="WorkBuddy.ai 是一个能真正动手做事的 AI 工作伙伴：写文档、做表格、分析数据、写代码、做网站，一句话交付结果。">
<style>
  :root{
    --bg:#f7f8fa; --card:#ffffff; --ink:#101828; --ink-2:#475467; --ink-3:#98a2b3;
    --brand:#3b5bfd; --brand-2:#7b5cff; --line:#e6e8ef; --ok:#0f9d58;
    --radius:16px; --max:1080px;
  }
  @media (prefers-color-scheme: dark){
    :root{ --bg:#0c0f17; --card:#141926; --ink:#f2f4f8; --ink-2:#a9b2c3; --ink-3:#6b7689;
           --line:#232a3a; --brand:#7b8cff; --brand-2:#a58cff; }
  }
  *{box-sizing:border-box}
  html,body{margin:0;padding:0}
  body{
    background:var(--bg); color:var(--ink);
    font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
    line-height:1.7; -webkit-font-smoothing:antialiased;
  }
  a{color:var(--brand);text-decoration:none}
  a:hover{text-decoration:underline}
  .wrap{max-width:var(--max);margin:0 auto;padding:0 20px}
  header{padding:56px 0 32px;text-align:center}
  .logo{
    width:56px;height:56px;border-radius:16px;margin:0 auto 18px;
    background:linear-gradient(135deg,var(--brand),var(--brand-2));
    display:flex;align-items:center;justify-content:center;
    color:#fff;font-weight:800;font-size:24px;letter-spacing:-.5px;
    box-shadow:0 10px 30px rgba(59,91,253,.28);
  }
  h1{font-size:clamp(28px,5vw,44px);line-height:1.2;margin:0 0 14px;letter-spacing:-.02em}
  .sub{font-size:clamp(15px,2.2vw,18px);color:var(--ink-2);max-width:660px;margin:0 auto 26px}
  .cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:8px}
  .btn{
    display:inline-block;padding:13px 26px;border-radius:12px;font-weight:600;font-size:15px;
    transition:transform .15s ease, box-shadow .15s ease; border:1px solid transparent;
  }
  .btn:hover{transform:translateY(-1px);text-decoration:none}
  .btn-primary{
    background:linear-gradient(135deg,var(--brand),var(--brand-2));color:#fff;
    box-shadow:0 8px 22px rgba(59,91,253,.3);
  }
  .btn-ghost{background:var(--card);color:var(--ink);border-color:var(--line)}
  .invite{
    margin:26px auto 0;max-width:620px;background:var(--card);border:1px dashed var(--brand);
    border-radius:var(--radius);padding:16px 18px;font-size:14px;color:var(--ink-2);
  }
  .invite code{
    display:inline-block;margin-top:6px;padding:6px 10px;border-radius:8px;
    background:rgba(59,91,253,.08);color:var(--brand);font-size:13px;word-break:break-all;
    font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
  }
  section{padding:44px 0}
  h2{font-size:clamp(20px,3vw,26px);margin:0 0 8px;letter-spacing:-.01em}
  .lead{color:var(--ink-2);margin:0 0 26px}
  .grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}
  .card{
    background:var(--card);border:1px solid var(--line);border-radius:var(--radius);
    padding:22px;transition:border-color .2s ease, transform .2s ease;
  }
  .card:hover{border-color:var(--brand);transform:translateY(-2px)}
  .ico{font-size:22px;margin-bottom:10px}
  .card h3{margin:0 0 8px;font-size:16px}
  .card p{margin:0;color:var(--ink-2);font-size:14px}
  .steps{counter-reset:s;list-style:none;padding:0;margin:0;display:grid;gap:14px}
  .steps li{
    counter-increment:s;position:relative;padding:16px 18px 16px 56px;
    background:var(--card);border:1px solid var(--line);border-radius:12px;font-size:15px;
  }
  .steps li::before{
    content:counter(s);position:absolute;left:18px;top:15px;width:26px;height:26px;border-radius:50%;
    background:rgba(59,91,253,.12);color:var(--brand);font-weight:700;font-size:13px;
    display:flex;align-items:center;justify-content:center;
  }
  .steps b{color:var(--ink)}
  .steps span{display:block;color:var(--ink-2);font-size:14px;margin-top:4px}
  .table-wrap{overflow-x:auto;border:1px solid var(--line);border-radius:var(--radius);background:var(--card)}
  table{width:100%;border-collapse:collapse;font-size:14px;min-width:560px}
  th,td{padding:13px 16px;text-align:left;border-bottom:1px solid var(--line)}
  th{background:rgba(59,91,253,.05);font-weight:600;color:var(--ink)}
  tr:last-child td{border-bottom:none}
  td:first-child{color:var(--ink-2)}
  .foot{
    margin-top:20px;padding:36px 0 56px;text-align:center;color:var(--ink-3);font-size:13px;
    border-top:1px solid var(--line);
  }
  .tag{display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(59,91,253,.1);color:var(--brand);font-size:12px;font-weight:600;margin-bottom:12px}
</style>
</head>
<body>
<div class="wrap">

  <header>
    <div class="logo">W</div>
    <div class="tag">AI 工作伙伴 · 桌面端 + 云端</div>
    <h1>WorkBuddy.ai：会动手的 AI 同事</h1>
    <p class="sub">
      不只是聊天。给它一个任务，它会自己读文件、查资料、算数据、写代码、搭网站——
      最后把可以交付的结果放到你面前。
    </p>
    <div class="cta">
      <a class="btn btn-primary" href="https://workbuddy.ai/invite?code=3CR3W2EX" target="_blank" rel="noopener">通过邀请链接开始使用 →</a>
      <a class="btn btn-ghost" href="#what">看看它能做什么</a>
    </div>

    <div class="invite">
      好友邀请码：<strong>3CR3W2EX</strong>
      <br>
      <code>https://workbuddy.ai/invite?code=3CR3W2EX</code>
    </div>
  </header>

  <section id="what">
    <h2>它能替你做什么</h2>
    <p class="lead">覆盖知识工作的高频场景，从“帮我看看”到“帮我做完”。</p>
    <div class="grid">
      <div class="card">
        <div class="ico">📄</div>
        <h3>文档与报告</h3>
        <p>研报、方案、周报、合同、论文，从大纲到排版一次成稿，Word / PPT / PDF 直接交付。</p>
      </div>
      <div class="card">
        <div class="ico">📊</div>
        <h3>表格与数据分析</h3>
        <p>读 Excel、清洗数据、透视汇总、写公式、出图表，把一堆数字变成结论。</p>
      </div>
      <div class="card">
        <div class="ico">🔍</div>
        <h3>深度研究与检索</h3>
        <p>跨多个来源交叉验证，给出带出处的研究结论，而不是一段似是而非的总结。</p>
      </div>
      <div class="card">
        <div class="ico">💻</div>
        <h3>写代码与搭应用</h3>
        <p>网站、小程序、自动化脚本、数据看板，写完能跑，跑完能部署上线。</p>
      </div>
      <div class="card">
        <div class="ico">🎨</div>
        <h3>多模态创作</h3>
        <p>生成图片、短视频、3D 模型，也能读懂你截图里的内容。</p>
      </div>
      <div class="card">
        <div class="ico">🔌</div>
        <h3>连接你的工具</h3>
        <p>GitHub、腾讯文档、企业微信、云服务……把外部系统接进来，让 AI 在你的工作流里干活。</p>
      </div>
    </div>
  </section>

  <section>
    <h2>为什么不一样</h2>
    <p class="lead">三个关键差异点。</p>
    <div class="grid">
      <div class="card">
        <div class="ico">🛠️</div>
        <h3>真·执行，不只是建议</h3>
        <p>它有自己的文件系统、终端和浏览器。能读你的项目、改代码、跑命令，而不是告诉你“你可以这样做”。</p>
      </div>
      <div class="card">
        <div class="ico">🧠</div>
        <h3>记得住上下文</h3>
        <p>分层记忆机制，把长期偏好、项目约定、历史决策沉淀下来，越用越顺手。</p>
      </div>
      <div class="card">
        <div class="ico">👥</div>
        <h3>专家与团队</h3>
        <p>100+ 领域专家随时召唤，复杂任务可以让多个角色协作完成。</p>
      </div>
    </div>
  </section>

  <section>
    <h2>三步开始</h2>
    <p class="lead">从注册到第一个成果，通常不超过十分钟。</p>
    <ol class="steps">
      <li><b>用邀请链接注册</b><span>打开 <a href="https://workbuddy.ai/invite?code=3CR3W2EX" target="_blank" rel="noopener">workbuddy.ai/invite?code=3CR3W2EX</a>，用邀请码 3CR3W2EX 完成注册。</span></li>
      <li><b>说清楚你要什么</b><span>直接描述任务，比如“把这份 Excel 做成季度汇报 PPT”，或者把文件拖进来。</span></li>
      <li><b>拿走成品</b><span>它会把结果做成文件交给你，需要的话还能帮你发布成在线链接。</span></li>
    </ol>
  </section>

  <section>
    <h2>适合谁</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>人群</th><th>典型用法</th></tr>
        </thead>
        <tbody>
          <tr><td>职场人士</td><td>周报、方案、汇报材料、会议纪要整理</td></tr>
          <tr><td>学生与研究者</td><td>文献调研、论文排版、数据分析、作业辅导</td></tr>
          <tr><td>开发者</td><td>代码审查、项目搭建、自动化脚本、部署上线</td></tr>
          <tr><td>创业者 / 小团队</td><td>快速做官网、原型、落地页，一个人当一支队伍</td></tr>
        </tbody>
      </table>
    </div>
  </section>

  <div class="foot">
    <p style="margin:0 0 10px">
      <a class="btn btn-primary" href="https://workbuddy.ai/invite?code=3CR3W2EX" target="_blank" rel="noopener">用邀请码 3CR3W2EX 开始 →</a>
    </p>
    <p style="margin:0">本页面由 Cloudflare Workers 托管 · 仓库 bulang86/my-cloud-vps001</p>
  </div>

</div>
</body>
</html>
`;
