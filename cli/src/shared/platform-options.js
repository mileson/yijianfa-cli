// One per-type allowlist for the extension, CLI and generated guides.
// Never accept selectors or arbitrary form keys from a task.
(function (root) {
  const registry = Object.create(null);
  function add(type, platform, specs) {
    const key = type + "/" + platform;
    registry[key] = Object.assign(registry[key] || Object.create(null), specs);
  }
  const option = (label, kind, settings = {}) => ({ label, kind, route: "editor", ...settings });
  const choice = (label, values, settings) => option(label, "choice", { values, ...settings });
  const toggle = (label, settings) => option(label, "boolean", settings);
  const draft = (label, kind, settings) => option(label, kind, { route: "draft", ...settings });
  const declaration = (label, values) => option(label, "choice", { route: "declaration", values });
  const comments = draft("允许评论", "boolean");
  const visibility = choice("可见范围", undefined, { aliases: ["谁可以看", "查看权限", "权限设置", "Visibility", "Audience"] });
  const category = choice("分类", undefined, { aliases: ["文章分类", "分区", "Category"] });
  const source = choice("文章类型");
  const original = toggle("原创");
  const topic = choice("话题", undefined, { aliases: ["添加话题", "选择话题", "Topic"] });
  const link = option("链接", "url", { aliases: ["目的链接", "添加链接", "Link", "Add a link", "Destination link"] });
  const altText = option("替代文字", "text", { aliases: ["替代文本", "Alt text", "Add alt text"] });
  const audience = choice("谁可以回复", undefined, { aliases: ["回复范围", "Who can reply?", "Who can reply"] });
  const coverLayout = choice("封面形式", undefined, { aliases: ["封面模式", "封面展示", "封面设置"] });
  const a = (platform, specs) => add("article", platform, specs);
  const v = (platform, specs) => add("shortVideo", platform, specs);
  const i = (platform, specs) => add("imageText", platform, specs);
  const d = (platform, specs) => add("dynamic", platform, specs);
  v("kuaishou", {
    declaration: declaration("作者声明", ["内容为AI生成", "演绎情节，仅供娱乐", "个人观点，仅供参考", "素材来源于网络"]),
    allowDuet: toggle("允许别人跟我拍同框"), showInCity: toggle("作品展示在同城页"),
    visibility: choice("查看权限", ["所有人可见", "好友可见", "仅自己可见"]),
    hotTopic: choice("关联热点"),
  });
  const douyinVisibility = choice("谁可以看", ["公开", "好友可见", "仅自己可见"]);
  v("douyin", {
    declaration: declaration("自主声明", ["内容由AI生成", "内容为个人观点或见解", "内容为转载信息", "内容含营销推广信息", "虚构演绎，仅供娱乐", "无需添加自主声明"]),
    visibility: douyinVisibility, hotTopic: choice("关联热点"),
  });
  v("shipinhao", { declaration: declaration("视频标注") });
  v("bilibili", {
    declaration: declaration("创作声明", ["内容无需标注", "含AI生成内容", "含虚构演绎内容", "内容含营销信息", "个人观点，仅供参考", "内容为转载"]),
    category: choice("分区", undefined, { target: "category" }),
    collection: choice("加入合集", undefined, { target: "collection" }),
    visibility: choice("可见范围", ["公开可见", "仅自己可见"]),
    allowRemix: toggle("允许二创"), disableDanmaku: toggle("关闭弹幕"),
    disableComments: toggle("关闭评论"), curatedComments: toggle("开启精选评论"), topic,
  });
  const xhsVisibility = choice("可见范围", ["公开可见", "仅自己可见", "仅互关好友可见"]);
  v("xiaohongshu", { visibility: xhsVisibility, chapters: option("视频章节", "chapters") });
  v("tiktok", {
    visibility, comments: toggle("Allow comments", { aliases: ["允许评论"] }),
    duet: toggle("Allow Duet", { aliases: ["允许合拍"] }), stitch: toggle("Allow Stitch", { aliases: ["允许拼接"] }),
    aiGenerated: toggle("AI-generated content", { aliases: ["AI 生成内容"] }), playlist: choice("Playlist"),
  });
  v("youtube", {
    visibility, category, playlist: choice("Playlists", undefined, { aliases: ["播放列表"] }),
    language: choice("Video language", undefined, { aliases: ["视频语言"] }),
    license: choice("License", undefined, { aliases: ["许可"] }),
    audience: choice("Audience", undefined, { aliases: ["受众"] }),
    alteredContent: choice("Altered content", undefined, { aliases: ["经过修改的内容"] }),
    embedding: toggle("Allow embedding", { aliases: ["允许嵌入"] }),
    notify: toggle("Publish to subscriptions feed and notify subscribers"),
    chapters: toggle("Allow automatic chapters and key moments"),
    ratings: toggle("Show how many viewers like this video"),
    comments: choice("Comments", undefined, { aliases: ["评论"] }),
    remix: choice("Shorts remixing"), recordingDate: option("Recording date", "date"),
    recordingLocation: option("Video location", "text"),
    paidPromotion: toggle("My video contains paid promotion like a product placement, sponsorship or endorsement"),
  });
  v("x", { replies: audience, allowDownloads: toggle("Allow video to be downloaded") });
  v("zhihu", { category: choice("视频领域"), source: choice("原创类型") });
  v("weibo", { original, visibility });
  const first = { original, first: toggle("首发") };
  v("autohome", first);
  a("autohome", first);
  v("toutiao", { collection: choice("合集"), visibility, link });
  v("tencentvideo", { category });
  v("qq", { collection: choice("合辑") });
  v("alipay", { service: choice("关联服务"), location: choice("地理位置") });
  v("sohuTV", { playlist: choice("播单"), collection: choice("作品集") });
  v("youku", { category, original, visibility });
  a("csdn", {
    tags: draft("站内标签", "strings"), categories: draft("分类专栏", "strings"),
    source: draft("文章类型", "code"), visibility: draft("阅读范围", "code"), sourceUrl: draft("原文链接", "url"),
  });
  a("weixin", {
    author: draft("作者署名", "text"), sourceUrl: draft("原文链接", "url"),
    comments: draft("允许留言", "boolean"), fansOnly: draft("仅关注者留言", "boolean"),
  });
  i("weixin", {
    comments: draft("允许留言", "boolean"), fansOnly: draft("仅关注者留言", "boolean"),
    useTagAsCollection: draft("允许把标签转为合集", "boolean"),
  });
  a("jianshu", { notebook: draft("文集全名", "text", { target: "notebook" }) });
  a("tencentyun", {
    categoryIds: draft("分类 ID", "ids"), tagIds: draft("标签 ID", "ids"),
    columnIds: draft("专栏 ID", "ids"), sourceType: draft("来源编号", "id"), comments,
  });
  a("segmentfault", { tagIds: draft("标签 ID", "ids") });
  a("51cto", {
    categoryId: draft("站内分类 ID", "id"), customId: draft("自建分类 ID", "id"),
    tags: draft("站内标签", "strings"), blogType: draft("文章类型编号", "id"),
  });
  a("wordpress", {
    authorId: draft("作者 ID", "id"), categoryIds: draft("分类 ID", "ids"), excerpt: draft("摘要", "text"),
    comments, pings: draft("允许引用通知", "boolean"),
  });
  a("tonghuashun", { comments });
  a("baijiahao", {
    aiGenerated: draft("AI 生成声明", "boolean"), reward: draft("赞赏", "boolean"),
    tts: draft("智能朗读", "boolean"), allowRepost: draft("允许转载", "boolean"),
    ttv: draft("图文转视频", "boolean"),
  });
  a("bilibili", { visibility, comments: toggle("允许评论"), curatedComments: toggle("精选评论"), topic, declaration: choice("创作声明") });
  a("zhihuzhuanlan", { column: choice("专栏", undefined, { aliases: ["收录至专栏"] }) });
  a("douyin", { topic, visibility, music: choice("配乐") });
  a("zsxq", { column: choice("专栏"), tag: choice("标签") });
  a("juejin", { category, tag: choice("添加标签"), topic: choice("创作话题") });
  a("aliyun", { source, circle: choice("技术圈"), tag: choice("文章标签") });
  a("sspai", { interest: choice("利益相关"), tag: choice("标签") });
  a("woshipm", { source });
  a("substack", { audience: choice("Audience"), comments: choice("Comments"), notify: toggle("Send via email and Substack app inbox") });
  a("x", { audience: choice("Audience") });
  a("medium", { publication: choice("Publication"), topic: choice("Topics"), previewTitle: option("Preview title", "text"), subtitle: option("Subtitle", "text") });
  a("dayuhao", { source, coverLayout });
  a("toutiao", { collection: choice("合集"), coverLayout, link });
  a("qq", { coverLayout });
  a("163", { original, coverLayout });
  a("weibo", { column: choice("专栏"), original });
  a("smzdm", { activity: choice("参与活动") });
  a("xueqiu", { visibility, topic, stock: choice("关联股票") });
  a("infoq", { tag: choice("文章标签"), activity: choice("征文活动") });
  a("volcengine", { tag: choice("征文标签") });
  a("sohu", { source: choice("文章属性"), summary: option("文章摘要", "text") });
  a("oschina", { category, tag: choice("技术标签") });
  a("dingduanhao", { coverLayout });
  const ks = registry["shortVideo/kuaishou"];
  i("kuaishou", { visibility:ks.visibility, declaration:ks.declaration, hotTopic:ks.hotTopic,
    music:option("添加音乐", "music") });
  i("xiaohongshu", { visibility:xhsVisibility, allowTextCopy:toggle("允许正文复制") });
  i("douyin", { visibility:douyinVisibility, declaration:registry["shortVideo/douyin"].declaration,
    music:choice("选择音乐"), hotTopic:choice("关联热点") });
  i("instagram", { altText, location: choice("添加地点", undefined, { aliases: ["Add location"] }) });
  i("reddit", { flair: choice("Flair"), spoiler: toggle("Spoiler"), nsfw: toggle("NSFW") });
  i("pinterest", { board: choice("Board", undefined, { aliases: ["画板"] }), link, altText, topic: choice("Tagged topics") });
  i("xiaoheihe", { topic, visibility, original, community: choice("关联社区"), allowRepost: toggle("允许转载") });
  d("weibo", { visibility });
  d("x", { replies: audience, altText });
  d("zsxq", { column: choice("专栏"), tag: choice("标签") });
  d("zhihu", { topic, activity: choice("活动话题") });
  d("douban", { section: choice("小组分区") });
  d("toutiao", { topic });
  d("bilibili", { topic });
  d("juejin", { topic, link });
  d("threads", { topic, replies: audience, replyApproval: toggle("Reply approvals") });
  d("baijiahao", { topic, activity: choice("参与活动"), location: choice("添加地点"), music: choice("配乐") });
  d("xueqiu", { stock: choice("关联股票"), topic });
  d("linkedin", { visibility });
  d("facebook", { visibility });
  d("bsky", { replies: audience });

  const fields = (type, platform) => registry[type + "/" + platform] || {};
  const id = value => Number.isSafeInteger(value) && value > 0;
  const clean = value => typeof value === "string" && value.trim() && value === value.trim() &&
    value.length <= 2000 && !/[\u0000-\u001f\u007f]/.test(value);
  function accepts(spec, value) {
    if (spec.kind === "music") return value && clean(value.title) && clean(value.artist) &&
      Object.keys(value).every(key => ["title","artist"].includes(key));
    if (spec.kind === "chapters") {
      return value && Object.keys(value).every(k => ["summary","items"].includes(k)) &&
        (value.summary === undefined || (clean(value.summary) && value.summary.length <= 100)) &&
        Array.isArray(value.items) && value.items.length > 0 && value.items.length <= 100 &&
        value.items.every((item, index) => item && Object.keys(item).every(k => ["seconds","title","description"].includes(k)) &&
          Number.isInteger(item.seconds) && item.seconds >= 0 && item.seconds < 600000 &&
          (!index || item.seconds > value.items[index-1].seconds) &&
          clean(item.title) && item.title.length <= 11 && (item.description === undefined ||
          (clean(item.description) && item.description.length <= 100)));
    }
    if (spec.kind === "boolean") return typeof value === "boolean";
    if (spec.kind === "id") return id(value);
    if (spec.kind === "strings" || spec.kind === "ids") {
      return Array.isArray(value) && value.length > 0 && value.length <= 100 &&
        new Set(value).size === value.length && value.every(item =>
          spec.kind === "ids" ? id(item) : clean(item) && !item.includes(","));
    }
    if (!clean(value)) return false;
    if (spec.kind === "url") {
      try {
        const url = new URL(value);
        return /^https?:\/\//i.test(value) && !url.username && !url.password;
      } catch { return false; }
    }
    if (spec.kind === "date") return /^\d{4}-\d{2}-\d{2}$/.test(value) &&
      Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value);
    if (spec.kind === "code") return /^[A-Za-z0-9_-]{1,64}$/.test(value);
    if (spec.kind === "choice") return spec.values ? spec.values.includes(value) : value.length <= 200;
    return true;
  }
  function validate(type, platforms, data, publish = false) {
    for (const [platform, extra] of Object.entries(data.extra || {})) {
      if (extra?.options === undefined) continue;
      if (publish && !(platform === "kuaishou" && type === "shortVideo")) throw Error("这些逐篇设置需要先填入并核对，请使用 fill");
      if (data.xArticleDraft || data.xArticleRepairDraft) throw Error("已有草稿操作不能同时传逐篇设置");
      const name = "data.extra." + platform + ".options";
      const specs = fields(type, platform);
      if (!extra.options || typeof extra.options !== "object" || Array.isArray(extra.options) ||
          !Object.keys(extra.options).length || !Object.keys(specs).length ||
          (platforms.length && !platforms.includes(platform))) throw Error(name + " 需要当前平台和类型支持的非空设置对象");
      for (const [key, value] of Object.entries(extra.options)) {
        if (!Object.hasOwn(specs, key) || !accepts(specs[key], value)) throw Error(name + "." + key + " 不适用于该平台和类型或取值无效，请核对 guide");
      }
      if (specs.declaration?.route === "declaration" && extra.options.declaration &&
          (extra.personalDeclaration ?? data.personalDeclaration)) throw Error("请在个人观点和指定声明之间择一使用");
      if (extra.options.disableComments && extra.options.curatedComments) throw Error("关闭评论时不能同时开启精选评论");
      if (extra.options.comments === false && extra.options.fansOnly === true) throw Error("关闭留言时不能同时要求仅关注者留言");
      if (extra.options.useTagAsCollection === true && (data.tags?.length !== 1 || extra.collection || data.extra?.publishDestinations?.collection))
        throw Error("用标签匹配合集需要唯一标签，不能同时指定合集");
    }
  }
  const capabilities = { version: 1, fields: Object.fromEntries(Object.entries(registry).map(([key, specs]) => [key, Object.keys(specs)])) };
  function canList(spec) {
    return spec?.route === "editor" && spec.kind === "choice" && !spec.values && !spec.target;
  }
  function forCatalog(catalog) {
    const allowed = Object.entries(capabilities.fields).filter(([path]) => {
      const [type, id] = path.split("/");
      return catalog[type]?.some(site => site.id === id);
    });
    return { version:capabilities.version, editorChoices:true, fields:Object.fromEntries(allowed) };
  }
  const api = Object.freeze({fields, validate, capabilities, forCatalog, canList});
  root.MultiSyncPlatformOptions = api;
  if (typeof module !== "undefined") module.exports = api;
})(globalThis);
