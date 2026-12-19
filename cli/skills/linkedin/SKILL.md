---
name: yijianfa-linkedin
description: 一键发 Linkedin 的动态参数、目标选择和填入检查。
---

# Linkedin 发布指南

按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。`assets.*` 表示素材数组中对应的 role。

## 动态 `dynamic`

`yijianfa guide --platform linkedin --type dynamic` · 正式包保留，先核实连接 · 按字段和发布回执核实结果

首段点明面向的职业读者及具体场景，核对附件顺序和换行。

一键发标签上限 7 个。

| 字段 | 处理 | 选择和核对 |
| --- | --- | --- |
| `data.content` | 至少一项 | 正文与媒体至少提供一项。正文写清上下文，检查合并后的标签。 |
| `assets.media` | 至少一项 | 与正文至少提供一项。根据内容选择附件并核对顺序。 |
| `data.tags` | 据内容选 | 按相关性选字符串数组。检查与正文和组合预设的重复项。 |
| `data.extra.linkedin.options.visibility` | 查候选 | 可见范围，先核对发布页候选，填写唯一匹配的全名。只在编辑器有唯一可用控件时尝试，未读回需手动核实。仅填入。<br>`yijianfa targets --platform linkedin --kind options.visibility --type dynamic` |
| `data.publishGuard` | 直接发布 | 直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。 |

不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。

**还要在页面核实**　核实当前发帖身份、受众和排期，不自动切换到主页身份。

**填入后核对**　核对正文、话题、附件数量与顺序，指定圈子或小组时逐字比对目标名称。
