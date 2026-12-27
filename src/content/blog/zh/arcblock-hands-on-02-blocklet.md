---
title: 'ArcBlock 技术入门实践 2：创建、校验并运行第一个 Blocklet'
description: '用 minimal-app recipe 从零脚手架一个 Blocklet，跑通 dsl validate → blocklet check → 本地运行 — 并分清 package 与 instance、dev 与 run、build 与部署。'
pubDate: '2026-12-27'
category: 'guide'
series: 'arcblock-hands-on'
seriesOrder: 3
tags: ['ARC', 'Blocklet', 'AUP', '教程']
cover: '/images/covers/arcblock-hands-on-02-blocklet-zh.jpg'
---

第 1 篇一直在看「资源」；这一篇开始写「应用」。

你会用 4 条命令，从空目录得到一个**本地能打开**的 Blocklet：

```bash
arc blocklet create ./arcblock-tutorial-demo --recipe minimal-app --name arcblock-tutorial-demo
arc dsl validate ./arcblock-tutorial-demo
arc blocklet check ./arcblock-tutorial-demo --profile minimal-app
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939 --blocklet ./arcblock-tutorial-demo
```

## 你会学到

- **Blocklet 是 ARC 的应用打包与运行单元**：package 是产物，instance 是运行态；
- 用 recipe 脚手架后，`dsl validate` 与 `blocklet check` 各自证明了什么；
- 为什么 `arc blocklet dev` **不是**本地服务器；
- 怎样用 `arc service start --blocklet` 把自己的 Blocklet 挂到实例上并在浏览器验收。

## 原理：package 与 instance 不是一回事

把这两个词分开，是读懂 ARC 之后所有内容的前提：

| 词 | 指的是 | 存在哪 |
|---|---|---|
| **Blocklet package** | 你写的源码与清单：`blocklet.yaml`、页面、AUP、组件、agent…… | 一个目录 |
| **instance** | 某个 package 被运行/部署之后的具体状态 | ARC 运行时 / DID Space |

`blocklet.yaml` 是一个 package 的“身份证 + 目录”。一个最小示例：

```yaml
specVersion: 2
id: arcblock-tutorial-demo
name: arcblock-tutorial-demo
did: did:blocklet:arcblock-tutorial-demo
version: 0.1.0
```

本地开发循环是官方反复推荐的顺序：

```text
create → dsl validate → blocklet check → blocklet run / service start --blocklet → 浏览器验收
                                               （build → 发布是之后独立的路）
```

四件容易混的事：

| 命令 | 它实际做的事 |
|---|---|
| `arc blocklet dev <dir>` | **只扫描目录约定**并报告；不启动 HTTP |
| `arc blocklet build <dir>` | 把产物写进 `dist/`；不开浏览器 |
| `arc blocklet run <dir>` | 启动/复用 daemon 并 serve 这一份 Blocklet |
| `arc service start --flag` | 用指定实例承载（可持久化，适合本教程） |

## 动手：从 recipe 到一个能打开的应用

### 0. 回到工作目录、恢复环境变量

```bash
export ARC_INSTANCES_DIR=/tmp/arc-hands-on-instances
cd ~/arc-hands-on
arc service list
```

确认 `tutorial` 还在。如果还没有，先按第 0 篇的命令启动它。

### 1. 先看 recipe 再做决定

```bash
arc blocklet recipe list
arc blocklet recipe explain minimal-app
```

`minimal-app` 的说明大意是“一个小的完整 app：有一个 web 页面、一个 AUP app、一个 agent 和生成的 settings”，capabilities 是：

```text
web, aup, agent, settings
```

它生成 **18 个文件**。先知道一个 recipe 会给你什么，再运行脚手架，比盲目 accept 更好。

### 2. 创建 package

```bash
arc blocklet create ./arcblock-tutorial-demo --recipe minimal-app --name arcblock-tutorial-demo
```

实际输出：

```text
Created minimal app blocklet "arcblock-tutorial-demo" with 18 file(s).
Next: arc dsl validate /private/tmp/arcblock-tutorial-demo
```

（最后一行是**创建时的绝对路径**，你机器上会不同。下面的命令都在 `~/arc-hands-on` 下用相对路径。）

先看一眼它给了你什么：

```bash
find arcblock-tutorial-demo -type f | sort
```

```text
arcblock-tutorial-demo/blocklet.yaml
arcblock-tutorial-demo/package.json
arcblock-tutorial-demo/.aup/app.aup
arcblock-tutorial-demo/pages/index/layout.aup
arcblock-tutorial-demo/.web/components/app-hero/manifest.json
arcblock-tutorial-demo/.web/components/app-hero/render.js
arcblock-tutorial-demo/.web/components/app-hero/style.css
arcblock-tutorial-demo/agents/app-agent/agent.dsl
arcblock-tutorial-demo/agents/app-agent/system.md
arcblock-tutorial-demo/seed/settings/settings-shell/app/settings.aup
...
```

先读来源文件，而不是改生成的 JSON：

| 文件 | 角色 |
|---|---|
| `blocklet.yaml` | package 的 id / name / DID / 版本 |
| `.aup/app.aup` | AUP app 的 DSL 来源（首页、Agent 页、Settings 页） |
| `pages/index/layout.aup` | 首页布局的 DSL 来源 |
| `.web/components/app-hero/*` | Web 站点组件的源码 |
| `agents/app-agent/agent.dsl` | 一个 AI agent 的声明 |
| `seed/settings/.../settings.aup` | settings 页面来源 |

### 3. 先校验，再运行

```bash
arc dsl validate ./arcblock-tutorial-demo
```

```text
Passed DSL validation
  path: /private/tmp/arcblock-tutorial-demo
  files: 16
```

```bash
arc blocklet check ./arcblock-tutorial-demo --profile minimal-app
```

```text
Passed blocklet check (minimal-app)
  dir: /private/tmp/arcblock-tutorial-demo
  AUP pages: agent, home, settings
  web sections: 1
  agents: 1
  settings files: 5
```

`dsl validate` 看的是 **DSL 语法/语义**；`blocklet check` 看的是 **这份 package 是否符合 recipe / profile 约定的能力**。两个都要过，再看一眼 inspect：

```bash
arc blocklet inspect ./arcblock-tutorial-demo
```

```text
Blocklet: arcblock-tutorial-demo (arcblock-tutorial-demo)
  path:    /private/tmp/arcblock-tutorial-demo
  version: 0.1.0
  did:     did:blocklet:arcblock-tutorial-demo
  status:  unpublished (run `arc blocklet build`)
```

> `status: unpublished` 是正常的：此时你只做了本地 package，还没构建与发布。
> 如果你忘了 `--profile minimal-app`，默认 profile 是 `basic`，检查会因为「没有 web section」之类的原因失败。

### 4. 用同一个 tutorial 实例把它跑起来

第 1 篇的 `tutorial` 没有 Blocklet。要让它开始承载这一份，先停掉再用 `--blocklet` 启动：

```bash
arc service stop --instance tutorial
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939 --blocklet ./arcblock-tutorial-demo
```

终端会打印类似：

```text
AFS Service started
  ...
  Blocklet: arcblock-tutorial-demo
    http://arcblock-tutorial-demo.localhost:4939/
    http://localhost:4939/?blocklet=arcblock-tutorial-demo    (Safari / universal)
  Instance: tutorial
  ...
  Sources:  /.../arcblock-tutorial-demo
```

打开终端打印的 URL（二选一：子域名，或者 `?blocklet=` 的 universal 版本）。你应该看到：
标题 `arcblock-tutorial-demo`、导航里的 `App` / `Agent` / `Settings`，以及正文的 `A tiny complete app.`。

> 我在 beta.91 上用无头 Chrome 实测，两个 URL 都能加载出这块 AUP 内容；`curl` 只能拿到带 JS 的壳，**不能用 curl 的 HTML 里有没有那段文字来判失败**。
> 如果子域名解析不了，就用 `http://localhost:4939/?blocklet=arcblock-tutorial-demo`。

### 5. 看一遍这份 Blocklet 的源码

打开 `.aup/app.aup`，前几行就是首页和导航：

```aup
app "arcblock-tutorial-demo" {
  default home

  shell {
    header {
      brand "arcblock-tutorial-demo" -> href "/"
      action "App" -> page home
      action "Agent" -> page agent
      action "Settings" -> page settings
    }
  }

  page home "Home" {
    card "A tiny complete app." {
      text "This blocklet has one web page, this AUP app, one agent, and one generated settings shell."
      ...
    }
  }
}
```

`pages/index/layout.aup` 决定 Web 站点首页的布局：

```aup
page index {
  web-page page {
    section hero slot=hero component=app-hero
  }
}
```

这两份 AUP 文件其实在讲同一件事的两个面：**同一个 Blocklet 既可以是交互式 AUP app，也可以有 Web 站点首页**。第 3 篇会把 Web Device 单独拆出来看。

### 6.（可选）动手改一个字并验收

把 `.aup/app.aup` 里的 `A tiny complete app.` 改成一个你自己的句子，然后：

```bash
arc dsl validate ./arcblock-tutorial-demo
arc service stop --instance tutorial
arc service start --instance tutorial --home /tmp/arc-hands-on-home --port 4939 --blocklet ./arcblock-tutorial-demo
```

刷新浏览器，你的句子出现了。**我把 `.aup` 文案改成中文后实测：必须重启这个实例，刷新页面才会读到新内容。** 修改过 AUP 之后，这一步不要省。

## 自检

- [ ] 能用一句话区分 Blocklet package 与 instance。
- [ ] 能说出 `dsl validate`、`blocklet check` 分别检查什么。
- [ ] 能解释为什么 `arc blocklet dev` 不能当本地服务器。
- [ ] 不看文档，执行完 create → validate → check → start → 浏览器验收。
- [ ] 改一句 AUP，重新校验并重启实例后，页面内容真的变了。

## 跑不通时

| 现象 | 先检查 |
|---|---|
| `arc blocklet check` 报 profile 相关失败 | 你是不是忘了 `--profile minimal-app`（默认是 `basic`） |
| 浏览器显示 404 / 别的东西 | 确认用的是刚打印的 URL、端口 4939 上正是 `tutorial`；也试 `?blocklet=` 形式 |
| 端口占用 | 换端口，或先把 `arc service list` 里占用的实例停掉 |
| 改了 AUP 刷新无变化 | 重新 `dsl validate` + `arc service stop` + 重新启动实例 |
| 想看 Blocklet 的 manifest 或文件清单 | `arc blocklet inspect <dir>`，或 `arc blocklet inspect --help` |

## 延伸阅读

- [Blocklets 入门](https://www.arcblock.io/zh/docs/blocklets/getting-started/)
- [本地创建与运行](https://www.arcblock.io/zh/docs/blocklets/create-run-locally/)
- [检查、构建与 inspect](https://www.arcblock.io/zh/docs/blocklets/check-build-inspect/)
- [Package 与 Instance](https://www.arcblock.io/zh/docs/blocklets/package-and-instance/)
- [发布与部署](https://www.arcblock.io/zh/docs/blocklets/publish-deploy/)（读到「发布边界」即可，本系列不要求远程部署）
- 本站：[Blocklet 从入门到实战](/zh/blog/blocklet-intro/)

下一步：[用 AUP 和 Web Device 做第一个页面](/zh/blog/arcblock-hands-on-03-aup-web-device/)。
