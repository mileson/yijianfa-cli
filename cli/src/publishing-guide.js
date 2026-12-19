import { readFileSync } from "node:fs";
import platformOptions from "./shared/platform-options.js";
import { editorChecks } from "./editor-checks.js";
import { notes } from "./platform-notes.js";

const registry = JSON.parse(readFileSync(new URL("./platforms.json", import.meta.url), "utf8"));
export const usage =
  "yijianfa guide [--platform <id>] [--type dynamic|imageText|article|shortVideo] [--bridge-id <id> | --profile <alias>] [--browser-context regular|incognito] [--timeout <ms>]";
export const workflow = [
  "写文案前核对连接、账号、内容类型和素材，先读 guide --platform <id> --type <type>。逐项评估并优先选用合适参数，遵守用户已指定或排除的设置。",
  "按 query 沿用同一连接和浏览器上下文查完整候选，结合主题、系列、受众选择最合适的一项。合集等将 items[].selection 写到 selectionPath，勿默认选第一项。",
  "逐项记录选用依据或排除理由。有证据不适用或核实无匹配才跳过。查询失败、缓存未核实、候选歧义标为待核实。地点、声明、下载、时间和额外分发范围须有事实或授权。",
  "按选择结果分别写文案，运行 prepare 检查 review。填入后读回实际字段，发布需另有明确授权。",
];

const destinationAdvice = {
  collection:
    "查看当前账号完整合集，优先同系列、同受众且主题最贴近的一项。无匹配不新建，核对是否继承默认合集。",
  group: "只在分发范围获授权时从完整群名中选择，核对受众。不要凭视频主题自动扩大分发范围。",
  location:
    "用已核实且允许公开的地点作 --query。此命令只构造关键词，items 为空属正常，取顶层 selection 并在页面核对实际地点。",
  contentDeclaration:
    "按真实来源选完整声明路径，写入字符串。来源转载与原创开启冲突。拍摄信息只用于自主拍摄。",
  creationSource: "按素材来源选完整名称。官方媒体或网络新闻来源需在公众号编辑页手动设置。",
};
const mediaAdvice = {
  jike: "图片或视频，最多 9 个。",
  zhihu: "最多 9 张图片。",
  douban: "最多 18 张图片。",
  zsxq: "最多 9 张图片。",
  juejin: "最多 9 张图片。",
  threads: "最多 20 个附件。",
  x: "全为静态图最多 10 张，其他情况最多 4 个附件。",
};
const digestLimits = { weixin: 120, csdn: 256, weibo: 44, tonghuashun: 120, dingduanhao: 128 };
// Additional truncation performed inside the individual editors, outside the shared limit catalog.
const editorTitleLimits = {
  article: {
    163: 64,
    qq: 64,
    weibo: 32,
    kuaichuanhao: 40,
    tonghuashun: 60,
    dingduanhao: 35,
    infoq: 100,
    smzdm: 100,
    sohu: 36,
    yidianzixun: 64,
    caiFuHao: 64,
    xueqiu: 100,
  },
  shortVideo: { qq: 64, autohome: 30 },
};
const verification = {
  dynamic: "核对正文、话题、附件数量与顺序，指定圈子或小组时逐字比对目标名称。",
  imageText: "检查首图、图片顺序、标题位置与正文。逐项比对已选目标和实际声明。",
  article: "打开草稿或预览，核对标题、段落、内联图片、封面和摘要，检查站内分类。",
  shortVideo: "确认成片上传完成，检查封面裁切、简介与话题。逐项比对已选目标、声明、下载和时间。",
};
const markdownEditors = ["cnblogs", "aliyun", "tencentyun", "juejin", "segmentfault"];
const manualArticles = [
  "juejin",
  "substack",
  "aliyun",
  "tencentyun",
  "woshipm",
  "51cto",
  "cnblogs",
  "segmentfault",
  "medium",
  "jianshu",
  "sspai",
  "douyin",
];

function field(path, strategy, advice, options = {}) {
  return { path, strategy, advice, ...options };
}

function lookup(target, path, advice, caps, destination) {
  const spec = caps?.targets?.version === 1 && caps.targets.platforms?.[target];
  const available =
    !caps ||
    (spec &&
      (!destination || (spec.types?.includes(destination.type) && (spec.kindsByType?.[destination.type] || spec.kinds)?.includes(destination.kind))));
  const keyword = destination?.kind === "location";
  const flags = destination ? " --kind " + destination.kind + " --type " + destination.type : "";
  const query = "yijianfa targets --platform " + target + flags + (keyword ? ' --query "<已核实地点>"' : "");
  return field(path, keyword ? "keyword" : "lookup", advice, {
    ...(available ? { query } : { unavailable: "当前连接未提供此查询，需核实，不能视作无匹配" }),
    ...(destination && { fallback: "data.extra.publishDestinations." + destination.kind }),
  });
}

function dynamicFields(id, caps) {
  const fields = [
    field("data.content", "oneOf", "正文与媒体至少提供一项。正文写清上下文，检查合并后的标签。"),
    field(
      "assets.media",
      "oneOf",
      "与正文至少提供一项。" + (mediaAdvice[id] || "根据内容选择附件并核对顺序。"),
    ),
  ];
  if (["jike", "juejin"].includes(id)) {
    fields.push(
      lookup(
        id,
        "data.extra." + id + ".topic",
        (id === "jike"
          ? "可另加 --content 传定稿查推荐，和 --query 分开。"
          : "按技术分类、圈子名称和读者相关性筛选。") + "写入 items[].value 的完整圈名。",
        caps,
      ),
    );
    fields.push(
      field(
        "data.publishGuard.expectedTargets." + id,
        "publish",
        id === "jike" ? "直接发布必须与已选圈名一致。" : "指定圈子时用同一个名称核对。",
      ),
    );
  }
  if (id === "douban") {
    fields.push(
      lookup(
        "douban",
        "data.tags",
        "核对热门话题并用 --query 搜索相关话题，按 items[].value 填字符串数组。",
        caps,
      ),
    );
    if (!caps || caps.doubanGroupSelection?.version === 1) {
      fields.push(
        lookup(
          "douban-group",
          "data.extra.douban",
          "仅小组投稿使用。原样写入 items[].selection，含 groupName、accountId。",
          caps,
        ),
      );
    }
  }
  if (id === "zsxq") {
    const multi = !caps || caps.zsxqGroupSelection?.version === 1;
    fields.push(
      lookup(id, "data.extra.zsxq.groupId", "单个星球用 items[].id 字符串。先核对目标星球和可见范围。", caps),
    );
    if (multi)
      fields.push(
        lookup(
          id,
          "data.extra.zsxq.groupIds",
          "多个已授权星球按顺序填 items[].id 字符串数组，与 groupId 择一。",
          caps,
        ),
      );
  }
  return fields;
}

function articleFields(id, caps) {
  const inlineOnly = ["douyin", "zhihuzhuanlan"].includes(id);
  const fields = [
    field("data.title", "required", "新文章标题，核对标题栏，避免在正文开头重复。"),
    field("data.content", "required", "新文章正文 HTML。核对段落、链接及图片位置。"),
    field("assets.cover", "required", "新文章任务需要封面。即使页面没有独立封面位，也要提供并检查回执。"),
    field("data.rawContent", "content", "保留与正文对应的原文，便于校对。Markdown 模式可作源文本。"),
    field(
      "assets.media",
      inlineOnly ? "manual" : "content",
      inlineOnly
        ? "不单独上传正文媒体。将可访问的图片嵌入正文 HTML，核对页面显示。"
        : "正文有本地图时用双引号标注 img src，按文件名匹配，避免重名。逐张核对实际上传结果。",
    ),
  ];
  if (id === "weixin")
    fields.push(field("data.wechatHtml", "content", "有公众号专用排版时优先使用，仍提供 data.content。"));
  if (
    [
      "weixin",
      "csdn",
      "weibo",
      "douyin",
      "51cto",
      "cnblogs",
      "aliyun",
      "tencentyun",
      "tonghuashun",
      "dingduanhao",
    ].includes(id)
  ) {
    fields.push(
      field(
        "data.digest",
        "content",
        "单列摘要，概括读者能获得的信息。" +
          (digestLimits[id] ? "按 " + digestLimits[id] + " 的长度上限准备。" : ""),
        id === "douyin" ? { fallback: "data.description" } : {},
      ),
    );
  }
  if (markdownEditors.includes(id) || ["jianshu", "infoq", "weibo"].includes(id)) {
    fields.push(
      field("data.markdownMode", "content", "有 Markdown 原稿且编辑器匹配时设 true，检查代码块和图片。"),
    );
    if (markdownEditors.includes(id))
      fields.push(
        field("data.markdownContent", "conditional", "启用 Markdown 时提供源文本，缺省检查 rawContent。", {
          fallback: "data.rawContent",
        }),
      );
  }
  if (id === "jianpian") fields.push(field("assets.wordFile", "required", "准备供导入的 Word 文件。"));
  if (id === "zsxq")
    fields.push(
      lookup(id, "data.extra.zsxq.groupId", "取一个 items[].id 字符串，文章不能用动态的 groupIds。", caps),
    );
  if (id === "x" && (!caps || caps.xArticlePublish?.version === 1)) {
    fields.push(
      field("data.xArticleCaption", "content", "可选发布说明，按 256 加权长度准备，发布前读回。", {
        fallback: "data.description",
      }),
    );
    fields.push(
      field(
        "data.xArticleDraft",
        "alternative",
        "仅发布已有草稿时用 ID 或编辑页链接。只选 X，省略新文标题、正文、标签和所有素材。",
      ),
    );
    if (!caps || caps.xArticlePublish.repairDraftField === "data.xArticleRepairDraft") {
      fields.push(
        field(
          "data.xArticleRepairDraft",
          "alternative",
          "仅限连接明确支持时用 fill 补图。只选 X，传草稿 ID 或编辑页链接、原标题、原文及图片，不传说明。",
        ),
      );
    }
  }
  return fields;
}

function videoFields(id) {
  const fields = [
    field("data.title", "required", "准备短标题。即使只用于上传文件名也要填写。"),
    field("assets.media", "required", "提供对应成片，每次一条视频，核对文件与字幕。"),
  ];
  if (id !== "tencentvideo")
    fields.push(field("data.description", "content", "按视频画面、字幕和候选结果写简介，检查合并后的话题。"));
  if (id === "x") return fields;
  const dual = ["douyin", "shipinhao", "baijiahao", "iqiyi", "youku", "tencentvideo"].includes(id);
  const alias = ["kuaishou", "xiaohongshu", "zhihu"].includes(id);
  fields.push(
    field(
      "assets.cover",
      "content",
      dual
        ? "准备适合普通封面位的画面，与横版分别核对。"
        : alias
          ? "单封面位。只传横版图时自动用作主封面，两者同传时用普通封面。"
          : "选与画幅匹配的普通封面，核对最终裁切。",
      alias ? { fallback: "assets.horizontalCover" } : {},
    ),
  );
  if (!alias && id !== "autohome")
    fields.push(
      field(
        "assets.horizontalCover",
        "content",
        dual ? "另选横版构图，检查横版预览。" : "与普通封面共用一个位置，按画幅和平台优先级选一张。",
      ),
    );
  return fields;
}

function describe(row, caps) {
  const { type, platform: id, reserved, name } = row;
  const limits = { ...row.limits };
  const max = editorTitleLimits[type]?.[id];
  if (max && !limits.title) limits.title = { max, unit: "utf16_code_units", source: "title" };
  const local = "data.extra." + id + ".";
  const fields =
    type === "dynamic"
      ? dynamicFields(id, caps)
      : type === "article"
        ? articleFields(id, caps)
        : type === "shortVideo"
          ? videoFields(id)
          : [
              field("assets.media", "required", "至少一张图片，按阅读顺序排列，首图与标题呼应。"),
              field("data.content", "content", "按图片顺序组织正文，检查首段和话题。"),
            ];
  if (row.title || (type === "dynamic" && id === "maimai") || (type === "imageText" && id === "xiaoheihe")) {
    fields.push(field("data.title", "content", "结合正文、首图和受众拟标题，检查平台呈现位置。"));
  }
  const pairedBody = ["kuaishou", "douyin", "shipinhao", "xiaohongshu"].includes(id);
  if (pairedBody && (type === "shortVideo" || type === "imageText")) {
    const primary = type === "shortVideo" ? "data.description" : "data.content";
    fields.find((f) => f.path === primary).fallback =
      type === "shortVideo" ? "data.content" : "data.description";
  }
  const tags = caps?.tagLimits?.[type]?.[id] ?? caps?.tagLimits?.default ?? row.tags;
  const hasTags = type !== "shortVideo" || !["autohome", "tencentvideo"].includes(id);
  if (hasTags && !(type === "dynamic" && id === "douban")) {
    const placement =
      type === "article" ? "随正文处理，站内分类需另核对。" : "检查与正文和组合预设的重复项。";
    fields.push(field("data.tags", "content", "按相关性选字符串数组。" + placement));
  }
  if (id === "reddit")
    fields.push(
      field(
        local + "topic",
        "manual",
        "按 r/社区名 填写，名称为 1 至 21 位字母、数字或下划线。核对页面地址和选择器，当前无 targets 目录。",
      ),
    );
  for (const kind of row.destinations || []) {
    fields.push(lookup(id, local + kind, destinationAdvice[kind], caps, { kind, type }));
  }
  if (row.declaration)
    fields.push(
      field(
        local + "personalDeclaration",
        "permission",
        row.declaration + "。根据真实来源和用户意愿决定 true 或 false，未指定会沿用偏好。",
        { fallback: "data.personalDeclaration" },
      ),
    );
  const newImageSettings = type === "imageText" && ["douyin","kuaishou"].includes(id) &&
    (!caps || (caps.platformOptions?.version === 1 && caps.platformOptions.fields?.[type + "/" + id]?.length));
  if (row.download && (type !== "imageText" || newImageSettings))
    fields.push(
      field(local + "allowDownload", "permission", "下载权限须遵循用户授权，传布尔值，未指定沿用偏好。", {
        fallback: "data.allowDownload",
      }),
    );
  if (id === "xiaohongshu") {
    fields.push(
      field(
        local + "shootLocation",
        "conditional",
        "仅自主拍摄时提供真实拍摄地点关键词，与公开发布地点分开。",
      ),
    );
    fields.push(
      field(local + "shootDate", "conditional", "仅自主拍摄且日期已知时填 YYYY-MM-DD，不能晚于今天。"),
    );
  }
  if (id === "xiaohongshu" || newImageSettings || (type === "shortVideo" && ["douyin", "shipinhao", "kuaishou"].includes(id))) {
    fields.push(
      field(
        "data.publishTime",
        "permission",
        "仅有定时指令时填北京时间 YYYY-MM-DD HH:mm。" +
          (id === "xiaohongshu" ? "需提前 1 小时至 14 天。" : "核对页面可选时间。"),
        ["douyin", "kuaishou"].includes(id) ? { fallback: local + "publishTime" } : {},
      ),
    );
  }
  const supported = caps?.platformOptions?.version === 1 && caps.platformOptions.fields?.[type + "/" + id];
  const canPublish = id === "kuaishou" && type === "shortVideo";
  for (const [key, spec] of Object.entries(platformOptions.fields(type, id))) {
    if (caps && !supported?.includes?.(key)) continue;
    const format = {
      boolean:"true 或 false，省略沿用原设置", id:"正整数，核实当前账号编号",
      ids:"正整数数组，核实当前账号目录", strings:"不含逗号的非空字符串数组",
      code:"按当前页面核实原始代码，不能用序号或猜测", text:"非空文本", url:"完整 HTTP 或 HTTPS 地址",
      music:"核实授权后传含 title 与 artist 的对象，曲名和歌手必须与同一条候选完全一致",
      date:"YYYY-MM-DD", choice:spec.values?.join("、") || "先核对发布页候选，填写唯一匹配的全名",
      chapters:"视频至少 15 秒。对象含可选 summary 和 items 数组，按时间递增。每项填整数 seconds、title（最多 11 字）和可选 description。总结和描述各限 100 字，填入后人工保存",
    }[spec.kind];
    const permission = ["boolean","music"].includes(spec.kind) || /visibility|audience|source|declaration|author|license|replies/i.test(key);
    const listKind = spec.target && (!caps || (caps.targets?.version === 1 && caps.targets.platforms?.[id]?.kinds?.includes(spec.target)))
      ? spec.target : platformOptions.canList(spec) && (!caps || caps.platformOptions?.editorChoices) ? "options." + key : null;
    const query = listKind ? "yijianfa targets --platform " + id + " --kind " + listKind + " --type " + type : undefined;
    const check = spec.route === "draft" ? "请核对草稿实际保存值。" :
      spec.route === "declaration" ? "依事实选择，与个人声明开关择一。" : "只在编辑器有唯一可用控件时尝试，未读回需手动核实。";
    fields.push(field(local + "options." + key, query ? "lookup" : permission ? "permission" : "conditional",
      spec.label + "，" + format + "。" + check + (canPublish ? "" : "仅填入。"),
      { kind:spec.kind, route:spec.route, fillOnly:!canPublish, ...(spec.values && {values:spec.values}), ...(query && {query}) }));
  }
  const manualChecks = editorChecks[type]?.[id] || "核对当前账号的编辑页和更多设置。缺少候选或无法确认生效时，保留待核实。";
  const completion = ["weixin", "wordpress"].includes(id)
    ? "draft"
    : (type === "article" && manualArticles.includes(id)) || (type === "imageText" && id === "kuaishou")
      ? "manual"
      : "verify";
  if (completion === "verify")
    fields.push(
      field(
        "data.publishGuard",
        "publish",
        "直接发布需 version=1、requirePublicUrl=true，核对目标和公开链接。",
      ),
    );
  return {
    platform: id,
    name,
    type,
    reserved,
    note: notes[type][id],
    manualChecks,
    completion,
    verify: verification[type],
    ...(Object.keys(limits).length && { limits }),
    ...(hasTags && { tagLimit: tags }),
    fields,
  };
}

const taskFields = {
  type: "选择一个内容类型",
  platforms: "平台 ID 数组，或用 comboName 指定发布组合",
  comboName: "先核对 capabilities.publishCombos，与 platforms 同传时平台须一致",
  assets: "数组，assets.media 等表示 role。每项需绝对路径 path，可选 role、type、sourceUrl。缺省角色为 media",
  bridgeId: "用 bridges list 核验，在线命令沿用同一 --bridge-id 或唯一 --profile",
  browserContext: "regular 或 incognito，在线命令沿用同一 --browser-context",
  requestId: "请求标识，断线用原标识查 status",
  groupName: "浏览器标签页分组名，与内容合集分开",
  tabGroupId: "沿用同一连接先前任务返回的标签页分组编号",
  data: "下列 fields 提供内容与平台参数。平台设置优先于任务值，省略时检查插件偏好。",
};

export function publishingGuide({ platform, type } = {}, caps) {
  const entries = registry
    .filter(
      (row) =>
        (platform === undefined || row.platform === platform) &&
        (type === undefined || type === row.type) &&
        (!caps ||
          (Array.isArray(caps.platforms?.[row.type]) &&
            caps.platforms[row.type].some((site) => site.id === row.platform))),
    )
    .map((row) => describe(row, caps));
  return { source: caps ? "connection" : "local", workflow, taskFields, entries };
}

export function guideIndex(guide) {
  return {
    ...guide,
    usage,
    entries: guide.entries.map(({ platform, name, type, reserved, completion, fields, manualChecks }) => ({
      platform,
      name,
      type,
      reserved,
      completion,
      manualChecks,
      fields: Object.fromEntries(fields.map((f) => [f.path, f.strategy])),
      queries: [...new Set(fields.map((f) => f.query).filter(Boolean))],
    })),
  };
}
