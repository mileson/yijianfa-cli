---
name: yijianfa-jike
description: 一键发 即刻 的动态参数、目标选择和填入检查。
---

# 即刻 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 动态 `dynamic`

`yijianfa guide --platform jike --type dynamic` · 按字段和发布回执核实结果

先找读者所在的圈子，定稿后按正文复查推荐。直接发布必须核对圈名。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.content` | 至少一项 | 正文与媒体至少提供一项。正文写清上下文，检查合并后的标签。 |
| `assets.media` | 至少一项 | 与正文至少提供一项。图片或视频，最多 9 个。 |
| `data.extra.jike.topic` | 查候选 | 可另加 --content 传定稿查推荐，和 --query 分开。写入 items[].value 的完整圈名。<br>`yijianfa targets --platform jike` |
| `data.publishGuard.expectedTargets.jike` | 直接发布 | 直接发布必须与已选圈名一致。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　检查圈子、链接预览及提及对象。正文中的名字不代表已选中对应用户。

**填入后核对**　核对正文、话题、附件数量与顺序，指定圈子或小组时逐字比对目标名称。
