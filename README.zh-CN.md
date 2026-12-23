<p align="center">
  <img src="assets/branding/dsh-pua-banner-zh-CN.png" alt="DSH PUA" width="100%">
</p>

<div align="center">

# DSH PUA Expert

**随任务进展查找相关技能，在任务结束时提示值得补充的技能。**

[简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

[更新日志](CHANGELOG.md) · [Apache-2.0](LICENSE)

[![CI](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml)
[![许可证：Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![DSH Web Plugin](https://img.shields.io/badge/DSH%20Web-Plugin-0f766e.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![Node.js 22.19+](https://img.shields.io/badge/Node.js-22.19%2B-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)

</div>

本分支基于 [DSH PUA](https://github.com/MichengAI/dsh-pua)，保留原有角色、验收循环和防作弊功能。Expert 默认开启，开关与 PUA 相互独立。

## Expert 的工作方式

收到任务或工具执行失败后，Expert 会检索本机的 SKILL.md 和插件文档，默认每轮最多补充四段不同的参考资料。用户请求和报错只用于匹配。Expert 不联网搜索，也不索引项目文件。

默认按需扩展自动引用，每段最多 8,192 个字符。卡片显示本轮已用字符数。可在「高级」中改用固定总额。模型的上下文窗口由宿主管理。

智能体可以用 `expert_search` 搜索，用 `expert_read` 按 ID 阅读资料，用 `expert_gap` 记录知识缺口。检索依赖关键词，结果不理想时可换用具体的指令名或报错术语。

每轮任务正常结束时，如果发现知识缺口，Expert 会建议最多三个值得补充的技能主题，不会自动安装。请在下一轮开始前查看建议。

| 会话命令 | Expert |
| --- | --- |
| `/expert status` | 查看开关状态和文档数量 |
| `/expert search WGMMA TMA` | 按主题搜索 |
| `/expert reload` | 刷新资料目录 |
| `/expert gaps` | 查看上一轮的技能建议 |
| `/expert on` · `/expert off` | 在当前会话中开启或关闭 Expert |

请仅使用可信来源。资料片段可能进入模型上下文和会话记录。 [来源配置与使用限制](EXPERT.md) · `DSH_EXPERT=0` · `DSH_EXPERT_SKILLS` · `DSH_EXPERT_PLUGINS`

## Expert 控制面板

在 **插件 → DSH PUA → Expert** 中设置全局默认值。点击聊天输入框旁的 **Expert** 可打开全部六个页面，即使 PUA 关闭也可使用。原有 PUA 面板和卡片独立保留。修改后请保存，会话自定义设置在会话加载期间有效。

**常规** 可分别控制 Expert、自动检索、失败后检索和可展开的实时活动卡片。**知识来源** 列出已配置的技能目录、插件及文档数，可勾选来源并刷新目录。全局禁用的来源在会话中也会禁用。

**已加载技能** 显示当前或最近一轮加载的资料及原因。**检索历史** 展示关键词、匹配分数和选中结果。**缺失技能** 汇总重复出现的建议。可同时清空本会话的历史与建议。

**高级** 可设置最低匹配分数、自动上下文字符预算、每轮引用上限和目录刷新间隔。阈值越高，匹配越严格。预算仅限制自动插入的资料。

## 安装

> 本分支与上游共用包名 `@michengai/dsh-pua`，请使用独立的配置环境或替换现有安装。上游 npm 包及旧版 1.0.12、0.3.28 均不含 Expert。

准备好 Git、Node.js 22.19+、npm、pnpm 和 DSH CLI 后，在计划存放源码的目录运行以下命令。示例使用 desktop 配置环境。 [DSH CLI](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md)

```sh
git clone https://github.com/YitianYu69/dsh-pua-expert.git
cd dsh-pua-expert
dsh plugin --profile desktop add .
```

当前任务结束后重新加载 DSH，再检查以下两条命令。若使用其他配置环境，请替换 `desktop` 并相应设置 `DSH_PROFILE`。

```text
/expert status
/pua help
```

已测试的 DSH 版本 (`>=0.2.2-rc.1 <0.4.0-0`) — `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`.

## 功能概览

- **遇到困难换方法**：提醒 Agent 重新检查思路，避免重复无效尝试。
- **完成前检查证据**：要求核对结果，减少“说完成了，却没有验证”的情况。
- **选择你喜欢的风格**：支持 15 种大厂风味，以及 P7、P9、P10、夸夸、妈妈等角色模式。
- **在界面中调整**：插件设置保存全局设置，聊天入口可以单独调整当前会话。
- **按验收结果继续任务**：可启动 Loop，让 Agent 继续修正，直到验收通过、达到轮次上限或被取消。
- **防作弊门**：拦截读取隐藏基准答案（含联网搜索），变更测试、评分或 CI 资产时向模型注入提醒。
- **表格用 Markdown**：状态表、进度表和 KPI 卡使用 DSH 能渲染的 GFM 管道表，不再用 Unicode 方框画表。

实际效果取决于所用模型和任务，插件不保证每次都能解决问题。

## 界面预览

### 全局配置

在侧边栏「插件」打开 `@michengai/dsh-pua`，设置默认开关、风味、角色和子代理选项，保存后供会话使用。更早的 DSH 仍在「设置 → 插件」展开「PUA 配置」。

![PUA 全局配置：开关、风味、角色模式和子代理选项](assets/screenshots/pua-global-settings.png)

### 当前会话配置

点击专家入口右侧的 **PUA**，单独调整当前会话。修改项可以恢复默认，也可以在面板中启动或取消 Loop。

![聊天中的 PUA 入口与当前会话配置面板](assets/screenshots/pua-session-settings.png)

## DSH 产品生态

想使用桌面工作台，可下载 [DSH Codex Desktop](https://github.com/MichengAI/dsh-codex-desktop/releases)；已有 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 环境，可按各项目 README 按需安装。以下列出 11 个自研插件；桌面端实际随附范围以对应版本的发行说明和内置清单为准。

| 插件 | 你可以用它做什么 |
| --- | --- |
| [Codex UI](https://github.com/MichengAI/dsh-codex-ui) | 整理项目与会话、搜索任务、跳转对话轮次 |
| [Agency Agents](https://github.com/MichengAI/dsh-agency-agents) | 按任务选择并召唤专业角色 |
| [Skills Manager](https://github.com/MichengAI/dsh-skills-manager) | 统一查找、启停、创建和导入本机技能 |
| [Archive Manager](https://github.com/MichengAI/dsh-archive-manager) | 搜索、恢复或清理已归档会话 |
| [IM Connect](https://github.com/MichengAI/dsh-im-connect) | 从消息平台下任务、收回复 |
| [Automation](https://github.com/MichengAI/dsh-automation) | 按计划执行任务，查看每次运行的结果 |
| [BTW](https://github.com/MichengAI/dsh-btw) | 在当前上下文中临时旁问，不打断主任务 |
| [Simplify](https://github.com/MichengAI/dsh-simplify) | 用 `/simplify` 整理 Git 改动范围内的代码 |
| [PUA](https://github.com/MichengAI/dsh-pua) | 引导 Agent 在失败时换方法、查原因，并在完成前验证结果 |
| [Code Review](https://github.com/MichengAI/dsh-code-review) | 用 `/review` 发起独立 Agent 代码审查，在当前会话接收报告 |
| [Codex Pet](https://github.com/MichengAI/dsh-codex-pet) | 通过桌面宠物查看会话提醒、处理工具审批和问题回答 |

## 使用

1. 打开侧边栏「插件」，进入 `@michengai/dsh-pua`，在包页或 `michengai-pua` 行打开配置。更早的 DSH 仍在「设置 → 插件」展开「PUA 配置」。
2. 打开「允许使用 PUA」，选择风味和角色，保存设置。这只显示 `/pua` 和聊天入口，不会自动注入。
3. 回到聊天，用 `/pua` 或聊天入口打开当前会话，再提交任务。

聊天输入栏专家入口右侧会显示 **PUA**。当前会话关闭时图标换成电源符号，文字不再画斜线；全局关闭时，聊天入口隐藏。

## 配置

**全局开关只决定 `/pua` 和聊天入口是否可用。聊天面板和命令只影响当前会话，会话默认关闭。**

升级后，没有单独打开或关闭过的旧会话也会回到关闭，不会继续自动注入。已经用 `/pua on`、`/pua off` 或聊天入口改过开关的会话保持原样。

不修改就使用全局默认；修改某一项，只覆盖这一项。点击「恢复默认」即可重新跟随全局，也可以一次恢复全部。

| 可以调整什么 | 说明 |
| --- | --- |
| 允许使用 PUA | 控制命令和聊天入口。默认允许；关闭后入口隐藏，会话也不能打开。不会自动注入 |
| 当前会话开关 | 默认关闭。用 `/pua` 或聊天入口打开后才注入，只影响这一次会话 |
| 风味与角色 | 自动选味或指定风味，选择不同角色模式 |
| 界面语言 | 跟随宿主语言自动切换，或固定为中文 / English / 日本語 / Español / Français / Deutsch / Русский / Português |
| 对子代理启用 | 默认关闭；需要让专家等子代理也使用 PUA 时再开启 |
| 纠偏提醒 | 调整终端核验、失败升级与质量提醒 |
| 防作弊门 | 默认关闭；开启后拦截读取隐藏基准答案，变更测试、评分或 CI 资产时注入提醒 |
| 反馈提醒 | 调整提醒频率，或关闭提醒；插件不上传反馈 |
| Loop 默认值 | 设置验收命令、超时时间和轮次上限 |

从 `0.3.0` 起，命令不再修改全局设置。子代理是否使用 PUA 还受父会话开关控制。

### 让任务按验收结果继续

在聊天 PUA 面板中填写 Loop 任务、验收命令和轮次上限，再点击启动。例如，让 Agent 修复测试，使用 `npm test` 检查结果，最多执行 10 轮。

也可以直接输入：

```text
/pua loop "修复当前测试失败并补齐回归" --verify "npm test" --max-iterations 10
```

需要停止时输入 `/pua-cancel-loop` 或 `/pua cancel-loop`。关闭当前会话 PUA 也会取消 Loop，但不会撤回已经执行的操作。

建议设置验收命令和轮次上限：未设置验收命令时，只依据模型报告判断完成；轮次上限为 0 表示不限轮次。

## 常用命令

日常开关、风味和角色都可以在界面操作，无需记住命令。

| 目标 | 命令示例 |
| --- | --- |
| 开启或关闭当前会话 PUA | `/pua on`、`/pua off` |
| 指定风味 | `/pua flavor huawei` |
| 让 Agent 换个方法 | `/pua again` |
| 检查是否真的完成 | `/pua done-check` |
| 检查交付证据 | `/pua evidence` |
| 只读审查当前改动 | `/pua review` |
| 恢复当前会话的全局默认 | `/pua reset` |
| 取消验收循环 | `/pua-cancel-loop`、`/pua cancel-loop` |
| 查看状态或完整用法 | `/pua status`、`/pua help` |

## 会话事件

Expert 引用的资料片段标记为 `plugin:dsh-pua-expert`。技能建议以命令结果显示，不会触发额外的模型调用。

本插件不新增事件类型。宿主回放会拒绝未知的必需事件，append 也没有 ignorable 标记。插件写入的说明因此仍是普通 `user/message`，`role` 为 `user`。统计用户轮次时不要只看 `type`。

用 `data.source` 区分：

| 来源 | 当前宿主（会话格式 4 及以上） | 更早宿主 |
| --- | --- | --- |
| 运行说明和保存的观察 | `kind` 为 `plugin:@michengai/dsh-pua/runtime` | `kind` 为 `plugin`，且 `plugin` 为 `@michengai/dsh-pua/runtime` |
| 通过 `/pua` 提交、随后进入后续轮次或当前步骤的文本 | `kind` 为 `plugin:@michengai/dsh-pua` | `kind` 为 `plugin`，且 `plugin` 为 `@michengai/dsh-pua` |

真实用户消息的 `source.kind` 是 `user`。

新记录只显示简短说明。恢复数据保存在原始日志的 `data.puaRuntimeV3` 中，随后通过 surface replace 从模型消息中移除。旧版 `PUA_RUNTIME_V1` / `source.puaRuntimeV2` 记录仍可恢复，历史聊天可能仍显示原文。

## 卸载

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
dsh plugin --profile desktop remove @michengai/dsh-pua
```

重新加载 DSH 后生效，业务文件和会话记录会保留。

## 来源与许可

基于 [tanweai/pua](https://github.com/tanweai/pua) 3.5.1 适配。角色和协作能力以 DSH 实际支持为准。

本项目原创代码采用 [Apache License 2.0](LICENSE)。随包提供的 PUA 素材保留上游声明的 MIT 许可及署名，详见 [NOTICE](NOTICE)。
