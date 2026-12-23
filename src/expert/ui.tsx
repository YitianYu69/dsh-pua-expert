import React, { useEffect, useState, useRef } from 'react';
import { Modal, Button } from '@deepseek-ai/dsh-client-ui-primitives';
import type { PuaRemoteApi } from '../remote-contract.js';
import { optionsSchema, type Action, type Live, type Options, type Snapshot } from './contract.js';
import { resolveUiLang } from '../i18n.js';
import { IconChevronDown, IconChevronUp } from '../icons.js';

type Props = { remote: PuaRemoteApi; sessionId?: string | undefined; hostLocale?: string | undefined };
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
function copy(locale?: string) {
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
] as const;
const toggles = ['enabled', 'automatic', 'failures', 'card'] as const;
const timestamp = (at: number) => new Date(at).toLocaleString();

function ContextUsage({ live, l }: { live: Live; l: string[] }) {
  return (
    <div className="xp-meter">
      <small>
        {l[35]} · {live.used}{live.budget ? ` / ${live.budget}` : ''} {l[37]}
        {!live.budget && ` · ${l[36]}`}
      </small>
      {live.budget > 0 && <progress aria-label={l[15]} value={live.used} max={live.budget} />}
    </div>
  );
}

export function ExpertPanel({ remote, sessionId = '', hostLocale }: Props) {
  const l = copy(hostLocale);
  const hints = details[resolveUiLang('auto', hostLocale)].split('|');
  const [page, setPage] = useState(0);
  const [data, setData] = useState<Snapshot>();
  const [draft, setDraft] = useState<Options>();
  const [error, setError] = useState('');
  const dirtyRef = useRef(false);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const epoch = useRef(0);
  const dirty = JSON.stringify(data?.options) !== JSON.stringify(draft);
  dirtyRef.current = dirty;
  const valid = optionsSchema.safeParse(draft).success;
  async function update(action: Action, poll = false) {
    const token = ++epoch.current;
    if (!poll) {
      setBusy(true);
      setSaved(false);
      setError('');
    }
    try {
      const result = await remote.expert(
        sessionId,
        action,
        data?.revision ?? '',
        action === 'save' ? draft! : null,
      );
      if (token !== epoch.current) return;
      if (!result.ok) throw Error(result.error.message);
      const next = result.value;
      if (poll && dirtyRef.current) {
        setData(
          (old) =>
            old && {
              ...old,
              history: next.history,
              active: next.active,
              gaps: next.gaps,
              used: next.used,
              budget: next.budget,
              visible: next.visible,
            },
        );
      } else {
        setData(next);
        setDraft(next.options);
      }
      setError('');
      if (action === 'save' || action === 'reset') {
        setSaved(true);
        window.dispatchEvent(new Event('expert:updated'));
      }
    } catch (e) {
      if (token === epoch.current) setError(String(e));
    } finally {
      if (token === epoch.current && !poll) setBusy(false);
    }
  }
  useEffect(() => {
    void update('view');
    return () => {
      epoch.current++;
    };
  }, [remote, sessionId]);
  useEffect(() => {
    if (!sessionId || busy || !data || page < 2 || page > 4) return;
    const id = setTimeout(() => void update('view', true), 2000);
    return () => clearTimeout(id);
  }, [sessionId, page, busy, data, draft, error]);
  if (!data || !draft)
    return (
      <div className="xp" role="status">
        {error || l[29]} {error && <button onClick={() => void update('view')}>{l[30]}</button>}
      </div>
    );
  const list = page === 2 ? data.active : data.history;
  const change = (patch: Partial<Options>) => {
    epoch.current++;
    setSaved(false);
    setDraft({ ...draft, ...patch });
  };
  return (
    <section className="xp" aria-label="Expert">
      <header>
        <strong>Expert</strong>
        <small>
          {sessionId ? l[18] : l[19]}
          {data.custom ? ' · ' + hints[1] : ''}
        </small>
        <button disabled={busy || dirty} onClick={() => void update('reload')}>
          ↻ {l[12]}
        </button>
      </header>
      <nav className={sessionId ? 'xp-six' : ''}>
        {(sessionId ? [0, 1, 2, 3, 4, 5] : [0, 1, 5]).map((i) => (
          <button key={i} aria-pressed={page === i} onClick={() => setPage(i)}>
            {l[i]}
            {i === 4 && data.gaps.length > 0 ? ' · ' + data.gaps.length : ''}
          </button>
        ))}
      </nav>
      <fieldset disabled={busy}>
        {page === 0 && !sessionId && <small>{hints[3]}</small>}
        {page === 5 && <small>{hints[0]}</small>}
        {page === 4 && <small>{hints[2]}</small>}
        {page === 0 &&
          toggles.map((k, i) => (
            <label key={k}>
              {l[6 + i]}
              <input
                type="checkbox"
                role="switch"
                checked={draft[k]}
                onChange={(e) => change({ [k]: e.target.checked })}
              />
            </label>
          ))}
        {page === 1 && (
          <>
            <small>DSH_EXPERT_SKILLS · DSH_EXPERT_PLUGINS</small>
            {!data.sources.length && <p>{l[31]}</p>}
            {data.sources.map((s) => (
              <label key={s.key}>
                <span>
                  {s.key}
                  <small>
                    {' '}
                    · {s.count}
                    {s.locked ? ' · ' + l[19] : ''}
                  </small>
                </span>
                <input
                  type="checkbox"
                  disabled={s.locked}
                  checked={!draft.excluded.includes(s.key)}
                  onChange={(e) =>
                    change({
                      excluded: e.target.checked
                        ? draft.excluded.filter((k) => k !== s.key)
                        : [...draft.excluded, s.key],
                    })
                  }
                />
              </label>
            ))}
          </>
        )}
        {page === 5 && (
          <label>
            {l[36]}
            <input type="checkbox" role="switch" checked={draft.budget === 0}
              onChange={(e) => change({ budget: e.target.checked ? 0 : data.options.budget || 16384 })} />
          </label>
        )}
        {page === 5 &&
          ranges.map(([k, min, max], i) => k === 'budget' && draft.budget === 0 ? null : (
            <label key={k}>
              <span>
                {l[14 + i]}{' '}
                <small style={{ whiteSpace: 'nowrap' }}>
                  {min}–{max}
                </small>
              </span>
              <input
                type="number"
                min={min}
                max={max}
                step={1}
                required
                value={Number.isNaN(draft[k]) ? '' : draft[k]}
                onChange={(e) => change({ [k]: e.target.valueAsNumber })}
              />
            </label>
          ))}
        {(page === 2 || page === 3) && (
          <>
            {page === 2 && <ContextUsage live={data} l={l} />}
            {!list.length && <p>{l[20]}</p>}
            {list.map((item, i) => (
              <article key={i}>
                <small>
                  {l[reasons[item.reason]]} · {timestamp(item.at)}
                </small>
                {item.query && <div>{item.query}</div>}
                {!item.hits.length && <small>{l[22]}</small>}
                {item.hits.map((hit, j) => (
                  <div className="xp-hit" key={j}>
                    <span>
                      <b>{hit.name}</b> <small>· {hit.source}</small>
                    </span>
                    <span>
                      {hit.selected && <strong>✓ {l[33]} </strong>}
                      {hit.score != null && `${hints[4]} ${hit.score}`}
                    </span>
                  </div>
                ))}
              </article>
            ))}
          </>
        )}
        {page === 4 &&
          (!data.gaps.length ? (
            <p>{l[21]}</p>
          ) : (
            data.gaps.map((g) => (
              <article key={g.name}>
                <b>
                  {g.name} ×{g.count}
                </b>
                <div>{g.reason}</div>
                <small>{timestamp(g.at)}</small>
              </article>
            ))
          ))}
      </fieldset>
      <footer>
        {page >= 2 && page <= 4 ? (
          <button
            disabled={busy || dirty || (!data.history.length && !data.gaps.length)}
            onClick={() => {
              if (window.confirm(l[13] + '?')) void update('clear');
            }}
          >
            {l[13]}
          </button>
        ) : (
          <button disabled={busy} onClick={() => void update('reset')}>
            {sessionId ? l[34] : l[11]}
          </button>
        )}
        {saved && <small role="status">✓ {l[28]}</small>}
        <button className="xp-save" disabled={!dirty || busy || !valid} onClick={() => void update('save')}>
          {l[10]}
        </button>
      </footer>
      {error && (
        <p role="alert">
          {error} <button onClick={() => void update('view')}>{l[12]}</button>
        </p>
      )}
    </section>
  );
}
export function ExpertButton(props: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        Expert
      </Button>
      <Modal
        open={open}
        title="Expert"
        closeLabel={copy(props.hostLocale)[27]!}
        onClose={() => setOpen(false)}
        className="pua-session-modal"
        contentClassName="pua-session-modal-content"
      >
        {open && <ExpertPanel {...props} />}
      </Modal>
    </>
  );
}
export function ExpertCard({
  remote,
  sessionId,
  running,
  hostLocale,
}: Props & { sessionId: string; running: boolean }) {
  const [live, setLive] = useState<Live>();
  const [open, setOpen] = useState(false);
  const l = copy(hostLocale);
  useEffect(() => {
    if (!running) {
      setLive(undefined);
      setOpen(false);
      return;
    }
    let timer: ReturnType<typeof setTimeout>,
      epoch = 0;
    async function refresh() {
      const token = ++epoch;
      clearTimeout(timer);
      try {
        const result = await remote.expertLive(sessionId);
        if (token === epoch) setLive(result.ok ? result.value : undefined);
      } catch {
        if (token === epoch) setLive(undefined);
      } finally {
        if (token === epoch) timer = setTimeout(refresh, 1750);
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
  if (!running || !live?.visible) return null;
  const scoreLabel = details[resolveUiLang('auto', hostLocale)].split('|')[4];
  const item = live.active[0];
  if (!item) return null;
  return (
    <div className="pua-activity-dock">
      <section className="pua-activity xp-live" aria-label="Expert">
        <button className="pua-activity-header" aria-expanded={open} onClick={() => setOpen(!open)}>
          <strong>Expert · {live.active.length}</strong>
          <span className="pua-activity-summary" role="status">
            {item.hits[0]?.name} ·{' '}
            {l[reasons[item.reason]]}
          </span>
          {open ? <IconChevronUp /> : <IconChevronDown />}
        </button>
        {open && (
          <div className="xp">
            {live.active.map((x, i) => (
              <div key={i} className="xp-hit">
                <b>{x.hits[0]?.name}</b>
                <small>
                  {l[reasons[x.reason]]}
                  {x.hits[0]?.score != null && ` · ${scoreLabel} ${x.hits[0].score}`}
                </small>
              </div>
            ))}
            <ContextUsage live={live} l={l} />
          </div>
        )}
      </section>
    </div>
  );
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
