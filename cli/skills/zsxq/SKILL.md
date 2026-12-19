---
name: yijianfa-zsxq
description: 一键发 知识星球 的动态、文章参数、目标选择和填入检查。
---

# 知识星球 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 动态 `dynamic`

`yijianfa guide --platform zsxq --type dynamic` · 按字段和发布回执核实结果

先选星球再定会员可读的上下文。多个星球按选择顺序处理，逐个核对结果。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.content` | 至少一项 | 正文与媒体至少提供一项。正文写清上下文，检查合并后的标签。 |
| `assets.media` | 至少一项 | 与正文至少提供一项。最多 9 张图片。 |
| `data.extra.zsxq.groupId` | 查候选 | 单个星球用 items[].id 字符串。先核对目标星球和可见范围。<br>`yijianfa targets --platform zsxq` |
| `data.extra.zsxq.groupIds` | 查候选 | 多个已授权星球按顺序填 items[].id 字符串数组，与 groupId 择一。<br>`yijianfa targets --platform zsxq` |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.zsxq.options.column` | 查候选 | 专栏，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform zsxq --kind options.column --type dynamic` |
| `data.extra.zsxq.options.tag` | 查候选 | 标签，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform zsxq --kind options.tag --type dynamic` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　核对正文、话题、附件数量与顺序，指定圈子或小组时逐字比对目标名称。

## 文章 `article`

`yijianfa guide --platform zsxq --type article` · 按字段和发布回执核实结果

文章只选一个星球。没有独立摘要入口，核对正文和星球归属。

标题 60（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.extra.zsxq.groupId` | 查候选 | 取一个 items[].id 字符串，文章不能用动态的 groupIds。<br>`yijianfa targets --platform zsxq` |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.zsxq.options.column` | 查候选 | 专栏，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform zsxq --kind options.column --type article` |
| `data.extra.zsxq.options.tag` | 查候选 | 标签，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform zsxq --kind options.tag --type article` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。
