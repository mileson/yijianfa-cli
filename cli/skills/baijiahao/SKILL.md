---
name: yijianfa-baijiahao
description: 一键发 百家号 的动态、文章、短视频参数、目标选择和填入检查。
---

# 百家号 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 动态 `dynamic`

`yijianfa guide --platform baijiahao --type dynamic` · 正式包保留，先核实连接 · 按字段和发布回执核实结果

动态使用正文和配图。文章的封面与摘要处理不适用于动态。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.content` | 至少一项 | 正文与媒体至少提供一项。正文写清上下文，检查合并后的标签。 |
| `assets.media` | 至少一项 | 与正文至少提供一项。根据内容选择附件并核对顺序。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.baijiahao.options.topic` | 查候选 | 话题，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform baijiahao --kind options.topic --type dynamic` |
| `data.extra.baijiahao.options.activity` | 查候选 | 参与活动，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform baijiahao --kind options.activity --type dynamic` |
| `data.extra.baijiahao.options.location` | 查候选 | 添加地点，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform baijiahao --kind options.location --type dynamic` |
| `data.extra.baijiahao.options.music` | 查候选 | 配乐，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform baijiahao --kind options.music --type dynamic` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核实动态的配乐、排期、话题和活动。

**填入后核对**　核对正文、话题、附件数量与顺序，指定圈子或小组时逐字比对目标名称。

## 文章 `article`

`yijianfa guide --platform baijiahao --type article` · 按字段和发布回执核实结果

标题和普通封面单独处理，编辑页及草稿路径均不能保证写入独立摘要。

标题 64（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.baijiahao.options.aiGenerated` | 核实授权 | AI 生成声明，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |
| `data.extra.baijiahao.options.reward` | 核实授权 | 赞赏，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |
| `data.extra.baijiahao.options.tts` | 核实授权 | 智能朗读，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |
| `data.extra.baijiahao.options.allowRepost` | 核实授权 | 允许转载，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |
| `data.extra.baijiahao.options.ttv` | 核实授权 | 图文转视频，true 或 false，省略沿用原设置。请核对草稿实际保存值。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核实封面张数、活动、来源与首发声明。草稿接口不可用时在编辑页逐项核对。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。

## 短视频 `shortVideo`

`yijianfa guide --platform baijiahao --type shortVideo` · 按字段和发布回执核实结果

上传后仅在明确匹配的独立输入框中填写并读回标题、简介与标签，核对两种封面。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。 |
| `assets.cover` | 据内容选 | 准备适合普通封面位的画面，与横版分别核对。 |
| `assets.horizontalCover` | 据内容选 | 另选横版构图，检查横版预览。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　逐项检查视频标题、简介、标签。上传文件名不能证明各字段已写入。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
