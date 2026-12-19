import assert from "node:assert/strict";
import test from "node:test";
import { normalizeInput } from "../src/schema.js";
import { publishingGuide } from "../src/publishing-guide.js";
import { reviewTask } from "../src/publishing-review.js";

const task = (platform,type,settings) => normalizeInput({type,platforms:[platform],data:{title:"摄影",content:"教程",extra:{[platform]:settings}}});
test("快手合集按类型校验，视频可发现且预检保留，图文独立判断",()=>{
 const t=task("kuaishou","shortVideo",{collection:"人像"});
 assert.ok(reviewTask(t).platforms[0].supplied.some(f=>f.path==="data.extra.kuaishou.collection"));
 assert.match(publishingGuide({platform:"kuaishou",type:"shortVideo"}).entries[0].fields.find(f=>f.path.endsWith(".collection")).query,/--kind collection --type shortVideo/);
 assert.throws(()=>task("kuaishou","article",{collection:"人像"}));
 for (const collection of ["创建合集","＋ 新建合集","不选择合集","合集管理"])
   assert.throws(()=>task("kuaishou","shortVideo",{collection}),/已有合集/);
});
test("按平台和内容类型校验独立设置，保留 false，拒绝无效字段及危险链接",()=>{
 const t=task("bilibili","article",{options:{comments:false}});
 assert.ok(reviewTask(t).platforms[0].supplied.some(f=>f.path.endsWith(".options.comments")));
 assert.throws(()=>task("bilibili","article",{options:{comments:"false"}}));
 assert.throws(()=>task("bilibili","dynamic",{options:{category:"音乐"}}));
 assert.throws(()=>task("pinterest","imageText",{options:{link:"javascript:alert(1)"}}));
 assert.throws(()=>task("douyin","article",{options:{madeUp:"?"}}));
});

import policy from "../src/shared/platform-options.js";
import {prepareInput} from "../src/cli.js";
test("选项清单只发布已开放组合，线上指南遵守旧扩展边界",()=>{
  const platforms={imageText:[{id:"douyin"}]};
  const online=policy.forCatalog(platforms);
  assert.deepEqual(Object.keys(online.fields),["imageText/douyin"]);
  const fields=caps=>publishingGuide({platform:"douyin",type:"imageText"},caps).entries[0].fields;
  assert.equal(fields({platforms}).some(f=>f.path.includes("options.")),false);
  for (const key of [".allowDownload",".publishTime"]) {
    assert.equal(fields({platforms}).some(f=>f.path.endsWith(key)),false);
    assert.ok(fields({platforms,platformOptions:online}).some(f=>f.path.endsWith(key)));
  }
  assert.ok(fields({platforms,platformOptions:online}).some(f=>f.path.endsWith("options.visibility")));
  const combos=publishingGuide().entries;
  for(const [path,keys] of Object.entries(policy.capabilities.fields)) {
    const entry=combos.find(e=>e.type+"/"+e.platform===path);
    assert.ok(entry.manualChecks);
    assert.deepEqual(entry.fields.filter(f=>f.path.includes(".options.")).map(f=>f.path.split(".").at(-1)),keys);
  }
});
test("章节、音乐、评论、候选与授权校验",async()=>{
  const video=chapters=>task("xiaohongshu","shortVideo",{options:{chapters}});
  const items=[{title:"开始",seconds:0},{title:"展开",seconds:15,description:"详解"}];
  assert.ok(video({items}));
  assert.throws(()=>video({items:items.slice().reverse()}));
  assert.throws(()=>video({items,summary:"长".repeat(101)}));
  assert.throws(()=>task("kuaishou","imageText",{options:{music:{title:"歌"}}}));
  assert.ok(task("kuaishou","imageText",{options:{music:{title:"歌",artist:"歌手"}}}));
  assert.throws(()=>task("weixin","article",{options:{comments:false,fansOnly:true}}));
  assert.throws(()=>task("tencentyun","article",{options:{columnIds:[0]}}));
  assert.throws(()=>task("tencentyun","article",{options:{tagIds:[1,1]}}));
  assert.throws(()=>task("kuaishou","shortVideo",{personalDeclaration:true,options:{declaration:"内容为AI生成"}}));
  assert.throws(()=>task("douyin","imageText",{options:{declaration:"内容为AI生成"}}));
  assert.ok(task("douyin","imageText",{options:{declaration:"内容由AI生成"}}));
  const article=task("jianshu","article",{options:{notebook:"写作"}});
  await assert.rejects(prepareInput(article,"publish"),/fill/);
  assert.match(reviewTask(article).platforms[0].supplied.find(f=>f.path.endsWith(".notebook")).path,/jianshu/);
});
