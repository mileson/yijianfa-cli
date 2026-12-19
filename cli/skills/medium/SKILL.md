---
name: yijianfa-medium
description: 一键发 Medium 的文章参数、目标选择和填入检查。
---

# Medium 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 文章 `article`

`yijianfa guide --platform medium --type article` · 人工完成发布

检查排版、标题层级与图片。发布前在编辑页确认话题。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.medium.options.publication` | 查候选 | Publication，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform medium --kind options.publication --type article` |
| `data.extra.medium.options.topic` | 查候选 | Topics，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform medium --kind options.topic --type article` |
| `data.extra.medium.options.previewTitle` | 满足条件时 | Preview title，非空文本。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.medium.options.subtitle` | 满足条件时 | Subtitle，非空文本。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对刊物投稿权限、预览和定时发布。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。
