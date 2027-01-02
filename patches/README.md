# 原生 OpenRouter service tier 补丁

适用于 DSH `0.3.0-alpha.1`、`0.3.0-rc.1` 至 `0.3.0-rc.5`、全部 `0.4.0`（含预发行版）和精确的 `0.4.1-alpha.1`、`0.4.1-alpha.2`。如需 DSH `0.2.x` 的原生补丁，请使用 [插件 `0.5.5`](https://github.com/shenjackyuanjie/dsh-openrouter-service-tier/releases/tag/v0.5.5) 或更早的匹配版本。

上述六个 `0.3.0` 版本的官方 `lib/index.js`（SHA-256 `ed9e91ce1ee502cf9838a6ccd9dc718fe9ec46b49d99eeb3134135e14b19e83d`）和 `lib/types/config.d.ts`（SHA-256 `1e4d8233d2e9cdc8fc950397f5ac511394e2c2585f15b20d7291a1ed17dbb3a5`）相同；补丁分别成文件只为匹配 pnpm 的精确版本键。补丁保留 thinking 前缀绑定、图片请求策略与原生流式回调，仅在 OpenRouter 的原生请求选项中接入档位。

`0.4.0-alpha.1` 的补丁基于官方 tarball 重新生成；原生 `lib/index.js` SHA-256 为 `d4138071d53feeb831299499e786668fe31db082180d6a4814d18e686f5aaed1`，类型声明 SHA-256 为 `b6267460ef45a39f71ccd106819b223a065aedc7920f0016bfc113b4ff3b1b14`。Mirror 的 `0.4.0-alpha.2` 发布提交 `cb3822d63f` 构建后的这两个文件与 Alpha 1 逐字节相同；因此两份补丁内容相同，分开登记只是为了绑定精确版本。官方 Alpha 2 和 Alpha 3 的两个补丁目标也逐字节相同；Alpha 3 复用该补丁内容，但使用自己的精确版本键。

官方 `0.4.0-rc.1` 的两个补丁目标与 Alpha 3 逐字节相同；RC1 沿用该补丁内容，单独登记精确版本键。

`0.4.0-rc.2`、`0.4.1-alpha.1` 和 `0.4.1-alpha.2` 均可直接应用 RC1 补丁。三个版本均在隔离环境通过了 pnpm 范围键安装和原生请求测试。

在实际解析 `@deepseek-ai/dsh-llm-pi-ai` 的项目中，用以下范围键替换旧的 `0.4.0` 精确键，文件路径按实际位置填写。该范围不包括 `0.4.1-alpha.3` 及之后版本。保留旧文件名便于复用原路径，`0.3.0` 的精确登记方式不变：

```yaml
patchedDependencies:
  '@deepseek-ai/dsh-llm-pi-ai@>=0.4.0-0 <=0.4.0 || 0.4.1-alpha.1 || 0.4.1-alpha.2': /absolute/path/to/patches/@deepseek-ai__dsh-llm-pi-ai@0.4.0-rc.1.patch
```

运行 `pnpm install` 后重启 Host；不直接编辑 `node_modules`。验证可运行 `pnpm run test:matrix`，检查官方 tarball 哈希、补丁命中、宿主兼容性和离线请求行为。历史版本适配过程见 [验证记录](../validation/native-tier.md)。
