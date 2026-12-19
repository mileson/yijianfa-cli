---
name: yijianfa-aliyun
description: 一键发 阿里云 的文章参数、目标选择和填入检查。
---

# 阿里云 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 文章 `article`

`yijianfa guide --platform aliyun --type article` · 人工完成发布

按 Markdown 组织技术步骤，单列摘要，检查图片替换和代码块。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.digest` | 据内容选 | 单列摘要，概括读者能获得的信息。 |
| `data.markdownMode` | 据内容选 | 有 Markdown 原稿且编辑器匹配时设 true，检查代码块和图片。 |
| `data.markdownContent` | 满足条件时 | 启用 Markdown 时提供源文本，缺省检查 rawContent。<br>后备字段 `data.rawContent` |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.aliyun.options.source` | 查候选 | 文章类型，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform aliyun --kind options.source --type article` |
| `data.extra.aliyun.options.circle` | 查候选 | 技术圈，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform aliyun --kind options.circle --type article` |
| `data.extra.aliyun.options.tag` | 查候选 | 文章标签，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform aliyun --kind options.tag --type article` |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。
