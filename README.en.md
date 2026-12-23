<p align="center">
  <img src="assets/branding/dsh-pua-banner.png" alt="DSH PUA" width="100%">
</p>

<div align="center">

# DSH PUA Expert

**Find relevant skills as the task evolves and suggest missing ones when it ends.**

[简体中文](README.zh-CN.md) · [English](README.en.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Português](README.pt.md)

[Changelog](CHANGELOG.md) · [Apache-2.0](LICENSE)

[![CI](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/YitianYu69/dsh-pua-expert/actions/workflows/ci.yml)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![DSH Web Plugin](https://img.shields.io/badge/DSH%20Web-Plugin-0f766e.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![Node.js 22.19+](https://img.shields.io/badge/Node.js-22.19%2B-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)

</div>

This fork of [DSH PUA](https://github.com/MichengAI/dsh-pua) keeps PUA’s personas, verification loops and integrity checks. Expert starts enabled independently of PUA.

## How Expert works

Expert searches local SKILL.md files and plugin documentation when a task starts or a tool fails. By default it can add up to four different excerpts per turn. Prompts and diagnostics guide the search. Expert does not browse the web or index your project.

Automatic context grows with each match by default, up to 8,192 characters per excerpt. The card counts characters used this turn. Choose a fixed total in Advanced if needed. The host manages the model’s context window.

The agent can search with `expert_search`, read a result by ID with `expert_read` and flag incomplete coverage with `expert_gap`. Matching uses keywords, so a different phrase may help.

At the end of a completed DSH turn, Expert suggests up to three skill topics if it detected gaps. It never installs them. Check the report before the next turn.

| Session commands | Expert |
| --- | --- |
| `/expert status` | Check status and document count |
| `/expert search WGMMA TMA` | Search for a topic |
| `/expert reload` | Refresh the catalog |
| `/expert gaps` | Review the last turn’s suggestions |
| `/expert on` · `/expert off` | Enable or disable Expert for this session |

Only use trusted sources. Excerpts may appear in model context and chat history. [Source settings and limits](EXPERT.md) · `DSH_EXPERT=0` · `DSH_EXPERT_SKILLS` · `DSH_EXPERT_PLUGINS`

## Expert controls

Open **Plugins → DSH PUA → Expert** for profile defaults. Click **Expert** beside the chat input for all six sections, even when PUA is off. The PUA panel and card remain separate. Save changes to apply them. Session overrides last while the session is loaded.

**General** controls Expert, automatic prompt lookup, failure-triggered lookup and the expandable live card. **Sources** lists configured skill directories and plugins with document counts. Toggle sources and reload the catalog. Profile exclusions also apply in chat.

**Active skills** shows what loaded in the current or latest turn and why. **History** shows search terms, match scores and selections. **Missing skills** groups repeated suggestions. You can clear the session’s history and suggestions together.

**Advanced** sets the minimum score, automatic context budget in characters, excerpt limit per turn and catalog refresh interval. Higher scores require closer matches. The budget applies to automatic context only.

## Installation

> This fork shares the package name `@michengai/dsh-pua` with upstream. Use a separate profile or replace the existing installation. The npm release and older versions 1.0.12 and 0.3.28 lack Expert.

With Git, Node.js 22.19+, npm, pnpm and the DSH CLI available, run these commands from the directory where you want to keep the checkout. The example uses the desktop profile. [DSH CLI](https://github.com/deepseek-ai/deepseek-harness/blob/master/apps/cli/reference/README.md)

```sh
git clone https://github.com/YitianYu69/dsh-pua-expert.git
cd dsh-pua-expert
dsh plugin --profile desktop add .
```

After the current task finishes, reload DSH and check both commands. If you use another profile, replace `desktop` and set `DSH_PROFILE` accordingly.

```text
/expert status
/pua help
```

Tested DSH versions (`>=0.2.2-rc.1 <0.4.0-0`) — `0.2.2-rc.1`, `0.2.2-rc.5`, `0.3.0-rc.1`, `0.3.0-rc.2`, `0.3.0-rc.3`, `0.3.0-rc.4`.

## Features

- **Try another approach**: prompt the agent to reconsider its reasoning instead of repeating ineffective attempts.
- **Check before claiming completion**: encourage verification and evidence for the result.
- **Choose a style**: 15 company-inspired styles, plus P7, P9, P10, encouragement, motherly, and other persona modes.
- **Configure through the UI**: save global settings in plugin settings and adjust individual conversations from chat.
- **Continue based on verification**: start a Loop to keep working until verification passes, the iteration limit is reached, or you cancel.
- **Integrity guard**: deny reads of hidden benchmark answers, including web searches for them, and remind before edits touch test, scoring, or CI assets.
- **Markdown tables**: status, progress, and KPI panels use GFM pipe tables that DSH can render, instead of Unicode box drawings.

Results depend on the model and task. The plugin does not guarantee a solution every time.

## Screenshots

### Global settings

Open Plugins in the sidebar, then `@michengai/dsh-pua`, to set default enablement, style, persona, and subagent behavior. Earlier DSH hosts still use Settings → Plugins → PUA Configuration. Screenshots show the Chinese interface.

![PUA global settings with enablement, style, persona, and subagent options](assets/screenshots/pua-global-settings.png)

### Current conversation

Click **PUA** to the right of Experts to adjust the current conversation. Restore individual defaults or start and cancel a Loop from the same panel.

![PUA chat entry and current-conversation configuration panel](assets/screenshots/pua-session-settings.png)

## DSH product ecosystem

For a desktop workbench, download [DSH Codex Desktop](https://github.com/MichengAI/dsh-codex-desktop/releases). Existing [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) installations can add plugins as needed by following each project's README. Below are 11 first-party plugins; consult the corresponding desktop release notes and bundled catalog for what that version includes.

| Plugin | What you can do |
| --- | --- |
| [Codex UI](https://github.com/MichengAI/dsh-codex-ui) | Organize projects and conversations, search tasks, and navigate chat turns |
| [Agency Agents](https://github.com/MichengAI/dsh-agency-agents) | Choose and summon specialists for your task |
| [Skills Manager](https://github.com/MichengAI/dsh-skills-manager) | Find, enable, create, and import local skills |
| [Archive Manager](https://github.com/MichengAI/dsh-archive-manager) | Search, restore, or clean up archived conversations |
| [IM Connect](https://github.com/MichengAI/dsh-im-connect) | Send tasks and receive replies through messaging platforms |
| [Automation](https://github.com/MichengAI/dsh-automation) | Schedule tasks and review each run |
| [BTW](https://github.com/MichengAI/dsh-btw) | Ask side questions without interrupting the main task |
| [Simplify](https://github.com/MichengAI/dsh-simplify) | Use `/simplify` to improve code within your Git changes |
| [PUA](https://github.com/MichengAI/dsh-pua) | Guide the Agent to try new approaches after failures, investigate causes, and verify results before completion |
| [Code Review](https://github.com/MichengAI/dsh-code-review) | Use `/review` to request an independent Agent code review and receive the report in the current conversation |
| [Codex Pet](https://github.com/MichengAI/dsh-codex-pet) | View conversation notifications and respond to tool approvals and questions through a desktop pet |

## Usage

1. Open Plugins in the sidebar, open `@michengai/dsh-pua`, and use the package page or the `michengai-pua` row. On earlier DSH hosts, expand PUA Configuration under Settings → Plugins.
2. Turn on Allow PUA, choose a style and persona, and save. This only shows `/pua` and the chat entry. It does not inject by itself.
3. Return to chat, turn the current conversation on with `/pua` or the chat entry, then submit the task.

**PUA** appears to the right of Experts in the composer. Click it to view or adjust the current conversation. When that conversation is off, the icon is a power symbol and the label is not struck through; disabling it globally hides the entry.

## Configuration

**The global switch only controls whether `/pua` and the chat entry are available. Chat controls and commands affect only the current conversation, which starts off.**

After upgrading, older conversations that were never explicitly turned on or off also return to off. They do not keep injecting. Conversations changed with `/pua on`, `/pua off`, or the chat entry keep their saved switch.

Unchanged options follow global defaults. Editing an option overrides just that option. Choose Restore default to follow the global value again, or restore all options at once.

| Option | What it does |
| --- | --- |
| Allow PUA | Controls the command and chat entry. Allowed by default; turning it off hides both and blocks this conversation from being turned on. It does not inject by itself |
| Conversation switch | Off by default. `/pua` or the chat entry turns injection on for this conversation only |
| Style and persona | Select a style automatically or choose a specific style and persona |
| UI language | Follow the host language automatically, or pin Chinese / English / Japanese / Spanish / French / German / Russian / Portuguese |
| Enable for subagents | Off by default; enable when specialists and other subagents should also use PUA |
| Correction reminders | Adjust terminal checks, failure escalation, and quality reminders |
| Integrity guard | Off by default; when on, deny reads of hidden benchmark answers and remind when edits touch test, scoring, or CI assets |
| Feedback reminders | Change reminder frequency or turn reminders off; feedback is not uploaded |
| Loop defaults | Set a verification command, timeout, and iteration limit |

Since `0.3.0`, commands no longer change global settings. Subagent enablement also depends on the parent conversation's PUA switch.

### Continue until verification passes

In the chat PUA panel, enter a Loop task, verification command, and iteration limit, then start it. For example, ask the agent to fix failing tests, verify with `npm test`, and stop after at most 10 iterations.

You can also enter:

```text
/pua loop "Fix the failing tests and add regression coverage" --verify "npm test" --max-iterations 10
```

Enter `/pua-cancel-loop` or `/pua cancel-loop` to stop. Disabling PUA for the current conversation also cancels its Loop, but does not undo operations already performed.

Set a verification command and iteration limit when using a Loop. Without a verification command, completion relies on the model's report. An iteration limit of 0 means unlimited iterations.

## Common commands

Everyday switches, styles, and personas are available in the UI; memorizing commands is optional.

| Goal | Command |
| --- | --- |
| Enable or disable PUA for this conversation | `/pua on`, `/pua off` |
| Choose a style | `/pua flavor huawei` |
| Ask for another approach | `/pua again` |
| Check whether the task is complete | `/pua done-check` |
| Check delivery evidence | `/pua evidence` |
| Review current changes without editing | `/pua review` |
| Restore global defaults for this conversation | `/pua reset` |
| Cancel a verification Loop | `/pua-cancel-loop`, `/pua cancel-loop` |
| View status or full usage | `/pua status`, `/pua help` |

## Session events

Expert excerpts use `plugin:dsh-pua-expert`. Suggestions appear as a command result without starting another model turn.

This plugin does not add a custom event type. The host rejects unknown required events on replay, and append has no ignorable flag. Notes written by the plugin are ordinary `user/message` events with `role: "user"`. Do not count a user turn from `type` alone.

Tell them apart with `data.source`:

| Origin | Current hosts (session format 4 or newer) | Older hosts |
| --- | --- | --- |
| Runtime notes and saved observations | `kind` is `plugin:@michengai/dsh-pua/runtime` | `kind` is `plugin` and `plugin` is `@michengai/dsh-pua/runtime` |
| Text submitted with `/pua` and then queued as a follow-up or steer | `kind` is `plugin:@michengai/dsh-pua` | `kind` is `plugin` and `plugin` is `@michengai/dsh-pua` |

A real user message has `source.kind === "user"`.

New runtime notes show only the short explanation. The raw log stores recovery data in `data.puaRuntimeV3`. A surface replacement removes this metadata from model messages. Older `PUA_RUNTIME_V1` / `source.puaRuntimeV2` records still load and may remain visible in past conversations.

## Uninstall

```powershell
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$OutputEncoding = [System.Text.Encoding]::UTF8
dsh plugin --profile desktop remove @michengai/dsh-pua
```

Reload DSH for the change to take effect. Project files and conversation history are preserved.

## License and attribution

Adapted from [tanweai/pua](https://github.com/tanweai/pua) 3.5.1. Persona and collaboration capabilities depend on what DSH supports.

Original project code uses [Apache License 2.0](LICENSE). Bundled PUA assets retain their upstream-declared MIT license and attribution; see [NOTICE](NOTICE).
