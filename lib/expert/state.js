import { SETTINGS_NAMESPACE } from '../settings.js';
import { defaults, optionsSchema, } from './contract.js';
import { Library, terms } from './library.js';
function fresh() {
    return {
        active: [],
        used: 0,
        history: [],
        gaps: [],
        revision: 0,
        override: {},
    };
}
export class ExpertState {
    ctx;
    library;
    saved;
    sessions = new WeakMap();
    constructor(ctx, library, saved) {
        this.ctx = ctx;
        this.library = library;
        this.saved = saved;
    }
    data(s) {
        let d = this.sessions.get(s);
        if (!d) {
            d = fresh();
            this.sessions.set(s, d);
        }
        return d;
    }
    global() {
        const saved = this.saved();
        let options = { ...defaults, enabled: process.env.DSH_EXPERT !== '0' };
        if (saved) {
            try {
                options = optionsSchema.parse(JSON.parse(saved));
            }
            catch {
                options.enabled = false;
            }
        }
        return { options };
    }
    options(s) {
        const base = this.global().options;
        if (!s)
            return base;
        const patch = this.data(s).override;
        return { ...base, ...patch, excluded: [...new Set([...base.excluded, ...(patch.excluded ?? [])])] };
    }
    toggle(s, enabled) {
        const d = this.data(s);
        d.override.enabled = enabled;
        d.revision++;
    }
    start(s) {
        const d = this.data(s);
        d.active = [];
        d.used = 0;
    }
    record(s, reason, query, results, selected) {
        const d = this.data(s);
        const safe = /password|credential|secret|token[=:]|api[_ -]?key|bearer |private key/i.test(query)
            ? '…'
            : terms(query.replace(/\S*[:/@=\\]\S*|\S{36,}/g, ' '))
                .slice(0, 10)
                .join(' ')
                .slice(0, 120);
        const hits = results.slice(0, 5);
        if (selected && !hits.some((x) => x.entry.id === selected.id))
            hits.push(results.find((x) => x.entry.id === selected.id));
        const item = {
            at: Date.now(),
            reason,
            query: safe,
            hits: hits.map(({ entry, score }) => ({
                name: entry.name,
                source: entry.source,
                score: score === null ? null : Math.round(score * 10) / 10,
                selected: entry.id === selected?.id,
            })),
        };
        if (reason === 'read' && selected) {
            const search = d.history.find((item) => item.reason === 'search' &&
                item.hits.some((x) => x.name === selected.name && x.source === selected.source));
            const choice = search?.hits.find((x) => x.name === selected.name && x.source === selected.source);
            if (choice) {
                choice.selected = true;
                item.hits[0].score = choice.score;
            }
        }
        d.history = [item, ...d.history].slice(0, 60);
        if (selected) {
            const picked = { ...item, hits: item.hits.filter((h) => h.selected) };
            d.active = [
                picked,
                ...d.active.filter((x) => x.hits[0]?.name !== selected.name || x.hits[0]?.source !== selected.source),
            ].slice(0, 32);
        }
    }
    complete(s, gaps) {
        const d = this.data(s);
        for (const [name, reason] of gaps) {
            const count = (d.gaps.find((x) => x.name === name)?.count ?? 0) + 1;
            d.gaps = [{ name, reason, count, at: Date.now() }, ...d.gaps.filter((x) => x.name !== name)].slice(0, 60);
        }
    }
    live(s) {
        const d = this.data(s), o = this.options(s);
        return {
            visible: o.enabled && o.card && d.active.length > 0,
            active: d.active,
            used: d.used,
            budget: o.budget,
        };
    }
    consume(s, length) {
        this.data(s).used += length;
    }
    async entries(s, reload = false) {
        const all = await this.library.load(reload, this.options(s).refresh);
        const o = this.options(s);
        return o.enabled ? this.library.allowed(all, o.excluded) : [];
    }
    async view(s, action, revision, input) {
        const d = s ? this.data(s) : fresh();
        const revisionOf = () => this.ctx
            .get('settings')
            ?.describe()
            .find((d) => d.ns === SETTINGS_NAMESPACE)?.revision ?? 0;
        const key = () => revisionOf() + '-' + d.revision;
        if (action === 'clear') {
            d.history = [];
            d.gaps = [];
        }
        if (action === 'save' || action === 'reset') {
            if (revision !== key())
                throw Error('Settings changed. Reload and try again.');
            const options = action === 'reset' ? null : optionsSchema.parse(input);
            if (s) {
                const base = this.global().options;
                d.override = options
                    ? Object.fromEntries(Object.entries(options).filter(([k, v]) => JSON.stringify(v) !== JSON.stringify(base[k])))
                    : {};
                d.revision++;
            }
            else {
                const settings = this.ctx.get('settings');
                if (!settings)
                    throw Error('Profile settings unavailable. Use the Expert session button.');
                await settings.update(SETTINGS_NAMESPACE, { expertOptions: options ? JSON.stringify(options) : '' }, revisionOf());
            }
        }
        const all = await this.library.load(action === 'reload', this.options(s).refresh);
        const locked = s ? this.global().options.excluded : [];
        const counts = new Map(this.library.skillKeys().map((k) => [k, 0]));
        for (const e of all)
            counts.set(e.group, (counts.get(e.group) ?? 0) + 1);
        const options = this.options(s);
        return {
            ...(s ? this.live(s) : { visible: false, active: [], used: 0, budget: options.budget }),
            options,
            revision: key(),
            custom: Object.keys(d.override).length > 0,
            sources: [...counts].map(([key, count]) => ({ key, count, locked: locked.includes(key) })),
            history: d.history,
            gaps: d.gaps,
        };
    }
}
//# sourceMappingURL=state.js.map