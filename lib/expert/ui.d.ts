import React from 'react';
import type { PuaRemoteApi } from '../remote-contract.js';
type Props = {
    remote: PuaRemoteApi;
    sessionId?: string | undefined;
    hostLocale?: string | undefined;
};
export declare function ExpertPanel({ remote, sessionId, hostLocale }: Props): React.JSX.Element;
export declare function ExpertButton(props: Props): React.JSX.Element;
export declare function ExpertCard({ remote, sessionId, running, hostLocale, }: Props & {
    sessionId: string;
    running: boolean;
}): React.JSX.Element | null;
export declare const expertCSS = "\n.xp,.xp-nav{--accent:var(--dsw-alias-label-primary,CanvasText);color:var(--accent);font-size:13px;line-height:1.5;overflow-wrap:anywhere;min-width:0}\n.xp{padding:12px 4px}.xp header,.xp footer,.xp label,.xp-hit{display:flex;align-items:center;justify-content:space-between;gap:12px}\n.xp header strong{font-size:16px}.xp header small{margin-right:auto}\n.xp button,.xp-nav button,.xp-live button{font:inherit;cursor:pointer;border:0;background:transparent;color:inherit;border-radius:8px;padding:6px 10px}\n.xp button:disabled{opacity:.45;cursor:default}.xp nav,.xp-nav{display:flex;flex-wrap:wrap;gap:4px;padding:4px;background:color-mix(in srgb,currentColor 5%,transparent);border-radius:11px;margin:10px 0}\n.xp{container-type:inline-size}.xp nav.xp-six{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.xp nav button,.xp-nav button{flex:auto;min-width:0;overflow-wrap:anywhere}\n@container(max-width:390px){.xp nav.xp-six{grid-template-columns:repeat(2,minmax(0,1fr))}.xp header{flex-wrap:wrap}.xp-hit{flex-wrap:wrap;gap:3px}}.xp button:hover,.xp-nav button:hover{background:color-mix(in srgb,currentColor 7%,transparent)}\n.xp button[aria-pressed=true],.xp-nav button[aria-pressed=true],.xp button.xp-save{color:var(--dsw-alias-bg-base,Canvas);background:var(--accent);font-weight:600}\n.xp small{color:var(--dsw-alias-label-secondary,GrayText);font-size:12px}.xp fieldset{min-width:0;border:0;margin:0;padding:0;max-height:min(49vh,480px);overflow:auto}\n.xp label,.xp article{padding:11px 2px;border-bottom:1px solid var(--dsw-alias-border-l2,#8883)}\n.xp input{accent-color:var(--accent);flex:none}.xp input[type=checkbox]{width:18px;height:18px}.xp input[type=number]{font:inherit;color:inherit;border:1px solid #8886;border-radius:6px;width:80px;padding:6px;background:transparent}.xp input:invalid{outline:1px solid #d45843}\n.xp footer{padding-top:14px;flex-wrap:wrap}.xp-hit{padding:4px 0}.xp-hit>span:last-child{flex:none}.xp progress{width:100%;height:7px;accent-color:var(--accent)}.xp [role=alert]{color:#c95542}\n.xp-live button{width:100%;text-align:left;display:flex;align-items:center;gap:8px}.xp-live .xp{padding:6px 14px}.xp-live svg{width:15px;height:15px}\n";
export {};
