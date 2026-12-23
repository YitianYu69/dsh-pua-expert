export interface Entry {
    group: string;
    id: string;
    name: string;
    source: string;
    description: string;
    body: string;
}
export interface Roots {
    skills: string[];
    plugins: string[];
    profile?: string;
}
export declare function roots(): Roots;
export declare function collect(input: Roots): Promise<Entry[]>;
export declare function terms(text: string): string[];
export declare function diagnosticQuery(text: string, terminal?: boolean): string;
export declare function rank(entries: Entry[], query: string, diagnostic?: boolean): {
    entry: Entry;
    hits: number;
    score: number;
    confident: boolean;
}[];
export declare class Library {
    private readonly paths;
    private cache?;
    constructor(paths?: Roots);
    private filtered;
    skillKeys(): string[];
    allowed(all: Entry[], excluded: string[]): Entry[];
    load(refresh?: boolean, seconds?: number): Promise<Entry[]>;
}
