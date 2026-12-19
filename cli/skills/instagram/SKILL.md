---
name: yijianfa-instagram
description: 一键发 Instagram 的图文参数、目标选择和填入检查。
---

# Instagram 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 图文 `imageText`

`yijianfa guide --platform instagram --type imageText` · 按字段和发布回执核实结果

没有独立标题，把重点写进说明首行，检查图片顺序与合并后的话题数量。

正文含标签 2200（码点），一键发标签上限 5 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `assets.media` | 必填 | 至少一张图片，按阅读顺序排列，首图与标题呼应。 |
| `data.content` | 据内容选 | 按图片顺序组织正文，检查首段和话题。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.instagram.options.altText` | 满足条件时 | 替代文字，非空文本。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。 |
| `data.extra.instagram.options.location` | 查候选 | 添加地点，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform instagram --kind options.location --type imageText` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　多图分别填写替代文字。单个输入框无法代表整组图片。

**填入后核对**　检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。
