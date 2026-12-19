---
name: yijianfa-youku
description: 一键发 优酷 的短视频参数、目标选择和填入检查。
---

# 优酷 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 短视频 `shortVideo`

`yijianfa guide --platform youku --type shortVideo` · 正式包保留，先核实连接 · 按字段和发布回执核实结果

核对视频标题、简介和标签。区分普通封面与横版封面。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。 |
| `assets.cover` | 据内容选 | 准备适合普通封面位的画面，与横版分别核对。 |
| `assets.horizontalCover` | 据内容选 | 另选横版构图，检查横版预览。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.youku.options.category` | 查候选 | 分类，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youku --kind options.category --type shortVideo` |
| `data.extra.youku.options.original` | 核实授权 | 原创，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.youku.options.visibility` | 查候选 | 可见范围，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youku --kind options.visibility --type shortVideo` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
