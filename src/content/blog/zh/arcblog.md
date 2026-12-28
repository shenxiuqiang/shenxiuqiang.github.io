---
title: 'ArcBlog：把博客做成一个自己拥有的节点'
description: 'ArcBlog 是运行在 ARC 上、可自托管、DID 原生并以 Markdown 为先的发布 Blocklet。它把内容放进 AFS，用 AUP 同时生成读者页面和 Agent 接口，并用内容哈希、Ed25519 签名、可携带导出与 CSS-only 主题把“自己的博客”变成可验证的工程结构。'
pubDate: '2026-12-28'
category: 'product'
tags: ['ArcBlog', 'ARC', 'Blocklet', 'AFS', 'AUP', 'DID', '自托管', '开源']
cover: '/images/covers/arcblog-zh.jpg'
---

> 本文依据 ArcBlog 仓库公开的 README、架构和平台边界文档写成。ArcBlog 目前是 pre-1.0 的自托管发布候选版本，不是成熟的全托管 SaaS；文中会把已实现、原型和仍待验证的部分分开。

我们习惯把“自己的博客”等同于自己的域名、自己的文章、自己的视觉风格。

但只要真正去看后台，事情往往不止如此：文章存在平台的数据库里，评论和订阅关系属于平台，主题是平台的插件格式，推荐位由平台的算法决定，连别人用 Agent 来读你的内容，也只能经过平台愿意开放的接口。你拥有的是账号，不一定是这套发布关系。

此前我在 [《ArcBlock 生态》](/zh/blog/arcblock-ecosystem/) 里把 ArcBlog 写成过一个产品构想。现在它已经有了公开代码、可运行的原型和一份把“能做什么、不能做什么”写清楚的文档——我把那篇文章里的构想，往工程现实拉了一步。

## 是什么

**ArcBlog 是一套可以自己部署的博客 Blocklet。** 一个 ArcBlog 实例，就是你在自己的 ARC 节点上运行的一个博客：文章在你这里，读者打开的是你的站点，主题安装、内容操作和对外读取都由你控制的节点完成。

它把这些词放在一起：

- **Markdown-first**：内容优先用 Markdown 写，文章是站点的一等公民；
- **AFS**：Agentic File System，内容、页面、分类、节点投影都存在自己的 AFS 空间里，而不是一个由平台托管的站点数据库；
- **AUP / Web Device**：用声明式的 AUP 描述页面与人机交互，浏览器里呈现为网站，同时还能由运行时暴露受控的 Agent 表面；
- **DID-native**：DID 不是装饰性的登录按钮，而是作者、节点和签名关系的身份语言；目前已有 DID 标识、内容签名和 `did:abt` 公钥绑定，**不是**说所有能力都已完成 DID 登录接入；
- **Blocklet**：ARC 的可组合应用与实例单元。

更准确的说法是：**ArcBlog 不是“又一个写 Markdown 的地方”，而是一条让内容、界面、签名、主题和 Agent 接口尽量留在同一个可控节点上的发布路径。**

它由两个同级仓库组成：

| 项目 | 负责什么 |
| --- | --- |
| [ArcBlog](https://github.com/arcblog/ArcBlog) | 博客本体与内置的 `network/` 服务：站点、控制台、AFS 数据、内容生命周期、签名、主题安装/激活，以及主题市场和内容发现 |
| [ArcBlog-theme](https://github.com/arcblog/ArcBlog-theme) | 主题开发工具包：`arcblog.theme.v1` 契约、校验、确定性打包和参考主题 |

两个仓库按同级目录使用；原独立 `ArcBlogHub` 已迁入 `ArcBlog/network/`，不再单独存在。架构图与信任边界放在组织的 [ARCHITECTURE.md](https://github.com/arcblog/.github/blob/main/ARCHITECTURE.md)。

## 有什么功能

### 写作和发布：内容有生命周期

ArcBlog 有草稿、已发布、归档、软删除等状态。除了文章，还可以管理页面、分类、标签、首页轮播和媒体记录，并生成 RSS 等公开出口。

内容不会被塞进一张看不清字段的数据库表：在它的实例里，你看到的是 AFS 路径和记录。`posts/` 只放已发布文章，`drafts/` 放草稿与归档，`page-drafts/`、`config/`、`media/` 等私有路径和公开路径在 `blocklet.yaml` 中分开声明。

有一点值得提前说清：当前控制台中可以写草稿和编辑内容，但**带真实作者署名的发布走运营侧 CLI**。这是当前平台的边界与架构选择，不是“在浏览器里点一下，后台就自动替你证明作者身份”。ArcBlog 选择把这件事讲明白。

### 读者面：可以匿名读，不必把身份交给平台

已发布内容有稳定 URL，读者无需登录即可阅读；分类、标签和 RSS 也从同一份内容生成。读者自己的阅读清单放在**调用者自己的 `/user` DID Space 投影里**，不是站点共享的全局用户表。

这带来的不是“没有账号”，而是一种更克制的账号关系：读你的文章不要求先交出一个平台账号，节点也没有动力把读者变成自己的数据资产。

### 内容完整性：哈希、签名和可携带导出

每篇文章都有 `contentHash`：由标题、正文、摘要、分类和标签的规范化内容计算 SHA-256。它可以判断“这份内容有没有变”，但不能证明内容真实、正确或原创。

还可以用 Ed25519 给内容版本签名。签名覆盖 slug、contentHash、authorDid 和版本号；如果声明了 `did:abt` signer，签名公钥还必须能导出同一个 `did:abt` 地址。`arcblog-verify` 可以独立验证；

```bash
node scripts/arcblog-export.mjs export --out arcblog-public.export.json
node scripts/arcblog-export.mjs verify --file arcblog-public.export.json
```

`arcblog.portable-export.v1` 会把公开文章、页面、分类、公开节点投影和公开主题指针打成一个带 SHA-256 清单的包，供人带走、缓存或第三方复核。它明确不包含草稿、配置、agent 授权、媒体索引和任何密钥。

它仍然不是“免信任”的魔法：随包公钥是 TOFU，内容哈希不证明真实性、可用性或版权；这个导出也不是加密备份、ArcSpace 或链上存证。

### 给 Agent 的公开面

ArcBlog 不只是给人看的网页。仓库里声明了一个只读的 `arcblog-agent`：它的 AFS 工具只覆盖公开的 `posts/`、`categories/`、`node/` 前缀，声明了 `read/list/stat`、深度与 token 预算，不授予写、删除或执行能力。

运行时还提供 `/p/llms.txt` 和 MCP 表面；写工具默认关闭，需要显式、带到期时间的授权，`agent.admin` 类高风险操作则始终关闭。Agent 可以从链上注册表投影发现其他节点，再通过节点自己的公开地址读取内容。

换句话说：**同一个公开内容面，人用浏览器读，Agent 也能读；但 Agent 不必拿走管理员令牌，更不必拥有你的主机 Shell。**

### 主题：把呈现层独立出来，而不是塞一段任意脚本

主题由 ArcBlog-theme 生成并校验：`theme.json` 声明版本、作者、兼容范围和 `capabilities: ["css"]`，包内只允许 manifest、tokens、CSS 和静态预览。构建结果是确定性的 `.tgz`，同一份源文件得到同样的摘要。

主题安装到 Admin-only 的 AFS 主题库，**显式激活**后才写入 reader 可读的 `theme-state/current.json`；切换与回滚是单独的记录。ArcBlog 内置的 Network 服务可以生成并签名安装意图；ArcBlog CLI 会用 `--market-key` 校验签名，再决定是否安装。

“CSS-only”不是“完全无害”：CSS 仍然能改变布局和视觉。因此主题由管理员安装和审阅，安装意图也不等于付款或许可证。但至少，它不会以主题之名运行任意 JavaScript，也不会因为换个外观就改写你的文章。

### 内置 Network：内容发现与主题市场现在在节点里

2026-12-28，原独立的 ArcBlogHub 已迁入 ArcBlog 的 `network/` 目录。它不再是一个单独的仓库或独立服务产品：每个 ArcBlog 的代码树都带着它，需要时可启动一个本地 HTTP 服务。

```bash
npm run network          # http://127.0.0.1:4310
```

Network 通过来源节点的 guest AFS RPC 读取公开 posts，只展示标题、摘要、来源和原文链接，不复制全文；它也提供主题目录、静态预览、上传校验、Ed25519 签名安装意图，以及默认关闭的单商户 TBA 付款单。来源和主题包状态默认放在 `~/.arcblog/network`，不进入 AFS、Git 或 blocklet 构建产物。它需要同级目录中的 `ArcBlog-theme` 提供主题契约。

它仍是一个可选的本地进程，不是 AUP 顶栏里的菜单。上一阶段的提案——每个节点公开策展、公共 Network 菜单、Node NFT 引用门和 Theme NFT 上架门——还没有实现；这里可以用的是原 ArcBlogHub 已完成的那些功能。边界和 API 写在 [`network/README.md`](https://github.com/arcblog/ArcBlog/blob/main/network/README.md)。

### 节点发现：目录是质押列表，不是平台后台

节点还可以选择把 studio NFT 质押到同一个 factory 地址。按该地址查询质押记录，就能得到一份节点注册表；节点的公开 endpoint 信息写在自身的公开投影和 NFT data 中。

这不是“算法推荐”，也不保证节点诚实或内容质量；它只提供一层可核验的“谁在做节点”。而“今天该读什么”，交给读者自己的 Agent 去采集和判断——平台不握有唯一的推荐位。

## 它和普通博客有什么不同

|  | 寻常托管博客 | ArcBlog |
| --- | --- | --- |
| 单位 | 平台上的一个账号 | 自己部署的一个 ARC Blocklet 实例 |
| 内容 | 平台数据库里的记录 | 自己节点的 AFS 记录，可显式导出 |
| 页面 | 后台模板与平台插件 | AUP / Web Device；同一套声明式界面也服务 Agent 工具面 |
| 信任 | 主要靠平台承诺与审核 | 可重算的 contentHash、可验签的内容、`did:abt` 公钥绑定与明确的安全边界 |
| 发现 | 平台目录、推荐和排名 | 可选的链上质押注册表；聚合权在读者自己的 Agent |
| 主题 | 通常是可执行插件 | CSS-only 包、确定性摘要、签名安装意图、显式激活与回滚 |
| 读者 | 账号、订阅、画像属于平台 | 公开内容匿名可读；读者私有书签落自己的 DID Space |

它与 SaaS 博客的差别并不是“有没有编辑器”，而是**谁持有运行、数据和信任的根**。ArcBlog 也不是要一开始就在功能数量上打败 WordPress 或 Ghost：它选择的是另一条权衡。

## 优势与代价

ArcBlog 的优势，可以概括成五句话：

1. **所有权是结构性的。** 内容在 AFS、实例在你自己手里、退出时有可验证导出，而不是只有一个“下载文章”按钮。
2. **人机共用一份真源。** AUP 页面、公开只读面、MCP/Agent 工具不是三套手工维护的内容副本。
3. **可验证性有边界。** 内容改了、签名换了、版本变了、`did:abt` 和钥匙对不上，验证器会知道；它不会假装自己判断了内容好坏。
4. **依赖面窄。** AUP 应用本身没有运行时依赖；主题被拆成独立 SDK；内容发现与主题市场是内置的 `network/` 本地服务，默认按需启动。
5. **边界写得出来。** 文档明确写了平台禁止项、降级路径、未验证探针和已知缺陷，而不是只写顺利路径。

代价同样明显：

- 你要准备 ARC 运行时和本机实例，不是注册账号就能写；
- 它仍是 pre-1.0 的发布候选版本，不能承诺“装好就比成熟博客平台稳定”；
- 带真实署名的发布、链上节点生命周期等操作需要 CLI 或钱包参与；
- DID Connect 登录、独立 VC 许可证、链上内容锚定、Passkey/HSM 等还没有验证成产品能力；
- 内置 Network 的 TBA 收单只是默认关闭的原型，主题 NFT、版税分成、购买 NFT 后上架、公共 Network 菜单和节点策展都**没有实现**；
- 匿名公开读、guest AFS 权限是 ArcBlog 在当前 ARC 平台上做的声明，不是一句“去中心化”就自动成立。

## 适合谁，从哪里开始

ArcBlog 适合想把博客当成“自己的软件”来运行的人：独立作者、愿意动手的开发者、研究 ARC / AFS / AUP / DID 的读者、想写 Agent 接入的实验者，以及想设计 CSS 主题的作者。

如果你想要的是开箱即用的托管、成熟的插件生态或企业级编辑流水线，它现在不是那个产品。它是一个正在被公开检验、但方向清楚的发布 Blocklet。

开头只需要克隆两个仓库，再启动内置的 Network：

```bash
mkdir arcblog-workspace && cd arcblog-workspace
git clone https://github.com/arcblog/ArcBlog.git
git clone https://github.com/arcblog/ArcBlog-theme.git
cd ArcBlog && npm install && npm run network
```

README、[ArcBlog 入门](https://github.com/arcblog/ArcBlog/blob/main/docs/00-新手上路.md)、[架构与边界](https://github.com/arcblog/.github/blob/main/ARCHITECTURE.md) 会告诉你接下来的安装、测试和平台前提。项目现在以 Apache-2.0（ArcBlog）与 MIT（主题工具及迁入的 Network 子树）开源，所有争议和限制都留在仓库里，欢迎验证，也欢迎指出我还没看到的问题。

**把博客做成一个自己拥有的节点**，不是一句品牌口号。它意味着：内容在哪里，画面从哪里来，谁签过名，Agent 能看到什么，以及离开时什么能带走——这些问题都能回到一份可以检查的路径和记录上。
