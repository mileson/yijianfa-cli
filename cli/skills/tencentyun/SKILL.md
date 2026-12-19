---
name: yijianfa-tencentyun
description: 一键发 腾讯云 的文章参数、目标选择和填入检查。
---

# 腾讯云 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 文章 `article`

`yijianfa guide --platform tencentyun --type article` · 人工完成发布

核对 Markdown 正文、摘要与封面，保留正确的代码缩进。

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
| `data.extra.tencentyun.options.categoryIds` | 满足条件时 | 分类 ID，正整数数组，核实当前账号目录。请核对草稿实际保存值。仅填入。 |
| `data.extra.tencentyun.options.tagIds` | 满足条件时 | 标签 ID，正整数数组，核实当前账号目录。请核对草稿实际保存值。仅填入。 |
| `data.extra.tencentyun.options.columnIds` | 满足条件时 | 专栏 ID，正整数数组，核实当前账号目录。请核对草稿实际保存值。仅填入。 |
| `data.extra.tencentyun.options.sourceType` | 核实授权 | 来源编号，正整数，核实当前账号编号。请核对草稿实际保存值。仅填入。 |
| `data.extra.tencentyun.options.comments` | 核实授权 | 允许评论，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　从本账号编辑页核实分类、专栏、标签和来源编号，不能从展示顺序推算。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。
