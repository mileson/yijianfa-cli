---
name: yijianfa-shipinhao
description: 一键发 视频号 的图文、短视频参数、目标选择和填入检查。
---

# 视频号 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 图文 `imageText`

`yijianfa guide --platform shipinhao --type imageText` · 按字段和发布回执核实结果

按图片顺序组织讲述，选择对应图文合集。图文标题与视频短标题限制不同。

标题 22（UTF-16 单元），正文含标签 1000（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `assets.media` | 必填 | 至少一张图片，按阅读顺序排列，首图与标题呼应。 |
| `data.content` | 据内容选 | 按图片顺序组织正文，检查首段和话题。<br>后备字段 `data.description` |
| `data.title` | 据内容选 | 结合正文、首图和受众拟标题，检查平台呈现位置。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.shipinhao.collection` | 查候选 | 查看当前账号完整合集，优先同系列、同受众且主题最贴近的一项。无匹配不新建，核对是否继承默认合集。<br>后备字段 `data.extra.publishDestinations.collection`<br>`yijianfa targets --platform shipinhao --kind collection --type imageText` |
| `data.extra.shipinhao.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform shipinhao --kind location --type imageText --query "<已核实地点>"` |
| `data.extra.shipinhao.personalDeclaration` | 核实授权 | 视频标注（个人观点，仅供参考）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　登录图文编辑页后核对扩展链接、配乐、标注、定时与可见范围。不要借用视频页的枚举。

**填入后核对**　检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。

## 短视频 `shortVideo`

`yijianfa guide --platform shipinhao --type shortVideo` · 按字段和发布回执核实结果

短标题限 16，使用中文、字母、数字和空格。简介另写，检查两种封面。

标题 16（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。<br>后备字段 `data.content` |
| `assets.cover` | 据内容选 | 准备适合普通封面位的画面，与横版分别核对。 |
| `assets.horizontalCover` | 据内容选 | 另选横版构图，检查横版预览。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.shipinhao.collection` | 查候选 | 查看当前账号完整合集，优先同系列、同受众且主题最贴近的一项。无匹配不新建，核对是否继承默认合集。<br>后备字段 `data.extra.publishDestinations.collection`<br>`yijianfa targets --platform shipinhao --kind collection --type shortVideo` |
| `data.extra.shipinhao.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform shipinhao --kind location --type shortVideo --query "<已核实地点>"` |
| `data.extra.shipinhao.personalDeclaration` | 核实授权 | 视频标注（个人观点，仅供参考）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.publishTime` | 核实授权 | 仅有定时指令时填北京时间 YYYY-MM-DD HH:mm。核对页面可选时间。 |
| `data.extra.shipinhao.options.declaration` | 核实授权 | 视频标注，先核对发布页候选，填写唯一匹配的全名。依事实选择，与个人声明开关择一。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　视频标注与声明原创分别核对。原创资格和协议由本人在页面确认。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
