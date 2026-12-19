---
name: yijianfa-x
description: 一键发 X / X(Premium) 的动态、文章、短视频参数、目标选择和填入检查。
---

# X / X(Premium) 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

文章另读[内联图片与草稿规则](../x-article/SKILL.md)。

## 动态 `dynamic`

`yijianfa guide --platform x --type dynamic` · 按字段和发布回执核实结果

纯静态图片最多 10 个附件，含 GIF 或其他媒体最多 4 个。标题信息写进首句。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.content` | 至少一项 | 正文与媒体至少提供一项。正文写清上下文，检查合并后的标签。 |
| `assets.media` | 至少一项 | 与正文至少提供一项。全为静态图最多 10 张，其他情况最多 4 个附件。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.x.options.replies` | 查候选 | 谁可以回复，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform x --kind options.replies --type dynamic` |
| `data.extra.x.options.altText` | 满足条件时 | 替代文字，非空文本。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　逐图核对替代文字。投票选项、截止时间、定时和回复对象需分别确认。

**填入后核对**　核对正文、话题、附件数量与顺序，指定圈子或小组时逐字比对目标名称。

## 文章 `article`

`yijianfa guide --platform x --type article` · 按字段和发布回执核实结果

新文按图片文件名匹配内联图片，超过 25 张将保留占位。已有草稿发布与补图分别处理，详见 x-article。

标题 100（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 新文章标题，核对标题栏，避免在正文开头重复。 |
| `data.content` | 必填 | 新文章正文 HTML。核对段落、链接及图片位置。 |
| `assets.cover` | 必填 | 新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。 |
| `data.rawContent` | 据内容选 | 保留与正文对应的原文，便于校对。Markdown 模式可作源文本。 |
| `assets.media` | 据内容选 | 正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。 |
| `data.xArticleCaption` | 据内容选 | 可选发布说明，按 256 加权长度准备，发布前读回。<br>后备字段 `data.description` |
| `data.xArticleDraft` | 特定操作 | 仅发布已有草稿时用 ID 或编辑页链接。只选 X，省略新文标题、正文、标签和所有素材。 |
| `data.xArticleRepairDraft` | 特定操作 | 仅限连接明确支持时用 fill 补图。只选 X，传草稿 ID 或编辑页链接、原标题、原文及图片，不传说明。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。随正文处理，站内分类需另核对。 |
| `data.extra.x.options.audience` | 查候选 | Audience，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform x --kind options.audience --type article` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。

## 短视频 `shortVideo`

`yijianfa guide --platform x --type shortVideo` · 按字段和发布回执核实结果

标题、简介和标签合成帖子正文，避免首句重复。不支持独立封面或定时。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.title` | 必填 | 准备短标题。即使只用于上传文件名也要填写。 |
| `assets.media` | 必填 | 提供对应成片，每次一条视频，核对文件与字幕。 |
| `data.description` | 据内容选 | 按视频画面、字幕和候选结果写简介，检查合并后的话题。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.x.options.replies` | 查候选 | 谁可以回复，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform x --kind options.replies --type shortVideo` |
| `data.extra.x.options.allowDownloads` | 核实授权 | Allow video to be downloaded，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　逐条核对字幕文件、下载权限、回复范围、排期与时区。

**填入后核对**　确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。
