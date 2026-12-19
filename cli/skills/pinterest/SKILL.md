---
name: yijianfa-pinterest
description: 一键发 Pinterest 的图文参数、目标选择和填入检查。
---

# Pinterest 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 图文 `imageText`

`yijianfa guide --platform pinterest --type imageText` · 按字段和发布回执核实结果

分别准备 Pin 标题、图片、说明。画板需在页面核对，不能用合集参数代替。

标题 100（码点），正文含标签 800（码点），一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `assets.media` | 必填 | 至少一张图片，按阅读顺序排列，首图与标题呼应。 |
| `data.content` | 据内容选 | 按图片顺序组织正文，检查首段和话题。 |
| `data.title` | 据内容选 | 结合正文、首图和受众拟标题，检查平台呈现位置。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.pinterest.options.board` | 查候选 | Board，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform pinterest --kind options.board --type imageText` |
| `data.extra.pinterest.options.link` | 满足条件时 | 链接，完整 HTTP 或 HTTPS 地址。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.pinterest.options.altText` | 满足条件时 | 替代文字，非空文本。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.pinterest.options.topic` | 查候选 | Tagged topics，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform pinterest --kind options.topic --type imageText` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核实画板分区、目的链接、替代文字及排期。

**填入后核对**　检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。
