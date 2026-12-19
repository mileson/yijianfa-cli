---
name: yijianfa-wordpress
description: 一键发 自建 WordPress 的文章参数、目标选择和填入检查。
---

# 自建 WordPress 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 文章 `article`

`yijianfa guide --platform wordpress --type article` · 正式包保留，先核实连接 · 只保存草稿

仅保存草稿。核对媒体上传与正文嵌入，分类和特色图需在站点检查。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.wordpress.options.authorId` | 核实授权 | 作者 ID，正整数，核实当前账号编号。请核对草稿实际保存值。仅填入。 |
| `data.extra.wordpress.options.categoryIds` | 满足条件时 | 分类 ID，正整数数组，核实当前账号目录。请核对草稿实际保存值。仅填入。 |
| `data.extra.wordpress.options.excerpt` | 满足条件时 | 摘要，非空文本。请核对草稿实际保存值。仅填入。 |
| `data.extra.wordpress.options.comments` | 核实授权 | 允许评论，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |
| `data.extra.wordpress.options.pings` | 核实授权 | 允许引用通知，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　根据编辑器核对别名、标签、特色图、可见性和排期。只保存草稿。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。
