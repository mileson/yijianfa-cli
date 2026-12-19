---
name: yijianfa-bilibili
description: 一键发 B站 的动态、文章、短视频参数、目标选择和填入检查。
---

# B站 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 动态 `dynamic`

`yijianfa guide --platform bilibili --type dynamic` · 按字段和发布回执核实结果

可单独填动态标题，注意和正文首句去重。专栏封面不适用于动态。

标题 20（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.content` | 至少一项 | 正文与媒体至少提供一项。正文写清上下文，检查合并后的标签。 |
| `assets.media` | 至少一项 | 与正文至少提供一项。根据内容选择附件并核对顺序。 |
| `data.title` | 据内容选 | 结合正文、首图和受众拟标题，检查平台呈现位置。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.bilibili.options.topic` | 查候选 | 话题，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform bilibili --kind options.topic --type dynamic` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　商单需要账号资格和明确授权，勿从正文推断。

**填入后核对**　核对正文、话题、附件数量与顺序，指定圈子或小组时逐字比对目标名称。

## 文章 `article`

`yijianfa guide --platform bilibili --type article` · 按字段和发布回执核实结果

专栏按文章正文核算长度。使用普通封面，摘要要点放入首段。

标题 50（UTF-16 单元），文章含标签 100000（码点），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.bilibili.options.visibility` | 查候选 | 可见范围，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform bilibili --kind options.visibility --type article` |
| `data.extra.bilibili.options.comments` | 核实授权 | 允许评论，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.bilibili.options.curatedComments` | 核实授权 | 精选评论，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.bilibili.options.topic` | 查候选 | 话题，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform bilibili --kind options.topic --type article` |
| `data.extra.bilibili.options.declaration` | 查候选 | 创作声明，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform bilibili --kind options.declaration --type article` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对定时、置顶视频、原生话题和评论权限。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。

## 短视频 `shortVideo`

`yijianfa guide --platform bilibili --type shortVideo` · 按字段和发布回执核实结果

横版封面优先，只有一个封面位。核对投稿标签、分区和创作声明。

标题 80（UTF-16 单元），简介 2000（UTF-16 单元），一键发标签上限 10 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。 |
| `assets.cover` | 据内容选 | 选与画幅匹配的普通封面，核对最终裁切。 |
| `assets.horizontalCover` | 据内容选 | 与普通封面共用一个位置，按画幅和平台优先级选一张。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.bilibili.personalDeclaration` | 核实授权 | 创作声明（个人观点，仅供参考）。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。<br>后备字段 `data.personalDeclaration` |
| `data.extra.bilibili.options.declaration` | 核实授权 | 创作声明，内容无需标注、含AI生成内容、含虚构演绎内容、内容含营销信息、个人观点，仅供参考、内容为转载。依事实选择，与个人声明开关择一。仅填入。 |
| `data.extra.bilibili.options.category` | 查候选 | 分区，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform bilibili --kind category --type shortVideo` |
| `data.extra.bilibili.options.collection` | 查候选 | 加入合集，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform bilibili --kind collection --type shortVideo` |
| `data.extra.bilibili.options.visibility` | 核实授权 | 可见范围，公开可见、仅自己可见。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.bilibili.options.allowRemix` | 核实授权 | 允许二创，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.bilibili.options.disableDanmaku` | 核实授权 | 关闭弹幕，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.bilibili.options.disableComments` | 核实授权 | 关闭评论，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.bilibili.options.curatedComments` | 核实授权 | 开启精选评论，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.bilibili.options.topic` | 查候选 | 话题，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform bilibili --kind options.topic --type shortVideo` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　上传后展开更多设置，核实定时、水印、分节、稿件来源、二创、章节、字幕和粉丝动态。以当前账号实际加载的目录为准。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
