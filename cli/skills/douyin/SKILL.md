---
name: yijianfa-douyin
description: 一键发 抖音 / 抖音发文章 的图文、文章、短视频参数、目标选择和填入检查。
---

# 抖音 / 抖音发文章 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 图文 `imageText`

`yijianfa guide --platform douyin --type imageText` · 按字段和发布回执核实结果

先选图文所属系列，按首图确定标题。分别核对图文保存权限、可见范围、音乐版权与定时发布。

标题 20（UTF-16 单元），正文含标签 1000（UTF-16 单元），一键发标签上限 5 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `assets.media` | 必填 | 至少一张图片，按阅读顺序排列，首图与标题呼应。 |
| `data.content` | 据内容选 | 按图片顺序组织正文，检查首段和话题。<br>后备字段 `data.description` |
| `data.title` | 据内容选 | 结合正文、首图和受众拟标题，检查平台呈现位置。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.douyin.collection` | 查候选 | 查看当前账号完整合集，优先同系列、同受众且主题最贴近的一项。无匹配不新建，核对是否继承默认合集。<br>后备字段 `data.extra.publishDestinations.collection`<br>`yijianfa targets --platform douyin --kind collection --type imageText` |
| `data.extra.douyin.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform douyin --kind location --type imageText --query "<已核实地点>"` |
| `data.extra.douyin.personalDeclaration` | 核实授权 | 自主声明（内容为个人观点或见解）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.extra.douyin.allowDownload` | 核实授权 | 下载权限须遵循用户授权，传布尔值，未指定沿用偏好。<br>后备字段 `data.allowDownload` |
| `data.publishTime` | 核实授权 | 仅有定时指令时填北京时间 YYYY-MM-DD HH:mm。核对页面可选时间。<br>后备字段 `data.extra.douyin.publishTime` |
| `data.extra.douyin.options.visibility` | 核实授权 | 谁可以看，公开、好友可见、仅自己可见。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.douyin.options.declaration` | 核实授权 | 自主声明，内容由AI生成、内容为个人观点或见解、内容为转载信息、内容含营销推广信息、虚构演绎，仅供娱乐、无需添加自主声明。依事实选择，与个人声明开关择一。仅填入。 |
| `data.extra.douyin.options.music` | 查候选 | 选择音乐，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform douyin --kind options.music --type imageText` |
| `data.extra.douyin.options.hotTopic` | 查候选 | 关联热点，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform douyin --kind options.hotTopic --type imageText` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核实配乐授权与可见范围。检查图文页的排期和额外分发。

**填入后核对**　检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。

## 文章 `article`

`yijianfa guide --platform douyin --type article` · 人工完成发布

正文图片放在 HTML 中，独立摘要优先。填入后人工核对并发布。

标题 30（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 页面核实 | 不单独上传正文媒体。将可访问的图片嵌入正文 HTML，核对页面显示。 |
| `data.digest` | 据内容选 | 单列摘要，概括读者能获得的信息。<br>后备字段 `data.description` |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.douyin.options.topic` | 查候选 | 话题，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform douyin --kind options.topic --type article` |
| `data.extra.douyin.options.visibility` | 查候选 | 可见范围，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform douyin --kind options.visibility --type article` |
| `data.extra.douyin.options.music` | 查候选 | 配乐，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform douyin --kind options.music --type article` |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　检查文章头图、配乐许可及定时发布。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。

## 短视频 `shortVideo`

`yijianfa guide --platform douyin --type shortVideo` · 按字段和发布回执核实结果

先按视频主题选系列，分开评估竖版和横版封面。下载权限与作者声明各自判断。

标题 30（UTF-16 单元），简介含标签 1000（UTF-16 单元），一键发标签上限 5 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。<br>后备字段 `data.content` |
| `assets.cover` | 据内容选 | 准备适合普通封面位的画面，与横版分别核对。 |
| `assets.horizontalCover` | 据内容选 | 另选横版构图，检查横版预览。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.douyin.collection` | 查候选 | 查看当前账号完整合集，优先同系列、同受众且主题最贴近的一项。无匹配不新建，核对是否继承默认合集。<br>后备字段 `data.extra.publishDestinations.collection`<br>`yijianfa targets --platform douyin --kind collection --type shortVideo` |
| `data.extra.douyin.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform douyin --kind location --type shortVideo --query "<已核实地点>"` |
| `data.extra.douyin.personalDeclaration` | 核实授权 | 自主声明（内容为个人观点或见解）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.extra.douyin.allowDownload` | 核实授权 | 下载权限须遵循用户授权，传布尔值，未指定沿用偏好。<br>后备字段 `data.allowDownload` |
| `data.publishTime` | 核实授权 | 仅有定时指令时填北京时间 YYYY-MM-DD HH:mm。核对页面可选时间。<br>后备字段 `data.extra.douyin.publishTime` |
| `data.extra.douyin.options.declaration` | 核实授权 | 自主声明，内容由AI生成、内容为个人观点或见解、内容为转载信息、内容含营销推广信息、虚构演绎，仅供娱乐、无需添加自主声明。依事实选择，与个人声明开关择一。仅填入。 |
| `data.extra.douyin.options.visibility` | 核实授权 | 谁可以看，公开、好友可见、仅自己可见。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.douyin.options.hotTopic` | 查候选 | 关联热点，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform douyin --kind options.hotTopic --type shortVideo` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核实同时发布的目标、活动、音乐和商业组件。跨平台分发需单独授权。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
