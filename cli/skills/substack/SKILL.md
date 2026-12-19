---
name: yijianfa-substack
description: 一键发 Substack 的动态、文章参数、目标选择和填入检查。
---

# Substack 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 动态 `dynamic`

`yijianfa guide --platform substack --type dynamic` · 正式包保留，先核实连接 · 按字段和发布回执核实结果

短帖入口使用正文与附件。需要标题、封面与完整排版时另查文章入口。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.content` | 至少一项 | 正文与媒体至少提供一项。正文写清上下文，检查合并后的标签。 |
| `assets.media` | 至少一项 | 与正文至少提供一项。根据内容选择附件并核对顺序。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　逐项核对提及的作者、引用来源和附言。

**填入后核对**　核对正文、话题、附件数量与顺序，指定圈子或小组时逐字比对目标名称。

## 文章 `article`

`yijianfa guide --platform substack --type article` · 人工完成发布

文章需核对封面和内联图片，订阅分发设置留在编辑页确认。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.substack.options.audience` | 查候选 | Audience，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform substack --kind options.audience --type article` |
| `data.extra.substack.options.comments` | 查候选 | Comments，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform substack --kind options.comments --type article` |
| `data.extra.substack.options.notify` | 核实授权 | Send via email and Substack app inbox，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　分别核实收件受众、应用通知、邮件投递与定时时区。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。
