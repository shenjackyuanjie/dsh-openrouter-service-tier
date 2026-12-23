# 原生 OpenRouter service tier 补丁

适用于 DSH `0.3.0-alpha.1`、`0.3.0-rc.1`、`0.3.0-rc.2`、`0.3.0-rc.3`、`0.3.0-rc.4` 和 `0.3.0-rc.5`。如需 DSH `0.2.x` 的原生补丁，请使用 [插件 `0.5.5`](https://github.com/shenjackyuanjie/dsh-openrouter-service-tier/releases/tag/v0.5.5) 或更早的匹配版本。

这六个版本的官方 `lib/index.js`（SHA-256 `ed9e91ce1ee502cf9838a6ccd9dc718fe9ec46b49d99eeb3134135e14b19e83d`）和 `lib/types/config.d.ts`（SHA-256 `1e4d8233d2e9cdc8fc950397f5ac511394e2c2585f15b20d7291a1ed17dbb3a5`）相同；补丁分别成文件只为匹配 pnpm 的精确版本键。补丁保留 thinking 前缀绑定、图片请求策略与原生流式回调，仅在 OpenRouter 的原生请求选项中接入档位。

在实际解析 `@deepseek-ai/dsh-llm-pi-ai` 的 pnpm 项目的 `pnpm-workspace.yaml` 中，只登记宿主使用的版本。以 rc.4 为例：

```yaml
patchedDependencies:
  '@deepseek-ai/dsh-llm-pi-ai@0.3.0-rc.4': /absolute/path/to/patches/@deepseek-ai__dsh-llm-pi-ai@0.3.0-rc.4.patch
```

运行 `pnpm install` 后重启 Host；不直接编辑 `node_modules`。验证可运行 `pnpm run test:matrix`，检查官方 tarball 哈希、补丁命中、宿主兼容性和离线请求行为。历史版本适配过程见 [验证记录](../validation/native-tier.md)。
