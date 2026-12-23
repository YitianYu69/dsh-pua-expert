// Expert extension for the dsh-pua fork. Only local skill and plugin packages.
import { homedir } from 'node:os';
import { delimiter, join } from 'node:path';
import { lstat, readdir, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
export function roots() {
    const home = homedir();
    const dirs = (env, defaults) => env === undefined ? defaults : env.split(delimiter).filter(Boolean);
    const dsh = process.env.DSH_HOME || join(home, '.dsh');
    const profile = join(dsh, 'profiles', process.env.DSH_PROFILE || 'desktop');
    return {
        ...(process.env.DSH_EXPERT_PLUGINS === undefined ? { profile } : {}),
        skills: dirs(process.env.DSH_EXPERT_SKILLS, [
            join(dsh, 'skills'),
            join(home, '.agents/skills'),
            join(home, '.codex/skills'),
            join(profile, 'skills'),
        ]),
        plugins: dirs(process.env.DSH_EXPERT_PLUGINS, []),
    };
}
async function file(path) {
    try {
        const stat = await lstat(path);
        if (stat.isFile() && stat.size <= 256 * 1024)
            return await readFile(path, 'utf8');
    }
    catch {
        /* Absent or unreadable records do not disable other packages. */
    }
    return '';
}
async function children(path) {
    try {
        if (!(await lstat(path)).isDirectory())
            return [];
        return (await readdir(path, { withFileTypes: true }))
            .filter((d) => d.isDirectory())
            .map((d) => d.name)
            .sort();
    }
    catch {
        return [];
    }
}
function field(header, key) {
    const value = header.match(new RegExp('^' + key + ':[ \\t]*(.*(?:\\n[ \\t]+.*)*)', 'mi'))?.[1] ?? '';
    return value
        .replace(/^[>|][-+]?\s*/, '')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/^["']|["']$/g, '');
}
export async function collect(input) {
    const entries = new Map();
    function add(name, description, source, body, group = source) {
        if (!body.trim() || !name)
            return;
        const id = createHash('sha256')
            .update(JSON.stringify([source, name, description, body]))
            .digest('hex')
            .slice(0, 20);
        entries.set(id, {
            id,
            group,
            name: name.slice(0, 120),
            source,
            description: description.slice(0, 800),
            body,
        });
    }
    async function skills(path, source) {
        const names = await children(path);
        for (let i = 0; i < names.length; i += 32) {
            await Promise.all(names.slice(i, i + 32).map(async (dir) => {
                const md = (await file(join(path, dir, 'SKILL.md'))).replaceAll('\r\n', '\n');
                const header = md.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
                if (!header)
                    return;
                const meta = header[1];
                if (/^(true|yes|1)$/i.test(field(meta, 'disable-model-invocation').split('#')[0].trim()))
                    return;
                add(field(meta, 'name') || dir, field(meta, 'description'), source, md.slice(header[0].length).trim(), source === 'skill' ? path : source);
            }));
        }
    }
    for (const root of input.skills)
        await skills(root, 'skill');
    const plugins = new Set(input.plugins);
    if (input.profile) {
        try {
            const pkg = JSON.parse(await file(join(input.profile, 'package.json')));
            for (const name of Object.keys(pkg.dependencies ?? {})) {
                if (!/^(?:@[a-z0-9_-]+\/)?[a-z0-9_-][a-z0-9._-]*$/i.test(name))
                    continue;
                const dir = join(input.profile, 'node_modules', name);
                try {
                    const p = JSON.parse(await file(join(dir, 'package.json')));
                    if (p.name === name && p.dsh)
                        plugins.add(dir);
                }
                catch {
                    /* Uninstalled dependency. */
                }
            }
        }
        catch {
            /* No DSH profile manifest. */
        }
    }
    for (const root of plugins) {
        try {
            const files = await children(root);
            const manifest = (await file(join(root, 'plugin.json'))) ||
                (files.includes('.codex-plugin') ? await file(join(root, '.codex-plugin/plugin.json')) : '');
            const pkg = JSON.parse(manifest || (await file(join(root, 'package.json'))));
            if (!manifest && !pkg.dsh)
                continue;
            if (typeof pkg.name !== 'string' || !pkg.name)
                continue;
            const source = 'plugin:' + pkg.name.slice(0, 100);
            await skills(join(root, 'skills'), source);
            add(pkg.name, String(pkg.description ?? ''), source, await file(join(root, 'README.md')));
        }
        catch {
            /* Ignore malformed plugin manifests. */
        }
    }
    return [...entries.values()].sort((a, b) => a.id.localeCompare(b.id));
}
const noise = new Set('hello time is it do to write code not working explain create make need implement optimize debug integrate diagnose configure deploy troubleshoot something want describe in of on at be by as an or me my us get out now here there also give make from some try again any all please can could would should need help find skill skills plugin use using task implement make add fix for with the this that from and what how why does when into about your you our have more give some error failed failure command exit code status build run test tests file missing search check only want'.split(' '));
export function terms(text) {
    const words = text.toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]{2,}/gu) ?? [];
    return [...new Set(words.filter((x) => x.length >= 2 && !noise.has(x) && !/^\d+$/.test(x)))].slice(0, 32);
}
// A traceback and follow-up shell errors often share vocabulary with unrelated
// skills. Prefer the exception over collateral errors such as missing output files.
const boilerplate = new Set('stderr stdout traceback most recent call last stdin line module wc md open no such directory head path script python py bash sh returned process result message string text type'.split(' '));
export function diagnosticQuery(text, terminal = false) {
    // A nonzero exit status alone says nothing about the topic of the failure.
    // Keep stdout listings out of searches, even when a later command failed.
    if (terminal) {
        const lines = text.split(/\r?\n/);
        const stderr = lines.lastIndexOf('[stderr]');
        text = (stderr >= 0
            ? lines.slice(stderr + 1)
            : lines.filter(line => /\b(?:[\w.]*error|[\w.]*exception|fatal|failed|undefined reference|assertion failed|segmentation fault)\b/i.test(line))).join('\n');
    }
    // Rejected hunks quote project content unrelated to the edit failure.
    if (/hunk at patch line|apply_patch verification failed|failed to find expected lines|invalid (?:patch )?context\s*\d*:/i.test(text))
        return '';
    const tail = text.slice(-2000);
    const exceptions = [...tail.matchAll(/^\s*(?:[\w.]+\.)?([a-z]+(?:error|exception))\s*:/gim)];
    const exception = exceptions.at(-1)?.[1];
    if (exception)
        return exception.toLowerCase();
    return terms(tail).filter((t) => t.length < 36 && !boilerplate.has(t)).join(' ');
}
function index(entries) {
    return entries.map((entry) => ({
        entry,
        name: new Set(terms(entry.name)),
        desc: new Set(terms(entry.description)),
        body: new Set(entry.body
            .slice(0, 12000)
            .toLowerCase()
            .match(/[a-z0-9]+|[\u3400-\u9fff]{2,}/gu) ?? []),
    }));
}
const indexes = new WeakMap();
export function rank(entries, query, diagnostic = false) {
    const tokens = terms(query.slice(0, 2000));
    if (!tokens.length)
        return [];
    const docs = indexes.get(entries) ?? index(entries);
    indexes.set(entries, docs);
    const weights = tokens.map((t) => Math.log((docs.length + 1) / (1 + docs.filter((d) => d.body.has(t) || d.name.has(t) || d.desc.has(t)).length)) + 1);
    return docs
        .map(({ entry, name, desc, body }) => {
        let score = 0, hits = 0, strong = 0;
        for (const [i, t] of tokens.entries()) {
            const weight = name.has(t) ? 6 : desc.has(t) ? 3 : body.has(t) ? 1 : 0;
            if (weight) {
                hits++;
                score += weight * weights[i];
            }
            if (weight > 1)
                strong++;
        }
        const exact = name.size > 0 && [...name].every((t) => tokens.includes(t)) && (name.size > 1 || tokens.length === 1);
        return {
            entry,
            hits,
            score: score + (exact ? 30 : 0),
            confident: exact ||
                (diagnostic
                    ? strong >= 2 || (strong === 1 && tokens.some(t => (name.has(t) || desc.has(t)) && /^(?:[a-z]+(?:error|exception)|ptxas|nvlink|nvrtc)$/.test(t)))
                    : strong > 0 && hits >= Math.min(tokens.length, Math.max(2, Math.min(4, Math.ceil(tokens.length / 3))))),
        };
    })
        .filter((x) => x.hits)
        .sort((a, b) => b.score - a.score);
}
export class Library {
    paths;
    cache;
    constructor(paths = roots()) {
        this.paths = paths;
    }
    filtered = new WeakMap();
    skillKeys() {
        return this.paths.skills;
    }
    allowed(all, excluded) {
        if (!excluded.length)
            return all;
        const key = JSON.stringify(excluded);
        const cache = this.filtered.get(all) ?? new Map();
        if (cache.size > 20)
            cache.clear();
        if (!cache.has(key))
            cache.set(key, all.filter((e) => !excluded.includes(e.group)));
        this.filtered.set(all, cache);
        return cache.get(key);
    }
    load(refresh = false, seconds = 15) {
        if (!this.cache || refresh || this.cache.expires + seconds * 1000 < Date.now())
            this.cache = { expires: Date.now(), value: collect(this.paths) };
        return this.cache.value;
    }
}
//# sourceMappingURL=library.js.map