import assert from "node:assert/strict";
import { test } from "node:test";
import { normalizeInput } from "../src/schema.js";
import { prepareInput } from "../src/cli.js";

const draft = "1234567890123456789";
const guard = { version: 1, requirePublicUrl: true };
const input = (data, platforms = ["x"]) => ({ type: "article", platforms, data: { publishGuard: guard, ...data } });

test("X draft ID and exact editor URL support publishing and dry-run preparation", async () => {
  for (const value of [draft, "https://x.com/compose/articles/edit/" + draft]) {
    const caption = "书写\nEnglish 😀";
    const raw = input({ xArticleDraft: value, xArticleCaption: caption });
    const prepared = await prepareInput(normalizeInput(raw), "publish");
    assert.equal(prepared.data.xArticleCaption, caption);
    assert.equal(prepared.data.xArticleDraft, value);
    assert.equal((await prepareInput(normalizeInput(raw), "prepare")).mode, "prepare");
    await assert.rejects(prepareInput(normalizeInput(raw), "fill"), /仅用于发布/);
  }
});

test("draft cannot target other accounts or platforms by URL and accepts no replacement assets", () => {
  for (const bad of ["https://x.com.evil.org/compose/articles/edit/" + draft, "https://x.com/user/article/" + draft, draft + "?foo=bar", Number(draft)]) {
    assert.throws(() => normalizeInput(input({ xArticleDraft: bad })), /草稿 ID/);
  }
  assert.throws(() => normalizeInput(input({ xArticleDraft: draft }, ["x", "medium"])), /只选择 X/);
  assert.throws(() => normalizeInput(input({ xArticleDraft: draft, content: "修改正文" })), /只传草稿标识/);
  assert.throws(() => normalizeInput({ ...input({ xArticleDraft: draft }), assets: [{ path: "/tmp/sample.png" }] }), /只传草稿标识/);
  assert.throws(() => normalizeInput(input({ xArticleCaption: 42 })), /字符串/);
});

test("new X article can use legacy description or omit extra fields in fill", async () => {
  const raw = input({ title: "文章", content: "<p>正文</p>", description: "首行\n第二行" });
  assert.equal((await prepareInput(normalizeInput(raw), "fill")).data.description, raw.data.description);
});
