---
name: yijianfa-tiktok
description: 一键发 TikTok 的短视频参数、目标选择和填入检查。
---

# TikTok 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 短视频 `shortVideo`

`yijianfa guide --platform tiktok --type shortVideo` · 按字段和发布回执核实结果

无独立标题框，重点写入 caption，话题计入总长度，优先普通封面。

简介含标签 2200（UTF-16 单元），一键发标签上限 20 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。 |
| `assets.cover` | 据内容选 | 选与画幅匹配的普通封面，核对最终裁切。 |
| `assets.horizontalCover` | 据内容选 | 与普通封面共用一个位置，按画幅和平台优先级选一张。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.tiktok.options.visibility` | 查候选 | 可见范围，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform tiktok --kind options.visibility --type shortVideo` |
| `data.extra.tiktok.options.comments` | 核实授权 | Allow comments，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.tiktok.options.duet` | 核实授权 | Allow Duet，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.tiktok.options.stitch` | 核实授权 | Allow Stitch，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.tiktok.options.aiGenerated` | 核实授权 | AI-generated content，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.tiktok.options.playlist` | 查候选 | Playlist，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform tiktok --kind options.playlist --type shortVideo` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对定时、播放列表权限、合拍与拼接的可用状态。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
