---
name: yijianfa-csdn
description: 一键发 CSDN 的文章参数、目标选择和填入检查。
---

# CSDN 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 文章 `article`

`yijianfa guide --platform csdn --type article` · 按字段和发布回执核实结果

核对摘要、图床替换与封面。分类和站内标签需在编辑页核对。

标题 100（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.digest` | 据内容选 | 单列摘要，概括读者能获得的信息。按 256 的长度上限准备。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.csdn.options.tags` | 满足条件时 | 站内标签，不含逗号的非空字符串数组。请核对草稿实际保存值。仅填入。 |
| `data.extra.csdn.options.categories` | 满足条件时 | 分类专栏，不含逗号的非空字符串数组。请核对草稿实际保存值。仅填入。 |
| `data.extra.csdn.options.source` | 核实授权 | 文章类型，按当前页面核实原始代码，不能用序号或猜测。请核对草稿实际保存值。仅填入。 |
| `data.extra.csdn.options.visibility` | 核实授权 | 阅读范围，按当前页面核实原始代码，不能用序号或猜测。请核对草稿实际保存值。仅填入。 |
| `data.extra.csdn.options.sourceUrl` | 核实授权 | 原文链接，完整 HTTP 或 HTTPS 地址。请核对草稿实际保存值。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。
