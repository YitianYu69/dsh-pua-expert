import type { Context } from '@deepseek-ai/cordis';
import type { Session } from '@deepseek-ai/dsh-session';
import { type Options, type Snapshot, type Lookup, type Action } from './contract.js';
import { Library, type Entry } from './library.js';
export declare class ExpertState {
    private ctx;
    private library;
    private saved;
    private sessions;
    constructor(ctx: Context, library: Library, saved: () => string);
    private data;
    private global;
    options(s?: Session): Options;
    toggle(s: Session, enabled: boolean): void;
    start(s: Session): void;
    record(s: Session, reason: Lookup['reason'], query: string, results: {
        entry: Entry;
        score: number | null;
    }[], selected?: Entry): void;
    complete(s: Session, gaps: Map<string, string>): void;
    live(s: Session): {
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
    consume(s: Session, length: number): void;
    entries(s: Session, reload?: boolean): Promise<Entry[]>;
    view(s: Session | undefined, action: Action, revision: string, input: Options | null): Promise<Snapshot>;
}
