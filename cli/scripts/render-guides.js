import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { publishingGuide } from "../src/publishing-guide.js";

const strategies = {
  required: "必填",
  oneOf: "至少一项",
  lookup: "查候选",
  content: "据内容选",
  permission: "核实授权",
  keyword: "地点关键词",
  manual: "页面核实",
  conditional: "满足条件时",
  alternative: "特定操作",
  publish: "直接发布",
};
const units = {
  utf16_code_units: "UTF-16 单元",
  unicode_code_points: "码点",
  unicode_code_points_without_newlines: "码点，不计换行",
  xiaohongshu_title_weighted: "按小红书标题权重计数",
};
const measures = {
  title: "标题",
  content_with_tags: "正文含标签",
  article_content_with_tags: "文章含标签",
  title_content_tags: "标题、正文及标签",
  kuaishou_short_video_editor: "标题、简介及标签",
  description_with_tags: "简介含标签",
  description: "简介",
  title_with_tags: "标题含标签",
};
const completion = { draft: "只保存草稿", manual: "人工完成发布", verify: "按字段和发布回执核实结果" };
const types = { dynamic: "动态", imageText: "图文", article: "文章", shortVideo: "短视频" };
const { entries } = publishingGuide();
const ids = [...new Set(entries.map((e) => e.platform))].sort();
const code = (value) => "`" + value + "`";

function save(path, lines) {
  const url = new URL("../skills/" + path, import.meta.url);
  const content = lines.join("\n").trimEnd() + "\n";
  if (process.argv.includes("--check")) {
    if (readFileSync(url, "utf8") !== content) throw Error("请重新生成指南 " + path);
    return;
  }
  mkdirSync(new URL(".", url), { recursive: true });
  writeFileSync(url, content);
}

const index = [
  "# 一键发 CLI 平台指南",
  "",
  "先读[通用发布流程](publishing/SKILL.md)，核对当前账号，再按平台和内容类型逐项判断参数。X 文章另见[内联图片与草稿](x-article/SKILL.md)。",
  "",
  "逐篇设置见各类型的 " + code("data.extra.<平台>.options") + "。有查询命令时先查完整候选。按 " + code("manualChecks") + " 检查剩余入口，读不到候选时保留待核实。",
  "",
  "飞书、企微和钉钉社群使用插件的机器人设置，只发送标题和正文，无预填状态。播客尚未开放。这两类入口不在 CLI 发布清单内。",
  "",
  "本地清单包含 " +
    ids.length +
    " 个平台、" +
    entries.length +
    " 个组合。其中 " +
    entries.filter((e) => !e.reserved).length +
    " 个在正式包配置中开放。带 * 的组合为保留项。实际可用范围以所选连接的 " +
    code("capabilities.platforms") +
    " 为准。",
  "",
  "| 平台 | " + Object.values(types).join(" | ") + " |",
  "| --- | --- | --- | --- | --- |",
];
for (const id of ids) {
  const items = entries.filter((e) => e.platform === id);
  const names = [...new Set(items.map((e) => e.name))].join(" / ");
  const cells = Object.keys(types).map((t) => {
    const e = items.find((e) => e.type === t);
    return e ? code(t) + (e.reserved ? " *" : "") : "—";
  });
  index.push("| [" + names + "](" + id + "/SKILL.md) " + code(id) + " | " + cells.join(" | ") + " |");
  const lines = [
    "---",
    "name: yijianfa-" + id.toLowerCase(),
    "description: 一键发 " +
      names +
      " 的" +
      items.map((e) => types[e.type]).join("、") +
      "参数、目标选择和填入检查。",
    "---",
    "",
    "# " + names + " 发布指南",
    "",
    "按[通用流程](../publishing/SKILL.md)先读素材、核对账号、查候选，再写文案。逐项选用或记录排除依据。在线命令须沿用同一连接和浏览器上下文。" +
      code("assets.*") +
      " 表示素材数组中对应的 role。",
    "",
  ];
  if (id === "x") lines.push("文章另读[内联图片与草稿规则](../x-article/SKILL.md)。", "");
  for (const e of items) {
    if (!e.note) throw Error("缺少平台说明 " + id + " " + e.type);
    lines.push(
      "## " + types[e.type] + " " + code(e.type),
      "",
      code("yijianfa guide --platform " + id + " --type " + e.type) +
        " · " +
        (e.reserved ? "正式包保留，先核实连接 · " : "") +
        completion[e.completion],
      "",
      e.note,
      "",
    );
    const limits = Object.values(e.limits || {}).map(
      (l) => measures[l.source] + " " + l.max + "（" + units[l.unit] + "）",
    );
    if (e.tagLimit) limits.push("一键发标签上限 " + e.tagLimit + " 个");
    if (limits.length) lines.push(limits.join("，") + "。", "");
    lines.push("| 字段 | 处理 | 选择和核对 |", "| --- | --- | --- |");
    for (const f of e.fields) {
      const detail = [f.advice, f.fallback && "后备字段 " + code(f.fallback), f.query && code(f.query)]
        .filter(Boolean)
        .join("<br>");
      lines.push("| " + code(f.path) + " | " + strategies[f.strategy] + " | " + detail + " |");
    }
    lines.push(
      "",
      "不适用或核实无匹配时记录排除原因，查询失败、歧义或事实不足时标记待核实。",
      "",
      "**还要在页面核实**　" + e.manualChecks,
      "",
      "**填入后核对**　" + e.verify,
      "",
    );
  }
  save(id + "/SKILL.md", lines);
}
index.push(
  "",
  "## 维护",
  "",
  "字段与选择条件来自 " +
    code("src/publishing-guide.js") +
    " 和 " +
    code("src/platform-notes.js") +
    "，平台清单由扩展导出。修改后在扩展仓库执行 " +
    code("node scripts/sync-cli-guides.mjs") +
    "。独立 CLI 源码可执行 " +
    code("node scripts/render-guides.js --check") +
    " 核对生成内容。",
);
save("README.md", index);
