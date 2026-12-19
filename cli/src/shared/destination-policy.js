// Shared by the standalone CLI and extension before a task is dispatched.
(function (root) {
  const support = {
    creationSource: ['weixin'],
    collection: ['weixin','xiaohongshu', 'douyin', 'shipinhao', 'kuaishou'],
    group: ['xiaohongshu'],
    location: ['weixin','xiaohongshu', 'douyin', 'shipinhao', 'kuaishou'],
    contentDeclaration: ['xiaohongshu'],
  };
  function selection(kind, raw) {
    if (typeof raw === 'string') raw = kind === 'location'
      ? {mode:'keyword', keyword:raw} : {mode:'select', name:raw};
    if (raw?.mode === 'keep') return {mode:'keep'};
    const keyword = raw?.mode === 'keyword' && kind === 'location';
    const field = keyword ? 'keyword' : 'name';
    if ((!keyword && raw?.mode !== 'select') || typeof raw[field] !== 'string' ||
        !raw[field].trim() || raw[field].length > 200) throw Error('请填写有效的 ' + kind + ' 名称或关键词');
    if (kind === 'collection' && /^(?:[+＋]?(?:创建|新建|新增)新?合集|合集管理|不加入合集|不选择合集|不加入|无合集|暂无合集|请选择合集|选择合集|加入合集)$/.test(raw.name.replace(/\s/g,''))) {
      throw Error('请使用已有合集的名称，跳过合集请用 keep');
    }
    if (kind === 'creationSource' && raw.name.trim().startsWith('素材来源官方媒体/网络新闻')) {
      throw Error('素材来源官方媒体/网络新闻请在公众号编辑页手动设置');
    }
    return {...raw, [field]:raw[field].trim()};
  }
  function forPlatform(data, platform, type) {
    const result = {};
    for (const [kind, allowed] of Object.entries(support)) {
      if (!allowed.includes(platform) || !supports(platform,type,kind)) continue;
      const raw = data.extra?.[platform]?.[kind] ?? data.extra?.publishDestinations?.[kind];
      if (raw !== undefined) result[kind] = selection(kind, raw);
    }
    return result;
  }
  function supports(platform, type, kind) {
    if (!support[kind]?.includes(platform)) return false;
    if (!type) return true;
    if (platform === "weixin") return type === "imageText";
    if (platform === "kuaishou" && kind === "collection") return type === "shortVideo";
    return ["imageText", "shortVideo"].includes(type);
  }
  function validate(type, platforms, data) {
    const extra = data.extra || {};
    const common = extra.publishDestinations;
    if (common !== undefined && (!common || typeof common !== 'object' || Array.isArray(common))) throw Error('publishDestinations 必须是对象');
    for (const [kind, raw] of Object.entries(common || {})) {
      if (!Object.hasOwn(support, kind) || (platforms.length && !platforms.some(p => supports(p,type,kind)))) throw Error('发布平台不支持 ' + kind);
      if (!['imageText','shortVideo'].includes(type)) throw Error('合集、地点和群聊仅支持图文或短视频');
      selection(kind, raw);
    }
    for (const [kind, allowed] of Object.entries(support)) {
      for (const p of ['weixin','xiaohongshu','douyin','kuaishou','shipinhao']) {
        if (extra[p]?.[kind] === undefined) continue;
        if (!supports(p,type,kind) || (platforms.length && !platforms.includes(p)) || !['imageText','shortVideo'].includes(type)) throw Error('当前任务不支持 ' + p + '.' + kind);
        selection(kind, extra[p][kind]);
      }
    }
    if ((!platforms.length || platforms.includes('xiaohongshu')) &&
        (extra.xiaohongshu?.personalDeclaration ?? data.personalDeclaration) === true &&
        forPlatform(data,'xiaohongshu').contentDeclaration?.name === '内容来源声明 / 来源转载') throw Error('来源转载不能与小红书原创声明同时使用，请关闭原创声明');
  }
  const policy = {forPlatform, validate, supports};
  if (typeof module !== 'undefined') module.exports = policy;
  root.MultiSyncDestinationPolicy = policy;
})(globalThis);
