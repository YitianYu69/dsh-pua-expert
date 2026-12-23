import React, { useEffect, useState, useRef } from 'react';
import { Modal, Button } from '@deepseek-ai/dsh-client-ui-primitives';
import { optionsSchema } from './contract.js';
import { resolveUiLang } from '../i18n.js';
import { IconChevronDown, IconChevronUp } from '../icons.js';
const labels = {
    en: 'General|Sources|Active skills|History|Missing skills|Advanced|Enable Expert|Automatic retrieval|Search after failures|Live activity card|Save|Reset|Reload|Clear history and gaps|Score threshold|Context budget (characters)|Automatic excerpts per turn|Catalog refresh (seconds)|Session|Profile|No activity yet|No suggestions|No matches|Search|Prompt|Retrieved after tool error|Read|Close|Saved|Loading…|Retry|No sources|Last turn|Selected|Use profile defaults|Auto context|Auto-expand excerpts|characters',
    zh: '常规|知识来源|已加载技能|检索历史|缺失技能|高级|启用 Expert|自动检索|失败后检索|实时活动卡片|保存|重置|刷新|清空历史和建议|最低匹配分数|上下文预算（字符）|每轮自动引用上限|目录刷新间隔（秒）|当前会话|全局配置|暂无活动|暂无建议|无匹配结果|搜索|用户请求|工具报错后检索|读取|关闭|已保存|加载中…|重试|暂无来源|最近一轮|已选|恢复全局配置|自动上下文|按需扩展引用|字符',
    ja: '一般|参照元|使用中のスキル|履歴|不足スキル|詳細|Expert を有効化|自動検索|失敗時に検索|ライブカード|保存|リセット|更新|履歴と提案を消去|最低スコア|文字数の上限|ターンごとの抜粋数|更新間隔（秒）|セッション|プロファイル|履歴なし|提案なし|一致なし|検索|依頼|ツールエラー後に検索|読込|閉じる|保存済み|読込中…|再試行|参照元なし|直近のターン|選択済み|設定を継承|自動挿入|抜粋を自動拡張|文字',
    de: 'Allgemein|Quellen|Aktive Skills|Verlauf|Fehlende Skills|Erweitert|Expert aktivieren|Automatisch suchen|Bei Fehlern suchen|Live-Karte|Speichern|Zurücksetzen|Aktualisieren|Verlauf und Vorschläge löschen|Mindestpunktzahl|Kontextlimit (Zeichen)|Auszüge pro Runde|Aktualisierung (Sekunden)|Sitzung|Profil|Noch keine Aktivität|Keine Vorschläge|Keine Treffer|Suche|Anfrage|Suche nach Werkzeugfehler|Lesen|Schließen|Gespeichert|Laden…|Erneut versuchen|Keine Quellen|Letzte Runde|Ausgewählt|Profil übernehmen|Automatischer Kontext|Auszüge automatisch erweitern|Zeichen',
    es: 'General|Fuentes|Habilidades activas|Historial|Habilidades faltantes|Avanzado|Activar Expert|Búsqueda automática|Buscar tras errores|Tarjeta en vivo|Guardar|Restablecer|Actualizar|Borrar historial y sugerencias|Puntuación mínima|Contexto (caracteres)|Extractos por turno|Actualización (segundos)|Sesión|Perfil|Sin actividad|Sin sugerencias|Sin resultados|Búsqueda|Solicitud|Búsqueda tras error de herramienta|Lectura|Cerrar|Guardado|Cargando…|Reintentar|Sin fuentes|Último turno|Elegido|Heredar del perfil|Contexto automático|Ampliar fragmentos automáticamente|caracteres',
    fr: 'Général|Sources|Compétences actives|Historique|Compétences manquantes|Avancé|Activer Expert|Recherche automatique|Recherche après échec|Carte en direct|Enregistrer|Réinitialiser|Actualiser|Effacer historique et suggestions|Score minimal|Contexte (caractères)|Extraits par tour|Actualisation (secondes)|Session|Profil|Aucune activité|Aucune suggestion|Aucun résultat|Recherche|Demande|Recherche après erreur de l’outil|Lecture|Fermer|Enregistré|Chargement…|Réessayer|Aucune source|Dernier tour|Sélection|Hériter du profil|Contexte automatique|Agrandir les extraits automatiquement|caractères',
    pt: 'Geral|Fontes|Habilidades ativas|Histórico|Habilidades ausentes|Avançado|Ativar Expert|Busca automática|Buscar após falhas|Cartão ao vivo|Salvar|Redefinir|Atualizar|Limpar histórico e sugestões|Pontuação mínima|Contexto (caracteres)|Trechos por turno|Atualização (segundos)|Sessão|Perfil|Sem atividade|Sem sugestões|Sem resultados|Busca|Pedido|Busca após erro da ferramenta|Leitura|Fechar|Salvo|Carregando…|Tentar novamente|Sem fontes|Último turno|Selecionado|Usar perfil|Contexto automático|Expandir trechos automaticamente|caracteres',
    ru: 'Общие|Источники|Активные навыки|История|Недостающие навыки|Параметры|Включить Expert|Автопоиск|Поиск при ошибках|Карточка активности|Сохранить|Сбросить|Обновить|Очистить историю и рекомендации|Порог совпадения|Контекст (символы)|Фрагментов за ход|Обновление (секунды)|Сеанс|Профиль|Пока нет активности|Нет рекомендаций|Нет совпадений|Поиск|Запрос|Поиск после ошибки инструмента|Чтение|Закрыть|Сохранено|Загрузка…|Повторить|Нет источников|Последний ход|Выбрано|Из профиля|Автоконтекст|Автоматически расширять выдержки|симв.',
};
function copy(locale) {
    return labels[resolveUiLang('auto', locale)].split('|');
}
const details = {
    en: 'Higher thresholds require closer matches. The budget covers automatic excerpts only.|Session override|Suggested topics only. Nothing is installed automatically.|Profile settings apply unless overridden in a session.|Match score',
    zh: '提高阈值可减少弱匹配。字符预算仅适用于自动引用。|会话自定义|仅提供技能建议，不会自动安装。|未单独设置的会话沿用全局配置。|匹配分数',
    de: 'Höhere Schwellen filtern schwache Treffer. Das Limit gilt nur für automatische Auszüge.|Angepasst|Nur Vorschläge. Keine automatische Installation.|Sitzungen können Profilwerte überschreiben.|Trefferwert',
    es: 'Un umbral mayor exige más coincidencias. El límite solo afecta a los extractos automáticos.|Personalizado|Solo sugerencias. Sin instalación automática.|La sesión puede cambiar los valores del perfil.|Puntuación',
    fr: 'Un seuil plus élevé filtre les résultats faibles. La limite vise les extraits automatiques.|Personnalisée|Suggestions uniquement. Aucune installation automatique.|Chaque session peut remplacer les valeurs du profil.|Score',
    pt: 'Um limite maior filtra resultados fracos. O orçamento vale só para trechos automáticos.|Personalizada|Apenas sugestões. Não há instalação automática.|A sessão pode substituir os valores do perfil.|Pontuação',
    ja: 'しきい値を上げると絞り込めます。文字数は自動挿入のみに適用されます。|カスタム設定|提案のみで、自動インストールは行いません。|セッションごとに上書きできます。|一致スコア',
    ru: 'Чем выше порог, тем точнее совпадение. Лимит только для автоматических вставок.|Изменено|Только рекомендации, без установки.|В сеансе можно изменить настройки профиля.|Оценка',
};
const reasons = { prompt: 24, failure: 25, read: 26, search: 23 };
const ranges = [
    ['threshold', 0, 100],
    ['budget', 512, 32000],
    ['limit', 1, 16],
    ['refresh', 1, 600],
];
const toggles = ['enabled', 'automatic', 'failures', 'card'];
const timestamp = (at) => new Date(at).toLocaleString();
function ContextUsage({ live, l }) {
    return (React.createElement("div", { className: "xp-meter" },
        React.createElement("small", null,
            l[35],
            " \u00B7 ",
            live.used,
            live.budget ? ` / ${live.budget}` : '',
            " ",
            l[37],
            !live.budget && ` · ${l[36]}`),
        live.budget > 0 && React.createElement("progress", { "aria-label": l[15], value: live.used, max: live.budget })));
}
export function ExpertPanel({ remote, sessionId = '', hostLocale }) {
    const l = copy(hostLocale);
    const hints = details[resolveUiLang('auto', hostLocale)].split('|');
    const [page, setPage] = useState(0);
    const [data, setData] = useState();
    const [draft, setDraft] = useState();
    const [error, setError] = useState('');
    const dirtyRef = useRef(false);
    const [busy, setBusy] = useState(false);
    const [saved, setSaved] = useState(false);
    const epoch = useRef(0);
    const dirty = JSON.stringify(data?.options) !== JSON.stringify(draft);
    dirtyRef.current = dirty;
    const valid = optionsSchema.safeParse(draft).success;
    async function update(action, poll = false) {
        const token = ++epoch.current;
        if (!poll) {
            setBusy(true);
            setSaved(false);
            setError('');
        }
        try {
            const result = await remote.expert(sessionId, action, data?.revision ?? '', action === 'save' ? draft : null);
            if (token !== epoch.current)
                return;
            if (!result.ok)
                throw Error(result.error.message);
            const next = result.value;
            if (poll && dirtyRef.current) {
                setData((old) => old && {
                    ...old,
                    history: next.history,
                    active: next.active,
                    gaps: next.gaps,
                    used: next.used,
                    budget: next.budget,
                    visible: next.visible,
                });
            }
            else {
                setData(next);
                setDraft(next.options);
            }
            setError('');
            if (action === 'save' || action === 'reset') {
                setSaved(true);
                window.dispatchEvent(new Event('expert:updated'));
            }
        }
        catch (e) {
            if (token === epoch.current)
                setError(String(e));
        }
        finally {
            if (token === epoch.current && !poll)
                setBusy(false);
        }
    }
    useEffect(() => {
        void update('view');
        return () => {
            epoch.current++;
        };
    }, [remote, sessionId]);
    useEffect(() => {
        if (!sessionId || busy || !data || page < 2 || page > 4)
            return;
        const id = setTimeout(() => void update('view', true), 2000);
        return () => clearTimeout(id);
    }, [sessionId, page, busy, data, draft, error]);
    if (!data || !draft)
        return (React.createElement("div", { className: "xp", role: "status" },
            error || l[29],
            " ",
            error && React.createElement("button", { onClick: () => void update('view') }, l[30])));
    const list = page === 2 ? data.active : data.history;
    const change = (patch) => {
        epoch.current++;
        setSaved(false);
        setDraft({ ...draft, ...patch });
    };
    return (React.createElement("section", { className: "xp", "aria-label": "Expert" },
        React.createElement("header", null,
            React.createElement("strong", null, "Expert"),
            React.createElement("small", null,
                sessionId ? l[18] : l[19],
                data.custom ? ' · ' + hints[1] : ''),
            React.createElement("button", { disabled: busy || dirty, onClick: () => void update('reload') },
                "\u21BB ",
                l[12])),
        React.createElement("nav", { className: sessionId ? 'xp-six' : '' }, (sessionId ? [0, 1, 2, 3, 4, 5] : [0, 1, 5]).map((i) => (React.createElement("button", { key: i, "aria-pressed": page === i, onClick: () => setPage(i) },
            l[i],
            i === 4 && data.gaps.length > 0 ? ' · ' + data.gaps.length : '')))),
        React.createElement("fieldset", { disabled: busy },
            page === 0 && !sessionId && React.createElement("small", null, hints[3]),
            page === 5 && React.createElement("small", null, hints[0]),
            page === 4 && React.createElement("small", null, hints[2]),
            page === 0 &&
                toggles.map((k, i) => (React.createElement("label", { key: k },
                    l[6 + i],
                    React.createElement("input", { type: "checkbox", role: "switch", checked: draft[k], onChange: (e) => change({ [k]: e.target.checked }) })))),
            page === 1 && (React.createElement(React.Fragment, null,
                React.createElement("small", null, "DSH_EXPERT_SKILLS \u00B7 DSH_EXPERT_PLUGINS"),
                !data.sources.length && React.createElement("p", null, l[31]),
                data.sources.map((s) => (React.createElement("label", { key: s.key },
                    React.createElement("span", null,
                        s.key,
                        React.createElement("small", null,
                            ' ',
                            "\u00B7 ",
                            s.count,
                            s.locked ? ' · ' + l[19] : '')),
                    React.createElement("input", { type: "checkbox", disabled: s.locked, checked: !draft.excluded.includes(s.key), onChange: (e) => change({
                            excluded: e.target.checked
                                ? draft.excluded.filter((k) => k !== s.key)
                                : [...draft.excluded, s.key],
                        }) })))))),
            page === 5 && (React.createElement("label", null,
                l[36],
                React.createElement("input", { type: "checkbox", role: "switch", checked: draft.budget === 0, onChange: (e) => change({ budget: e.target.checked ? 0 : data.options.budget || 16384 }) }))),
            page === 5 &&
                ranges.map(([k, min, max], i) => k === 'budget' && draft.budget === 0 ? null : (React.createElement("label", { key: k },
                    React.createElement("span", null,
                        l[14 + i],
                        ' ',
                        React.createElement("small", { style: { whiteSpace: 'nowrap' } },
                            min,
                            "\u2013",
                            max)),
                    React.createElement("input", { type: "number", min: min, max: max, step: 1, required: true, value: Number.isNaN(draft[k]) ? '' : draft[k], onChange: (e) => change({ [k]: e.target.valueAsNumber }) })))),
            (page === 2 || page === 3) && (React.createElement(React.Fragment, null,
                page === 2 && React.createElement(ContextUsage, { live: data, l: l }),
                !list.length && React.createElement("p", null, l[20]),
                list.map((item, i) => (React.createElement("article", { key: i },
                    React.createElement("small", null,
                        l[reasons[item.reason]],
                        " \u00B7 ",
                        timestamp(item.at)),
                    item.query && React.createElement("div", null, item.query),
                    !item.hits.length && React.createElement("small", null, l[22]),
                    item.hits.map((hit, j) => (React.createElement("div", { className: "xp-hit", key: j },
                        React.createElement("span", null,
                            React.createElement("b", null, hit.name),
                            " ",
                            React.createElement("small", null,
                                "\u00B7 ",
                                hit.source)),
                        React.createElement("span", null,
                            hit.selected && React.createElement("strong", null,
                                "\u2713 ",
                                l[33],
                                " "),
                            hit.score != null && `${hints[4]} ${hit.score}`))))))))),
            page === 4 &&
                (!data.gaps.length ? (React.createElement("p", null, l[21])) : (data.gaps.map((g) => (React.createElement("article", { key: g.name },
                    React.createElement("b", null,
                        g.name,
                        " \u00D7",
                        g.count),
                    React.createElement("div", null, g.reason),
                    React.createElement("small", null, timestamp(g.at)))))))),
        React.createElement("footer", null,
            page >= 2 && page <= 4 ? (React.createElement("button", { disabled: busy || dirty || (!data.history.length && !data.gaps.length), onClick: () => {
                    if (window.confirm(l[13] + '?'))
                        void update('clear');
                } }, l[13])) : (React.createElement("button", { disabled: busy, onClick: () => void update('reset') }, sessionId ? l[34] : l[11])),
            saved && React.createElement("small", { role: "status" },
                "\u2713 ",
                l[28]),
            React.createElement("button", { className: "xp-save", disabled: !dirty || busy || !valid, onClick: () => void update('save') }, l[10])),
        error && (React.createElement("p", { role: "alert" },
            error,
            " ",
            React.createElement("button", { onClick: () => void update('view') }, l[12])))));
}
export function ExpertButton(props) {
    const [open, setOpen] = useState(false);
    return (React.createElement(React.Fragment, null,
        React.createElement(Button, { variant: "ghost", size: "sm", "aria-haspopup": "dialog", "aria-expanded": open, onClick: () => setOpen(true) }, "Expert"),
        React.createElement(Modal, { open: open, title: "Expert", closeLabel: copy(props.hostLocale)[27], onClose: () => setOpen(false), className: "pua-session-modal", contentClassName: "pua-session-modal-content" }, open && React.createElement(ExpertPanel, { ...props }))));
}
export function ExpertCard({ remote, sessionId, running, hostLocale, }) {
    const [live, setLive] = useState();
    const [open, setOpen] = useState(false);
    const l = copy(hostLocale);
    useEffect(() => {
        if (!running) {
            setLive(undefined);
            setOpen(false);
            return;
        }
        let timer, epoch = 0;
        async function refresh() {
            const token = ++epoch;
            clearTimeout(timer);
            try {
                const result = await remote.expertLive(sessionId);
                if (token === epoch)
                    setLive(result.ok ? result.value : undefined);
            }
            catch {
                if (token === epoch)
                    setLive(undefined);
            }
            finally {
                if (token === epoch)
                    timer = setTimeout(refresh, 1750);
            }
        }
        void refresh();
        window.addEventListener('expert:updated', refresh);
        return () => {
            epoch++;
            clearTimeout(timer);
            window.removeEventListener('expert:updated', refresh);
        };
    }, [remote, sessionId, running]);
    if (!running || !live?.visible)
        return null;
    const scoreLabel = details[resolveUiLang('auto', hostLocale)].split('|')[4];
    const item = live.active[0];
    if (!item)
        return null;
    return (React.createElement("div", { className: "pua-activity-dock" },
        React.createElement("section", { className: "pua-activity xp-live", "aria-label": "Expert" },
            React.createElement("button", { className: "pua-activity-header", "aria-expanded": open, onClick: () => setOpen(!open) },
                React.createElement("strong", null,
                    "Expert \u00B7 ",
                    live.active.length),
                React.createElement("span", { className: "pua-activity-summary", role: "status" },
                    item.hits[0]?.name,
                    " \u00B7",
                    ' ',
                    l[reasons[item.reason]]),
                open ? React.createElement(IconChevronUp, null) : React.createElement(IconChevronDown, null)),
            open && (React.createElement("div", { className: "xp" },
                live.active.map((x, i) => (React.createElement("div", { key: i, className: "xp-hit" },
                    React.createElement("b", null, x.hits[0]?.name),
                    React.createElement("small", null,
                        l[reasons[x.reason]],
                        x.hits[0]?.score != null && ` · ${scoreLabel} ${x.hits[0].score}`)))),
                React.createElement(ContextUsage, { live: live, l: l }))))));
}
export const expertCSS = `
.xp,.xp-nav{--accent:var(--dsw-alias-label-primary,CanvasText);color:var(--accent);font-size:13px;line-height:1.5;overflow-wrap:anywhere;min-width:0}
.xp{padding:12px 4px}.xp header,.xp footer,.xp label,.xp-hit{display:flex;align-items:center;justify-content:space-between;gap:12px}
.xp header strong{font-size:16px}.xp header small{margin-right:auto}
.xp button,.xp-nav button,.xp-live button{font:inherit;cursor:pointer;border:0;background:transparent;color:inherit;border-radius:8px;padding:6px 10px}
.xp button:disabled{opacity:.45;cursor:default}.xp nav,.xp-nav{display:flex;flex-wrap:wrap;gap:4px;padding:4px;background:color-mix(in srgb,currentColor 5%,transparent);border-radius:11px;margin:10px 0}
.xp{container-type:inline-size}.xp nav.xp-six{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.xp nav button,.xp-nav button{flex:auto;min-width:0;overflow-wrap:anywhere}
@container(max-width:390px){.xp nav.xp-six{grid-template-columns:repeat(2,minmax(0,1fr))}.xp header{flex-wrap:wrap}.xp-hit{flex-wrap:wrap;gap:3px}}.xp button:hover,.xp-nav button:hover{background:color-mix(in srgb,currentColor 7%,transparent)}
.xp button[aria-pressed=true],.xp-nav button[aria-pressed=true],.xp button.xp-save{color:var(--dsw-alias-bg-base,Canvas);background:var(--accent);font-weight:600}
.xp small{color:var(--dsw-alias-label-secondary,GrayText);font-size:12px}.xp fieldset{min-width:0;border:0;margin:0;padding:0;max-height:min(49vh,480px);overflow:auto}
.xp label,.xp article{padding:11px 2px;border-bottom:1px solid var(--dsw-alias-border-l2,#8883)}
.xp input{accent-color:var(--accent);flex:none}.xp input[type=checkbox]{width:18px;height:18px}.xp input[type=number]{font:inherit;color:inherit;border:1px solid #8886;border-radius:6px;width:80px;padding:6px;background:transparent}.xp input:invalid{outline:1px solid #d45843}
.xp footer{padding-top:14px;flex-wrap:wrap}.xp-hit{padding:4px 0}.xp-hit>span:last-child{flex:none}.xp progress{width:100%;height:7px;accent-color:var(--accent)}.xp [role=alert]{color:#c95542}
.xp-live button{width:100%;text-align:left;display:flex;align-items:center;gap:8px}.xp-live .xp{padding:6px 14px}.xp-live svg{width:15px;height:15px}
`;
//# sourceMappingURL=ui.js.map