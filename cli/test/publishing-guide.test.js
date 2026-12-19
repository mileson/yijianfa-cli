import test from "node:test";
import assert from "node:assert/strict";
import { publishingGuide, guideIndex } from "../src/publishing-guide.js";
import { reviewTask } from "../src/publishing-review.js";
import { runCli, prepareInput } from "../src/cli.js";
import { normalizeInput } from "../src/schema.js";
import { readFileSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

async function cli(...args) {
  let output = "";
  const stream = {
    write: (text) => {
      output += text;
    },
  };
  await runCli(args, { stdout: stream, stderr: stream, setExitCode() {} });
  return JSON.parse(output);
}

test("guide 离线提供全部组合的索引，按平台和类型查看决策与候选命令", async () => {
  const { result } = await cli("guide");
  assert.equal(result.source, "local");
  assert.equal(result.entries.length, 85);
  assert.equal(new Set(result.entries.map((e) => e.platform)).size, 62);
  assert.equal(result.entries.filter((e) => !e.reserved).length, 47);
  const { result: video } = await cli("guide", "--type", "shortVideo", "--platform", "xiaohongshu");
  const collection = video.entries[0].fields.find((f) => f.path === "data.extra.xiaohongshu.collection");
  assert.match(collection.query, /--kind collection --type shortVideo/);
  assert.match(collection.advice, /系列/);
  for (const args of [
    ["--platform", "constructor"],
    ["--type", "podcast"],
    ["--platform", "kuaishou", "--type", "article"],
  ]) {
    assert.equal((await cli("guide", ...args)).error.code, "INVALID_ARGUMENT");
  }
  assert.match((await cli("prepare", "--help")).result.guide.usage, /--platform/);
});

const entries = publishingGuide().entries;
const fields = (platform, type) => publishingGuide({ platform, type }).entries[0].fields;
const paths = (platform, type) => fields(platform, type).map((f) => f.path);
function check(type, platform, data = {}, assets = []) {
  return reviewTask({ type, platforms: [platform], data, assets }).platforms[0];
}

test("每个组合的文档、字段、索引及预检一致", () => {
  const index = readFileSync(new URL("../skills/README.md", import.meta.url), "utf8");
  const compact = guideIndex(publishingGuide());
  assert.deepEqual(
    ["dynamic", "imageText", "article", "shortVideo"].map((t) => entries.filter((e) => e.type === t).length),
    [18, 9, 39, 19],
  );
  for (const [i, e] of entries.entries()) {
    const { platform, type, note, fields } = e;
    assert.ok(index.includes("(" + platform + "/SKILL.md)"));
    const doc = readFileSync(new URL("../skills/" + platform + "/SKILL.md", import.meta.url), "utf8");
    const section = doc.split("\n## ").find((s) => s.includes("--type " + type + "\x60"));
    assert.ok(note && section.includes(note) && section.includes(e.verify));
    assert.doesNotMatch(doc, /undefined/);
    assert.equal(new Set(fields.map((f) => f.path)).size, fields.length);
    assert.deepEqual(compact.entries[i].fields, Object.fromEntries(fields.map((f) => [f.path, f.strategy])));
    const review = check(type, platform);
    for (const f of fields) {
      assert.ok(section.includes(f.path) && f.advice && section.includes(f.advice), f.path);
      if (f.query) assert.ok(section.includes(f.query));
      if (f.strategy === "required") assert.ok(review.missing.includes(f.path));
      if (f.strategy === "alternative") assert.ok(!review.pending.some((p) => p.path === f.path));
      if (f.strategy === "lookup") assert.ok(review.pending.some((p) => p.query === f.query));
    }
  }
});

test("按当前连接裁剪平台、类型、候选查询和扩展版本", () => {
  const caps = {
    platforms: {
      imageText: [{ id: "xiaohongshu" }],
      dynamic: [{ id: "zsxq" }, { id: "douban" }],
      article: [{ id: "x" }],
    },
    targets: { version: 1, platforms: { xiaohongshu: { types: ["imageText"], kinds: ["collection"] } } },
  };
  const { entries, source } = publishingGuide({}, caps);
  assert.equal(source, "connection");
  assert.equal(entries.length, 4);
  assert.deepEqual(
    entries.flatMap((e) => e.fields.filter((f) => f.query).map((f) => f.query)),
    ["yijianfa targets --platform xiaohongshu --kind collection --type imageText"],
  );
  assert.ok(
    !entries.flatMap((e) => e.fields).some((f) => /groupIds|xArticleDraft|extra\.douban/.test(f.path)),
  );
  assert.equal(publishingGuide({}, {}).entries.length, 0);
  assert.ok(
    publishingGuide({ platform: "xiaohongshu" }, { platforms: caps.platforms }).entries[0].fields.some(
      (f) => f.unavailable,
    ),
  );
});

test("相同内容按目标平台独立考虑合集、地点、声明和继承的布尔值", () => {
  const task = normalizeInput({
    type: "shortVideo",
    platforms: ["douyin", "kuaishou", "xiaohongshu"],
    data: {
      title: "室内人像",
      content: "窗边布光",
      allowDownload: true,
      extra: {
        kuaishou: { allowDownload: false },
        douyin: { collection: "人像" },
        publishDestinations: { location: "北京" },
      },
    },
  });
  const [dy, ks, xhs] = reviewTask(task).platforms;
  assert.ok(dy.supplied.some((f) => f.path.endsWith(".collection")));
  assert.ok(ks.supplied.some((f) => f.source === "data.extra.kuaishou.allowDownload"));
  assert.ok(ks.supplied.some((f) => f.source === "data.extra.publishDestinations.location"));
  assert.ok(!ks.pending.some((f) => f.path.endsWith(".collection")));
  assert.ok(xhs.pending.some((f) => f.path.endsWith(".collection")));
  assert.ok(xhs.supplied.some((f) => f.path === "data.description" && f.source === "data.content"));
  assert.ok(!xhs.pending.some((f) => f.path.endsWith("shootDate")));
  task.data.extra.xiaohongshu = { contentDeclaration: "内容来源声明 / 自主拍摄" };
  assert.ok(reviewTask(task).platforms[2].pending.some((f) => f.path.endsWith("shootDate")));
  assert.ok(!paths("douyin", "imageText").includes("data.extra.douyin.allowDownload"));
  assert.ok(!paths("weixin", "article").includes("data.extra.weixin.collection"));
  assert.ok(fields("weixin", "imageText").some((f) => f.query?.includes("creationSource")));
});

test("圈子、小组、文章草稿与媒体要求互不混用", () => {
  assert.ok(paths("zsxq", "dynamic").includes("data.extra.zsxq.groupIds"));
  assert.ok(!paths("zsxq", "article").includes("data.extra.zsxq.groupIds"));
  assert.ok(!paths("juejin", "article").includes("data.extra.juejin.topic"));
  assert.ok(fields("douban", "dynamic").some((f) => f.query?.endsWith("douban-group")));
  assert.ok(paths("jianpian", "article").includes("assets.wordFile"));
  assert.ok(paths("weixin", "article").includes("data.wechatHtml"));
  assert.ok(!paths("instagram", "imageText").includes("data.title"));
  assert.ok(
    check("dynamic", "jike", {
      extra: { jike: { topic: "A" } },
      publishGuard: { expectedTargets: { jike: "B" } },
    }).warnings.some((w) => w.includes("不一致")),
  );
  const draft = check("article", "x", { xArticleDraft: "123" });
  assert.deepEqual(draft.missing, []);
  assert.deepEqual(
    draft.pending.map((f) => f.path),
    ["data.xArticleCaption", "data.publishGuard"],
  );
  assert.deepEqual(check("imageText", "reddit", {}, [{ type: "video/mp4" }]).missing, ["assets.media"]);
  assert.ok(
    check("shortVideo", "bilibili", { publishTime: "2027-01-01 08:00" }).warnings.some((w) =>
      w.includes("publishTime"),
    ),
  );
  assert.deepEqual(check("dynamic", "weibo", { content: "正文" }).missing, []);
});

test("prepare 与两种 dry-run 只添加本地 review，摘要和执行输入保持原样", async (t) => {
  const dir = mkdtempSync(join(tmpdir(), "guide-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "task.json");
  const input = {
    requestId: "guide-local-01",
    type: "dynamic",
    platforms: ["douban"],
    data: { content: "相机", publishGuard: { version: 1, requirePublicUrl: true } },
  };
  writeFileSync(file, JSON.stringify(input));
  for (const mode of ["prepare", "fill", "publish"]) {
    const args = mode === "prepare" ? [] : mode === "fill" ? ["--dry-run"] : ["--yes", "--dry-run"];
    const { result } = await cli(mode, ...args, "--input", file);
    assert.equal(result.review.source, "local");
    assert.ok(result.review.platforms[0].pending.some((f) => f.path === "data.extra.douban"));
    const execution = await prepareInput(normalizeInput(input), mode);
    assert.equal(result.payloadDigest, execution.payloadDigest);
    assert.deepEqual(result.data, input.data);
    assert.ok(!("review" in execution));
  }
  writeFileSync(file, JSON.stringify({ type: "article", comboName: "技术文章" }));
  const { result } = await cli("prepare", "--input", file);
  assert.match(result.review.combo, /publishCombos/);
  assert.deepEqual(result.review.platforms, []);
});

test("单封面位支持横版后备，双封面与标题过长分别提醒", () => {
  for (const platform of ["xiaohongshu", "zhihu", "kuaishou"]) {
    const horizontal = [{ role: "horizontalCover", type: "image/jpeg" }];
    const { supplied } = check("shortVideo", platform, {}, horizontal);
    assert.ok(supplied.some((f) => f.path === "assets.cover" && f.source === "assets.horizontalCover"));
    assert.ok(
      check("shortVideo", platform, {}, [...horizontal, { role: "cover" }]).warnings.some((w) =>
        w.includes("一个封面位"),
      ),
    );
  }
  assert.ok(check("article", "sohu", { title: "文".repeat(37) }).warnings.some((w) => w.includes("36")));
});

test("X 补图只用于 fill，原始正文与图片不要求新封面或发布说明", async () => {
  const data = { xArticleRepairDraft: "123", title: "原文", rawContent: "图片说明" };
  const assets = [{ path: "/tmp/image.png", role: "media" }];
  const input = normalizeInput({ type: "article", platforms: ["x"], data, assets });
  await assert.rejects(prepareInput(input, "publish"), /补图/);
  const review = check("article", "x", data, assets);
  assert.deepEqual(review.missing, []);
  assert.ok(!review.pending.some((f) => f.path === "data.xArticleCaption"));
});
