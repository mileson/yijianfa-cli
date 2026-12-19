---
name: yijianfa-reddit
description: 一键发 Reddit 的图文参数、目标选择和填入检查。
---

# Reddit 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 图文 `imageText`

`yijianfa guide --platform reddit --type imageText` · 按字段和发布回执核实结果

先核对目标社区和发帖要求，再为该社区写标题，检查媒体和正文是否同时保留。

标题 300（UTF-16 单元），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `assets.media` | 必填 | 至少一张图片，按阅读顺序排列，首图与标题呼应。 |
| `data.content` | 据内容选 | 按图片顺序组织正文，检查首段和话题。 |
| `data.title` | 据内容选 | 结合正文、首图和受众拟标题，检查平台呈现位置。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.reddit.topic` | 页面核实 | 按 r/社区名 填写，名称为 1 至 21 位字母、数字或下划线。核对页面地址和选择器，当前无 targets 目录。 |
| `data.extra.reddit.options.flair` | 查候选 | Flair，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform reddit --kind options.flair --type imageText` |
| `data.extra.reddit.options.spoiler` | 核实授权 | Spoiler，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.reddit.options.nsfw` | 核实授权 | NSFW，true 或 false，省略沿用原设置。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。

**填入后核对**　检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。
