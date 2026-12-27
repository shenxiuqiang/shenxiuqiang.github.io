---
title: 'ArcBlock 技术入门实践 3：用 AUP 和 Web Device 做第一个页面'
description: '从 basic blocklet 开始，亲手写 route、site 配置、组件和一份 AUP 布局，再用 dsl lint → blocklet check → build → 本地运行，看到真正的 Hello, Web Device 页面。'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 4
tags: ['ARC', 'AUP', 'Web Device', '教程']
cover: '/images/covers/arcblock-hands-on-03-aup-web-device-zh.jpg'
---

前两篇你和 **Blocklet**、**AFS** 打过照面。这一篇来做界面：只写 1 个组件 + 1 个 AUP 布局，让 Web Device 渲染出你的第一张页面。

```text
AUP         → 描述「界面是什么」——声明式语义 tree（节点、事件、绑定）
Web Device  → 把站点目录 + 页面 layout 渲染成静态 HTML
```

## 你会学到

- AUP 与 Web Device 各自的职责，以及它们不是 HTML/CSS 的原因；
- 一个最小 Web Device 站点要哪些文件：`.route/web`、`.web/site.yaml`、一个组件、`pages/index/layout.aup`；
- `arc dsl lint`、`arc dsl validate`、`arc blocklet check`、`arc blocklet build` 依次证明什么；
- 用 `arc service start --blocklet` 把站点跑起来，在浏览器里验收。

## 原理：声明式界面与静态站点

官方[架构心智模型](https://www.arcblock.io/zh/docs/architecture/mental-model/)把两者拆得很清楚：

| 技术 | 回答的问题 | 不是什么 |
|---|---|---|
| **AUP** | 「交互式界面 tree 怎么声明？」（节点、事件、绑定、降级） | HTML/CSS、站点内容模型 |
| **Web Device** | 「站点目录怎么渲染成静态 HTML？」 | 交互式 AUP session、通用应用运行时 |

AUP 是一门小而完整的 DSL。一个 `page` 里可以有 `card`、`section`、`web-page` 这样的节点——**它是界面语义，不是浏览器里的 DOM**。Web Device 则是站点渲染这一侧的 Provider：读取站点目录、组件和 AUP layout，生成静态页面。

最小站点的生成顺序（就是本课要做的）：

```text
blocklet.yaml（身份）
   + .route/web        （告诉运行时：这个站点的 web handler 在 /）
   + .web/site.yaml    （站点配置）
   + .web/components/hello/{manifest.json,render.js,style.css}  （自定义组件）
   + pages/index/layout.aup（页面布局）
             ↓
   dsl lint → dsl validate → blocklet check → blocklet build → 本地运行
```

## 动手：从空目录到 Hello, Web Device

下面的命令都在 `~/arc-hands-on` 下执行。先恢复环境变量：

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
cd ~/arc-hands-on
```

### 1. 建一个 basic blocklet

```bash
arc blocklet init ./arcblock-tutorial-site --recipe basic --name my-site
cd ./arcblock-tutorial-site
grep -E '^id:' blocklet.yaml
```

```text
Created blocklet.yaml with did: "did:blocklet:my-site"
...
id: my-site
```

> `.route/web` 里的 `site:` 必须等于这里看到的 `id`；**这个值以你 `grep` 出来的结果为准**。

### 2. 建目录，声明 web route

```bash
mkdir -p .route .web/components/hello pages/index
```

新建文件 `.route/web`：

```yaml
site: my-site
path: /
source: .
handler: web
```

**这一步很容易漏。** 没有它，访问 Blocklet 会去找 `.aup/app.aup`，而不是这个 Web Device 站点。

### 3. 写站点配置 `.web/site.yaml`

```yaml
domain: my-site.local
locale: en
render-mode: static
seo:
  og-site-name: My Site
  description: A minimal local Web Device site.
```

`domain` 只是站点配置，不是要在 DNS 上部署这个域；本课仍然从 `localhost` 访问。

### 4. 写一个站点组件 `hello`

三个文件缺一不可（缺 `style.css` 时 lint 会报 `missing_web_component_file`）。

`.web/components/hello/manifest.json`：

```json
{
  "name": "hello",
  "description": "A minimal local component.",
  "props": {
    "title": { "type": "string" },
    "text": { "type": "string" }
  }
}
```

`.web/components/hello/render.js`：

```javascript
export function render(ctx) {
  const { props, escapeHtml } = ctx;
  return {
    html: `<main><h1>${escapeHtml(props.title || "")}</h1><p>${escapeHtml(props.text || "")}</p></main>`,
  };
}
```

`.web/components/hello/style.css`：

```css
main {
  max-width: 42rem;
  margin: 4rem auto;
  font-family: system-ui, sans-serif;
}
```

### 5. 写首页布局 `pages/index/layout.aup`

```aup
page index {
  hello main title="Hello, Web Device" text="This page is rendered by a local blocklet."
}
```

`hello` 就是上一步的组件名，`main` 是传给组件的插槽名，`title` / `text` 对应 manifest 里声明的两个 props。

### 6. 依次过四道门

```bash
arc dsl lint .
arc dsl validate .
arc blocklet check .
arc blocklet build .
```

我这次（beta.91）实际输出（部分）：

```text
Passed DSL lint
  path: /private/tmp/arcblock-tutorial-site
  files: 4

Passed DSL validation
  path: /private/tmp/arcblock-tutorial-site
  files: 4

Passed blocklet check (basic)
  dir: /private/tmp/arcblock-tutorial-site
  AUP pages: (none)
  web sections: 1
  agents: 0
  settings files: 0

Pre-rendered 0, reused 10 web pages, 5 HTML page(s) (no input changed) → .web-cache/
Published 23 file(s) → .../arcblock-tutorial-site/dist
```

它们各管一段：

| 命令 | 检查/产出 |
|---|---|
| `arc dsl lint` | DSL 的格式与语义（比如组件文件是否齐全） |
| `arc dsl validate` | AUP DSL 产物是否有效 |
| `arc blocklet check .` | 这份 package 是否符合 basic profile 的能力约定（web sections=1） |
| `arc blocklet build .` | 生成 `dist/`、`.web-cache/` 等构建产物 |

`dist/` 是构建产物，别手改，也别把它当源码提交。

### 7. 把它跑成一个实例

```bash
arc service start --instance site --home /tmp/arc-hands-on-site-home --port 4941 \
  --blocklet ./arcblock-tutorial-site
```

终端会打印 blocklet 的 URL。**请以终端打印的实际 URL 为准**。我这次用无头 Chrome 实测时：

- 终端给的 `http://my-site.localhost:4941/` 在 beta.91 上返回 404；
- `http://127.0.0.1:4941/sites/my-site` 可以直接看到 `Hello, Web Device` 和 `This page is rendered by a local blocklet.`。

查找 sites 索引的方法：

```bash
arc service logs -i site | grep Sites
# Sites: my-site → http://127.0.0.1:4941/sites
```

再打开 `http://127.0.0.1:4941/sites` 也能看到列表。**能打开任何一个成功 URL 就算通过**；如果你那边子域名 URL 正常，用它就好。这是 beta.91 的实测备注，不是站点不工作的意思。

## 自检

- [ ] 用一句话说清 AUP 与 Web Device 的区别。
- [ ] 能说出 `.route/web` 在「没有它会发生什么」中的应用。
- [ ] 知道 `hello` 组件的三个文件分别是什么，以及 props 如何从 layout 传进 `render()`。
- [ ] 能按顺序说出：`dsl lint` → `dsl validate` → `blocklet check` → `blocklet build` → 本地运行。
- [ ] 在浏览器里真的看到了 `Hello, Web Device`。

## 跑不通时

| 现象 | 先检查 |
|---|---|
| `missing_web_component_file` | `.web/components/hello/` 下的 `manifest.json`、`render.js`、`style.css` 是否都在 |
| 提示没有 direct app entry | `.route/web` 是否存在，`site` 是否等于 `blocklet.yaml` 的 `id` |
| `dsl lint` / `validate` 报错 | 先修第一条错误，再重新 lint / validate |
| URL 404 | 换用 `http://127.0.0.1:4941/sites/my-site`；或 `arc service logs -i site \| grep Sites` |
| 端口被占 | 换一个端口，或停掉占用它的实例（`arc service list`） |

## 延伸阅读

- [建立第一个站点](https://www.arcblock.io/zh/docs/web-device/first-site/)
- [运行、检查与查看](https://www.arcblock.io/zh/docs/web-device/run-check-inspect/)
- [AUP 入门](https://www.arcblock.io/zh/docs/aup/) · [AUP 的第一个 app](https://www.arcblock.io/zh/docs/aup/first-app/)
- [Web Device 概览](https://www.arcblock.io/zh/docs/web-device/)
- 本站：[AUP 从入门到实战](/zh/blog/aup-intro/) · [Web Device 从入门到实战](/zh/blog/web-device-intro/)

下一步：[DID、Session 与 DID Space](/zh/blog/arcblock-hands-on-04-identity-spaces/)。
