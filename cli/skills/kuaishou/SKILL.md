---
name: yijianfa-kuaishou
description: 一键发 快手 的图文、短视频参数、目标选择和填入检查。
---

# 快手 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 图文 `imageText`

`yijianfa guide --platform kuaishou --type imageText` · 人工完成发布

标题作为描述首段，与正文、话题共用篇幅。检查作者声明、热点、音乐、可见范围和定时，人工确认发布。图文页未核实合集入口。

标题、正文及标签 500（UTF-16 单元），一键发标签上限 4 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `assets.media` | 必填 | 至少一张图片，按阅读顺序排列，首图与标题呼应。 |
| `data.content` | 据内容选 | 按图片顺序组织正文，检查首段和话题。<br>后备字段 `data.description` |
| `data.title` | 据内容选 | 结合正文、首图和受众拟标题，检查平台呈现位置。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.kuaishou.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform kuaishou --kind location --type imageText --query "<已核实地点>"` |
| `data.extra.kuaishou.personalDeclaration` | 核实授权 | 作者声明（个人观点，仅供参考）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.publishTime` | 核实授权 | 仅有定时指令时填北京时间 YYYY-MM-DD HH:mm。核对页面可选时间。<br>后备字段 `data.extra.kuaishou.publishTime` |
| `data.extra.kuaishou.options.visibility` | 核实授权 | 查看权限，所有人可见、好友可见、仅自己可见。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.kuaishou.options.declaration` | 核实授权 | 作者声明，内容为AI生成、演绎情节，仅供娱乐、个人观点，仅供参考、素材来源于网络。依事实选择，与个人声明开关择一。仅填入。 |
| `data.extra.kuaishou.options.hotTopic` | 查候选 | 关联热点，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform kuaishou --kind options.hotTopic --type imageText` |
| `data.extra.kuaishou.options.music` | 核实授权 | 添加音乐，核实授权后传含 title 与 artist 的对象，曲名和歌手必须与同一条候选完全一致。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。

## 短视频 `shortVideo`

`yijianfa guide --platform kuaishou --type shortVideo` · 按字段和发布回执核实结果

先查视频合集。上传前无入口时等编辑页就绪再查，确认加入的是同一系列。标题、简介与话题用空行分隔，只用普通封面。

标题、简介及标签 500（UTF-16 单元），一键发标签上限 4 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。<br>后备字段 `data.content` |
| `assets.cover` | 据内容选 | 单封面位。只传横版图时自动用作主封面，两者同传时用普通封面。<br>后备字段 `assets.horizontalCover` |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.kuaishou.collection` | 查候选 | 查看当前账号完整合集，优先同系列、同受众且主题最贴近的一项。无匹配不新建，核对是否继承默认合集。<br>后备字段 `data.extra.publishDestinations.collection`<br>`yijianfa targets --platform kuaishou --kind collection --type shortVideo` |
| `data.extra.kuaishou.location` | 地点关键词 | 用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。<br>后备字段 `data.extra.publishDestinations.location`<br>`yijianfa targets --platform kuaishou --kind location --type shortVideo --query "<已核实地点>"` |
| `data.extra.kuaishou.personalDeclaration` | 核实授权 | 作者声明（个人观点，仅供参考）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.extra.kuaishou.allowDownload` | 核实授权 | 下载权限须遵循用户授权，传布尔值，未指定沿用偏好。<br>后备字段 `data.allowDownload` |
| `data.publishTime` | 核实授权 | 仅有定时指令时填北京时间 YYYY-MM-DD HH:mm。核对页面可选时间。<br>后备字段 `data.extra.kuaishou.publishTime` |
| `data.extra.kuaishou.options.declaration` | 核实授权 | 作者声明，内容为AI生成、演绎情节，仅供娱乐、个人观点，仅供参考、素材来源于网络。依事实选择，与个人声明开关择一。 |
| `data.extra.kuaishou.options.allowDuet` | 核实授权 | 允许别人跟我拍同框，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。 |
| `data.extra.kuaishou.options.showInCity` | 核实授权 | 作品展示在同城页，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。 |
| `data.extra.kuaishou.options.visibility` | 核实授权 | 查看权限，所有人可见、好友可见、仅自己可见。只在编辑器有唯一可用控件时尝试，未读回需手动核实。 |
| `data.extra.kuaishou.options.hotTopic` | 查候选 | 关联热点，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。<br>`yijianfa targets --platform kuaishou --kind options.hotTopic --type shortVideo` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　上传后核实加入合集入口。侧栏的创建合集和合集管理不代表本作品可加入合集。核对活动、作者服务和同城展示范围。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
