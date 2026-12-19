---
name: yijianfa-publishing
description: 用一键发写各平台文案、准备任务、填入或发布前，按账号和内容类型逐项选参数、查候选、核对结果。
---

# 一键发发布前怎么选参数

用户只说“把这条内容发到这些平台”时，也先把每个平台支持的字段都列入考虑。先读素材、查候选，再写文案。逐项判断，能确定合适值就用，排除时留下具体原因。

## 1. 确认要发到哪里

从素材、原文、字幕、封面和用户要求里找主题、系列、读者、来源与时间。看不到视频或缺少拍摄信息时说明缺口，不凭文件名猜地点、原创或授权。明确要求保持原样、排除某项或只写文案时遵守范围。

- 从 `yijianfa bridges list` 核对连接。下文在线命令沿用同一组 `--bridge-id "$BRIDGE_ID" --browser-context "$CONTEXT"`，也可使用已核验的唯一 `--profile` 别名。核实目标平台当前登录身份，任务不传账号密码。
- 用 `capabilities` 确认 `platforms[type]`、`publishCombos` 和 `targets`。按 `publishingGuide.entries` 查字段和查询入口。用组合名时先展开平台清单，核对组合预设。账号或内容类型一变就重新判断。
- 读[对应平台指南](../README.md)，或用 `guide --platform <id> --type <type>` 查看完整条件。省略连接参数只查本地清单，包含正式包未开放的组合。在线命令以连接返回为准。
- 搬运已有文章时单独核对 `capabilities.transfer.routes` 和 `transfer --from --to --url --mode`。飞书是搬运路线中的文档目标。创建文档或发布需明确授权及 `--yes`，不要向搬运命令传普通任务字段。

## 2. 对照候选，逐项决定

指南的 `fields` 按 JSON 路径列出用途。每一项在工作记录中留一个结论和一句依据。不要把记录、候选清单或 `review` 写进发布正文或任务数据。

| 结论 | 判断和处理 |
| --- | --- |
| 选用 | 用户指定且有效，或素材与可用候选明确匹配。填入原值，核对回执 |
| 排除 | 用户排除、场景不适用，或已核实当前账号的可用项均不匹配。记录依据，省略字段并检查默认值 |
| 待核实 | 查询失败、缓存未核实、候选同名或并列、授权或事实不足。继续核实，必要时只问会影响决策的问题 |

**合集、群聊和来源**　先按指南中的 `query` 不加关键词查完整目录。比较同一系列、主题和目标读者，具体系列优先于泛分类。必要时再用 `--query` 缩小范围。核对 `accountId`、`source`、`fetchedAt` 与候选全名。过滤结果为空、仅有旧缓存、接口异常、目录未打开都不能证明没有匹配。遇到缺口时核对当前账号发布页下拉，仍不明确就保留待核实。不要创建新合集、默认取首项或挪用别的平台目录。

**编辑页候选**　`--kind options.<字段>` 只读当前账号编辑器已加载的下拉选项和单选组。先按 `fields[].query` 打开对应站点和类型的编辑页，需要素材时先取得上传授权。展开对应选择器后查询，核对是否还有未加载的选项。没读到控件就记录待核实，不能据此排除。

**返回值**　合集、群聊、声明和创作来源把所选 `items[].selection` 写到 `selectionPath`。圈子用完整名称，豆瓣话题用名称数组，豆瓣小组保留所选对象的账号和组名。知识星球动态可选多个 ID，文章只写一个 `groupId`。Reddit 社区没有查询命令，需在目标页确认。地点只接收经核实的关键词，`items: []` 属正常，使用顶层 `selection` 并核对页面实际选中的地点。

**权限与事实**　额外群聊、星球分发、公开地点、声明、允许下载和定时发布逐项核对用户授权、已有偏好与内容事实。不要为了填满参数擅自改变。个人声明与下载开关按平台值、CLI 选项、任务值、插件偏好的顺序生效，`false` 是明确值。省略可能继承已保存的选项。小红书的原创开关与内容来源分开核实，只有自主拍摄才能带拍摄日期和地点。

**逐篇设置**　对照 `fields` 中的 `data.extra.<平台>.options` 和 `manualChecks`。先确认当前连接返回的能力，不能把本地保留组合当成已开放。草稿字段要核对实际保存值。选择项只有在当前编辑器能唯一识别时才尝试，无法读回就留待核实。带 `fillOnly` 的设置只用 `fill`。不要将人工核实事项作为参数传入。

同一条视频的声明原文因平台而异。仅在确认内容由 AI 生成时，快手可用 `data.extra.kuaishou.options.declaration` 填“内容为AI生成”，抖音填“内容由AI生成”，B 站填“含AI生成内容”。多平台任务按平台分别设置，不同时传个人观点开关。查 B 站分区和合集前先核对唯一投稿页，简书文集先核对唯一写作页。作者署名、原创、首发、协议、收益和分发必须单独判断。

## 3. 用同一条视频核对不同平台

一条室内人像布光教程属于人像系列。先从账号查合集，再决定系列标题、封面和简介。以下命令沿用已核验的连接变量。

```sh
yijianfa capabilities --bridge-id "$BRIDGE_ID" --browser-context "$CONTEXT"
yijianfa guide --platform xiaohongshu --type shortVideo --bridge-id "$BRIDGE_ID" --browser-context "$CONTEXT"
yijianfa targets --platform xiaohongshu --kind collection --type shortVideo --bridge-id "$BRIDGE_ID" --browser-context "$CONTEXT"
yijianfa targets --platform kuaishou --kind collection --type shortVideo --bridge-id "$BRIDGE_ID" --browser-context "$CONTEXT"
yijianfa targets --platform bilibili --kind category --type shortVideo --bridge-id "$BRIDGE_ID" --browser-context "$CONTEXT"
```

如果返回“器材开箱”“人像布光”“摄影入门”，选同系列的“人像布光”，把该项的 `selection` 写入 `data.extra.xiaohongshu.collection`。如果完整下拉只有“器材开箱”，记录“布光教程与开箱系列无关”，省略合集并核对预设。查询超时则标为待核实。抖音和快手另查各自的视频合集。快手仅有“合集管理”时，保留待核实。继续评估地点、封面、声明和下载权限。仅从“室内”无法得出具体地点。

## 4. 写各平台文案，检查任务

- `type` 选 `dynamic`、`imageText`、`article` 或 `shortVideo`。用 `platforms` 数组或 `comboName` 指定目标，两者同传须一致。需要独立文案、封面、时间或不同可见范围时拆成任务。窗口分组用 `groupName` 或沿用已有的 `tabGroupId`，它们不选择内容合集。
- `assets.media` 等是指南简写。实际传 `assets` 数组，每项含绝对路径 `path`，`role` 为 `media`（默认）、`cover`、`horizontalCover` 或 `wordFile`，可附 MIME `type` 和 `sourceUrl`。各封面位和 Word 文件分别准备一份。
- 检查 `limits` 的计数方式和合并范围。`tagLimit` 为一键发配置，组合预设可能先占名额。按相关性排序，删掉重复话题。未列长度上限的字段仍要核对页面。没有独立标题时把要点放进首句，文章标签随正文处理，不等于站内分类。
- 对最终 JSON 运行 `yijianfa prepare --input task.json`。补齐 `review.platforms[].missing`，对照决定记录检查 `pending`，复核 `supplied` 的来源及 `warnings`。省略的可选项仍可能出现在清单中。预检不联网，不判断是否真的查过或是否有匹配。
- 仅按授权执行填入或发布。直接发布按[命令手册](../../README.md)核对 `data.publishGuard` 和 `--yes`。多平台逐一看字段回执、目标、草稿或公开链接。待人工操作、已保存草稿和已公开发布分别报告。中断时沿用原连接和 `requestId` 查 `status`，不要换 ID 重发。
