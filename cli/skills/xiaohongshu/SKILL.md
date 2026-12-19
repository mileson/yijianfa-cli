---
name: yijianfa-xiaohongshu
description: 一键发 小红书 的图文、短视频参数、目标选择和填入检查。
---

# 小红书 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 图文 `imageText`

`yijianfa guide --platform xiaohongshu --type imageText` · 按字段和发布回执核实结果

分别判断笔记合集、群聊、内容来源、原创和地点。按首图与系列选题写标题。

标题 20（按小红书标题权重计数），正文含标签 1000（码点，不计换行），一键发标签上限 10 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `assets.media` | 必填 | 至少一张图片，按阅读顺序排列，首图与标题呼应。 |
| `data.content` | 据内容选 | 按图片顺序组织正文，检查首段和话题。<br>后备字段 `data.description` |
| `data.title` | 据内容选 | 结合正文、首图和受众拟标题，检查平台呈现位置。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.xiaohongshu.collection` | 查候选 | 查看当前账号完整合集，优先同系列、同受众且主题最贴近的一项。无匹配不新建，核对是否继承默认合集。<br>后备字段 `data.extra.publishDestinations.collection`<br>`yijianfa targets --platform xiaohongshu --kind collection --type imageText` |
| `data.extra.xiaohongshu.group` | 查候选 | 只在分发范围获授权时从完整群名中选择，核对受众。不要凭视频主题自动扩大分发范围。<br>后备字段 `data.extra.publishDestinations.group`<br>`yijianfa targets --platform xiaohongshu --kind group --type imageText` |
| `data.extra.xiaohongshu.contentDeclaration` | 查候选 | 按真实来源选完整声明路径，写入字符串。来源转载与原创开启冲突。拍摄信息只用于自主拍摄。<br>后备字段 `data.extra.publishDestinations.contentDeclaration`<br>`yijianfa targets --platform xiaohongshu --kind contentDeclaration --type imageText` |
| `data.extra.xiaohongshu.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform xiaohongshu --kind location --type imageText --query "<已核实地点>"` |
| `data.extra.xiaohongshu.personalDeclaration` | 核实授权 | 原创声明（开启）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.extra.xiaohongshu.shootLocation` | 满足条件时 | 仅自主拍摄时提供真实拍摄地点关键词，与公开发布地点分开。 |
| `data.extra.xiaohongshu.shootDate` | 满足条件时 | 仅自主拍摄且日期已知时填 YYYY-MM-DD，不能晚于今天。 |
| `data.publishTime` | 核实授权 | 仅有定时指令时填北京时间 YYYY-MM-DD HH:mm。需提前 1 小时至 14 天。 |
| `data.extra.xiaohongshu.options.visibility` | 核实授权 | 可见范围，公开可见、仅自己可见、仅互关好友可见。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.xiaohongshu.options.allowTextCopy` | 核实授权 | 允许正文复制，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对原创须知、可见范围和图片内容声明。视频章节不适用于图文。

**填入后核对**　检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。

## 短视频 `shortVideo`

`yijianfa guide --platform xiaohongshu --type shortVideo` · 按字段和发布回执核实结果

先读视频、字幕和封面，再匹配合集和群聊。原创、内容来源和拍摄信息分开核实。

标题 20（按小红书标题权重计数），简介含标签 1000（码点，不计换行），一键发标签上限 10 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。<br>后备字段 `data.content` |
| `assets.cover` | 据内容选 | 单封面位。只传横版图时自动用作主封面，两者同传时用普通封面。<br>后备字段 `assets.horizontalCover` |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.xiaohongshu.collection` | 查候选 | 查看当前账号完整合集，优先同系列、同受众且主题最贴近的一项。无匹配不新建，核对是否继承默认合集。<br>后备字段 `data.extra.publishDestinations.collection`<br>`yijianfa targets --platform xiaohongshu --kind collection --type shortVideo` |
| `data.extra.xiaohongshu.group` | 查候选 | 只在分发范围获授权时从完整群名中选择，核对受众。不要凭视频主题自动扩大分发范围。<br>后备字段 `data.extra.publishDestinations.group`<br>`yijianfa targets --platform xiaohongshu --kind group --type shortVideo` |
| `data.extra.xiaohongshu.contentDeclaration` | 查候选 | 按真实来源选完整声明路径，写入字符串。来源转载与原创开启冲突。拍摄信息只用于自主拍摄。<br>后备字段 `data.extra.publishDestinations.contentDeclaration`<br>`yijianfa targets --platform xiaohongshu --kind contentDeclaration --type shortVideo` |
| `data.extra.xiaohongshu.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform xiaohongshu --kind location --type shortVideo --query "<已核实地点>"` |
| `data.extra.xiaohongshu.personalDeclaration` | 核实授权 | 原创声明（开启）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.extra.xiaohongshu.shootLocation` | 满足条件时 | 仅自主拍摄时提供真实拍摄地点关键词，与公开发布地点分开。 |
| `data.extra.xiaohongshu.shootDate` | 满足条件时 | 仅自主拍摄且日期已知时填 YYYY-MM-DD，不能晚于今天。 |
| `data.publishTime` | 核实授权 | 仅有定时指令时填北京时间 YYYY-MM-DD HH:mm。需提前 1 小时至 14 天。 |
| `data.extra.xiaohongshu.options.visibility` | 核实授权 | 可见范围，公开可见、仅自己可见、仅互关好友可见。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.xiaohongshu.options.chapters` | 满足条件时 | 视频章节，视频至少 15 秒。对象含可选 summary 和 items 数组，按时间递增。每项填整数 seconds、title（最多 11 字）和可选 description。总结和描述各限 100 字，填入后人工保存。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　上传后检查时长、章节、投票、活动、关联直播和商业组件。章节需在编辑页确认保存。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
