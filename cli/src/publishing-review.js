import { publishingGuide } from "./publishing-guide.js";

function read(task, path) {
  if (path.startsWith("assets.")) {
    const role = path.slice(7);
    return task.assets.filter((item) => (item.role || "media") === role);
  }
  return path.split(".").reduce((value, key) => value?.[key], task);
}

function present(value) {
  if (Array.isArray(value)) return value.length > 0;
  if (typeof value === "string") return !!value.trim();
  return value != null;
}

function applies(field, task, platform) {
  const { data, mode } = task;
  const { path, strategy } = field;
  if (platform === "x" && task.type === "article") {
    if (data.xArticleDraft)
      return ["data.xArticleDraft", "data.xArticleCaption", "data.publishGuard"].includes(path);
    if (data.xArticleRepairDraft)
      return [
        "data.xArticleRepairDraft",
        "data.title",
        "data.content",
        "data.rawContent",
        "assets.media",
        "assets.cover",
      ].includes(path);
  }
  if (strategy === "alternative") return false;
  if (strategy === "publish") return mode === "publish" || !!data.publishGuard;
  if (path.endsWith(".shootDate") || path.endsWith(".shootLocation")) {
    return data.extra?.xiaohongshu?.contentDeclaration === "内容来源声明 / 自主拍摄";
  }
  if (path === "data.markdownContent") return !!(data.markdownMode || data.extra?.markdownMode);
  if (path === "data.extra.zsxq.groupId") return !data.extra?.zsxq?.groupIds;
  if (path === "data.extra.zsxq.groupIds") return !data.extra?.zsxq?.groupId;
  return true;
}

function reviewPlatform(task, platform) {
  const { type, data } = task;
  const [entry] = publishingGuide({ type, platform }).entries;
  const guide = "yijianfa guide --platform " + platform + " --type " + type;
  if (!entry)
    return { platform, warnings: ["本地无此组合的字段说明，请核对 capabilities.platforms 和 CLI 版本。"] };
  const supplied = [],
    missing = [],
    pending = [],
    warnings = [];
  if (entry.reserved) warnings.push("此组合在正式包中保留，请用同一连接的 capabilities 确认是否开放。");
  if (entry.completion === "manual") warnings.push("需在页面人工完成发布。");
  if (entry.completion === "draft") warnings.push("仅保存草稿，不能作为公开发布成功。");
  const repair = platform === "x" && type === "article" && data.xArticleRepairDraft;
  const media = read(task, "assets.media");
  if (type === "dynamic" && !media.length && !present(data.content))
    missing.push("data.content | assets.media");
  if (type === "shortVideo" && media.length > 1) warnings.push("一次只准备一条视频，请检查素材顺序。");
  if (
    data.publishGuard?.expectedTargets?.[platform] &&
    data.extra?.[platform]?.topic &&
    data.publishGuard.expectedTargets[platform] !== data.extra[platform].topic
  ) {
    warnings.push("圈子和发布保护指定的目标不一致，请核实后再发布。");
  }
  const titleLimit = entry.limits?.title;
  if (
    titleLimit?.source === "title" &&
    titleLimit.unit === "utf16_code_units" &&
    data.title?.length > titleLimit.max
  ) {
    warnings.push("标题超过 " + titleLimit.max + " 个 UTF-16 单元，请在填入前缩短。");
  }
  if (
    type === "shortVideo" &&
    entry.fields.some((f) => f.fallback === "assets.horizontalCover") &&
    present(read(task, "assets.cover")) &&
    present(read(task, "assets.horizontalCover"))
  ) {
    warnings.push("只有一个封面位，两种封面同传时使用普通封面。");
  }
  if (data.tags?.length > entry.tagLimit)
    warnings.push("标签超过一键发配置上限 " + entry.tagLimit + "，按相关性精简并检查组合预设。");
  for (const f of entry.fields) {
    if (!applies(f, task, platform)) continue;
    const path = f.path;
    const source = f.fallback && !present(read(task, path)) ? f.fallback : path;
    const value = read(task, source);
    if (path === "assets.media" && media.length && ["shortVideo", "imageText"].includes(type)) {
      const prefix = type === "shortVideo" ? "video/" : "image/";
      if (!media.some((a) => a.type?.startsWith(prefix))) {
        missing.push(path);
        warnings.push("请检查媒体类型，需要 " + prefix + "*");
        continue;
      }
    }
    if (present(value)) {
      supplied.push({ path, source });
      if (f.strategy === "manual") warnings.push(path + " 需要在页面核实。" + f.advice);
      if (source.startsWith("data.extra.publishDestinations."))
        warnings.push(path + " 继承共用目标，需核对当前账号候选。");
    } else if (repair && ["assets.cover", "data.content"].includes(path)) {
      // Repair accepts rawContent and original image assets without a new cover.
      continue;
    } else if (f.strategy === "required" || path === "data.publishGuard.expectedTargets.jike") {
      missing.push(path);
    } else {
      pending.push(f);
    }
  }
  const known = new Set(entry.fields.flatMap((f) => [f.path, f.fallback]));
  const keys = Object.keys(data.extra?.[platform] || {}).filter(k => k !== "options").map((k) => "data.extra." + platform + "." + k);
  for (const key of [
    "publishTime",
    "content",
    "digest",
    "tags",
    "title",
    "description",
    "personalDeclaration",
    "allowDownload",
    "wechatHtml",
    "markdownContent",
    "markdownMode",
  ]) {
    if (present(data[key])) keys.push("data." + key);
  }
  for (const role of ["cover", "horizontalCover", "wordFile"]) {
    if (present(read(task, "assets." + role))) keys.push("assets." + role);
  }
  for (const path of keys) {
    if (!known.has(path)) warnings.push(path + " 在此组合没有独立填入路径，请核对或按平台拆分。");
  }
  return { platform, guide, supplied, missing, pending, warnings, manualChecks: entry.manualChecks, verify: entry.verify };
}

// Deliberately outside prepared.data and its digest. Absence from JSON says nothing about a live directory.
export function reviewTask(task) {
  return {
    source: "local",
    guidance:
      "missing 为任务所缺，pending 是待评估项，按素材及授权逐项选用或记录排除理由。supplied 仍需页面核验。未查询不能判定无匹配。",
    ...(task.comboName && {
      combo: "请先用 capabilities.publishCombos 核对组合平台与预设，再逐个平台查 guide。",
    }),
    platforms: task.platforms.map((id) => reviewPlatform(task, id)),
  };
}
