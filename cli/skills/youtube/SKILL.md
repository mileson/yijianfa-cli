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
| `data.extra.youtube.options.visibility` | 查候选 | 可见范围，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youtube --kind options.visibility --type shortVideo` |
| `data.extra.youtube.options.category` | 查候选 | 分类，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youtube --kind options.category --type shortVideo` |
| `data.extra.youtube.options.playlist` | 查候选 | Playlists，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youtube --kind options.playlist --type shortVideo` |
| `data.extra.youtube.options.language` | 查候选 | Video language，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youtube --kind options.language --type shortVideo` |
| `data.extra.youtube.options.license` | 查候选 | License，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youtube --kind options.license --type shortVideo` |
| `data.extra.youtube.options.audience` | 查候选 | Audience，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youtube --kind options.audience --type shortVideo` |
| `data.extra.youtube.options.alteredContent` | 查候选 | Altered content，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youtube --kind options.alteredContent --type shortVideo` |
| `data.extra.youtube.options.embedding` | 核实授权 | Allow embedding，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.youtube.options.notify` | 核实授权 | Publish to subscriptions feed and notify subscribers，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.youtube.options.chapters` | 核实授权 | Allow automatic chapters and key moments，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.youtube.options.ratings` | 核实授权 | Show how many viewers like this video，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.youtube.options.comments` | 查候选 | Comments，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youtube --kind options.comments --type shortVideo` |
| `data.extra.youtube.options.remix` | 查候选 | Shorts remixing，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform youtube --kind options.remix --type shortVideo` |
| `data.extra.youtube.options.recordingDate` | 满足条件时 | Recording date，YYYY-MM-DD。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.youtube.options.recordingLocation` | 满足条件时 | Video location，非空文本。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.youtube.options.paidPromotion` | 核实授权 | My video contains paid promotion like a product placement, sponsorship or endorsement，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对原生关键词、受众、年龄限制、字幕文件、推广声明、合成内容、定时与时区。多选列表需核对全部已选项。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
