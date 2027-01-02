# 变更记录

## 0.6.8 — 2027-01-02

- 新增 DSH `0.4.1-alpha.2` 支持，同步 Cordis 与 Schemastery 对等依赖，保留原有版本范围。
- 继续使用 RC1 原生补丁，宿主补丁范围键需追加 `|| 0.4.1-alpha.2`。目标版本通过 26 项原生调用回归。

## 0.6.7 — 2026-12-29

- 支持全部 `0.4.0`（含预发行版）和 `0.4.1-alpha.1`，不接受后续 `0.4.1`，保留原有 `0.3.0` 范围。
- 同步 DSH、Cordis 和 Schemastery 对等依赖。范围键复用 RC1 原生补丁，在 RC2 和 `0.4.1-alpha.1` 上分别通过 26 项原生调用测试。

## 0.6.6 — 2026-12-27

- 支持 DSH `0.4.0-rc.1`，保留此前已支持版本。
- RC1 的两个官方原生适配器补丁目标与 Alpha 3 逐字节相同，沿用补丁内容但登记独立版本键。
- 在隔离矩阵中使用 RC1 配套的 Cordis `4.3.0` 和 Schemastery `3.21.0` 验证原生调用链。

## 0.6.5 — 2026-12-27

- 支持 DSH `0.4.0-alpha.3`，保留之前八个已支持版本。
- Alpha 3 官方 `llm-pi-ai` 的两个补丁目标与 Alpha 2 逐字节相同，复用补丁内容并登记精确版本。
- Alpha 3 验证使用官方的 Cordis `4.2.2-alpha.4` 和 Schemastery `3.20.2-alpha.4`。

## 0.6.4 — 2026-12-26

- 支持 DSH `0.4.0-alpha.2`，保留此前七个精确版本。
- 为 Alpha 2 新增独立的原生 `llm-pi-ai` 补丁登记；不改动档位、thinking 或原生调用链的行为。

## 0.6.3 — 2026-12-24

- 支持 DSH `0.4.0-alpha.1`，保留之前六个精确版本。
- 基于官方 Alpha 1 原生 `llm-pi-ai` 产物重基补丁；不改动 thinking、图片输入和原生请求回调。
- 隔离矩阵使用 pi-ai `1.11.0`，覆盖三种 OpenRouter 请求协议、设置与重试。

## 0.6.2 — 2026-12-23

- 支持 DSH `0.3.0-rc.5`；新增精确版本补丁 `@deepseek-ai__dsh-llm-pi-ai@0.3.0-rc.5.patch`。
- rc.5 的 `llm-pi-ai` JS 与类型声明与 rc.4 逐字节一致，复用补丁内容并在隔离矩阵中单独校验。
- 开发依赖、peer 声明和 README 安装示例切换到 rc.5。

## 0.6.1 — 2026-12-17

- 加入 DSH `0.3.0-rc.4`，保留此前四个受支持版本，不恢复 `0.2.x`。
- rc.4 原生 `llm-pi-ai` 的 JS 与类型声明与 rc.3 逐字节一致，沿用原补丁内容，仅新增精确版本键。
- 将开发依赖与默认验证切到 rc.4，Cordis、Loader/Group/Include、Schemastery 和 pi-ai 的版本要求不变；离线矩阵扩展到五个宿主版本。

## 0.6.0 — 2026-12-17

- 支持 DSH `0.3.0-rc.3`；保留 `0.3.0-alpha.1`、`0.3.0-rc.1` 与 `0.3.0-rc.2`，停止支持 `0.2.x` 并移除对应补丁。
- rc.3 的原生 `llm-pi-ai` JS 与类型文件与 rc.2 逐字节相同，新增的同内容补丁使用 rc.3 的精确版本键。
- 将开发依赖和默认验证切到 rc.3：Cordis `4.2.1`、Loader/Group/Include `1.2.1`、Schemastery `3.20.1`、pi-ai `1.9.0`；离线矩阵覆盖四个受支持版本。

## 0.5.5 — 2026-12-15

- 适配 DSH `0.3.0-rc.2`：
  - 新增精确版本补丁 `@deepseek-ai__dsh-llm-pi-ai@0.3.0-rc.2.patch`。官方 rc.2 的 `lib/index.js`（154801 字节，SHA-256 `ed9e91ce…`）与 `lib/types/config.d.ts`（23204 字节，SHA-256 `1e4d8233…`）与 `0.3.0-rc.1`／`0.3.0-alpha.1` 逐字节相同，补丁内容与 rc.1 补丁逐字节相同（SHA-256 `94006433…`），单独成文件只为匹配 pnpm 的精确版本键；`git apply --check --verbose` 两个文件命中，补丁后 `lib/index.js` 与 rc.1 产物逐字节一致。
  - 扩展 `peerDependencies`：四个 DSH 包追加 `0.3.0-rc.2`；`cordis` `4.2.0` 与 `schemastery` `3.20.0` 已覆盖 rc.2 的 `~4.2.0`／`~3.20.0` 要求，历史版本声明全部保留。
  - `0.3.0-rc.2` 继续使用 Cordis `4.2.0`、Loader/Group/Include `1.2.0`、Schemastery `3.20.0` 与 pi-ai `1.9.0`。官方伴随包中 `dsh-llm` 仅改文档，`dsh-tools` 仅改类型注释中的内部文档路径，`dsh-app-boot` 随 rc.2 的 Computer use bundle 退役调整；插件 `src/` 无需修改。
  - 隔离验证矩阵新增 `0.3.0-rc.2`：通过官方 tarball 双哈希、精确补丁、peer 与官方 `dsh-app-boot` 兼容性检查，26/26 离线用例通过、0 失败、0 跳过；另在官方 rc.2 依赖树上通过 TypeScript 类型检查与构建。

## 0.5.4 — 2026-12-12

- 适配 DSH `0.3.0-rc.1`：
  - 新增精确版本补丁 `@deepseek-ai__dsh-llm-pi-ai@0.3.0-rc.1.patch`。官方 rc.1 的 `lib/index.js` 与 `lib/types/config.d.ts` 与 `0.3.0-alpha.1` 逐字节相同，补丁内容与 alpha.1 补丁逐字节相同（SHA-256 `94006433…`），单独成文件只为匹配 pnpm 的精确版本键；`git apply --check --verbose` 两个文件命中。
  - 扩展 `peerDependencies`：四个 DSH 包追加 `0.3.0-rc.1`，`cordis` 追加正式版 `4.2.0`，`schemastery` 追加正式版 `3.20.0`。
  - `0.3.0-rc.1` 的 Loader/Group/Include 为正式版 `1.2.0`；插件的 `listConfigurableProviders()`、`settings.describe()` 与 `settings.mutate()` 用法保持兼容，核心源码无需修改。
  - 隔离验证矩阵新增 `0.3.0-rc.1`（Cordis `4.2.0`、Loader/Group/Include `1.2.0`、Schemastery `3.20.0`、pi-ai `1.9.0`），26/26 离线用例通过。

## 0.5.3 — 2026-12-11

- 适配 DSH `0.3.0-alpha.1`：
  - 新增精确版本补丁 `@deepseek-ai__dsh-llm-pi-ai@0.3.0-alpha.1.patch`。官方产物新增 `PiAiAdapter.imageRequestPricing` 覆写，档位逻辑、`onPayload` 注入位置、thinking 前缀绑定与图片请求策略保持不变；补丁按新原始产物重生成，`git apply --check --verbose` 两个文件命中。
  - 扩展 `peerDependencies` 范围，覆盖 `cordis` `4.2.0-alpha.4`、`schemastery` `3.20.0-alpha.4` 及 DSH `0.3.0-alpha.1`。
  - 把 `0.3.0-alpha.1` 纳入 `test:matrix` 隔离验证矩阵（Cordis `4.2.0-alpha.4`、Loader/Group/Include `1.2.0-alpha.4`、Schemastery `3.20.0-alpha.4`、pi-ai `1.9.0`），26/26 离线用例通过。核心插件源码无需修改：`listConfigurableProviders()`、`settings.describe()` 与带 revision 的 `settings.mutate()` 在 `0.3.0-alpha.1` 保持兼容。

## 0.5.2 — 2026-12-06

- 适配 DSH `0.2.3-alpha.3` 与 `0.2.3-alpha.4`：
  - 新增精确版本补丁 `@deepseek-ai__dsh-llm-pi-ai@0.2.3-alpha.3.patch` 与 `@deepseek-ai__dsh-llm-pi-ai@0.2.3-alpha.4.patch`（`alpha.4` 在 `streamSimple` 选项中新增了原生 `onResponse` 回调并调整了 `toStreamChunks` 参数，因此重生成精确补丁，保留 `onPayload` 档位注入与 `onResponse` 共存）。
  - 扩展 `peerDependencies` 范围，覆盖 `cordis` `4.2.0-alpha.2`／`4.2.0-alpha.3`、`schemastery` `3.20.0-alpha.2`／`3.20.0-alpha.3` 及 DSH `0.2.3-alpha.3`／`0.2.3-alpha.4`。
  - 把 `0.2.3-alpha.3` 与 `0.2.3-alpha.4` 纳入 `test:matrix` 隔离验证矩阵。核心插件源码无需修改（`listConfigurableProviders()` 已兼容 provider row 与 `providers` dict 两种配置）。

## 0.5.1 — 2026-11-25

- 支持从 GitHub 源码安装：pnpm 从 git 安装时执行 `prepare` 构建；首次安装需把 pnpm 打印的精确 `allowBuilds` 键写进 profile 的 `pnpm-workspace.yaml` 后重跑同一条命令。`v0.5.0` 标签不含该构建支持，固定到该标签会在构建阶段失败。
- 新增 GitHub Release 附件安装方式：发版归档已含 `lib/`，不需要 GitHub 认证，也不会构建或要求批准构建脚本。
- README 安装方式顺序改为 源码 → Release 附件 → GitHub Packages → 本地 tarball，并补充构建放行步骤。

## 0.5.0 — 2026-11-22

- 适配 DSH `0.2.3-alpha.2` 的 Cordis、Loader 和原生 `dsh-llm-pi-ai`。为 alpha.1 和 alpha.2 提供独立的精确版本补丁，不匹配后续 Alpha 或尚未发布的 0.2.2 版本。
- 停止支持 DSH `0.2.1`，移除其旧 peer 范围、补丁和回归入口。保留全部 `0.2.2-rc.1` 至 `0.2.2-rc.5` 及相应补丁。
- 隔离验证新增官方 tarball SHA-512 校验和宿主自身的兼容性门槛检查。
- `0.2.3-alpha.1` 的官方 npm CLI 无法启动；带诊断垫片的插件测试不等于正式宿主支持。上游问题和复验方法见[验证记录](./validation/native-tier.md#未发布023-alpha1-适配候选)。

## 0.4.7

- 支持 DSH `0.2.2-rc.4` 和 `0.2.2-rc.5`：为两版新增独立的精确版本补丁，既有支持版本保持不变。
