---
name: yijianfa-juejin
description: 一键发 掘金沸点 / 掘金 的动态、文章参数、目标选择和填入检查。
---

# 掘金沸点 / 掘金 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 动态 `dynamic`

`yijianfa guide --platform juejin --type dynamic` · 按字段和发布回执核实结果

按技术方向和圈子分类选择沸点圈子。文章分类不能用此字段指定。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.content` | 至少一项 | 正文与媒体至少提供一项。正文写清上下文，检查合并后的标签。 |
| `assets.media` | 至少一项 | 与正文至少提供一项。最多 9 张图片。 |
| `data.extra.juejin.topic` | 查候选 | 按技术分类、圈子名称和读者相关性筛选。写入 items[].value 的完整圈名。<br>`yijianfa targets --platform juejin` |
| `data.publishGuard.expectedTargets.juejin` | 直接发布 | 指定圈子时用同一个名称核对。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.juejin.options.topic` | 查候选 | 话题，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform juejin --kind options.topic --type dynamic` |
| `data.extra.juejin.options.link` | 满足条件时 | 链接，完整 HTTP 或 HTTPS 地址。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　核对正文、话题、附件数量与顺序，指定圈子或小组时逐字比对目标名称。

## 文章 `article`

`yijianfa guide --platform juejin --type article` · 人工完成发布

按 Markdown 编辑器准备代码和图片，核对文章分类。沸点圈子只用于动态。

标题 100（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.markdownMode` | 据内容选 | 有 Markdown 原稿且编辑器匹配时设 true，检查代码块和图片。 |
| `data.markdownContent` | 满足条件时 | 启用 Markdown 时提供源文本，缺省检查 rawContent。<br>后备字段 `data.rawContent` |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.juejin.options.category` | 查候选 | 分类，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform juejin --kind options.category --type article` |
| `data.extra.juejin.options.tag` | 查候选 | 添加标签，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform juejin --kind options.tag --type article` |
| `data.extra.juejin.options.topic` | 查候选 | 创作话题，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform juejin --kind options.topic --type article` |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。
