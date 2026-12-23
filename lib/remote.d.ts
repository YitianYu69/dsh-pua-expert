import { type Action, type Options } from './expert/contract.js';
import type { Context } from '@deepseek-ai/cordis';
import { TypertRemoteService } from '@deepseek-ai/dsh-typert-protocol';
import { type ActivitySnapshot, type ConfigurationSnapshot } from './remote-contract.js';
import { type Configuration, type ConfigurationPatch } from './configuration.js';
/** 复用 DSH 已鉴权的 Typert Gateway；全局写入只由插件设置页调用。 */
export default class PuaRemote extends TypertRemoteService {
    static inject: string[];
    constructor(ctx: Context);
    private agent;
    expert(scope: string, action: Action, revision: string, values: Options | null): Promise<{
        visible: boolean;
        active: {
            at: number;
            reason: "search" | "prompt" | "failure" | "read";
            query: string;
            hits: {
                name: string;
                source: string;
                score: number | null;
                selected: boolean;
            }[];
        }[];
        used: number;
        budget: number;
        options: {
            enabled: boolean;
            automatic: boolean;
            failures: boolean;
            card: boolean;
            threshold: number;
            budget: number;
            limit: number;
            refresh: number;
            excluded: string[];
        };
        revision: string;
        custom: boolean;
        sources: {
            key: string;
            count: number;
            locked: boolean;
        }[];
        history: {
            at: number;
            reason: "search" | "prompt" | "failure" | "read";
            query: string;
            hits: {
                name: string;
                source: string;
                score: number | null;
                selected: boolean;
            }[];
        }[];
        gaps: {
            name: string;
            count: number;
            reason: string;
            at: number;
        }[];
    }>;
    expertLive(id: string): {
        visible: boolean;
        active: {
            at: number;
            reason: "search" | "prompt" | "failure" | "read";
            query: string;
            hits: {
                name: string;
                source: string;
                score: number | null;
                selected: boolean;
            }[];
        }[];
        used: number;
        budget: number;
    };
    getGlobal(): ConfigurationSnapshot;
    getActivity(id: string): ActivitySnapshot;
    setGlobal(input: Configuration, revision: number): Promise<ConfigurationSnapshot>;
    getSession(id: string): ConfigurationSnapshot;
    setSession(id: string, patch: ConfigurationPatch, revision: number): ConfigurationSnapshot;
    startLoop(id: string, task: string, input: Configuration): Promise<{
        text: string;
    }>;
    cancelLoop(id: string): Promise<{
        text: string;
    }>;
}
