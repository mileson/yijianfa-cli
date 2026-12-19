---
name: yijianfa-youtube
description: 一键发 Youtube 的短视频参数、目标选择和填入检查。
---

# Youtube 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 短视频 `shortVideo`

`yijianfa guide --platform youtube --type shortVideo` · 按字段和发布回执核实结果

标签计入标题长度，先给标题留空间，再决定保留哪些标签。优先使用横版封面。

标题含标签 100（码点），简介 5000（码点），一键发标签上限 60 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。 |
| `assets.cover` | 据内容选 | 选与画幅匹配的普通封面，核对最终裁切。 |
| `assets.horizontalCover` | 据内容选 | 与普通封面共用一个位置，按画幅和平台优先级选一张。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
