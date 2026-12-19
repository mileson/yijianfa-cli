---
name: yijianfa-kuaishou
description: 一键发 快手 的图文、短视频参数、目标选择和填入检查。
---

# 快手 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 图文 `imageText`

`yijianfa guide --platform kuaishou --type imageText` · 人工完成发布

标题作为描述首段，与正文、话题共用篇幅。填入后需要人工发布。没有合集参数。

标题、正文及标签 500（UTF-16 单元），一键发标签上限 4 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `assets.media` | 必填 | 至少一张图片，按阅读顺序排列，首图与标题呼应。 |
| `data.content` | 据内容选 | 按图片顺序组织正文，检查首段和话题。<br>后备字段 `data.description` |
| `data.title` | 据内容选 | 结合正文、首图和受众拟标题，检查平台呈现位置。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.kuaishou.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform kuaishou --kind location --type imageText --query "<已核实地点>"` |
| `data.extra.kuaishou.personalDeclaration` | 核实授权 | 作者声明（个人观点，仅供参考）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**填入后核对**　检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。

## 短视频 `shortVideo`

`yijianfa guide --platform kuaishou --type shortVideo` · 按字段和发布回执核实结果

标题、简介与话题共用编辑框，用空行分隔。只用普通封面，没有合集参数。

标题、简介及标签 500（UTF-16 单元），一键发标签上限 4 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。<br>后备字段 `data.content` |
| `assets.cover` | 据内容选 | 单封面位。只传横版图时自动用作主封面，两者同传时用普通封面。<br>后备字段 `assets.horizontalCover` |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.kuaishou.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform kuaishou --kind location --type shortVideo --query "<已核实地点>"` |
| `data.extra.kuaishou.personalDeclaration` | 核实授权 | 作者声明（个人观点，仅供参考）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.extra.kuaishou.allowDownload` | 核实授权 | 下载权限须遵循用户授权，传布尔值，未指定沿用偏好。<br>后备字段 `data.allowDownload` |
| `data.publishTime` | 核实授权 | 仅有定时指令时填北京时间 YYYY-MM-DD HH:mm。核对页面可选时间。<br>后备字段 `data.extra.kuaishou.publishTime` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
