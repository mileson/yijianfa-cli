---
name: yijianfa-weixin
description: 一键发 微信贴图号 / 微信公众号 的图文、文章参数、目标选择和填入检查。
---

# 微信贴图号 / 微信公众号 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 图文 `imageText`

`yijianfa guide --platform weixin --type imageText` · 只保存草稿

只保存草稿。未指定合集时单个标签可能参与合集匹配，务必核对最终归属。

标题 20（UTF-16 单元），正文含标签 1000（UTF-16 单元），一键发标签上限 1 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `assets.media` | 必填 | 至少一张图片，按阅读顺序排列，首图与标题呼应。 |
| `data.content` | 据内容选 | 按图片顺序组织正文，检查首段和话题。 |
| `data.title` | 据内容选 | 结合正文、首图和受众拟标题，检查平台呈现位置。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.weixin.collection` | 查候选 | 查看当前账号完整合集，优先同系列、同受众且主题最贴近的一项。无匹配不新建，核对是否继承默认合集。<br>后备字段 `data.extra.publishDestinations.collection`<br>`yijianfa targets --platform weixin --kind collection --type imageText` |
| `data.extra.weixin.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform weixin --kind location --type imageText --query "<已核实地点>"` |
| `data.extra.weixin.creationSource` | 查候选 | 按素材来源选完整名称。官方媒体或网络新闻来源需在公众号编辑页手动设置。<br>后备字段 `data.extra.publishDestinations.creationSource`<br>`yijianfa targets --platform weixin --kind creationSource --type imageText` |
| `data.extra.weixin.options.comments` | 核实授权 | 允许留言，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |
| `data.extra.weixin.options.fansOnly` | 核实授权 | 仅关注者留言，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |
| `data.extra.weixin.options.useTagAsCollection` | 核实授权 | 允许把标签转为合集，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对草稿留言设置。若指定合集，避免再通过标签创建合集。

**填入后核对**　检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。

## 文章 `article`

`yijianfa guide --platform weixin --type article` · 只保存草稿

仅保存草稿。优先使用公众号排版 HTML，核对摘要、封面和正文图。

标题 64（码点），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.wechatHtml` | 据内容选 | 有公众号专用排版时优先使用，仍提供 data.content。 |
| `data.digest` | 据内容选 | 单列摘要，概括读者能获得的信息。按 120 的长度上限准备。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.weixin.options.author` | 核实授权 | 作者署名，非空文本。请核对草稿实际保存值。仅填入。 |
| `data.extra.weixin.options.sourceUrl` | 核实授权 | 原文链接，完整 HTTP 或 HTTPS 地址。请核对草稿实际保存值。仅填入。 |
| `data.extra.weixin.options.comments` | 核实授权 | 允许留言，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |
| `data.extra.weixin.options.fansOnly` | 核实授权 | 仅关注者留言，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　文章合集需在草稿页核对，不复用图片动态的合集目录。留言受账号能力约束。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。
