# DSH PUA Expert

This independent fork extends MichengAI DSH PUA 1.0.22. It keeps the original DSH package identity, settings and commands. Install this build **in place of** the upstream package in a test profile. Installing the registry's latest version will restore upstream. The fork adds no remote service and requires no new credentials.

## Try it

1. Build with `npm ci --ignore-scripts` and `npm run check`, then run `npm pack`. Use the resulting local archive as your DSH plugin package in a separate profile. Set DSH_PROFILE to the intended profile before starting the host.
2. Use `/expert status` to check the document count. Try `/expert search WGMMA TMA`. Use `/expert reload` after changing skills. The next lookup otherwise refreshes after 15 seconds by default.
3. Ask the agent to use `expert_search` for a missing topic, then finish the task. Expert produces a local `/expert gaps` command result when there are suggestions. Use that command manually to review the last completed turn before starting another.
4. Use `/expert off` or `/expert on` to control a live session independently of PUA. Set `DSH_EXPERT=0` to start sessions with Expert disabled. The tools remain registered and reject reads while disabled.

## Knowledge boundary

Expert reads only SKILL.md documents and plugin README.md or bundled SKILL.md files. No browsing, vector service, project file ingestion, arbitrary file-reading tool, plugin execution or automatic installation. Agent messages and failures supply search terms. They do not become indexed knowledge. The rest of DSH and original PUA retain their own tool policies.

- Skill defaults are `$DSH_HOME/skills`, `~/.agents/skills`, `~/.codex/skills` and `$DSH_HOME/profiles/$DSH_PROFILE/skills`. The default home is ~/.dsh and default profile is desktop. Skills use one directory per SKILL.md with front matter. Disabled model invocation is respected for simple true/yes/1 metadata.
- Plugin defaults are direct installed dependencies of the selected DSH profile with matching package name and DSH metadata. These are installed docs, independent of whether the corresponding tool is active. Explicit plugin roots may also use plugin.json or .codex-plugin/plugin.json.
- Set `DSH_EXPERT_SKILLS` and `DSH_EXPERT_PLUGINS` to replace either list. Use absolute paths separated by the platform path delimiter. An empty value disables that source. Plugin paths point to package directories, skill paths to their parent collection. Only point these at trusted material suitable for your configured model. Excerpts, queries and suggested topics may appear in DSH history. Do not include credentials.
- Individual files above 256 KiB, symlinked document files and unreadable records are skipped. IDs derive from content. The model can request a document by ID in 6,000-character pages. Referenced external files are outside the catalog.

## Retrieval and suggestions

Expert ranks exact names, description terms and body terms with greater weight for uncommon words. It indexes the first 12,000 body characters for matching. This is lexical matching, so paraphrases and languages with limited word boundaries can miss. The `expert_search` tool returns up to five candidates. `expert_read` returns a page. `expert_gap` explicitly records incomplete coverage with a short topic. All three are subject to host tool visibility.

For ordinary prompts, /pua tasks and failed tool results, the pre-step hook can inject a matching excerpt before the next inference. It waits for pending tool results and limits automatic excerpts by default to four different records per turn. The agent can search again at any time. A short excerpt can omit important constraints. Read the full procedure before applying it.

A task is one completed DSH turn including its intermediate steps. No-hit searches, uncovered technical requests, recognized diagnostics and explicit gaps produce up to three deduplicated topic suggestions. These are ideas for skills to create, not verified marketplace packages. Ambiguous queries can produce false positives. Clean, failed and cancelled turns do not trigger a report. A command result is logged after completion without another model request. The host controls how command results appear. Expert never rewrites the assistant's final answer.

## Expert panel

Open **Plugins → DSH PUA → Expert** to save profile defaults with the host settings service. The original PUA tab remains separate. Open **Expert** by the composer to override settings for this loaded session and inspect its activity. Reset restores inheritance. Saving from a stale window requires reloading first. Session overrides and the activity lists live in memory.

| Section | Behavior |
| --- | --- |
| General | Switch Expert, automatic prompt retrieval, failure-triggered retrieval and the live card independently. With Expert enabled, explicit tools work even with both automatic triggers off. |
| Sources | Select configured skill directories or individual plugin packages and see available record counts. Reload scans configured roots again. Profile exclusions cannot be undone by a session. Use the environment variables above to register additional roots before starting the host. |
| Active skills | See up to 32 documents loaded by automatic injection or explicit reads in the current or most recent turn. The meter tracks automatic message characters. The expandable dock card appears during a running task once a document loads. |
| History | Inspect up to 60 recent lookups including normalized query terms, activation reason, ranked matches, scores and selections. Scores are lexical weights, not probabilities. An explicit read without a prior search has no score. |
| Missing skills | Review up to 60 distinct suggestions across completed turns with frequency and last occurrence. Clear removes both lists from panel memory. Previously delivered chat content stays in the host log. |
| Advanced | Minimum score 0–100 (default 0, in addition to the confidence check), automatic expansion by default or a fixed total of 512–32,000 characters per turn, automatic excerpts 1–16 per turn (4), shared catalog refresh 1–600 seconds (15). Explicit reads have a separate page limit. |

Automatic expansion adds only the serialized text needed for each new match, up to 8,192 characters per excerpt including source information. Four matches can therefore use up to 32,768 characters by default. Usage resets at turn start. The count measures JavaScript string length in UTF-16 code units. The host controls the model context window. Explicit reads remain paginated and outside this count.

In Advanced, turn off **Auto-expand excerpts** to set a fixed total. Fixed mode keeps the shorter previews of up to 900 body characters. Saved positive budgets remain fixed until you enable expansion. Turn on expansion to remove the fixed total. Patch context mismatches do not trigger retrieval from quoted source lines.

The three activity views are session-only. The client follows the host locale. Search terms and suggestions can include words from the task, so avoid sensitive input. Excluding a source prevents future retrieval from it. It does not remove earlier excerpts.
