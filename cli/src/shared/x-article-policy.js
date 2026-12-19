// X article task inputs are shared by the extension and both CLI distributions.
(function (root) {
  function draftId(value) {
    if (typeof value !== "string") return null;
    if (/^\d{1,24}$/.test(value)) return value;
    return value.match(/^https:\/\/x\.com\/compose\/articles\/edit\/(\d{1,24})\/?$/)?.[1] || null;
  }

  function caption(data) {
    const value = data.xArticleCaption === undefined ? data.description : data.xArticleCaption;
    if (value == null) return "";
    if (typeof value !== "string") throw new Error("X 文章说明文字必须是字符串或空值");
    return value.replace(/\r\n?/g, "\n");
  }

  function validate(type, platforms, data, mode, assets = []) {
    const hasDraft = data.xArticleDraft !== undefined;
    if (data.xArticleRepairDraft !== undefined) {
      if (hasDraft || type !== "article" || platforms.length !== 1 || platforms[0] !== "x" ||
          !draftId(data.xArticleRepairDraft) || (mode && !["fill", "prepare"].includes(mode))) {
        throw new Error("补图需要指定 X 文章草稿 ID 或编辑页链接、只选择 X，并使用 fill");
      }
      if (!data.title?.trim() || !(data.content || data.rawContent)?.trim() ||
          !(assets.length || data.fileDatas?.length || data.coverData) || caption(data)) {
        throw new Error("补图需要原始标题、原始正文和图片素材");
      }
      return;
    }
    const hasCaption = data.xArticleCaption !== undefined;
    if (!hasDraft && !hasCaption && !(type === "article" && platforms.includes("x"))) return;
    if (type !== "article" || (platforms.length && !platforms.includes("x"))) {
      throw new Error("X 文章草稿和说明文字只适用于 X 文章");
    }
    caption(data);
    if (!hasDraft) return;
    if (!draftId(data.xArticleDraft) || platforms.length !== 1 || platforms[0] !== "x") {
      throw new Error("请指定有效的 X 草稿 ID 或编辑页链接，并只选择 X");
    }
    if (mode && !["prepare", "publish"].includes(mode)) throw new Error("指定已有 X 文章草稿仅用于发布");
    if (assets.length || ["title", "content", "rawContent", "digest", "coverData", "horizontalCover", "publishTime"]
      .some(key => Boolean(data[key])) || data.fileDatas?.length || data.tags?.length) {
      throw new Error("发布已有 X 草稿时请只传草稿标识和说明文字");
    }
  }

  const policy = { draftId, caption, validate };
  if (typeof module !== "undefined") module.exports = policy;
  root.MultiSyncXArticlePolicy = policy;
})(globalThis);
