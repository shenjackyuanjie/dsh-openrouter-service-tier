# 验证记录

验证日期：2026-11-14。插件版本：`0.4.6`。目标宿主：`0.2.1-rc.2` 至 `0.2.1-rc.5` 与 `0.2.2-rc.1` 至 `0.2.2-rc.3`。兼容验证只使用 npm 官方发布产物，未混用公开源码树或内部源码变体，未部署、修改运行中 profile 或重启服务；验证通过后按项目既有 GitHub Packages 渠道发布。

## 0.6.2 验证（0.3.0-rc.5）

验证日期：2026-12-23。插件版本：`0.6.2`。目标宿主：`0.3.0-rc.5`，并保留 alpha.1、rc.1 至 rc.4。

- 官方 `@deepseek-ai/dsh-llm-pi-ai@0.3.0-rc.5` tarball shasum 为 `1a3220dfb550d12db233c7e211cb990271a35101`；`lib/index.js` 与 rc.4 相同，SHA-256 为 `ed9e91ce1ee502cf9838a6ccd9dc718fe9ec46b49d99eeb3134135e14b19e83d`。
- 新增 rc.5 精确补丁文件，内容复用 rc.4；`git apply --check`、补丁命中、peer 与原生三协议请求链均在隔离矩阵校验。
- 未发起真实模型请求；实际 DSH 重启后仍需确认命令和工具界面。

## 0.6.1 验证（0.3.0-rc.4）

- 官方 rc.4 原始 `lib/index.js` 与 `lib/types/config.d.ts` 和 rc.3 逐字节一致；精确版本补丁以 `@0.3.0-rc.4.patch` 单独登记，不改变补丁内容、应用位置或插件控制逻辑。原始文件哈希见 [补丁说明](../patches/README.md)。
- `pnpm run check` 使用 rc.4 开发依赖；`pnpm run test:matrix` 对 alpha.1、rc.1、rc.2、rc.3 与 rc.4 分别验证 npm 官方归档双哈希、精确补丁、peer 依赖、官方 app-boot 版本门禁和原生请求链。
- 三协议请求仍在 loopback 假服务上验证；不发送真实 OpenRouter 请求，不读取或修改生产 profile。

## 0.4.6 验证（0.2.2-rc.3）

验证日期：2026-11-14。插件版本：`0.4.6`。目标宿主：`0.2.2-rc.3`，并保留 `0.2.2-rc.1`／`rc.2` 与 `0.2.1-rc.2` 至 `rc.5` 的既有支持。全部素材来自 `https://registry.npmjs.org` 公开 tarball。

### 产物与哈希

| 项目                                  | 值                                                                                     |
| ------------------------------------- | -------------------------------------------------------------------------------------- |
| `dsh-llm-pi-ai@0.2.2-rc.3` npm shasum | `ce694ea7f2c42849c177635e92adda82d9e9d799`                                             |
| rc.3 原始 `lib/index.js` SHA256       | `e956da3d7300e1426e13e14f47e6f981dd1ca345633a406568ee5058ad93e9d8`，137008 字节        |
| rc.2 原始 `lib/index.js` SHA256       | `e956da3d7300e1426e13e14f47e6f981dd1ca345633a406568ee5058ad93e9d8`，与 rc.3 逐字节相同 |

`dsh-llm`、`dsh-settings`、`dsh-tools`、`dsh-commands` 的 rc.3 与 rc.2 产物也只差 `package.json` 的版本号，代码文件逐字节相同。

### 上游变化与适配

- rc.3 是纯版本号发布：`dsh-llm-pi-ai` 的 `lib/index.js` 与 `lib/types/config.d.ts` 与 rc.2 逐字节相同，请求准备、thinking 前缀绑定、错误分类和 replay 均未改动。
- rc.2 补丁在 rc.3 原始产物上 `git apply --check --verbose` 直接通过（两个文件命中），因此 `@0.2.2-rc.3.patch` 与 rc.2 补丁内容完全相同，单独成文件只为匹配 pnpm 的精确版本键，与 rc.4／rc.5 的处理一致。
- 插件源码无需修改；只扩展 peer 范围、把开发依赖切到 rc.3，并更新安装说明与验证记录。

### 检查与结果

| 检查                                                   | 结果                                     |
| ------------------------------------------------------ | ---------------------------------------- |
| `git apply --check --verbose`：rc.2 补丁 × rc.3 原始包 | 通过，两个文件命中                       |
| `git apply --check --verbose`：rc.3 补丁 × rc.3 原始包 | 通过，两个文件命中                       |
| `pnpm install` + `pnpm peers check`（rc.3 开发依赖）   | 无 peer 冲突                             |
| `npm run check`（rc.3 开发依赖）                       | 格式、类型、构建与 26 项离线测试全部通过 |
| `npm run test:matrix`（rc.1／rc.2／rc.3）              | 三个版本各 26/26 通过，0 跳过            |
| 补丁生效断言                                           | 三版均含 `OPENROUTER_SERVICE_TIERS`      |

三版本矩阵同样使用 [scripts/verify-rc0222.mjs](../scripts/verify-rc0222.mjs)：每个宿主版本独立目录、同版本六件套依赖、固定 Cordis `4.1.0`、loader/group/include `1.1.0`、Schemastery `3.19.0`、pi-ai `1.3.0`，并断言 rc.2／rc.3 保留 `bindThinkingToPrefix` 且先于档位注入，rc.1 不含该函数。

### 验证边界

- 未连接真实 OpenRouter，未发送付费请求；三协议测试使用 loopback 假服务截获真实 SDK 请求 body。
- 未在真实 Web 宿主进程启用插件，未部署或重启服务。
- 0.2.1-rc.2 至 rc.5 的旧补丁与旧矩阵未在本次重跑。

## 0.4.5 验证（0.2.2-rc.1 与 rc.2 双版本）

验证日期：2026-11-12。插件版本：`0.4.5`。目标宿主：`0.2.2-rc.1` 与 `0.2.2-rc.2`，并保留 0.2.1-rc.2 至 rc.5 的既有支持。全部素材来自 `https://registry.npmjs.org` 公开 tarball。

### 产物与哈希

| 项目                                  | 值                                                                                 |
| ------------------------------------- | ---------------------------------------------------------------------------------- |
| `dsh-llm-pi-ai@0.2.2-rc.1` npm shasum | `2e66d94e5fccb7c14be3380fef7477cb7dff04ba`                                         |
| `dsh-llm-pi-ai@0.2.2-rc.2` npm shasum | `c73444916c4647bd8df1292d8820cf88c87da046`                                         |
| rc.1 原始 `lib/index.js` SHA256       | `1a3ae58f9b4493e15459cc5000ec80f21b5d3f4a9dea6ffb6bc28e5b8817ae8a`                 |
| rc.2 原始 `lib/index.js` SHA256       | `e956da3d7300e1426e13e14f47e6f981dd1ca345633a406568ee5058ad93e9d8`                 |
| rc.2 打补丁后 `lib/index.js` SHA256   | `1f48d3f59f2fe9b184c9ac7cd2e01941e78bbb7079b76301ff9da9175791ebb8`，与本地安装一致 |

### 上游变化与适配

- rc.2 在请求准备阶段新增 Anthropic thinking 的请求前缀绑定：`bindThinkingToPrefix`、`prefixDigests`，并在 replay 状态写入 `prefixDigest`。
- rc.2 改为按前导 HTTP 状态码分类 pi-ai 错误；配额、限流等措辞规则继续读取完整信息。
- rc.1 补丁第三个 hunk 依赖 rc.1 的请求转换调用形状，在 rc.2 上不适用；rc.2 补丁基于新产物重新生成。
- 新补丁从捕获的 profile 解析档位（位于 profile/model 之后、`bindThinkingToPrefix` 之前），请求 body 注入在绑定之后，通过 `onPayload` 写入顶层 `service_tier`；不改写 thinking 与 replay 数据。插件源码无需修改。

### 检查与结果

| 检查                                                   | 结果                                                                                                               |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `git apply --check --verbose`：rc.1 补丁 × rc.1 原始包 | 通过，两个文件命中                                                                                                 |
| `git apply --check --verbose`：rc.2 补丁 × rc.2 原始包 | 通过，两个文件命中                                                                                                 |
| `git apply --check`：rc.1 补丁 × rc.2 原始包           | 失败，符合预期：请求准备段已变化                                                                                   |
| `npm run typecheck`（rc.2 开发依赖）                   | 通过                                                                                                               |
| `npm test`（rc.2 开发依赖）                            | 26/26 通过，0 跳过                                                                                                 |
| `npm run test:matrix`（0.2.2-rc.1）                    | 26/26 通过，0 跳过                                                                                                 |
| `npm run test:matrix`（0.2.2-rc.2）                    | 26/26 通过，0 跳过                                                                                                 |
| 补丁生效断言                                           | 两版均含 `OPENROUTER_SERVICE_TIERS`；`bindThinkingToPrefix` 仅出现在 rc.2                                          |
| 顺序断言                                               | 档位 `onPayload` 位于 `streamSimple` 选项内；rc.2 中 `bindThinkingToPrefix` 先于档位注入，并把 digest 传给流式转换 |

双版本矩阵使用 `scripts/verify-rc0222.mjs`：为每个宿主版本建立独立目录，安装同版本 `commands`、`credentials`、`llm`、`llm-pi-ai`、`settings`、`tools`，固定 Cordis `4.1.0`、loader/group/include `1.1.0`、Schemastery `3.19.0`、pi-ai `1.3.0`，并用 `pnpm peers check` 核对。

### 验证边界

- 未连接真实 OpenRouter，未发送付费请求；三协议测试使用 loopback 假服务截获真实 SDK 请求 body。
- 未在真实 Web 宿主进程启用插件，未部署或重启服务。
- 0.2.1-rc.2 至 rc.5 的旧补丁与旧矩阵未在本次重跑。

## 官方 API 与补丁移植

- 官方 `@deepseek-ai/dsh-llm-pi-ai@0.2.2-rc.1` tarball 来自 `https://registry.npmjs.org`，npm shasum 为 `2e66d94e5fccb7c14be3380fef7477cb7dff04ba`。
- 官方基础依赖变化：Cordis `~4.1.0`、loader/group/include `~1.1.0`、Schemastery `~3.19.0`、pi-ai `^1.3.0`；开发环境按对应最低发行版锁定。显式加入 group/include 开发依赖，消除旧锁残留的 1.0.x peers。
- 已核对 `dsh-llm` 的 `listConfigurableProviders()`、`settingsNs/settingsPath`、`prepareCall()`，`dsh-settings` 的 descriptor/revision 与 `mutate(ns, ops, expectedRevision)`，以及 commands/tools 的注册类型；现有控制流程无需更换 API。
- rc.5 补丁的 payload hunk 不适用于 rc.1：新版 `toPiContext` 增加 system prompt 原位更新参数。新补丁基于 rc.1 原始构建重新生成，仅修改 `lib/index.js`、`lib/types/config.d.ts`，保留该参数及 headers、图片、replay 原生逻辑。移植与使用步骤见[补丁说明](../patches/README.md)。
- 能力缺失报错改为要求匹配当前宿主版本的补丁，不再误指向早期 alpha。保留旧宿主 peer 范围及四份旧补丁。

## 0.4.4 验证

| 检查                                                                                                                          | 结果                                                                                                                                                                                |
| ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm install --frozen-lockfile --ignore-scripts --registry=https://registry.npmjs.org`                                       | 锁文件可复现安装，应用 rc.1 专用补丁                                                                                                                                                |
| `pnpm peers check`                                                                                                            | 无 peer 依赖冲突                                                                                                                                                                    |
| `npm run check`                                                                                                               | 格式、类型、构建与 26 项离线测试通过                                                                                                                                                |
| 原有 22 项回归                                                                                                                | 真实 Loader/LLM/PiAiAdapter/Settings，覆盖命令与工具的 revision 冲突、热更新、快照、thinking、工具 replay、凭据边界、取消与超时、429/503 分类、元数据资源                           |
| 新增三协议测试                                                                                                                | 真实 pi-ai `1.3.0` SDK 向 loopback 假服务发送 Chat Completions、Responses、Anthropic Messages；每种协议分别验证五个档位与 null 不发送，共 18 次请求；另验证其他 provider 不注入档位 |
| `git apply --check --verbose --directory=.cache/rc0221/pristine/package patches/@deepseek-ai__dsh-llm-pi-ai@0.2.2-rc.1.patch` | 在全新官方原始包上明确检查两个文件，通过                                                                                                                                            |
| `node --check .cache/rc0221/patched/lib/index.js`                                                                             | 补丁后构建语法通过                                                                                                                                                                  |
| SHA256 比对                                                                                                                   | 缓存候选与 pnpm 安装后的 `lib/index.js` 逐字节一致                                                                                                                                  |
| 本地 `npm pack`                                                                                                               | 包含运行入口、bundle、locale、图标、LICENSE 和 rc.1 补丁；解包入口可导入，真实 rc.1 Loader 激活与 loopback flex 请求通过（`node .cache/rc0221/verify-packed.mjs`）                  |

官方原始 `lib/index.js` SHA256：`1a3ae58f9b4493e15459cc5000ec80f21b5d3f4a9dea6ffb6bc28e5b8817ae8a`。补丁后及实际安装文件：`c085260ea11146fbf591114da95dec183f0f8879c15b3e71320aaec8f3e7ef75`。

## 旧版兼容隔离矩阵（历史）

当前 `0.4.4` 构建在四个官方旧宿主版本上均通过完整 26 项回归，没有运行时兼容修复。原有 peer 支持范围及四份旧补丁保持不变；Cordis 仍包含 `4.0.5`，Schemastery 仍包含 `3.18.5`。

复验命令（先切换到 [v0.4.7](https://github.com/shenjackyuanjie/dsh-openrouter-service-tier/tree/v0.4.7)，再在项目根运行；需要 Node.js、pnpm 11、git 和 tar；安装只访问官方 npm registry，测试只访问 loopback）：

```powershell
node scripts/verify-legacy.mjs
node scripts/verify-legacy.mjs --pi-ai=1.4.0
# 可只复验指定版本
node scripts/verify-legacy.mjs 0.2.1-rc.2 --pi-ai=1.4.0
```

[历史复验脚本](https://github.com/shenjackyuanjie/dsh-openrouter-service-tier/blob/v0.4.7/scripts/verify-legacy.mjs)在忽略目录 `.cache/legacy-matrix/<宿主版本>-pi-<SDK版本>/` 建立各自独立的 manifest、workspace、锁文件与 node_modules；复用完整 [当时的测试夹具](https://github.com/shenjackyuanjie/dsh-openrouter-service-tier/blob/v0.4.7/test/fixtures.mjs) 和全部测试文件。使用当前 build 的发布白名单文件，并校验隔离入口与根构建逐字节一致；不替换现用开发依赖。本次没有重新打 tarball，最终统一打包仍由发布代理执行。

每格都以同版本 commands/credentials/llm/llm-pi-ai/settings/tools 及配套 DSH peers 安装；基础库固定为 Cordis `4.0.5`、loader `1.0.6`、group `1.0.5`、include `1.0.10`、Schemastery `3.18.5`。全部八格 `pnpm peers check` 无冲突。官方原始 tarball 的 SHA1 与 npm shasum 一致，并逐版本执行 `git apply --check --verbose`，再由 pnpm 应用对应版本补丁。

| 官方宿主   | 匹配补丁版本 | pi-ai 1.1.0（官方下界） | pi-ai 1.4.0（旧锁原生实际版本） |
| ---------- | ------------ | ----------------------- | ------------------------------- |
| 0.2.1-rc.2 | 0.2.1-rc.2   | 26/26，0 跳过           | 26/26，0 跳过                   |
| 0.2.1-rc.3 | 0.2.1-rc.3   | 26/26，0 跳过           | 26/26，0 跳过                   |
| 0.2.1-rc.4 | 0.2.1-rc.4   | 26/26，0 跳过           | 26/26，0 跳过                   |
| 0.2.1-rc.5 | 0.2.1-rc.5   | 26/26，0 跳过           | 26/26，0 跳过                   |

旧版官方 llm-pi-ai 的 npm shasum：

| 版本       | shasum                                   |
| ---------- | ---------------------------------------- |
| 0.2.1-rc.2 | 14aa2d66ea8b02dc15670faea79e1d292251cd9b |
| 0.2.1-rc.3 | e388d4e1526270fde796cd1953957e30c98a2e10 |
| 0.2.1-rc.4 | df3bd2fdd193d6c8a1b415fdc5450ab5db4036c9 |
| 0.2.1-rc.5 | ba113dcf2ce622b2445be0098fdf50dfee08541b |

三种协议均发送五档位及 null/omit，共每格 18 次假服务请求，没有协议跳过。唯一版本化边界是非 OpenRouter provider 的错误档位配置：rc.2 补丁在配置阶段明确拒绝，rc.3/rc.4/rc.5/0.2.2-rc.1 忽略该字段；[当时的协议回归](https://github.com/shenjackyuanjie/dsh-openrouter-service-tier/blob/v0.4.7/test/protocols.test.mjs)读取实际原生版本，分别断言拒绝且零请求或成功发送且不带 service_tier，并输出 rc.2 诊断，不把错误吞掉或静默跳过。

历史版本取自适配前提交 `b3945e8` 的 `git show b3945e8:package.json` 与 `git show b3945e8:pnpm-lock.yaml`：旧根 devDependency 虽为 pi-ai `0.87.1`，adapter 的锁定依赖实际为嵌套 `1.4.0`，不要把两者混淆。官方四个旧 adapter 均要求 `^1.1.0`；额外强制把 adapter 降到 `0.87.1` 的诊断在导入阶段缺少 `getAllBuiltinModels`，该组合不属于官方范围，不作为兼容承诺。没有为此改动旧补丁。

本地证据保留于 `.cache/legacy-matrix-official.log`、`.cache/legacy-matrix-locked-native.log` 及各隔离目录的 `official.json`、`pnpm-lock.yaml`；不纳入提交。修改协议断言后，当前 rc.1 开发环境的 `npm run check` 再次通过，仍为 26/26、0 跳过。

## 验证边界

- 未连接真实 OpenRouter、未发送付费请求、未在真实 Web 宿主进程启用。三协议测试以固定 503 响应检查真实发送 body；Responses/Messages 的成功流解析、计价和服务档位可用性仍需实际服务验收。
- 当前开发环境固定 pi-ai `1.3.0`；旧宿主已复验 `1.1.0` 与旧锁原生实际 `1.4.0`。其余符合宿主 semver 范围的 SDK 版本未逐一运行。
- 延续既有声明取舍：补丁只扩展公开 `PiAiProviderProfile` 接口，Schemastery 推导的 `Config` 深层类型不含新字段；配置经原生设置/YAML 写入。
- 未执行全量 Harness 测试或会话快照；没有改动任何其他项目。

## 0.4.7 验证（0.2.2-rc.4 与 rc.5）

验证日期：2026-11-18。插件版本：`0.4.7`。目标宿主：`0.2.2-rc.4` 与 `0.2.2-rc.5`，并保留既有 rc.1 至 rc.3 及 0.2.1 rc.2 至 rc.5 支持。

### 官方产物 ABI 证据

- `@deepseek-ai/dsh-llm-pi-ai@0.2.2-rc.4`：npm shasum `dbaddfdd1750317561590506d642b09472d0fc7f`，tarball [官方地址](https://registry.npmjs.org/@deepseek-ai/dsh-llm-pi-ai/-/dsh-llm-pi-ai-0.2.2-rc.4.tgz)。
- `@deepseek-ai/dsh-llm-pi-ai@0.2.2-rc.5`：npm shasum `86ecd0d692ace41779658e5dcb133ac6806cbc85`，tarball [官方地址](https://registry.npmjs.org/@deepseek-ai/dsh-llm-pi-ai/-/dsh-llm-pi-ai-0.2.2-rc.5.tgz)。
- 两版 `lib/index.js` SHA-256 均为 `e956da3d7300e1426e13e14f47e6f981dd1ca345633a406568ee5058ad93e9d8`，`lib/types/config.d.ts` SHA-256 均为 `fa6a512f674e1d7dd99f3ece77a409b49c1d1488b0dd62cb6f5be2df404c7a3e`，与 rc.3 逐字节一致。
- 因此档位补丁内容可复用，但仍提供 rc.4、rc.5 两个独立文件，以匹配 pnpm 精确版本键；未修改插件运行源码。

### 兼容验证

- `git apply --check --verbose` 在两版全新官方 tarball 上命中 `lib/index.js` 与 `lib/types/config.d.ts`。
- 两版补丁均断言包含 `OPENROUTER_SERVICE_TIERS`，`streamSimple` 的 `onPayload` 位于正确选项位置；rc.4/rc.5 保留 `bindThinkingToPrefix`，且 thinking 前缀绑定先于档位注入。
- `npm run check` 使用 rc.5 开发依赖通过：Prettier、TypeScript、构建及 26/26 离线测试；覆盖 Chat Completions、Responses、Anthropic Messages 的五档位、omit、thinking、工具 replay、设置 revision、取消、重试及资源元数据。
- `npm run test:matrix` 使用本地 0.4.7 矩阵 tarball（npm pack shasum `93090590137531b3df377dcf9de7d7656ad71440`）与五版官方宿主依赖树，逐版本检查 npm shasum、依赖版本、补丁生效及全部离线测试；rc.1 至 rc.5 均 26/26 通过、0 失败、0 跳过。正式发布包远端 shasum 为 `72320428a65ce1eaddd1d9b3e08b38519a9a20b5`，integrity 为 `sha512-22Vz2CTI9dMzyxMLjmkRmlD3G74FULUtqIBU8tImW578vPPtIiRBlsB/FRgJqITbAItgMxo1xWh0B/ivUQhtMA==`。

验证边界：未连接真实 OpenRouter、未发送付费请求、未在用户运行中的 Host 安装或修改配置；协议请求使用 loopback 假服务。

## 未发布：0.2.3-alpha.1 适配候选

插件版本 `0.5.0`。已移除 DSH `0.2.1` 的公开兼容声明、旧补丁和旧版回归入口，保留全部五个 `0.2.2` RC。

官方 [Alpha.1 Release](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.1)。当前 [npm CLI](https://registry.npmjs.org/@deepseek-ai%2fdsh) 的 `alpha` 已指向 `0.2.3-alpha.2`，`latest`、`next` 均为 `0.2.2-rc.5`。所有已发布的 0.2.2 版本中，rc.2 起只有 rc.2、rc.3、rc.4、rc.5，没有正式版。

- 官方 [dsh-llm-pi-ai tarball](https://registry.npmjs.org/@deepseek-ai/dsh-llm-pi-ai/-/dsh-llm-pi-ai-0.2.3-alpha.1.tgz) npm shasum：`2811125c93ab56be1e986d273995596ad1d3b6ba`，SHA-512 也与 npm integrity 一致。原始 `lib/index.js` SHA-256：`bf9ebd17933a7bdf633ff2684d78b2893b872d6440f9250c862810c44d910a0f`；`lib/types/config.d.ts` SHA-256：`b7b3738991addb2146ae82a68ff60baed368fcd3dd12762df56103532257a914`。
- RC5 补丁不能直接应用：alpha.1 移除了 `recordKeyFor` 的公开导出。alpha.1 补丁针对两个新文件重生成，`git apply --check --verbose` 检查两个文件通过，`node --check` 通过。档位仍从准备快照取得，且在 thinking 前缀绑定后注入；图片适配与原生调用链不改。插件 `src/` 无修改。
- `npm run check` 使用原来的 rc.5 锁；`npm run test:matrix` 在隔离项目使用实际候选 tarball 和官方宿主依赖，rc.1 至 rc.5 各 26/26、无失败或跳过。矩阵还检查正式 `dsh-app-boot` 兼容性门槛、精确依赖及包内补丁，拒绝旧 `0.2.1` 和尚未验证的版本。

### 官方 alpha.1 上游阻塞

1. 在空 pnpm 项目仅安装 `@deepseek-ai/dsh@0.2.3-alpha.1`（`--ignore-scripts --registry=https://registry.npmjs.org`），将 `DSH_HOME` 明确设为隔离的新路径，执行 `node node_modules/@deepseek-ai/dsh/lib/bin.js --version`。退出码为 1，隔离 home 未创建；`dsh-app-boot/lib/index.js` 导入 `EntryValidationError` 时失败，安装到 CLI 与 app-boot 的 `@deepseek-ai/cordis-plugin-loader@1.1.0` 没有该导出。公共 npm 没有其他满足 `~1.1.0` 的发布。
2. 绕过 CLI、直接用空 Cordis Context 加载官方 `dsh-llm` 也失败：官方 `dsh-typert-protocol` 使用 `ctx[Context.root]`，公开 `@deepseek-ai/cordis@4.1.0` 仅提供实例的 `ctx.root`，`Context.root` 是 `undefined`。在插件加载前抛 `cannot get property "undefined" without inject`。

`npm run test:matrix -- 0.2.3-alpha.1` 可用候选 tarball 复验：真实 alpha 包的对应补丁、固定依赖和 peer 检查通过；官方 app-boot 导入时出现上述第一处错误。仅用于定位，在忽略缓存中的 Node preload 为 Cordis 临时添加旧 `Context.root` 静态属性别名后，独立 alpha.1 Loader、LLM、Settings 和真实原生 SDK 配合 loopback 假服务的 26/26 用例全部通过。该垫片没有被纳入插件，不修复官方 CLI，也不能作为正式发版验收。

alpha.1 补丁只是插件级适配，不把 alpha.1 列为通过验收的官方宿主。

## 0.2.3-alpha.2 适配

- 官方 [dsh-llm-pi-ai tarball](https://registry.npmjs.org/@deepseek-ai/dsh-llm-pi-ai/-/dsh-llm-pi-ai-0.2.3-alpha.2.tgz) npm shasum：`81f74219712ca061aa3bcc56b667260ce836ed25`，同时校验 SHA-512。原始 `lib/index.js` 和 `lib/types/config.d.ts` 与 alpha.1 逐字节相同；补丁逻辑不改，使用 alpha.2 自己的精确版本键与文件。
- 官方 `@deepseek-ai/cordis@4.2.0-alpha.1` 提供 Typert 要求的 `Context.root` symbol；官方 `cordis-plugin-loader@1.2.0-alpha.1` 提供 boot 要求的四个导出。原生 LLM 在未修改的官方依赖上进入 `ACTIVE`；`listProviders()` 正常。
- 全新隔离安装的官方 CLI 使用官方 Node `24.22.3` 执行 `--version`，原样输出 `0.2.3-alpha.2`，退出 0；npm 官方 CLI 要求 Node `^24.22.3 || >=26.13.1`。
- `npm run test:matrix -- 0.2.3-alpha.2` 使用实际插件 tarball、新版 Cordis、Loader/Group/Include `1.2.0-alpha.1`、Schemastery `3.20.0-alpha.1` 与 pi-ai `1.3.0`，通过原包双哈希检查、精确补丁检查、peer 检查和官方 app-boot 兼容性检查。26/26 离线用例通过，0 失败、0 跳过；没有兼容垫片。测试覆盖插件加载、设置 revision、命令与 Agent 工具贡献、三种协议、thinking/replay、取消和重试。
- `npm run test:matrix` 覆盖 RC1–RC5 和 alpha.2，检查归档恰好包含五份 RC 补丁和两份精确 Alpha 补丁，并拒绝 `0.2.1` 和未验证的后续版本。

验证边界：没有安装到用户正在使用的 profile，未连接真实 OpenRouter；SDK 请求使用 loopback 假服务。

## 0.3.0-rc.2 适配

验证日期：2026-12-15。插件版本：`0.5.5`。目标宿主：`0.3.0-rc.2`，保留 RC1–RC5、alpha.1 候选、alpha.2／alpha.3／alpha.4、0.3.0-alpha.1 与 0.3.0-rc.1 的既有支持。

- 官方 [dsh-llm-pi-ai tarball](https://registry.npmjs.org/@deepseek-ai/dsh-llm-pi-ai/-/dsh-llm-pi-ai-0.3.0-rc.2.tgz) npm shasum：`ced93e6de36cdfaeb678f7d3aa0c0e8f790fef4a`，integrity `sha512-P1qIcQRtfmipAKmXER+i/C99W51u2KpLBfsCCfjzNYVbBf9oygm5XF/jHfmQSxidca5QbbeOEMBCyV6sJ6mwFg==`，矩阵同时校验 SHA-1 与 SHA-512。
- 原始 `lib/index.js`（154801 字节，SHA-256 `ed9e91ce1ee502cf9838a6ccd9dc718fe9ec46b49d99eeb3134135e14b19e83d`）与 `lib/types/config.d.ts`（23204 字节，SHA-256 `1e4d8233d2e9cdc8fc950397f5ac511394e2c2585f15b20d7291a1ed17dbb3a5`）与 `0.3.0-rc.1`、`0.3.0-alpha.1` 逐字节相同。`git apply --check --verbose` 在全新官方 rc.2 原始包上明确命中两个文件；rc.2 补丁与 rc.1、alpha.1 补丁内容逐字节相同（SHA-256 均为 `9400643382350baa72118f35315057dc39db6eecb0be5859fff3f5c928e58c8e`），单独成文件只为 pnpm 的精确版本键。补丁后 `lib/index.js`（156574 字节，SHA-256 `8293f4273f7a318603b169c6f7d1c6fc8901b3edaeaea02b0a3958cfe130eef5`）与 rc.1 补丁产物逐字节一致。
- `peerDependencies` 扩展：`dsh-commands`、`dsh-llm`、`dsh-settings`、`dsh-tools` 追加 `0.3.0-rc.2`；`cordis`（rc.2 要求 `~4.2.0`，由已声明的 `4.2.0` 覆盖）与 `schemastery`（要求 `~3.20.0`，由已声明的 `3.20.0` 覆盖）沿用 rc.1 范围，历史版本声明全部保留。
- 官方伴随包逐包复验：`dsh-llm-pi-ai` 两原始文件与 rc.1 逐字节相同；`dsh-commands`、`dsh-credentials`、`dsh-settings` 运行代码与 rc.1 相同；`dsh-llm` 仅更新 README 文档；`dsh-tools` 仅 `contracts` 类型注释中的内部文档路径由 `implemented` 改为 `archived`，类型契约无变化；`dsh-app-boot` 随 rc.2 的 Computer use bundle 退役调整了 CUA 迁移与 profile 逻辑，官方 `evaluatePluginCompatibility()` 接受插件 manifest 并拒绝未声明的 `0.3.0-rc.3` 与 `0.3.0`。`listConfigurableProviders()`、`settings.describe({ redactSecrets: true })` 与带 revision 的 `settings.mutate()` 在 `0.3.0-rc.2` 下保持兼容，`src/` 无需修改。
- `npm run check` 使用 rc.5 开发依赖通过：Prettier、TypeScript、构建与 26/26 离线测试。
- 在隔离的官方 rc.2 依赖树（`.cache/matrix-022/0.3.0-rc.2`：`@deepseek-ai/dsh-*@0.3.0-rc.2`、Cordis `4.2.0`、Loader/Group/Include `1.2.0`、Schemastery `3.20.0`、pi-ai `1.9.0`）上，对插件 `src/` 执行 TypeScript `--noEmit` 类型检查与 `tsc` 构建均通过，生成 10 个 `lib/` 输出文件。
- `npm run test:matrix -- 0.3.0-rc.2` 使用实际插件 tarball 与官方 rc.2 依赖，通过原包双哈希、精确补丁、peer 与官方 app-boot 兼容性检查；26/26 离线用例通过，0 失败、0 跳过。
- `npm run test:matrix -- 0.3.0-rc.1` 回归复跑 26/26 通过，0 失败、0 跳过，确认矩阵脚本改动未影响既有版本。
- 最终发布归档由 `pnpm pack --pack-destination dist` 生成，含 `lib/`、`patches/`（新增 rc.2 精确版本补丁）、`cordis.patch.yml` 与 locale 资源。

验证边界：没有安装到用户正在使用的 profile，未连接真实 OpenRouter；SDK 请求使用 loopback 假服务。

## 0.2.3-alpha.3 适配

验证日期：2026-12-02（2026-12-06 随 `0.5.2` 复跑）。插件版本：`0.5.2`。目标宿主：`0.2.3-alpha.3`，保留 RC1–RC5、alpha.1 候选与 alpha.2 的既有支持。

- 官方 [dsh-llm-pi-ai tarball](https://registry.npmjs.org/@deepseek-ai/dsh-llm-pi-ai/-/dsh-llm-pi-ai-0.2.3-alpha.3.tgz) npm shasum：`18d7113a9ca54922baf72e12d6a436e968f8a20e`，矩阵同时校验 SHA-512。
- alpha.2 补丁在 alpha.3 原始包上 `git apply --check --verbose` 通过，两个目标文件均命中，只有行号偏移；alpha.3 单独生成功能等价的精确版本补丁，供 pnpm 精确版本键使用。补丁后 `node --check` 通过。
- alpha.3 新增 provider row。插件原有的 `listConfigurableProviders()` → `settingsNs` / `settingsPath` 动态定位同时覆盖 `providers` dict 与独立 row，核心 `src/` 无需修改。
- `npm run check` 使用 rc.5 开发依赖通过：Prettier、TypeScript、构建与 26/26 离线测试。
- `npm run test:matrix -- 0.2.3-alpha.3` 使用实际插件 tarball、Cordis `4.2.0-alpha.2`、Loader/Group/Include `1.2.0-alpha.2`、Schemastery `3.20.0-alpha.2` 与 pi-ai `1.6.0`，通过原包双哈希、精确补丁、peer 与官方 app-boot 兼容性检查；26/26 离线用例通过，0 失败、0 跳过。

## 0.2.3-alpha.4 适配

验证日期：2026-12-06。插件版本：`0.5.2`。目标宿主：`0.2.3-alpha.4`，保留 RC1–RC5、alpha.1 候选与 alpha.2／alpha.3 的既有支持。

- 官方 [dsh-llm-pi-ai tarball](https://registry.npmjs.org/@deepseek-ai/dsh-llm-pi-ai/-/dsh-llm-pi-ai-0.2.3-alpha.4.tgz) npm shasum：`b87051608e13c87e0d216d899276a58c7ea37386`，矩阵同时校验 SHA-512。
- `0.2.3-alpha.4` 在 `streamSimple` 选项中新增原生 `onResponse` 回调并调整 `toStreamChunks` 参数，alpha.3 补丁第三个 hunk 无法直接应用；基于 alpha.4 原始产物重新生成精确版本补丁 `patches/@deepseek-ai__dsh-llm-pi-ai@0.2.3-alpha.4.patch`，保留 `onResponse`、`bindThinkingToPrefix` 与图片策略，`node --check` 与 `git apply --check --verbose` 均通过。
- `peerDependencies` 扩展覆盖 Cordis `4.2.0-alpha.3`、Schemastery `3.20.0-alpha.3` 及 DSH `0.2.3-alpha.4`。
- `npm run test:matrix` 覆盖 `0.2.2-rc.1` 至 `0.2.2-rc.5`、`0.2.3-alpha.2`、`0.2.3-alpha.3` 与 `0.2.3-alpha.4`（其中 alpha.4 使用 Cordis `4.2.0-alpha.3`、Loader/Group/Include `1.2.0-alpha.3`、Schemastery `3.20.0-alpha.3` 与 pi-ai `1.8.0`），全矩阵 26/26 离线用例通过、0 失败、0 跳过，`pnpm peers check` 无冲突，并拒绝 `0.2.1` 及未验证的 `0.2.3-alpha.5`／`0.2.3`。

验证边界：没有安装到用户正在使用的 profile，未连接真实 OpenRouter；SDK 请求使用 loopback 假服务。

## 0.3.0-alpha.1 适配

验证日期：2026-12-11。插件版本：`0.5.3`。目标宿主：`0.3.0-alpha.1`，保留 RC1–RC5、alpha.1 候选与 alpha.2／alpha.3／alpha.4 的既有支持。

- 官方 [dsh-llm-pi-ai tarball](https://registry.npmjs.org/@deepseek-ai/dsh-llm-pi-ai/-/dsh-llm-pi-ai-0.3.0-alpha.1.tgz) npm shasum：`228f836e3a2d27a87b3050815941250312a2404d`，矩阵同时校验 SHA-512。
- 原始 `lib/index.js` SHA-256 `ed9e91ce1ee502cf9838a6ccd9dc718fe9ec46b49d99eeb3134135e14b19e83d`（154801 字节）；`lib/types/config.d.ts` SHA-256 `1e4d8233d2e9cdc8fc950397f5ac511394e2c2585f15b20d7291a1ed17dbb3a5`（23204 字节）。
- `0.3.0-alpha.1` 的 `PiAiAdapter` 新增 `imageRequestPricing` 覆写，`streamSimple` 选项中的 `onResponse` 与 `toStreamChunks` 尾参沿用 alpha.4 形态。alpha.4 补丁在新原始包上 `git apply --check --verbose` 通过、只有行号偏移；仍按新产物重新生成 `patches/@deepseek-ai__dsh-llm-pi-ai@0.3.0-alpha.1.patch`，内容与 alpha.4 补丁等价，区别只在 hunk 行号与文件 blob 哈希。
- `peerDependencies` 扩展覆盖 Cordis `4.2.0-alpha.4`、Schemastery `3.20.0-alpha.4` 与 DSH `0.3.0-alpha.1`。`listConfigurableProviders()`、`settings.describe({ redactSecrets: true })` 与带 revision 的 `settings.mutate()` 在 `0.3.0-alpha.1` 未变，`src/` 无需修改。
- `npm run check` 使用 rc.5 开发依赖通过：Prettier、TypeScript、构建与 26/26 离线测试。
- `npm run test:matrix -- 0.3.0-alpha.1` 使用实际插件 tarball、Cordis `4.2.0-alpha.4`、Loader/Group/Include `1.2.0-alpha.4`、Schemastery `3.20.0-alpha.4` 与 pi-ai `1.9.0`，通过原包双哈希、精确补丁、peer 与官方 app-boot 兼容性检查；26/26 离线用例通过，0 失败、0 跳过。
- `npm run test:matrix -- 0.2.3-alpha.4` 复跑同样 26/26 通过，确认矩阵脚本改动未影响既有版本。

验证边界：没有安装到用户正在使用的 profile，未连接真实 OpenRouter；SDK 请求使用 loopback 假服务。

## 0.3.0-rc.1 适配

验证日期：2026-12-12。插件版本：`0.5.4`。目标宿主：`0.3.0-rc.1`，保留 RC1–RC5、alpha.1 候选、alpha.2／alpha.3／alpha.4 与 0.3.0-alpha.1 的既有支持。

- 官方 [dsh-llm-pi-ai tarball](https://registry.npmjs.org/@deepseek-ai/dsh-llm-pi-ai/-/dsh-llm-pi-ai-0.3.0-rc.1.tgz) npm shasum：`1cf2875f3a43700716b72da2f9396a8089d5b74b`，矩阵同时校验 SHA-512。
- 原始 `lib/index.js`（154801 字节，SHA-256 `ed9e91ce…`）与 `lib/types/config.d.ts`（23204 字节，SHA-256 `1e4d8233…`）与 `0.3.0-alpha.1` 逐字节相同。alpha.1 补丁在 rc.1 原始包上直接套用且产物一致，因此 rc.1 补丁与 alpha.1 补丁内容逐字节相同（两者 SHA-256 均为 `9400643382350baa72118f35315057dc39db6eecb0be5859fff3f5c928e58c8e`），单独成文件只为 pnpm 的精确版本键。
- `peerDependencies` 扩展覆盖正式版 Cordis `4.2.0`、Schemastery `3.20.0` 与 DSH `0.3.0-rc.1`。`listConfigurableProviders()`、`settings.describe({ redactSecrets: true })` 与带 revision 的 `settings.mutate()` 在 `0.3.0-rc.1` 未变，`src/` 无需修改。
- `npm run check` 使用 rc.5 开发依赖通过：Prettier、TypeScript、构建与 26/26 离线测试。
- `npm run test:matrix -- 0.3.0-rc.1` 使用实际插件 tarball、Cordis `4.2.0`、Loader/Group/Include `1.2.0`、Schemastery `3.20.0` 与 pi-ai `1.9.0`，通过原包双哈希、精确补丁、peer 与官方 app-boot 兼容性检查；26/26 离线用例通过，0 失败、0 跳过。

验证边界：没有安装到用户正在使用的 profile，未连接真实 OpenRouter；SDK 请求使用 loopback 假服务。
