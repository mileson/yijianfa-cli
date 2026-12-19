# 一键发 CLI 平台指南

先读[通用发布流程](publishing/SKILL.md)，核对当前账号，再按平台和内容类型逐项判断参数。X 文章另见[内联图片与草稿](x-article/SKILL.md)。

逐篇设置见各类型的 `data.extra.<平台>.options`。有查询命令时先查完整候选。按 `manualChecks` 检查剩余入口，读不到候选时保留待核实。

飞书、企微和钉钉社群使用插件的机器人设置，只发送标题和正文，无预填状态。播客尚未开放。这两类入口不在 CLI 发布清单内。

本地清单包含 62 个平台、85 个组合。其中 47 个在正式包配置中开放。带 * 的组合为保留项。实际可用范围以所选连接的 `capabilities.platforms` 为准。

| 平台 | 动态 | 图文 | 文章 | 短视频 |
| --- | --- | --- | --- | --- |
| [网易号](163/SKILL.md) `163` | — | — | `article` * | — |
| [51CTO](51cto/SKILL.md) `51cto` | — | — | `article` | — |
| [支付宝生活号](alipay/SKILL.md) `alipay` | — | — | — | `shortVideo` * |
| [阿里云](aliyun/SKILL.md) `aliyun` | — | — | `article` | — |
| [车家号 / 汽车之家](autohome/SKILL.md) `autohome` | — | — | `article` * | `shortVideo` * |
| [百家号](baijiahao/SKILL.md) `baijiahao` | `dynamic` * | — | `article` | `shortVideo` |
| [B站](bilibili/SKILL.md) `bilibili` | `dynamic` | — | `article` | `shortVideo` |
| [Bsky](bsky/SKILL.md) `bsky` | `dynamic` * | — | — | — |
| [财富号](caiFuHao/SKILL.md) `caiFuHao` | — | — | `article` * | — |
| [博客园](cnblogs/SKILL.md) `cnblogs` | — | — | `article` | — |
| [CSDN](csdn/SKILL.md) `csdn` | — | — | `article` | — |
| [大鱼号](dayuhao/SKILL.md) `dayuhao` | — | — | `article` * | — |
| [得到](dedao/SKILL.md) `dedao` | `dynamic` * | — | — | — |
| [顶端号](dingduanhao/SKILL.md) `dingduanhao` | — | — | `article` * | — |
| [懂车号](dongchedi/SKILL.md) `dongchedi` | — | — | `article` * | — |
| [豆瓣](douban/SKILL.md) `douban` | `dynamic` | — | — | — |
| [抖音 / 抖音发文章](douyin/SKILL.md) `douyin` | — | `imageText` | `article` | `shortVideo` |
| [Facebook](facebook/SKILL.md) `facebook` | `dynamic` * | — | — | — |
| [InfoQ](infoq/SKILL.md) `infoq` | — | — | `article` * | — |
| [Instagram](instagram/SKILL.md) `instagram` | — | `imageText` | — | — |
| [爱奇艺](iqiyi/SKILL.md) `iqiyi` | — | — | — | `shortVideo` * |
| [美篇/简篇(需上传Word)](jianpian/SKILL.md) `jianpian` | — | — | `article` * | — |
| [简书](jianshu/SKILL.md) `jianshu` | — | — | `article` | — |
| [即刻](jike/SKILL.md) `jike` | `dynamic` | — | — | — |
| [掘金沸点 / 掘金](juejin/SKILL.md) `juejin` | `dynamic` | — | `article` | — |
| [快传号](kuaichuanhao/SKILL.md) `kuaichuanhao` | — | — | `article` * | — |
| [快手](kuaishou/SKILL.md) `kuaishou` | — | `imageText` | — | `shortVideo` |
| [Linkedin](linkedin/SKILL.md) `linkedin` | `dynamic` * | — | — | — |
| [脉脉](maimai/SKILL.md) `maimai` | `dynamic` * | — | — | — |
| [Medium](medium/SKILL.md) `medium` | — | — | `article` | — |
| [OSChina](oschina/SKILL.md) `oschina` | — | — | `article` * | — |
| [Pinterest](pinterest/SKILL.md) `pinterest` | — | `imageText` | — | — |
| [企鹅号](qq/SKILL.md) `qq` | — | — | `article` * | `shortVideo` * |
| [Reddit](reddit/SKILL.md) `reddit` | — | `imageText` | — | — |
| [思否](segmentfault/SKILL.md) `segmentfault` | — | — | `article` | — |
| [视频号](shipinhao/SKILL.md) `shipinhao` | — | `imageText` | — | `shortVideo` |
| [什么值得买](smzdm/SKILL.md) `smzdm` | — | — | `article` * | — |
| [搜狐号](sohu/SKILL.md) `sohu` | — | — | `article` * | — |
| [搜狐视频](sohuTV/SKILL.md) `sohuTV` | — | — | — | `shortVideo` * |
| [少数派](sspai/SKILL.md) `sspai` | — | — | `article` | — |
| [Substack](substack/SKILL.md) `substack` | `dynamic` * | — | `article` | — |
| [腾讯视频](tencentvideo/SKILL.md) `tencentvideo` | — | — | — | `shortVideo` * |
| [腾讯云](tencentyun/SKILL.md) `tencentyun` | — | — | `article` | — |
| [Threads](threads/SKILL.md) `threads` | `dynamic` | — | — | — |
| [TikTok](tiktok/SKILL.md) `tiktok` | — | — | — | `shortVideo` |
| [同花顺](tonghuashun/SKILL.md) `tonghuashun` | — | — | `article` * | — |
| [微头条 / 头条号](toutiao/SKILL.md) `toutiao` | `dynamic` | — | `article` * | `shortVideo` * |
| [火山引擎](volcengine/SKILL.md) `volcengine` | — | — | `article` * | — |
| [微博 / 微博.头条文章](weibo/SKILL.md) `weibo` | `dynamic` | — | `article` * | `shortVideo` * |
| [微信贴图号 / 微信公众号](weixin/SKILL.md) `weixin` | — | `imageText` | `article` | — |
| [自建 WordPress](wordpress/SKILL.md) `wordpress` | — | — | `article` * | — |
| [人人都是产品经理](woshipm/SKILL.md) `woshipm` | — | — | `article` | — |
| [X / X(Premium)](x/SKILL.md) `x` | `dynamic` | — | `article` | `shortVideo` |
| [小黑盒](xiaoheihe/SKILL.md) `xiaoheihe` | — | `imageText` * | — | — |
| [小红书](xiaohongshu/SKILL.md) `xiaohongshu` | — | `imageText` | — | `shortVideo` |
| [雪球](xueqiu/SKILL.md) `xueqiu` | `dynamic` * | — | `article` * | — |
| [一点资讯](yidianzixun/SKILL.md) `yidianzixun` | — | — | `article` * | — |
| [优酷](youku/SKILL.md) `youku` | — | — | — | `shortVideo` * |
| [Youtube](youtube/SKILL.md) `youtube` | — | — | — | `shortVideo` |
| [知乎.写想法 / 知乎](zhihu/SKILL.md) `zhihu` | `dynamic` | — | — | `shortVideo` |
| [知乎专栏](zhihuzhuanlan/SKILL.md) `zhihuzhuanlan` | — | — | `article` | — |
| [知识星球](zsxq/SKILL.md) `zsxq` | `dynamic` | — | `article` | — |

## 维护

字段与选择条件来自 `src/publishing-guide.js` 和 `src/platform-notes.js`，平台清单由扩展导出。修改后在扩展仓库执行 `node scripts/sync-cli-guides.mjs`。独立 CLI 源码可执行 `node scripts/render-guides.js --check` 核对生成内容。
